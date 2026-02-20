// src/data/AttendanceData.js

/**
 * Mock data for a single class attendance session.
 * This object represents the state of an attendance form before it's filled out.
 */
const attendanceSessionData = {
  sessionInfo: {
    id: "SESS-20260320-C102",
    classId: "C102",
    className: "Speaking Practice",
    tutorName: "Bob Johnson",
    sessionNumber: 8,
    totalSessions: 24,
    date: "2026-03-20",
    time: "10:30 - 12:00",
  },
  studentList: [
    {
      studentId: "stu-001",
      name: "Budi Santoso",
      status: null, // Default status. Possible values: 'Hadir', 'Sakit', 'Izin', 'Alpa'
      notes: "",
    },
    {
      studentId: "stu-002",
      name: "Siti Aminah",
      status: null,
      notes: "",
    },
    {
      studentId: "stu-006",
      name: "Ahmad Fauzi",
      status: null,
      notes: "",
    },
    {
      studentId: "stu-008",
      name: "Kevin Wijaya",
      status: null,
      notes: "",
    },
  ],
  journal: {
    material: "",
    homework: "",
    classNotes: "",
  },
};

export default attendanceSessionData;
