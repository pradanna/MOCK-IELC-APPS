import React, { useState } from "react";
import {
  BookCopy,
  User,
  Clock,
  Download,
  AlertTriangle,
  CheckCircle,
  CircleDashed,
  PlayCircle,
} from "lucide-react";

// --- MOCK DATA ---
const MOCK_COURSES = [
  {
    id: 1,
    name: "General English - Pre-Int A",
    level: "Pre-Intermediate",
    status: "Active",
    teacher: {
      name: "Ms. Jessica",
      avatar: "https://i.pravatar.cc/150?u=teacher-jessica",
    },
    progress: { completed: 16, total: 24 },
    schedule: "Selasa & Kamis, 15:30",
    assignmentsPending: 2,
    materials: [
      { unit: 1, title: "Introduction & Greetings", status: "Selesai" },
      { unit: 2, title: "Simple Present Tense", status: "Selesai" },
      {
        unit: 3,
        title: "Past Tense & Narratives",
        status: "Sedang Dipelajari",
      },
      { unit: 4, title: "Future Tenses", status: "Belum Dimulai" },
    ],
    ebookLink: "#",
  },
  {
    id: 2,
    name: "IELTS Foundation",
    level: "Intermediate",
    status: "Active",
    teacher: {
      name: "Mr. David",
      avatar: "https://i.pravatar.cc/150?u=teacher-david",
    },
    progress: { completed: 4, total: 20 },
    schedule: "Rabu & Jumat, 18:30",
    assignmentsPending: 1,
    materials: [
      { unit: 1, title: "Intro to IELTS", status: "Selesai" },
      {
        unit: 2,
        title: "Listening Section Strategies",
        status: "Sedang Dipelajari",
      },
      { unit: 3, title: "Reading Section Skimming", status: "Belum Dimulai" },
    ],
    ebookLink: "#",
  },
  {
    id: 3,
    name: "Beginner Conversation",
    level: "Beginner",
    status: "Finished",
    teacher: {
      name: "Ms. Anna",
      avatar: "https://i.pravatar.cc/150?u=teacher-anna",
    },
    progress: { completed: 12, total: 12 },
    schedule: "Senin & Rabu, 10:00",
    assignmentsPending: 0,
    materials: [
      { unit: 1, title: "Self Introduction", status: "Selesai" },
      { unit: 2, title: "Daily Routines", status: "Selesai" },
    ],
    ebookLink: "#",
  },
];

const StudentCourses = () => {
  const [filter, setFilter] = useState("Active");

  const filteredCourses = MOCK_COURSES.filter(
    (course) => course.status === filter,
  );

  const getMaterialIcon = (status) => {
    switch (status) {
      case "Selesai":
        return <CheckCircle size={16} className="text-green-500" />;
      case "Sedang Dipelajari":
        return <PlayCircle size={16} className="text-blue-500 animate-pulse" />;
      default:
        return <CircleDashed size={16} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <BookCopy className="mr-3 text-indigo-600" />
            Perjalanan Belajarku
          </h1>
          <p className="text-gray-500 mt-1">
            Lihat progres dan materi dari semua kelas yang kamu ikuti.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-xl border border-gray-200 self-start">
          <button
            onClick={() => setFilter("Active")}
            className={`px-5 py-2 text-sm font-bold rounded-lg transition-all w-full md:w-auto ${
              filter === "Active"
                ? "bg-white text-indigo-600 shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Kelas Aktif
          </button>
          <button
            onClick={() => setFilter("Finished")}
            className={`px-5 py-2 text-sm font-bold rounded-lg transition-all w-full md:w-auto ${
              filter === "Finished"
                ? "bg-white text-indigo-600 shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Kelas Selesai
          </button>
        </div>
      </div>

      {/* 2. COURSE CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredCourses.map((course) => {
          const progressPercentage =
            (course.progress.completed / course.progress.total) * 100;
          return (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Card Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
                    {course.level}
                  </span>
                  {course.assignmentsPending > 0 && (
                    <div className="flex items-center gap-1.5 text-orange-600 text-xs font-bold bg-orange-100 px-2 py-1 rounded-full">
                      <AlertTriangle size={14} />
                      {course.assignmentsPending} Tugas Menunggu
                    </div>
                  )}
                </div>
                <h2 className="text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                  {course.name}
                </h2>
                <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={course.teacher.avatar}
                      alt={course.teacher.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="font-medium">{course.teacher.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gray-400" />
                    <span>{course.schedule}</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="px-6 py-4">
                <div className="flex justify-between text-sm font-medium text-gray-500 mb-1">
                  <span>Progres Pertemuan</span>
                  <span className="font-bold text-gray-700">
                    {course.progress.completed} / {course.progress.total}
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Materials Section */}
              <div className="p-6 pt-2 flex-1 flex flex-col">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Materi Pembelajaran
                </h4>
                <div className="space-y-2 flex-1">
                  {course.materials.map((material) => (
                    <div
                      key={material.unit}
                      className="flex items-center justify-between p-2.5 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {getMaterialIcon(material.status)}
                        <span className="text-sm font-medium text-gray-700">
                          Unit {material.unit}: {material.title}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-bold ${material.status === "Selesai" ? "text-green-600" : material.status === "Sedang Dipelajari" ? "text-blue-600" : "text-gray-400"}`}
                      >
                        {material.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-4 bg-gray-50/50 border-t border-gray-100 mt-4">
                <a
                  href={course.ebookLink}
                  className="w-full flex items-center justify-center py-2 px-4 rounded-lg bg-white border border-gray-200 text-gray-600 font-bold text-sm hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all"
                >
                  <Download size={16} className="mr-2" />
                  Download E-Book
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
          <BookCopy size={48} className="mx-auto text-gray-300" />
          <h3 className="mt-4 text-lg font-bold text-gray-800">
            Tidak Ada Kelas
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Tidak ada kelas yang cocok dengan filter "{filter}".
          </p>
        </div>
      )}
    </div>
  );
};

export default StudentCourses;
