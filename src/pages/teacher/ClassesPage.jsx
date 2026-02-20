import React, { useState } from "react";
import {
  Search,
  Filter,
  Users,
  BookOpen,
  Clock,
  GraduationCap,
  BarChart3,
} from "lucide-react";

// Mock Data for Teacher's Classes
const TEACHER_CLASSES = [
  {
    id: 1,
    name: "English for Kids - Level 1",
    level: "Beginner",
    category: "Kids",
    schedule: "Senin & Kamis, 14:00",
    students: 8,
    totalSessions: 24,
    completedSessions: 10,
    status: "Active",
    progress: 42,
  },
  {
    id: 2,
    name: "IELTS Preparation Intensive",
    level: "Advanced",
    category: "Adults",
    schedule: "Selasa & Jumat, 18:30",
    students: 12,
    totalSessions: 20,
    completedSessions: 18,
    status: "Active",
    progress: 90,
  },
  {
    id: 3,
    name: "Teen Conversation Club",
    level: "Intermediate",
    category: "Teens",
    schedule: "Rabu, 16:00",
    students: 15,
    totalSessions: 12,
    completedSessions: 2,
    status: "Active",
    progress: 16,
  },
  {
    id: 4,
    name: "Private Business English",
    level: "Professional",
    category: "Adults",
    schedule: "Sabtu, 10:00",
    students: 1,
    totalSessions: 10,
    completedSessions: 10,
    status: "Finished",
    progress: 100,
  },
];

const ClassesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  // Filter Logic
  const filteredClasses = TEACHER_CLASSES.filter((cls) => {
    const matchesSearch = cls.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || cls.status === statusFilter;
    const matchesLevel = levelFilter === "All" || cls.category === levelFilter;
    return matchesSearch && matchesStatus && matchesLevel;
  });

  // Helper for progress bar color
  const getProgressColor = (percentage) => {
    if (percentage < 30) return "bg-blue-500";
    if (percentage < 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="flex flex-col space-y-6 h-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Daftar Kelas Saya
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your active classes, students, and teaching journals.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari kelas..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <select
                className="pl-9 pr-8 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm appearance-none cursor-pointer hover:bg-gray-50 transition-colors"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Status: All</option>
                <option value="Active">Active</option>
                <option value="Finished">Finished</option>
              </select>
            </div>

            <div className="relative">
              <GraduationCap
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <select
                className="pl-9 pr-8 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm appearance-none cursor-pointer hover:bg-gray-50 transition-colors"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
              >
                <option value="All">Level: All</option>
                <option value="Kids">Kids</option>
                <option value="Teens">Teens</option>
                <option value="Adults">Adults</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Class Grid Layout */}
      {filteredClasses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:scale-[1.01] transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Card Content */}
              <div className="p-6 pb-4 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      cls.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {cls.status}
                  </span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {cls.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">
                  {cls.name}
                </h3>
                <p className="text-sm text-indigo-600 font-medium mb-4">
                  {cls.level}
                </p>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock size={16} className="mr-2 text-gray-400" />
                    {cls.schedule}
                  </div>
                  <div className="flex items-center">
                    <Users size={16} className="mr-2 text-gray-400" />
                    {cls.students} Students Enrolled
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="px-6 py-2">
                <div className="flex justify-between text-xs font-medium text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>
                    {cls.completedSessions}/{cls.totalSessions} Sessions
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getProgressColor(
                      cls.progress,
                    )}`}
                    style={{ width: `${cls.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 p-4 bg-gray-50 border-t border-gray-100 grid grid-cols-3 gap-2">
                <button className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600 group/btn">
                  <Users
                    size={18}
                    className="mb-1 group-hover/btn:scale-110 transition-transform"
                  />
                  <span className="text-[10px] font-bold">Daftar Siswa</span>
                </button>
                <button className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600 group/btn">
                  <BookOpen
                    size={18}
                    className="mb-1 group-hover/btn:scale-110 transition-transform"
                  />
                  <span className="text-[10px] font-bold">E-Journal</span>
                </button>
                <button className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600 group/btn">
                  <BarChart3
                    size={18}
                    className="mb-1 group-hover/btn:scale-110 transition-transform"
                  />
                  <span className="text-[10px] font-bold">Input Nilai</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 border-dashed p-12 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <BookOpen size={32} className="text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            No Classes Found
          </h3>
          <p className="text-gray-500 max-w-xs mx-auto text-sm">
            We couldn't find any classes matching your filters. Try adjusting
            your search criteria.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("All");
              setLevelFilter("All");
            }}
            className="mt-6 text-indigo-600 font-semibold hover:underline text-sm"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ClassesPage;
