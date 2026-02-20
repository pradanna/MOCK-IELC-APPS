import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {
  Save,
  Clock,
  Calendar,
  User,
  BookOpen,
  Users,
  CheckSquare,
} from "lucide-react";
import attendanceSessionData from "@/data/AttendanceData";
import scheduleData from "@/data/ScheduleData";

const AttendancePage = () => {
  const { scheduleId } = useParams();
  const [students, setStudents] = useState(attendanceSessionData.studentList);
  const [journal, setJournal] = useState(attendanceSessionData.journal);

  const schedule = scheduleData.find((s) => s.id === scheduleId);

  const sessionInfo = schedule
    ? {
        ...attendanceSessionData.sessionInfo,
        className: schedule.className,
        tutorName: schedule.tutorName,
        time: `${schedule.startTime} - ${schedule.endTime}`,
        classId: schedule.classId,
      }
    : attendanceSessionData.sessionInfo;

  const statusOptions = [
    {
      value: "Hadir",
      label: "H",
      color: "text-green-700 border-green-200 bg-green-50 hover:bg-green-100",
      activeColor: "bg-green-600 text-white border-green-600",
    },
    {
      value: "Izin",
      label: "I",
      color:
        "text-yellow-700 border-yellow-200 bg-yellow-50 hover:bg-yellow-100",
      activeColor: "bg-yellow-500 text-white border-yellow-500",
    },
    {
      value: "Sakit",
      label: "S",
      color: "text-blue-700 border-blue-200 bg-blue-50 hover:bg-blue-100",
      activeColor: "bg-blue-500 text-white border-blue-500",
    },
    {
      value: "Alpa",
      label: "A",
      color: "text-red-700 border-red-200 bg-red-50 hover:bg-red-100",
      activeColor: "bg-red-500 text-white border-red-500",
    },
  ];

  const handleStatusChange = (studentId, status) => {
    setStudents((prev) =>
      prev.map((s) => (s.studentId === studentId ? { ...s, status } : s)),
    );
  };

  const handleNoteChange = (studentId, notes) => {
    setStudents((prev) =>
      prev.map((s) => (s.studentId === studentId ? { ...s, notes } : s)),
    );
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, status: "Hadir" })));
  };

  const handleJournalChange = (e) => {
    const { name, value } = e.target;
    setJournal((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  {sessionInfo.className}
                </h1>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                  Session {sessionInfo.sessionNumber} of{" "}
                  {sessionInfo.totalSessions}
                </span>
              </div>
              <div className="flex items-center text-gray-500 text-sm gap-4">
                <div className="flex items-center gap-1">
                  <User size={16} />
                  <span>{sessionInfo.tutorName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen size={16} />
                  <span>Class ID: {sessionInfo.classId}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1 text-right">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <Calendar size={18} className="text-gray-400" />
                {new Date(sessionInfo.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock size={16} className="text-gray-400" />
                {sessionInfo.time}
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Users size={20} className="text-blue-600" />
              Student Attendance
            </h2>
            <button
              onClick={markAllPresent}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm"
            >
              <CheckSquare size={16} />
              Mark All Present
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="px-6 py-4 font-semibold">Student Name</th>
                  <th className="px-6 py-4 font-semibold text-center">
                    Status
                  </th>
                  <th className="px-6 py-4 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student) => (
                  <tr
                    key={student.studentId}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {student.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        {student.studentId}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        {statusOptions.map((option) => (
                          <button
                            key={option.value}
                            onClick={() =>
                              handleStatusChange(
                                student.studentId,
                                option.value,
                              )
                            }
                            className={`
                              w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border transition-all
                              ${student.status === option.value ? option.activeColor : option.color}
                            `}
                            title={option.value}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="text"
                        placeholder="Add note..."
                        value={student.notes}
                        onChange={(e) =>
                          handleNoteChange(student.studentId, e.target.value)
                        }
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Teaching Journal Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
            <BookOpen size={20} className="text-blue-600" />
            Teaching Journal
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Materi yang Diajarkan <span className="text-red-500">*</span>
              </label>
              <textarea
                name="material"
                value={journal.material}
                onChange={handleJournalChange}
                placeholder="e.g., Unit 4: Past Tense, Vocabulary about Travel..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Pekerjaan Rumah (PR)
              </label>
              <textarea
                name="homework"
                value={journal.homework}
                onChange={handleJournalChange}
                placeholder="e.g., Workbook page 45, Exercise 1-3..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Catatan Kelas (Optional)
              </label>
              <textarea
                name="classNotes"
                value={journal.classNotes}
                onChange={handleJournalChange}
                placeholder="Any specific observations about the class dynamic or issues..."
                rows={2}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end pt-4 pb-10">
          <button className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5">
            <Save size={20} />
            Simpan & Kirim Laporan
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
