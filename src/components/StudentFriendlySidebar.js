import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function StudentFriendlySidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();

  return (
    <>
      {/* Header with Hamburger */}
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-4 shadow-lg">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-white/20 transition-colors"
            aria-label="Toggle menu"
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
          <div className="ml-4">
            <h1 className="text-xl font-bold">💰 Kas Kelas</h1>
            <p className="text-sm opacity-90">Manajemen Keuangan Kelas</p>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } w-64 shadow-xl`}
      >
        <div className="p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">📚 Menu</h2>
          
          <nav className="space-y-2">
            <Link
              to="/"
              onClick={toggleSidebar}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                location.pathname === "/" 
                  ? "bg-blue-100 text-blue-700 shadow-sm" 
                  : "text-gray-700 hover:bg-blue-50 hover:shadow-sm"
              }`}
            >
              <span className="mr-3 text-lg">📊</span>
              Dashboard
            </Link>
            
            <Link
              to="/history"
              onClick={toggleSidebar}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                location.pathname === "/history" 
                  ? "bg-blue-100 text-blue-700 shadow-sm" 
                  : "text-gray-700 hover:bg-blue-50 hover:shadow-sm"
              }`}
            >
              <span className="mr-3 text-lg">📈</span>
              History
            </Link>
          </nav>
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 z-30 transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
