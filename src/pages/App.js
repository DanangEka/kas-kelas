import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { db } from "../firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import dayjs from "dayjs";
import "dayjs/locale/id";
import MonthYearFilter from "../components/MonthYearFilter";
import StudentFriendlyKasTable from "../components/StudentFriendlyKasTable";
import StudentManager from "../components/StudentManager";

dayjs.locale("id");

const AMOUNT_PER_WEEK = 5000;

function getWeeksInMonth(year, month) {
  const daysInMonth = dayjs(`${year}-${String(month).padStart(2, "0")}-01`).daysInMonth();
  return Math.ceil(daysInMonth / 7);
}

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState({});
  const [notes, setNotes] = useState({});
  const [weeks, setWeeks] = useState(4);
  
  const monthId = searchParams.get('month') || dayjs().format('YYYY-MM');

  const monthLabel = useMemo(
    () => dayjs(monthId + "-01").format("MMMM YYYY"),
    [monthId]
  );

  useEffect(() => {
    if (monthId !== searchParams.get('month')) {
      setSearchParams({ month: monthId });
    }
  }, [monthId, setSearchParams]);

  useEffect(() => {
    (async () => {
      const snap = await getDocs(collection(db, "students"));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      
      // Use the duplicate removal function
      const { removeDuplicateStudents } = await import("../utils/sortStudents");
      const uniqueStudents = removeDuplicateStudents(list);
      
      uniqueStudents.sort((a, b) => {
        if (a.rollNumber !== b.rollNumber) {
          return (a.rollNumber || 0) - (b.rollNumber || 0);
        }
        if (a.nisn && b.nisn) {
          return a.nisn.localeCompare(b.nisn);
        }
        if (a.nisn && !b.nisn) return -1;
        if (!a.nisn && b.nisn) return 1;
        return 0;
      });
      
      setStudents(uniqueStudents);

      const [year, month] = monthId.split('-');
      const wk = getWeeksInMonth(parseInt(year), parseInt(month));
      setWeeks(wk);

      const kasRef = doc(db, "kas", monthId);
      const kasDoc = await getDoc(kasRef);

      if (!kasDoc.exists()) {
        const initialPayments = {};
        const initialNotes = {};
        uniqueStudents.forEach((s) => {
          initialPayments[s.id] = Array(wk).fill(false);
          initialNotes[s.id] = "";
        });
        await setDoc(kasRef, {
          weeks: wk,
          amountPerWeek: AMOUNT_PER_WEEK,
          payments: initialPayments,
          notes: initialNotes,
          createdAt: serverTimestamp(),
        });
        setPayments(initialPayments);
        setNotes(initialNotes);
      } else {
        const data = kasDoc.data();
        setWeeks(data.weeks);
        setPayments(data.payments || {});
        setNotes(data.notes || {});
      }
    })();
  }, [monthId]);

  const togglePayment = async (studentId, weekIdx) => {
    const copy = { ...(payments || {}) };
    const arr = [...(copy[studentId] || Array(weeks).fill(false))];
    arr[weekIdx] = !arr[weekIdx];
    copy[studentId] = arr;
    setPayments(copy);
    await updateDoc(doc(db, "kas", monthId), {
      [`payments.${studentId}`]: arr,
    });
  };

  const updateNote = async (studentId, text) => {
    const copy = { ...(notes || {}) };
    copy[studentId] = text;
    setNotes(copy);
    await updateDoc(doc(db, "kas", monthId), {
      [`notes.${studentId}`]: text,
    });
  };

  const grandTotal = students.reduce(
    (sum, s) =>
      sum + (payments?.[s.id]?.filter(Boolean).length || 0) * AMOUNT_PER_WEEK,
    0
  );

  const handleMonthFilterChange = (newMonth) => {
    setSearchParams({ month: newMonth });
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              📅 {monthLabel}
            </h1>
            <p className="text-gray-600">
              💰 Rp{AMOUNT_PER_WEEK.toLocaleString("id-ID")} per minggu • 
              📊 {weeks} minggu
            </p>
          </div>
          <a 
            href="/history" 
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
          >
            📈 Lihat History
          </a>
        </div>
      </div>

      <MonthYearFilter 
        selectedMonth={monthId} 
        onMonthChange={handleMonthFilterChange} 
      />

      <StudentFriendlyKasTable
        students={students}
        payments={payments}
        notes={notes}
        weeks={weeks}
        monthId={monthId}
        togglePayment={togglePayment}
        updateNote={updateNote}
      />

      <div className="mt-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-xl p-4 text-center">
        <div className="text-2xl font-bold">
          💰 Total Kas: Rp{grandTotal.toLocaleString("id-ID")}
        </div>
        <div className="text-sm opacity-90">
          Total semua pembayaran siswa
        </div>
      </div>

      <StudentManager onChanged={() => setSearchParams({ month: dayjs().format('YYYY-MM') })} />
    </div>
  );
}
