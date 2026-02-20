import React from "react";
import {
  X,
  Users,
  Calendar,
  Clock,
  User,
  Move,
  GraduationCap,
  Check,
  AlertCircle,
  PlusCircle,
} from "lucide-react";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

// Mock data for students in this class
const MOCK_STUDENTS_IN_CLASS = [
  {
    id: "stu-002",
    name: "Siti Aminah",
    avatar: "https://i.pravatar.cc/150?u=stu-002",
    lastAttendance: "Hadir",
    status: "Active",
  },
  {
    id: "stu-006",
    name: "Ahmad Fauzi",
    avatar: "https://i.pravatar.cc/150?u=stu-006",
    lastAttendance: "Sakit",
    status: "Active",
  },
  {
    id: "stu-004",
    name: "Rina Hartono",
    avatar: "https://i.pravatar.cc/150?u=stu-004",
    lastAttendance: "Hadir",
    status: "New",
  },
  {
    id: "stu-005",
    name: "David Lee",
    avatar: "https://i.pravatar.cc/150?u=stu-005",
    lastAttendance: "Hadir",
    status: "Ending",
  },
];

// Mock session history
const MOCK_SESSION_HISTORY = [
  { date: "2026-03-10", status: "Held" },
  { date: "2026-03-12", status: "Held" },
  { date: "2026-03-17", status: "Cancelled" },
  { date: "2026-03-19", status: "Held" },
  { date: "2026-03-24", status: "Upcoming" },
];

const ClassDetailModal = ({ isOpen, onClose, classData }) => {
  if (!isOpen || !classData) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Detail Kelas: {classData.name}
            </h2>
            <p className="text-sm text-gray-500">
              Tutor: {classData.tutorName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full self-start"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-gray-50/50">
          {/* Left Column: Schedule & History */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-4 rounded-lg border">
              <h3 className="font-semibold text-gray-700 mb-3">
                Jadwal & Sesi
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-gray-400" />
                  <span>{classData.days.join(", ")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-gray-400" />
                  <span>{classData.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={16} className="text-gray-400" />
                  <span>
                    {classData.studentCount} / {classData.capacity} Siswa
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-gray-700">Riwayat Sesi</h3>
                <Button variant="outline" size="sm" icon={PlusCircle}>
                  Atur Libur
                </Button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {MOCK_SESSION_HISTORY.map((session, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-sm p-2 rounded-md bg-gray-50"
                  >
                    {session.status === "Held" && (
                      <Check size={16} className="text-green-500" />
                    )}
                    {session.status === "Cancelled" && (
                      <X size={16} className="text-red-500" />
                    )}
                    {session.status === "Upcoming" && (
                      <Clock size={16} className="text-blue-500" />
                    )}
                    <span className="font-medium text-gray-700">
                      {session.date}
                    </span>
                    <span className="ml-auto text-xs text-gray-500">
                      {session.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Student Table */}
          <div className="lg:col-span-2 bg-white p-4 rounded-lg border">
            <h3 className="font-semibold text-gray-700 mb-3">Daftar Siswa</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-100">
                  <tr>
                    <th className="px-4 py-3">Nama Siswa</th>
                    <th className="px-4 py-3">Kehadiran Terakhir</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_STUDENTS_IN_CLASS.map((student) => (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium flex items-center gap-3">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-8 h-8 rounded-full"
                        />
                        {student.name}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${student.lastAttendance === "Hadir" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                        >
                          {student.lastAttendance}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          type={
                            student.status === "New"
                              ? "info"
                              : student.status === "Ending"
                                ? "warning"
                                : "default"
                          }
                        >
                          {student.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            title="Pindah Kelas"
                          >
                            <Move size={16} />
                          </Button>
                          <Button
                            variant="success"
                            size="icon"
                            title="Luluskan Siswa"
                          >
                            <GraduationCap size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDetailModal;
