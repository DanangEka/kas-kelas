import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { removeDuplicateStudents } from "../utils/sortStudents";

export default function StudentFriendlyKasTable({
  students,
  payments,
  notes,
  weeks,
  togglePayment,
  updateNote,
}) {
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum ada data siswa</h3>
        <p className="text-gray-500">Data siswa akan muncul setelah diimpor dari Google Sheets</p>
      </div>
    );
  }

  // Remove duplicates and sort
  const uniqueStudents = removeDuplicateStudents(students);
  const sortedStudents = uniqueStudents
    .slice()
    .sort((a, b) => {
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

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <h2 className="text-white text-lg font-bold">📊 Data Kas Kelas</h2>
        <p className="text-blue-100 text-sm">Kelola pembayaran kas siswa dengan mudah</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">No</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">NISN</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Nama Siswa</th>
              {[...Array(weeks)].map((_, i) => (
                <th key={i} className="px-4 py-4 text-center text-sm font-semibold text-gray-700">
                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                    M{i + 1}
                  </div>
                </th>
              ))}
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Catatan</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Total</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {sortedStudents.map((s, idx) => {
              const total = (payments?.[s.id]?.filter(Boolean).length || 0) * 5000;
              return (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-center">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-bold">
                      {s.rollNumber || idx + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600 font-mono">
                    {s.nisn || "-"}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                        {s.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{s.name}</div>
                        <div className="text-xs text-gray-500">{s.gender || "Siswa"}</div>
                      </div>
                    </div>
                  </td>
                  {[...Array(weeks)].map((_, i) => (
                    <td key={i} className="px-4 py-4 text-center">
                      <label className="flex justify-center">
                        <input
                          type="checkbox"
                          checked={payments?.[s.id]?.[i] || false}
                          onChange={() => togglePayment(s.id, i)}
                          className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        />
                      </label>
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <input
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Catatan..."
                      value={notes?.[s.id] || ""}
                      onChange={(e) => updateNote(s.id, e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-lg font-bold text-green-600">
                      Rp{total.toLocaleString("id-ID")}
                    </div>
                    <div className="text-xs text-gray-500">
                      {payments?.[s.id]?.filter(Boolean).length || 0} minggu
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot className="bg-gradient-to-r from-green-50 to-emerald-50">
            <tr>
              <td colSpan={weeks + 4} className="px-6 py-4 text-right">
                <div className="text-lg font-bold text-gray-800">💰 Total Kas</div>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="text-xl font-bold text-green-600">
                  Rp{sortedStudents
                    .reduce((sum, s) => {
                      const count = payments?.[s.id]?.filter(Boolean).length || 0;
                      return sum + count * 5000;
                    }, 0)
                    .toLocaleString("id-ID")}
                </div>
                <div className="text-xs text-gray-500">
                  Total semua pembayaran
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
