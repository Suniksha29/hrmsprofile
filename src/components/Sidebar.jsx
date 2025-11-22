import React from 'react';

const Sidebar = ({ activeMenu, setActiveMenu }) => {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold text-white mb-8">HRMS</h1>
      
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
          M
        </div>
        <div>
          <p className="font-semibold text-white">Maria</p>
          <p className="text-sm text-gray-300">HR Manager</p>
        </div>
      </div>

      <nav className="space-y-1">
        {[
          "Dashboard",
          "Chat", 
          "Employees", 
          "Feed", 
          "Recognition", 
          "Event", 
          "Profile", 
          "Settings"
        ].map(item => (
          <button
            key={item}
            onClick={() => setActiveMenu(item)}
            className={`w-full text-left p-3 rounded transition-all duration-200 ${
              activeMenu === item 
                ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                : 'text-gray-300 hover:text-white hover:bg-gray-800'
            }`}
          >
            • {item}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;