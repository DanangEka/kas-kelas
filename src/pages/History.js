import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import dayjs from "dayjs";
import "dayjs/locale/id";
import MonthYearFilter from "../components/MonthYearFilter";

dayjs.locale("id");

export default function History() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [months, setMonths] = useState([]);
  const [students, setStudents] = useState({});
  const [selectedMonth, setSelectedMonth] = useState(null);

  useEffect(() => {
    // Load students mapping
    const loadStudents = async () => {
      const snap = await getDocs(collection(db, "students"));
      const studentMap = {};
      snap.docs.forEach((doc) => {
        const data = doc.data();
        studentMap[doc.id] = data.name || doc.id;
      });
      setStudents(studentMap);
    };

    // Load kas data
    const loadKasData = async () => {
      const snap = await getDocs(collection(db, "kas"));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => b.id.localeCompare(a.id));
      setMonths(list);
    };

    loadStudents();
    loadKasData();
  }, []);

  const handleMonthClick = (monthData) => {
    setSelectedMonth(monthData);
  };

  const handleBackToMonths = () => {
    setSelectedMonth(null);
  };

  if (selectedMonth) {
    return (
      <MonthDetail 
        monthData={selectedMonth} 
        students={students} 
        onBack={handleBackToMonths} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-0">
            History Kas
          </h1>
          <a 
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
            href="/"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Bulan Ini
          </a>
        </header>

        <div className="mb-6 md:mb-8">
          <MonthYearFilter 
            selectedMonth={searchParams.get('month') || dayjs().format('YYYY-MM')} 
            onMonthChange={(newMonth) => setSearchParams({ month: newMonth })} 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {months.map((m) => (
            <MonthSummaryCard 
              key={m.id} 
              data={m} 
              students={students}
              onClick={() => handleMonthClick(m)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MonthSummaryCard({ data, students, onClick }) {
  const { id, payments = {} } = data;
  const studentCount = Object.keys(payments).length;
  const totalPayments = Object.values(payments).reduce((total, studentPayments) => {
    return total + Object.values(studentPayments || {}).filter(Boolean).length;
  }, 0);

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">
          {dayjs(id + "-01").format("MMMM YYYY")}
        </h3>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center text-sm">
          <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
          <span className="text-gray-600">{studentCount} siswa</span>
        </div>
        
        <div className="flex items-center text-sm">
          <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className="text-gray-600">{totalPayments} pembayaran</span>
        </div>
      </div>
    </div>
  );
}

function MonthDetail({ monthData, students, onBack }) {
  const { id, weeks = 4, payments = {}, notes = {} } = monthData;
  const studentIds = Object.keys(payments);

  // Calculate summary for each student
  const studentSummary = studentIds.map(sid => {
    const paymentCount = Object.values(payments[sid] || {}).filter(Boolean).length;
    return {
      id: sid,
      name: students[sid] || sid,
      payments: payments[sid] || {},
      notes: notes[sid] || "",
      paymentCount
    };
  });

  // Sort by name
  studentSummary.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 md:mb-8">
          <button 
            onClick={onBack}
            className="inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Daftar Bulan
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Detail Kas - {dayjs(id + "-01").format("MMMM YYYY")}
          </h1>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Nama Siswa
                  </th>
                  {[...Array(weeks)].map((_, i) => (
                    <th key={i} className="px-2 md:px-3 py-3 text-center text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wider">
                      M{i + 1}
                    </th>
                  ))}
                  <th className="px-4 md:px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Keterangan
                  </th>
                  <th className="px-4 md:px-6 py-3 text-center text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {studentSummary.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {/* Removed student ID display */}
                      {student.name}
                    </td>
                    {[...Array(weeks)].map((_, i) => (
                      <td key={i} className="px-2 md:px-3 py-3 md:py-4 text-center">
                        <div className="flex justify-center">
                          <input
                            type="checkbox"
                            checked={student.payments[i] || false}
                            readOnly={true}
                            className="w-4 h-4 md:w-5 md:h-5 text-green-600 rounded border-gray-300"
                          />
                        </div>
                      </td>
                    ))}
                    <td className="px-4 md:px-6 py-3 md:py-4 text-sm text-gray-600 max-w-xs truncate">
                      {student.notes || '-'}
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-sm text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.paymentCount === weeks 
                          ? 'bg-green-100 text-green-800' 
                          : student.paymentCount > 0 
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {student.paymentCount}/{weeks}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
