import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Bell, Search, LogOut, User, ChevronDown } from "lucide-react";
import Sidebar from "./Sidebar";

const MainLayout = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole") || "admin";

  const USER_DATA = {
    admin: {
      name: "Admin Staff",
      title: "Administrator",
      email: "admin@gmail.com",
      initials: "AD",
    },
    teacher: {
      name: "Jessica M.",
      title: "English Tutor",
      email: "teacher@gmail.com",
      initials: "JM",
    },
    student: {
      name: "Alex Chandra",
      title: "Student",
      email: "student@gmail.com",
      initials: "AC",
    },
  };

  const currentUser = USER_DATA[role] || USER_DATA.admin;

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/auth/login");
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* --- SIDEBAR COMPONENT --- */}
      <Sidebar role={role} />

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10 border-b border-gray-200 flex-shrink-0">
          {/* Search Bar */}
          <div className="relative w-96">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari siswa, lead, atau invoice..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Right Profile Section */}
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
            </button>

            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center pl-4 border-l border-gray-200 group"
              >
                <div className="text-right mr-3 hidden md:block">
                  <p className="text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-gray-500">{currentUser.title}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white font-bold shadow-md ring-2 ring-gray-100 mr-2">
                  {currentUser.initials}
                </div>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsProfileOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-20 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-gray-50 mb-1">
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                        Email
                      </p>
                      <p className="text-sm font-medium text-gray-700 truncate">
                        {currentUser.email}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
                    >
                      <LogOut size={16} className="mr-3" />
                      Keluar / Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content Rendered Here */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
