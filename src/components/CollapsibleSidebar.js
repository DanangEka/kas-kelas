import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function CollapsibleSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6 text-gray-600"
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

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } w-64`}
      >
        <div className="p-6 pt-16">
          <h2 className="text-xl font-bold text-gray-900">Kas Kelas</h2>
          <p className="text-sm text-gray-600 mt-1">Manajemen Keuangan Kelas</p>
        </div>
        
        <nav className="px-4">
          <Link
            to="/"
            onClick={toggleSidebar}
            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
              location.pathname === "/" 
                ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700" 
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
            </svg>
            Dashboard
          </Link>
          
          <Link
            to="/history"
            onClick={toggleSidebar}
            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
              location.pathname === "/history" 
                ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700" 
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            History
          </Link>
        </nav>
      </div>

      {/* Overlay when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
