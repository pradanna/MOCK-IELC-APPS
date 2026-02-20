import React, { useState } from "react";
import {
  FileText,
  Clock,
  PlayCircle,
  Lock,
  CheckCircle,
  AlertTriangle,
  ListChecks,
  Calendar,
  Award,
} from "lucide-react";

// --- MOCK DATA ---
const MOCK_EXAMS = {
  available: [
    {
      id: 1,
      title: "Mid-Term Test: General English",
      level: "Pre-Intermediate",
      duration: 60,
      questions: 40,
      deadline: "Berakhir jam 23:59 hari ini",
      isActive: true,
    },
    {
      id: 2,
      title: "Quiz 3: Vocabulary & Grammar",
      level: "Pre-Intermediate",
      duration: 20,
      questions: 15,
      deadline: "Berakhir dalam 3 hari",
      isActive: false,
    },
  ],
  upcoming: [
    {
      id: 3,
      title: "Final Exam: General English",
      level: "Pre-Intermediate",
      startDate: "15 Nov 2023, 09:00",
    },
    {
      id: 4,
      title: "IELTS Mock Test - Listening",
      level: "Intermediate",
      startDate: "20 Nov 2023, 14:00",
    },
  ],
  completed: [
    {
      id: 5,
      title: "Placement Test",
      level: "N/A",
      score: 65,
      status: "Lulus",
    },
    {
      id: 6,
      title: "Quiz 1: Introduction",
      level: "Pre-Intermediate",
      score: 88,
      status: "Lulus",
    },
  ],
};

const StudentExamList = () => {
  const [activeTab, setActiveTab] = useState("Tersedia");

  const renderContent = () => {
    switch (activeTab) {
      case "Tersedia":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_EXAMS.available.map((exam) => (
              <div
                key={exam.id}
                className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden group ${
                  exam.isActive
                    ? "border-indigo-300 shadow-2xl shadow-indigo-100 ring-2 ring-indigo-500"
                    : "border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
                      {exam.level}
                    </span>
                    {exam.isActive && (
                      <span className="flex items-center text-xs font-bold text-green-600 animate-pulse">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5"></span>
                        AKTIF
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-gray-800 mb-4 h-12">
                    {exam.title}
                  </h2>
                  <div className="space-y-3 text-sm text-gray-500 border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between">
                      <span>
                        <Clock size={14} className="inline mr-2" />
                        Durasi
                      </span>
                      <span className="font-bold text-gray-700">
                        {exam.duration} Menit
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        <ListChecks size={14} className="inline mr-2" />
                        Jumlah Soal
                      </span>
                      <span className="font-bold text-gray-700">
                        {exam.questions} Soal
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        <Calendar size={14} className="inline mr-2" />
                        Batas Waktu
                      </span>
                      <span className="font-bold text-gray-700">
                        {exam.deadline}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50/50">
                  <button className="w-full flex items-center justify-center py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all transform active:scale-95">
                    <PlayCircle size={20} className="mr-2" />
                    Mulai Ujian
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      case "Mendatang":
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
            {MOCK_EXAMS.upcoming.map((exam) => (
              <div
                key={exam.id}
                className="p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-100 text-gray-400 rounded-lg">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{exam.title}</h3>
                    <p className="text-sm text-gray-500">{exam.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-indigo-600">
                    {exam.startDate}
                  </p>
                  <p className="text-xs text-gray-400">Jadwal Mulai</p>
                </div>
              </div>
            ))}
          </div>
        );
      case "Riwayat Ujian":
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
            {MOCK_EXAMS.completed.map((exam) => (
              <div
                key={exam.id}
                className="p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{exam.title}</h3>
                    <p className="text-sm text-gray-500">{exam.level}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">
                      {exam.score}
                    </p>
                    <p className="text-xs text-gray-400">Score</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${exam.status === "Lulus" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {exam.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <FileText className="mr-3 text-indigo-600" />
            Pusat Ujian Online (CBT)
          </h1>
          <p className="text-gray-500 mt-1">
            Kerjakan ujian, lihat jadwal, dan cek riwayat nilaimu.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {/* Status Tabs */}
          <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-xl border border-gray-200 self-start mb-6">
            {["Tersedia", "Mendatang", "Riwayat Ujian"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-sm font-bold rounded-lg transition-all w-full md:w-auto ${
                  activeTab === tab
                    ? "bg-white text-indigo-600 shadow-md"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div>{renderContent()}</div>
        </div>

        {/* 4. INSTRUCTIONS WIDGET */}
        <div className="lg:col-span-1">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg p-6 sticky top-6">
            <h3 className="font-bold text-yellow-800 mb-3 flex items-center">
              <AlertTriangle className="mr-2" size={20} />
              Panduan Ujian
            </h3>
            <ul className="space-y-2.5 text-sm text-yellow-700 list-disc list-inside">
              <li>Pastikan koneksi internet stabil.</li>
              <li>Jangan me-refresh halaman saat ujian.</li>
              <li>Waktu akan terus berjalan setelah dimulai.</li>
              <li>Gunakan browser versi terbaru (Chrome/Firefox).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentExamList;
