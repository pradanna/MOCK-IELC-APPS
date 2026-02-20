import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  MoreVertical,
  BookOpen,
  CheckSquare,
  FileText,
  X,
} from "lucide-react";

// --- MOCK DATA ---
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const CLASSES = [
  {
    id: 1,
    day: "Monday",
    startTime: "14:00",
    endTime: "15:30",
    title: "English for Kids - Lvl 1",
    room: "Room A-1",
    students: 8,
    type: "kids",
  },
  {
    id: 2,
    day: "Monday",
    startTime: "16:00",
    endTime: "17:30",
    title: "Private Session - Sarah",
    room: "Room B-2",
    students: 1,
    type: "private",
  },
  {
    id: 3,
    day: "Tuesday",
    startTime: "18:30",
    endTime: "20:00",
    title: "Adult Conversation",
    room: "Online",
    students: 12,
    type: "adults",
  },
  {
    id: 4,
    day: "Wednesday",
    startTime: "14:00",
    endTime: "15:30",
    title: "English for Kids - Lvl 2",
    room: "Room A-1",
    students: 10,
    type: "kids",
  },
  {
    id: 5,
    day: "Thursday",
    startTime: "10:00",
    endTime: "11:30",
    title: "IELTS Prep",
    room: "Room C-3",
    students: 5,
    type: "adults",
  },
  {
    id: 6,
    day: "Friday",
    startTime: "15:00",
    endTime: "16:30",
    title: "Private Session - Budi",
    room: "Room B-1",
    students: 1,
    type: "private",
  },
  {
    id: 7,
    day: "Saturday",
    startTime: "09:00",
    endTime: "10:30",
    title: "Weekend Kids Club",
    room: "Hall",
    students: 15,
    type: "kids",
  },
];

const SchedulePage = () => {
  const [viewMode, setViewMode] = useState("weekly"); // 'weekly' | 'daily'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedClass, setSelectedClass] = useState(null);

  // Helper to format month year
  const formatMonthYear = (date) => {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  };

  // Helper to get color styles based on class type
  const getClassStyles = (type) => {
    switch (type) {
      case "kids":
        return "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100";
      case "adults":
        return "bg-green-50 border-green-200 text-green-700 hover:bg-green-100";
      case "private":
        return "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100";
      default:
        return "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100";
    }
  };

  // Calculate Total Hours
  const totalHours = CLASSES.reduce((acc, curr) => {
    // Simplified duration calc (assuming 1.5h for all mock data for simplicity, or parsing strings)
    return acc + 1.5;
  }, 0);

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* --- 1. HEADER SECTION --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Jadwal Mengajar Saya
          </h1>
          <p className="text-sm text-gray-500">
            Manage your classes and sessions efficiently.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
          <button
            onClick={() => setViewMode("weekly")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              viewMode === "weekly"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setViewMode("daily")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              viewMode === "daily"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Daily
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm min-w-[160px] justify-center">
            <CalendarIcon size={16} className="text-gray-400" />
            <span className="text-sm font-semibold text-gray-700">
              {formatMonthYear(currentDate)}
            </span>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-6 h-full min-h-0">
        {/* --- 2. MAIN CONTENT (SCHEDULE GRID) --- */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          {/* Days Header */}
          <div className="grid grid-cols-6 border-b border-gray-100 bg-gray-50/50">
            {DAYS.map((day) => (
              <div
                key={day}
                className="py-3 text-center border-r border-gray-100 last:border-r-0"
              >
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {day}
                </span>
              </div>
            ))}
          </div>

          {/* Grid Content */}
          <div className="flex-1 overflow-y-auto p-2">
            <div className="grid grid-cols-6 h-full min-h-[500px]">
              {DAYS.map((day, index) => {
                const dayClasses = CLASSES.filter((c) => c.day === day).sort(
                  (a, b) => a.startTime.localeCompare(b.startTime),
                );

                return (
                  <div
                    key={day}
                    className={`flex flex-col space-y-3 px-2 py-2 ${
                      index !== DAYS.length - 1
                        ? "border-r border-gray-100 border-dashed"
                        : ""
                    }`}
                  >
                    {dayClasses.length > 0 ? (
                      dayClasses.map((cls) => (
                        <div
                          key={cls.id}
                          onClick={() => setSelectedClass(cls)}
                          className={`relative p-3 rounded-xl border cursor-pointer transition-all transform hover:-translate-y-1 hover:shadow-md group ${getClassStyles(
                            cls.type,
                          )}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold uppercase opacity-70 tracking-wider">
                              {cls.type}
                            </span>
                            <MoreVertical
                              size={14}
                              className="opacity-0 group-hover:opacity-100"
                            />
                          </div>
                          <h3 className="font-bold text-sm leading-tight mb-2">
                            {cls.title}
                          </h3>
                          <div className="space-y-1">
                            <div className="flex items-center text-xs opacity-90">
                              <Clock size={12} className="mr-1.5" />
                              {cls.startTime} - {cls.endTime}
                            </div>
                            <div className="flex items-center text-xs opacity-90">
                              <MapPin size={12} className="mr-1.5" />
                              {cls.room}
                            </div>
                            <div className="flex items-center text-xs opacity-90">
                              <Users size={12} className="mr-1.5" />
                              {cls.students} Students
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex items-center justify-center opacity-20">
                        <span className="text-xs font-medium text-gray-400">
                          -
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* --- 3. SIDEBAR / QUICK INFO --- */}
        <div className="w-full lg:w-80 flex flex-col space-y-6">
          {/* Next Class Countdown Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-indigo-100">Next Class</h3>
              <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold">
                Today
              </span>
            </div>
            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-1">01:45:30</h2>
              <p className="text-sm text-indigo-200">
                Until your next session starts
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
              <p className="font-bold text-lg truncate">
                English for Kids - Lvl 1
              </p>
              <div className="flex items-center mt-2 text-sm text-indigo-100">
                <MapPin size={14} className="mr-2" />
                Room A-1
              </div>
            </div>
          </div>

          {/* Weekly Stats */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Weekly Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <Clock size={18} />
                  </div>
                  <span className="text-sm font-medium text-gray-600">
                    Total Hours
                  </span>
                </div>
                <span className="font-bold text-gray-800">{totalHours}h</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <BookOpen size={18} />
                  </div>
                  <span className="text-sm font-medium text-gray-600">
                    Classes
                  </span>
                </div>
                <span className="font-bold text-gray-800">
                  {CLASSES.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- 4. QUICK ACTIONS POPUP (MODAL) --- */}
      {selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
            <div
              className={`p-4 ${getClassStyles(selectedClass.type)} flex justify-between items-start`}
            >
              <div>
                <h3 className="font-bold text-lg">{selectedClass.title}</h3>
                <p className="text-sm opacity-80">
                  {selectedClass.day}, {selectedClass.startTime}
                </p>
              </div>
              <button
                onClick={() => setSelectedClass(null)}
                className="p-1 hover:bg-black/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-2">
              <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors text-left group">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <CheckSquare size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Isi Presensi</p>
                  <p className="text-xs text-gray-500">
                    Mark student attendance
                  </p>
                </div>
              </button>
              <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors text-left group">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Users size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Lihat Daftar Siswa</p>
                  <p className="text-xs text-gray-500">View student profiles</p>
                </div>
              </button>
              <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors text-left group">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mr-3 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Materi Hari Ini</p>
                  <p className="text-xs text-gray-500">
                    Lesson plan & resources
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulePage;
