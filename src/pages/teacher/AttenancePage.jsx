import React, { useState, useEffect } from "react";
import {
  UserCheck,
  ClipboardList,
  Save,
  CheckCircle,
  Calendar,
  Users,
  BookOpen,
  AlertCircle,
} from "lucide-react";

// --- MOCK DATA ---
const TEACHER_CLASSES = [
  {
    id: 1,
    name: "English for Kids - Level 1",
    totalSessions: 24,
    currentSession: 12,
  },
  {
    id: 2,
    name: "IELTS Preparation Intensive",
    totalSessions: 20,
    currentSession: 18,
  },
  {
    id: 3,
    name: "Teen Conversation Club",
    totalSessions: 12,
    currentSession: 3,
  },
];

const MOCK_STUDENTS = {
  1: [
    { id: 101, name: "Adit Pratama" },
    { id: 102, name: "Budi Santoso" },
    { id: 103, name: "Citra Dewi" },
    { id: 104, name: "Dewi Lestari" },
    { id: 105, name: "Eko Saputra" },
  ],
  2: [
    { id: 201, name: "Fajar Nugraha" },
    { id: 202, name: "Gita Pertiwi" },
    { id: 203, name: "Hadi Wijaya" },
  ],
  3: [
    { id: 301, name: "Indah Sari" },
    { id: 302, name: "Joko Susilo" },
    { id: 303, name: "Kartika Putri" },
    { id: 304, name: "Lukman Hakim" },
  ],
};

const AttendancePage = () => {
  // State
  const [selectedClassId, setSelectedClassId] = useState(TEACHER_CLASSES[0].id);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [journal, setJournal] = useState({
    topic: "",
    homework: "",
    notes: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load students when class changes
  useEffect(() => {
    const classStudents = MOCK_STUDENTS[selectedClassId] || [];
    setStudents(classStudents);

    // Reset attendance
    const initialAttendance = {};
    classStudents.forEach((s) => {
      initialAttendance[s.id] = { status: "", note: "" };
    });
    setAttendance(initialAttendance);

    // Reset journal
    setJournal({ topic: "", homework: "", notes: "" });
  }, [selectedClassId]);

  const currentClass = TEACHER_CLASSES.find(
    (c) => c.id === parseInt(selectedClassId),
  );

  // Handlers
  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }));
  };

  const handleNoteChange = (studentId, note) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], note },
    }));
  };

  const handleMarkAllPresent = () => {
    const newAttendance = { ...attendance };
    students.forEach((s) => {
      newAttendance[s.id] = { ...newAttendance[s.id], status: "Present" };
    });
    setAttendance(newAttendance);
  };

  const handleJournalChange = (field, value) => {
    setJournal((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate
    const unassigned = students.filter((s) => !attendance[s.id]?.status);
    if (unassigned.length > 0) {
      alert(
        `Please mark attendance for all students. (${unassigned.length} remaining)`,
      );
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Present":
        return "bg-green-100 text-green-700 border-green-200";
      case "Sick":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Permission":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Alpha":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-500 border-gray-200";
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-10">
      {/* --- HEADER SECTION --- */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              <UserCheck className="mr-3 text-indigo-600" size={28} />
              Presensi & Jurnal Kelas
            </h1>
            <p className="text-gray-500 mt-1">
              Catat kehadiran siswa dan materi pembelajaran hari ini.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Class Selector */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                Pilih Kelas
              </label>
              <div className="relative">
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-700"
                >
                  {TEACHER_CLASSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <BookOpen
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
              </div>
            </div>

            {/* Date Picker */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                Tanggal
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full sm:w-48 pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-700"
                />
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Session Info Banner */}
        {currentClass && (
          <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                <ClipboardList size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-indigo-900">
                  Sesi Pertemuan
                </p>
                <p className="text-xs text-indigo-700">
                  Pertemuan ke-
                  <span className="font-bold text-lg">
                    {currentClass.currentSession}
                  </span>{" "}
                  dari {currentClass.totalSessions}
                </p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs text-indigo-600 font-medium uppercase tracking-wider">
                Progress Kelas
              </p>
              <div className="w-32 bg-indigo-200 rounded-full h-2 mt-1">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{
                    width: `${(currentClass.currentSession / currentClass.totalSessions) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* --- LEFT COLUMN: ATTENDANCE LIST --- */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="font-bold text-gray-800 flex items-center">
                  <Users className="mr-2 text-gray-500" size={20} />
                  Daftar Siswa ({students.length})
                </h2>
                <button
                  type="button"
                  onClick={handleMarkAllPresent}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Mark All Present
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {students.map((student) => {
                  const status = attendance[student.id]?.status;
                  return (
                    <div
                      key={student.id}
                      className={`p-4 hover:bg-gray-50 transition-colors ${status ? "bg-opacity-40" : ""}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        {/* Student Info */}
                        <div className="flex items-center min-w-[180px]">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mr-3 ${status ? getStatusColor(status) : "bg-gray-100 text-gray-500"}`}
                          >
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800">
                              {student.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              ID: {student.id}
                            </p>
                          </div>
                        </div>

                        {/* Status Selection */}
                        <div className="flex bg-gray-100 p-1 rounded-lg self-start sm:self-center">
                          {["Present", "Sick", "Permission", "Alpha"].map(
                            (opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  handleStatusChange(student.id, opt)
                                }
                                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                                  status === opt
                                    ? "bg-white text-gray-800 shadow-sm ring-1 ring-black/5"
                                    : "text-gray-500 hover:text-gray-700"
                                }`}
                              >
                                {opt === "Present"
                                  ? "Hadir"
                                  : opt === "Sick"
                                    ? "Sakit"
                                    : opt === "Permission"
                                      ? "Izin"
                                      : "Alpha"}
                              </button>
                            ),
                          )}
                        </div>

                        {/* Note Input */}
                        <div className="flex-1 min-w-[150px]">
                          <input
                            type="text"
                            placeholder="Catatan (opsional)..."
                            value={attendance[student.id]?.note || ""}
                            onChange={(e) =>
                              handleNoteChange(student.id, e.target.value)
                            }
                            className="w-full text-sm border-b border-gray-200 focus:border-indigo-500 focus:outline-none py-1 bg-transparent placeholder-gray-400"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}

                {students.length === 0 && (
                  <div className="p-8 text-center text-gray-400">
                    No students found for this class.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: TEACHING JOURNAL --- */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <h2 className="font-bold text-gray-800 mb-4 flex items-center">
                <BookOpen className="mr-2 text-gray-500" size={20} />
                Jurnal Mengajar
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                    Materi Hari Ini <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    placeholder="Jelaskan materi yang diajarkan..."
                    value={journal.topic}
                    onChange={(e) =>
                      handleJournalChange("topic", e.target.value)
                    }
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                    Tugas / PR
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    placeholder="Halaman buku, latihan, dll..."
                    value={journal.homework}
                    onChange={(e) =>
                      handleJournalChange("homework", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                    Catatan Kelas
                  </label>
                  <textarea
                    rows={3}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    placeholder="Perilaku siswa, kendala teknis, dll..."
                    value={journal.notes}
                    onChange={(e) =>
                      handleJournalChange("notes", e.target.value)
                    }
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-white font-bold shadow-lg transition-all transform active:scale-[0**Coding the Core Logic**
 ${
   isLoading
     ? "bg-gray-400 cursor-not-allowed"
     : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-indigo-200"
 }`}
                  >
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Saving...
                      </span>
                    ) : (
                      <>
                        <Save className="mr-2" size={18} />
                        Simpan Presensi & Jurnal
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center animate-in slide-in-from-bottom-5 duration-300 z-50">
          <CheckCircle className="mr-3" size={24} />
          <div>
            <h4 className="font-bold">Berhasil Disimpan!</h4>
            <p className="text-xs text-green-100">
              Data presensi dan jurnal telah disinkronisasi.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendancePage;
