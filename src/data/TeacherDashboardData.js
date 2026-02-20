export const TeacherDashboardData = {
  // 1. Quick Stats for the top of the dashboard
  quickStats: {
    totalClassesThisWeek: 12,
    totalStudents: 45,
    averageAttendanceRate: "92%",
  },

  // 2. Schedule for the current day
  todayClasses: [
    {
      id: "class-01",
      className: "Conversation Class",
      level: "Intermediate",
      time: "10:00 - 11:30",
      room: "Online",
      status: "Finished",
      studentCount: 6,
    },
    {
      id: "class-02",
      className: "TOEFL Prep",
      level: "Advanced",
      time: "14:00 - 15:30",
      room: "Room C-2",
      status: "In Progress",
      studentCount: 4,
    },
    {
      id: "class-03",
      className: "General English - Adv 1",
      level: "Advanced",
      time: "19:00 - 20:30",
      room: "Online",
      status: "Upcoming",
      studentCount: 8,
    },
  ],

  // 3. Action items or reminders
  pendingAttendance: [
    {
      id: "pending-01",
      className: "IELTS Foundation",
      date: "Yesterday, 19:00",
      studentCount: 6,
    },
  ],

  // 4. Social/Community engagement items
  studentAnniversaries: [
    {
      id: "anniv-01",
      studentName: "Rina Hartono",
      avatar: "https://i.pravatar.cc/150?u=stu-004",
      type: "Birthday",
      detail: "Turns 18 today! Don't forget to wish her a happy birthday.",
    },
    {
      id: "anniv-02",
      studentName: "Budi Darmawan",
      avatar: "https://i.pravatar.cc/150?u=stu-001",
      type: "Milestone",
      detail: "Just completed the General English - Advanced 1 level.",
    },
  ],
};
