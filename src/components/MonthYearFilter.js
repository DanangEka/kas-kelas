import React from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/id';

dayjs.locale('id');

const MonthYearFilter = ({ selectedMonth, onMonthChange }) => {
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

  const handleMonthChange = (e) => {
    const newMonth = `${selectedMonth.split('-')[0]}-${e.target.value}`;
    onMonthChange(newMonth);
  };

  const handleYearChange = (e) => {
    const newYear = e.target.value;
    const newMonth = `${newYear}-${selectedMonth.split('-')[1]}`;
    onMonthChange(newMonth);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Bulan:</label>
          <select
            value={selectedMonth.split('-')[1]}
            onChange={handleMonthChange}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            {months.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Tahun:</label>
          <select
            value={selectedMonth.split('-')[0]}
            onChange={handleYearChange}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default MonthYearFilter;
