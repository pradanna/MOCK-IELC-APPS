import React from "react";
import {
  Users,
  Calendar,
  Clock,
  User,
  ClipboardCheck,
  AlertTriangle,
  BookOpen,
  CheckCircle,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ClassesData } from "@/data/ClassesData";

// Helper component for Stat Cards
const StatCard = ({ icon: Icon, title, value, color = "primary" }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
    <div className={`bg-${color}-50 text-${color}-600 p-3 rounded-lg`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const ClassCard = ({ classData }) => {
  const {
    name,
    level,
    tutorName,
    days,
    time,
    totalSessions,
    currentSession,
    capacity,
    studentCount,
    status,
  } = classData;

  // Logic for visual indicators
  const isFull = studentCount >= capacity;
  const isNearlyFull = !isFull && studentCount >= capacity - 2;
  const progress = (currentSession / totalSessions) * 100;

  // Mock conflict detection (based on data structure strategy)
  // In a real app, this would be calculated against other classes
  const hasConflict = name.includes("Conflict");

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full relative overflow-hidden">
      {/* Conflict Badge */}
      {hasConflict && (
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10 flex items-center gap-1">
          <AlertTriangle size={12} />
          Conflict Detected
        </div>
      )}

      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <h3
            className="font-bold text-lg text-gray-800 line-clamp-1"
            title={name}
          >
            {name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <Badge type="default">{level}</Badge>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 space-y-4">
        {/* Tutor & Schedule */}
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <User size={16} className="text-gray-400" />
            <span className="font-medium">{tutorName}</span>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={16} className="text-gray-400" />
            <span>{days.join(", ")}</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock size={16} className="text-gray-400" />
            <span>{time}</span>
          </div>
        </div>

        {/* Session Progress */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Session Progress</span>
            <span className="font-medium text-gray-700">
              {currentSession} / {totalSessions}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Capacity */}
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users size={16} />
            <span>Students</span>
          </div>
          <span
            className={`font-bold text-sm ${isFull ? "text-red-600" : isNearlyFull ? "text-orange-500" : "text-green-600"}`}
          >
            {studentCount} / {capacity}
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-100 grid grid-cols-2 gap-3 bg-gray-50/50">
        <Button
          variant="outline"
          size="sm"
          icon={Users}
          className="w-full justify-center"
        >
          Detail
        </Button>
        <Button
          variant="primary"
          size="sm"
          icon={ClipboardCheck}
          className="w-full justify-center"
        >
          Absensi
        </Button>
      </div>
    </div>
  );
};

const ClassesPage = () => {
  // Stats Logic
  const totalActiveClasses = ClassesData.filter(
    (c) => c.status === "Active",
  ).length;
  const fullClasses = ClassesData.filter(
    (c) => c.studentCount >= c.capacity,
  ).length;
  const activeTutors = new Set(ClassesData.map((c) => c.tutorName)).size;

  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Manajemen Kelas & Jadwal
        </h1>
        <p className="text-sm text-gray-500">
          Pantau jadwal kelas, kapasitas siswa, dan progres sesi belajar.
        </p>
      </div>

      {/* --- TOP STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={BookOpen}
          title="Total Kelas Aktif"
          value={totalActiveClasses}
          color="blue"
        />
        <StatCard
          icon={Users}
          title="Kelas Penuh / Hampir Penuh"
          value={fullClasses}
          color="orange"
        />
        <StatCard
          icon={User}
          title="Tutor Mengajar"
          value={activeTutors}
          color="green"
        />
      </div>

      {/* --- CLASS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ClassesData.map((classItem) => (
          <ClassCard key={classItem.id} classData={classItem} />
        ))}
      </div>
    </div>
  );
};

export default ClassesPage;
