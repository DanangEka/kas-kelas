/**
 * Utility untuk sorting siswa berdasarkan rollNumber dan NISN
 * @param {Array} students - Array objek siswa
 * @returns {Array} - Array siswa yang sudah diurutkan
 */
export function sortStudents(students) {
  if (!students || !Array.isArray(students)) return [];
  
  return [...students].sort((a, b) => {
    // Prioritaskan rollNumber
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
    
    // Jika semua sama, urutkan berdasarkan nama
    return a.name.localeCompare(b.name);
  });
}

/**
 * Utility untuk menghapus duplikat siswa berdasarkan rollNumber dan NISN
 * @param {Array} students - Array objek siswa
 * @returns {Array} - Array siswa tanpa duplikat
 */
export function removeDuplicateStudents(students) {
  if (!students || !Array.isArray(students)) return [];
  
  const seenRoll = new Set();
  const seenNISN = new Set();
  
  return students.filter(student => {
    if (!student || !student.rollNumber) return false;
    
    // Cek duplikat rollNumber
    if (seenRoll.has(student.rollNumber)) return false;
    
    // Cek duplikat NISN (jika ada)
    if (student.nisn && seenNISN.has(student.nisn)) return false;
    
    seenRoll.add(student.rollNumber);
    if (student.nisn) seenNISN.add(student.nisn);
    
    return true;
  });
}
