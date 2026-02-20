import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  ChevronRight,
  AlertCircle,
  Gift,
  Trophy,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const TeacherDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock Data
  const stats = [
    {
      label: "Kelas Hari Ini",
      value: "3",
      icon: Calendar,
      color: "bg-teal-100 text-teal-600",
    },
    {
      label: "Total Jam Mengajar",
      value: "4.5h",
      icon: Clock,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      label: "Rata-rata Kehadiran",
      value: "92%",
      icon: Users,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const todayClasses = [
    {
      id: 1,
      name: "English for Kids - Level 1",
      time: "08:00 - 09:30",
      room: "Room A-1",
      status: "Finished",
      students: 8,
    },
    {
      id: 2,
      name: "IELTS Preparation Intensive",
      time: "10:00 - 11:30",
      room: "Room C-2",
      status: "Ongoing",
      students: 12,
    },
    {
      id: 3,
      name: "Teen Conversation Club",
      time: "13:00 - 14:30",
      room: "Online",
      status: "Upcoming",
      students: 15,
    },
  ];

  const pendingTasks = [
    {
      id: 1,
      title: "Jurnal: English for Kids",
      desc: "Pertemuan kemarin, 14:00",
      urgent: true,
    },
    {
      id: 2,
      title: "Input Nilai: Quiz 3",
      desc: "IELTS Prep Class",
      urgent: false,
    },
  ];

  const notifications = [
    {
      id: 1,
      title: "Ulang Tahun Siswa",
      desc: "Rina Hartono (Kids Lvl 1) hari ini!",
      icon: Gift,
      color: "text-pink-500 bg-pink-50",
    },
    {
      id: 2,
      title: "Milestone Dicapai",
      desc: "Budi naik ke Level Intermediate",
      icon: Trophy,
      color: "text-yellow-500 bg-yellow-50",
    },
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-8 pb-10">
      {/* 1. HERO SECTION */}
      <div className="bg-gradient-to-r from-teal-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400 opacity-10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Halo, Mr. Budi! 👋
            </h1>
            <p className="text-teal-100 text-lg font-medium">
              Anda memiliki{" "}
              <span className="font-bold text-white underline decoration-teal-400 underline-offset-4">
                3 kelas
              </span>{" "}
              hari ini. Semangat mengajar!
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 min-w-[160px] text-center shadow-lg">
            <p className="text-xs text-teal-100 uppercase tracking-wider font-semibold mb-1">
              Waktu Sekarang
            </p>
            <p className="text-4xl font-mono font-bold tracking-tight">
              {formatTime(currentTime)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* 2. STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.color}`}
                >
                  <stat.icon size={24} />
                </div>
                <p className="text-gray-500 text-sm font-medium">
                  {stat.label}
                </p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          {/* 3. TODAY'S SCHEDULE */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <Calendar className="mr-2 text-teal-600" size={24} />
                Jadwal Hari Ini
              </h2>
              <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center">
                Lihat Semua <ChevronRight size={16} />
              </button>
            </div>

            <div className="space-y-4">
              {todayClasses.map((cls) => (
                <div
                  key={cls.id}
                  className={`relative p-6 rounded-2xl border transition-all duration-300 group ${
                    cls.status === "Ongoing"
                      ? "bg-white border-teal-500 shadow-lg shadow-teal-100 ring-1 ring-teal-500 scale-[1.01]"
                      : "bg-white border-gray-100 hover:shadow-md hover:border-teal-200 hover:scale-[1.01]"
                  }`}
                >
                  {cls.status === "Ongoing" && (
                    <div className="absolute -top-3 left-6 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md animate-pulse flex items-center">
                      <span className="w-2 h-2 bg-white rounded-full mr-1.5 animate-ping"></span>
                      LIVE CLASS
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider ${
                            cls.status === "Finished"
                              ? "bg-gray-100 text-gray-500"
                              : cls.status === "Ongoing"
                                ? "bg-teal-100 text-teal-700"
                                : "bg-indigo-50 text-indigo-600"
                          }`}
                        >
                          {cls.status}
                        </span>
                        <span className="text-gray-400 text-xs font-medium flex items-center">
                          <Users size={12} className="mr-1" /> {cls.students}{" "}
                          Siswa
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {cls.name}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 gap-4">
                        <span className="flex items-center">
                          <Clock size={14} className="mr-1.5" /> {cls.time}
                        </span>
                        <span className="flex items-center">
                          <MapPin size={14} className="mr-1.5" /> {cls.room}
                        </span>
                      </div>
                    </div>

                    <button
                      className={`px-6 py-3 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center ${
                        cls.status === "Ongoing"
                          ? "bg-teal-600 text-white hover:bg-teal-700 shadow-teal-200 hover:shadow-teal-300"
                          : cls.status === "Finished"
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-teal-600"
                      }`}
                    >
                      {cls.status === "Finished" ? (
                        <>
                          <CheckCircle2 size={16} className="mr-2" /> Selesai
                        </>
                      ) : (
                        <>
                          Mulai Presensi{" "}
                          <ArrowRight size={16} className="ml-2" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar Widgets */}
        <div className="space-y-8">
          {/* 4. PENDING TASKS */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <AlertCircle className="mr-2 text-orange-500" size={20} />
              Tugas Tertunda
            </h3>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-3 bg-orange-50 rounded-xl border border-orange-100 hover:bg-orange-100 transition-colors cursor-pointer group"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-orange-700 transition-colors">
                      {task.title}
                    </h4>
                    {task.urgent && (
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{task.desc}</p>
                </div>
              ))}
              {pendingTasks.length === 0 && (
                <p className="text-sm text-gray-400 italic">
                  Tidak ada tugas tertunda.
                </p>
              )}
            </div>
            <button className="w-full mt-4 text-xs font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wide">
              Lihat Semua Tugas
            </button>
          </div>

          {/* 5. NOTIFICATIONS */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <Gift className="mr-2 text-pink-500" size={20} />
              Notifikasi Siswa
            </h3>
            <div className="space-y-4">
              {notifications.map((notif) => (
                <div key={notif.id} className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-lg flex-shrink-0 ${notif.color}`}
                  >
                    <notif.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">
                      {notif.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                      {notif.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Calendar or Quote could go here */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white text-center">
            <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-2">
              Quote of the Day
            </p>
            <p className="font-serif italic text-lg">
              "Teaching is the one profession that creates all other
              professions."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
