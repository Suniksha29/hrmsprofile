import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ProfileContent from "./components/ProfileContent";

function App() {
  const [activeMenu, setActiveMenu] = useState("Profile");

  return (
    <div className="min-h-screen bg-white">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-900 text-white min-h-screen">
          <Sidebar 
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
        </div>
        
        {/* Main Content */}
        <div className="flex-1 min-h-screen bg-gray-50">
          <ProfileContent />
        </div>
      </div>
    </div>
  );
}

export default App;