import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import 'dayjs/locale/id';

dayjs.locale('id');

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [selectedMonth, setSelectedMonth] = useState(dayjs().format('YYYY-MM'));
  const [selectedYear, setSelectedYear] = useState(dayjs().year());

  const months = [
    { value: '01', label: 'Januari' },
    { value: '02', label: 'Februari' },
    { value: '03', label: 'Maret' },
    { value: '04', label: 'April' },
    { value: '05', label: 'Mei' },
    { value: '06', label: 'Juni' },
    { value: '07', label: 'Juli' },
    { value: '08', label: 'Agustus' },
    { value: '09', label: 'September' },
    { value: '10', label: 'Oktober' },
    { value: '11', label: 'November' },
    { value: '12', label: 'Desember' }
  ];

  const years = Array.from({ length: 5 }, (_, i) => dayjs().year() - 2 + i);

  useEffect(() => {
    // Update URL with month parameter when month/year changes
    const searchParams = new URLSearchParams(location.search);
    const monthFromUrl = searchParams.get('month');
    
    if (monthFromUrl) {
      setSelectedMonth(monthFromUrl);
      setSelectedYear(parseInt(monthFromUrl.split('-')[0]));
    }
  }, [location.search]);

  const handleMonthChange = (e) => {
    const newMonth = `${selectedYear}-${e.target.value}`;
    setSelectedMonth(newMonth);
    updateUrlWithMonth(newMonth);
  };

  const handleYearChange = (e) => {
    const newYear = parseInt(e.target.value);
    setSelectedYear(newYear);
    const newMonth = `${newYear}-${selectedMonth.split('-')[1]}`;
    setSelectedMonth(newMonth);
    updateUrlWithMonth(newMonth);
  };

  const updateUrlWithMonth = (month) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set('month', month);
    navigate(`${location.pathname}?${searchParams.toString()}`);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Hamburger Icon */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-md shadow-lg hover:bg-blue-700 transition-colors md:hidden"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity z-40 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleSidebar}
      />

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 w-64 h-full bg-white shadow-lg transform transition-transform z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:block`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Menu</h2>
            <button
              onClick={toggleSidebar}
              className="text-gray-500 hover:text-gray-700 md:hidden"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="space-y-2">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={toggleSidebar}
            >
              Manajemen Siswa
            </Link>
            <Link
              to="/history"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/history') 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={toggleSidebar}
            >
              History
            </Link>
          </nav>

          <div className="mt-6 pt-4 border-t">
            <h3 className="text-sm font-semibold mb-2">Filter Bulan</h3>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Tahun</label>
                <select
                  value={selectedYear}
                  onChange={handleYearChange}
                  className="w-full px-2 py-1 text-sm border rounded"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Bulan</label>
                <select
                  value={selectedMonth.split('-')[1]}
                  onChange={handleMonthChange}
                  className="w-full px-2 py-1 text-sm border rounded"
                >
                  {months.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
