import React from "react";
import {
  BookOpen,
  Calendar,
  Clock,
  Trophy,
  MapPin,
  FileText,
  PlayCircle,
  Star,
  Award,
} from "lucide-react";

const StudentDashboard = () => {
  // Mock Data
  const student = {
    name: "Alex Chandra",
    level: "Pre-Intermediate",
    progress: 65, // percentage to next level
    nextLevel: "Intermediate",
  };

  const stats = [
    {
      label: "Kehadiran",
      value: "94%",
      icon: Calendar,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Average Score",
      value: "88.5",
      icon: Star,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      label: "Badges",
      value: "12",
      icon: Award,
      color: "bg-pink-100 text-pink-600",
    },
  ];

  const nextClass = {
    name: "General English - Pre-Int A",
    teacher: "Mr. Rizky",
    time: "16:00 - 17:30",
    date: "Today, 24 Oct",
    type: "On-Site",
    room: "Room 6, Lt. 2",
  };

  const recentMaterials = [
    { id: 1, title: "Unit 5: Past Continuous", type: "pdf", date: "22 Oct" },
    {
      id: 2,
      title: "Listening Practice - Travel",
      type: "video",
      date: "20 Oct",
    },
    { id: 3, title: "Vocabulary List - Week 4", type: "pdf", date: "18 Oct" },
  ];

  const upcomingTest = {
    title: "Mid-Term Exam",
    date: "2023-11-15",
    daysLeft: 5,
  };

  return (
    <div className="space-y-8 pb-10 font-sans text-gray-800">
      {/* 1. HERO HEADER */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400 opacity-20 rounded-full -ml-10 -mb-10 blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Halo, {student.name}! 👋
            </h1>
            <p className="text-violet-100 text-lg">
              Siap belajar hari ini? Semangat terus ya!
            </p>
          </div>

          {/* Progress Overview */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 min-w-[280px] shadow-lg">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-semibold text-violet-100 uppercase tracking-wider">
                Current Level
              </span>
              <span className="text-xs text-yellow-300 font-bold">
                {student.progress}% to {student.nextLevel}
              </span>
            </div>
            <h2 className="text-2xl font-bold mb-3">{student.level}</h2>
            <div className="w-full bg-black/20 rounded-full h-2.5">
              <div
                className="bg-yellow-400 h-2.5 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)] transition-all duration-1000"
                style={{ width: `${student.progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* 2. STATS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}
                >
                  <stat.icon size={24} />
                </div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">
                  {stat.label}
                </p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          {/* 3. NEXT CLASS WIDGET */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Clock className="mr-2 text-violet-600" size={24} />
              Kelas Berikutnya
            </h2>
            <div className="bg-white rounded-3xl shadow-lg border border-violet-100 overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-2 h-full bg-violet-500"></div>
              <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      {nextClass.type} Class
                    </span>
                    <span className="text-gray-400 text-sm font-medium flex items-center">
                      <Calendar size={14} className="mr-1" /> {nextClass.date}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 group-hover:text-violet-600 transition-colors">
                    {nextClass.name}
                  </h3>
                  <p className="text-gray-500 text-lg mb-1">
                    Teacher:{" "}
                    <span className="font-semibold text-gray-700">
                      {nextClass.teacher}
                    </span>
                  </p>
                  <p className="text-violet-600 font-bold text-lg flex items-center mt-2">
                    <Clock size={20} className="mr-2" /> {nextClass.time}
                  </p>
                </div>

                <div className="w-full md:w-auto">
                  <div className="flex flex-col items-center justify-center bg-gray-50 px-8 py-5 rounded-2xl border border-gray-200 w-full md:w-auto min-w-[220px]">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={20} className="text-violet-600" />
                      <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                        Lokasi Ruangan
                      </span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 mb-3 text-center">
                      {nextClass.room}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Side Widgets */}
        <div className="space-y-8">
          {/* 4a. UPCOMING TEST */}
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white opacity-20 rounded-full blur-xl"></div>
            <h3 className="font-bold text-lg mb-1 relative z-10">
              Upcoming Test
            </h3>
            <p className="text-amber-100 text-sm mb-4 relative z-10">
              Don't forget to study!
            </p>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20 relative z-10">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-xl">{upcomingTest.title}</span>
                <Trophy size={20} className="text-yellow-200" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">
                  {upcomingTest.daysLeft}
                </span>
                <span className="text-sm font-medium mb-1.5 opacity-90">
                  Days Left
                </span>
              </div>
              <p className="text-xs mt-2 opacity-80 flex items-center">
                <Calendar size={12} className="mr-1" /> {upcomingTest.date}
              </p>
            </div>
          </div>

          {/* 4b. RECENT MATERIALS */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <BookOpen className="mr-2 text-violet-500" size={20} />
              Recent Materials
            </h3>
            <div className="space-y-3">
              {recentMaterials.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group border border-transparent hover:border-gray-100"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                      item.type === "pdf"
                        ? "bg-red-100 text-red-500"
                        : "bg-blue-100 text-blue-500"
                    }`}
                  >
                    {item.type === "pdf" ? (
                      <FileText size={20} />
                    ) : (
                      <PlayCircle size={20} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-800 truncate group-hover:text-violet-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400">
                      {item.date} • {item.type.toUpperCase()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm font-bold text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">
              View All Materials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
