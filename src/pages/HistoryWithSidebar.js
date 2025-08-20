import React, { useState } from 'react';
import StudentFriendlySidebar from '../components/StudentFriendlySidebar';
import History from './History';

const HistoryWithSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <StudentFriendlySidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <History />
      </div>
    </div>
  );
};

export default HistoryWithSidebar;
