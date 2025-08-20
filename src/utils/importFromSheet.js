export const studentList = [
  { rollNumber: 1, name: "Afif Raditya Putra Prayogi", nisn: "3114134045", gender: "L", isActive: true },
  { rollNumber: 2, name: "Afiqah Okta Salsabilla", nisn: "3122344425", gender: "P", isActive: true },
  { rollNumber: 3, name: "Alea Reza Syah Putra", nisn: "0112005591", gender: "L", isActive: true },
  { rollNumber: 4, name: "Aura Nifani Tri Anjarsari", nisn: "0126078459", gender: "P", isActive: true },
  { rollNumber: 5, name: "Azzahra Oktavia Syafitri", nisn: "0119222198", gender: "P", isActive: true },
  { rollNumber: 6, name: "Bagas Radhitya", nisn: "0119980842", gender: "L", isActive: true },
  { rollNumber: 7, name: "Bayu Kusbianto", nisn: "0093241531", gender: "L", isActive: true },
  { rollNumber: 8, name: "Cinta Safira Rihhadatul Aisya", nisn: "0112430222", gender: "P", isActive: true },
  { rollNumber: 9, name: "Delfina Putri Anastasia", nisn: "0113833986", gender: "P", isActive: true },
  { rollNumber: 10, name: "Evan Rakha Dwi Indrawan", nisn: "0118420834", gender: "L", isActive: true },
  { rollNumber: 11, name: "Fachri Azam Ismail", nisn: "0114020573", gender: "L", isActive: true },
  { rollNumber: 12, name: "Fahra Rosmarie Aquinne", nisn: "3110235794", gender: "P", isActive: true },
  { rollNumber: 13, name: "Faza Zafirah An-Naurah", nisn: "0123955908", gender: "P", isActive: true },
  { rollNumber: 14, name: "Illiansyah Fachrial Ahmad Al Mulya", nisn: "0125723113", gender: "L", isActive: true },
  { rollNumber: 15, name: "Kenzei Tyaga Raditya Pradipta S", nisn: "0118178035", gender: "L", isActive: true },
  { rollNumber: 16, name: "Keyra Dwita Alyanova", nisn: "3114059264", gender: "P", isActive: true },
  { rollNumber: 17, name: "Keysha Qaireen Dayana", nisn: "0122410266", gender: "P", isActive: true },
  { rollNumber: 18, name: "Khalisa Nabilla Putri", nisn: "0125720291", gender: "P", isActive: true },
  { rollNumber: 19, name: "Khoirul Anam", nisn: "0114547787", gender: "L", isActive: true },
  { rollNumber: 20, name: "Leifiya Azzahra Maulidia", nisn: "3124317232", gender: "P", isActive: true },
  { rollNumber: 21, name: "M. Darmawan Aulia", nisn: "0117958834", gender: "L", isActive: true },
  { rollNumber: 22, name: "Mahesa Hasbi Putra Widodo", nisn: "0121973005", gender: "L", isActive: true },
  { rollNumber: 23, name: "Mahirah Lathifah", nisn: "0121937700", gender: "P", isActive: true },
  { rollNumber: 24, name: "Muhammad Daffa Dwi Al-Ghifari", nisn: "0117826473", gender: "L", isActive: true },
  { rollNumber: 25, name: "Muhammad Rizky Dwi Septian", nisn: "0119440525", gender: "L", isActive: true },
  { rollNumber: 26, name: "Nadia Rafa Rachmawati", nisn: "0119909907", gender: "P", isActive: true },
  { rollNumber: 27, name: "Novi Auliya", nisn: "0111192223", gender: "P", isActive: true },
  { rollNumber: 28, name: "Reyhan Pramudita", nisn: "0115283885", gender: "L", isActive: true },
  { rollNumber: 29, name: "Rivano Aditya Putra", nisn: "0116817494", gender: "L", isActive: true },
  { rollNumber: 30, name: "Safarina Nuril Ramadhani Nugroho", nisn: "0126708557", gender: "P", isActive: true },
  { rollNumber: 31, name: "Sovia Khoirunnisa Attoriq", nisn: "0124612542", gender: "P", isActive: true },
  { rollNumber: 32, name: "Ubaidilah", nisn: "3127764457", gender: "L", isActive: true },
  { rollNumber: 33, name: "Ulfa Nikmatul Laili", nisn: "0121971077", gender: "P", isActive: true },
  { rollNumber: 34, name: "Venuss Anugrah Safitri", nisn: "0113900540", gender: "P", isActive: true },
  { rollNumber: 35, name: "Vicko Nikwansyah", nisn: "115576401", gender: "L", isActive: true },
  { rollNumber: 36, name: "Zulfahmi Sakhiy Putra Kurnia", nisn: "3119793200", gender: "L", isActive: true },
];

export async function importFromSheet() {
  // Return the static student list instead of fetching from Google Sheets
  console.log("Jumlah siswa:", studentList.length); // Harus 36
  return Promise.resolve(studentList);
}
