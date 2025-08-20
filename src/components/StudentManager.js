import { useEffect, useState } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { importFromSheet } from "../utils/importFromSheet";
import { removeDuplicateStudents } from "../utils/sortStudents";

export default function StudentManager({ onChanged }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, "students"));
        let list = snap.docs.map(d => ({ id: d.id, ...d.data() }));

        if (list.length === 0) {
          const sheetData = await importFromSheet();
          for (const s of sheetData) {
            await addDoc(collection(db, "students"), {
              name: s.name,
              rollNumber: s.rollNumber,
              nisn: s.nisn,
              gender: s.gender,
              isActive: s.isActive
            });
          }
          const newSnap = await getDocs(collection(db, "students"));
          list = newSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        }

        // Remove duplicates and sort
        const uniqueStudents = removeDuplicateStudents(list);
        uniqueStudents.sort((a, b) => (a.rollNumber || 0) - (b.rollNumber || 0));
        
        setStudents(uniqueStudents);
        setLoading(false);
      } catch (error) {
        console.error("Error loading students:", error);
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading...</div>;
}
