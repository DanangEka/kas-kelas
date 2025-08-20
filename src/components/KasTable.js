import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { removeDuplicateStudents } from "../utils/sortStudents";

export default function KasTable({
  students,
  payments,
  notes,
  weeks,
  togglePayment,
  updateNote,
}) {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center text-gray-500">
        Memuat daftar siswa...
      </div>
    );
  }

  // Remove duplicates and sort
  const uniqueStudents = removeDuplicateStudents(students);
  const sortedStudents = uniqueStudents
    .slice()
    .sort((a, b) => {
      // Prioritaskan rollNumber (sesuai urutan di sheet)
      if (a.rollNumber !== b.rollNumber) {
        return (a.rollNumber || 0) - (b.rollNumber || 0);
      }
      // Jika rollNumber sama, urutkan berdasarkan NISN
      if (a.nisn && b.nisn) {
        return a.nisn.localeCompare(b.nisn);
      }
      // Jika salah satu tidak punya NISN, yang punya NISN didahulukan
      if (a.nisn && !b.nisn) return -1;
      if (!a.nisn && b.nisn) return 1;
      return 0;
    });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                No
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                NISN
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nama Siswa
              </th>
              {[...Array(weeks)].map((_, i) => (
                <th key={i} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  M{i + 1}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Keterangan
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {sortedStudents.map((s, idx) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                  {s.rollNumber || idx + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-600 font-mono">
                  {s.nisn || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {s.name}
                </td>
                {[...Array(weeks)].map((_, i) => (
                  <td key={i} className="px-6 py-4 whitespace-nowrap text-center">
                    <input
                      type="checkbox"
                      checked={payments?.[s.id]?.[i] || false}
                      onChange={() => togglePayment(s.id, i)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Catatan..."
                    value={notes?.[s.id] || ""}
                    onChange={(e) => updateNote(s.id, e.target.value)}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-green-600">
                  Rp{((payments?.[s.id]?.filter(Boolean).length || 0) * 5000).toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot className="bg-gray-50">
            <tr>
              <td colSpan={weeks + 4} className="px-6 py-4 text-right text-sm font-bold text-gray-900">
                Total Kas
              </td>
              <td className="px-6 py-4 text-right text-sm font-bold text-green-600">
                Rp{sortedStudents
                  .reduce((sum, s) => {
                    const count = payments?.[s.id]?.filter(Boolean).length || 0;
                    return sum + count * 5000;
                  }, 0)
                  .toLocaleString("id-ID")}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
