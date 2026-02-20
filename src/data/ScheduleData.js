// src/data/ScheduleData.js

/**
 * Defines the hex colors for different programs.
 */
const programColors = {
  GE: "#4285F4", // General English (Blue)
  IELTS: "#EA4335", // IELTS (Red)
  Business: "#34A853", // Business English (Green)
  TOEFL: "#FBBC05", // TOEFL (Orange)
};

/**
 * Mock list of tutors.
 */
const tutors = [
  { id: "T001", name: "Alice Smith" },
  { id: "T002", name: "Bob Johnson" },
  { id: "T003", name: "Charlie Brown" },
];

/**
 * Mock list of classes, including their program affiliation.
 */
const classes = [
  { id: "C101", name: "Grammar Basics", level: "Beginner", program: "GE" },
  {
    id: "C102",
    name: "Speaking Practice",
    level: "Intermediate",
    program: "GE",
  },
  { id: "C103", name: "Writing Workshop", level: "Advanced", program: "GE" },
  {
    id: "C201",
    name: "IELTS Listening",
    level: "Intermediate",
    program: "IELTS",
  },
  { id: "C202", name: "IELTS Speaking", level: "Advanced", program: "IELTS" },
  {
    id: "C301",
    name: "Business Communication",
    level: "Intermediate",
    program: "Business",
  },
  { id: "C401", name: "TOEFL Reading", level: "Advanced", program: "TOEFL" },
];

let scheduleIdCounter = 1;

/**
 * Helper function to generate a single schedule entry.
 * @param {string} day - The day of the week (e.g., "Monday").
 * @param {string} startTime - The start time (e.g., "09:00").
 * @param {string} endTime - The end time (e.g., "10:30").
 * @param {object} classObj - The class object from the `classes` array.
 * @param {object} tutorObj - The tutor object from the `tutors` array.
 * @param {string} status - The status of the schedule ("Scheduled", "Completed", "Canceled").
 * @param {boolean} isConflict - True if there's a conflict, false otherwise.
 * @returns {object} A schedule object.
 */
const generateScheduleEntry = (
  day,
  startTime,
  endTime,
  classObj,
  tutorObj,
  status = "Scheduled",
  isConflict = false,
) => {
  return {
    id: `SCH${String(scheduleIdCounter++).padStart(3, "0")}`,
    classId: classObj.id,
    className: classObj.name,
    level: classObj.level,
    tutorName: tutorObj.name,
    tutorId: tutorObj.id,
    day: day,
    startTime: startTime,
    endTime: endTime,
    color: programColors[classObj.program],
    status: status,
    isConflict: isConflict,
  };
};

/**
 * The main array of mock schedule data.
 */
const scheduleData = [
  // Monday Schedules
  generateScheduleEntry("Monday", "09:00", "10:30", classes[0], tutors[0]), // GE Grammar Basics with Alice
  generateScheduleEntry("Monday", "10:30", "12:00", classes[1], tutors[1]), // GE Speaking with Bob
  generateScheduleEntry("Monday", "13:00", "14:30", classes[3], tutors[0]), // IELTS Listening with Alice
  generateScheduleEntry("Monday", "14:30", "16:00", classes[5], tutors[2]), // Business Comm with Charlie

  // Tuesday Schedules
  generateScheduleEntry("Tuesday", "09:00", "10:30", classes[1], tutors[1]), // GE Speaking with Bob
  generateScheduleEntry("Tuesday", "10:30", "12:00", classes[2], tutors[0]), // GE Writing with Alice
  generateScheduleEntry("Tuesday", "13:00", "14:30", classes[4], tutors[1]), // IELTS Speaking with Bob
  generateScheduleEntry("Tuesday", "14:30", "16:00", classes[0], tutors[2]), // GE Grammar Basics with Charlie

  // Wednesday Schedules
  generateScheduleEntry("Wednesday", "09:00", "10:30", classes[2], tutors[0]), // GE Writing with Alice
  generateScheduleEntry("Wednesday", "10:30", "12:00", classes[3], tutors[2]), // IELTS Listening with Charlie
  generateScheduleEntry("Wednesday", "13:00", "14:30", classes[6], tutors[1]), // TOEFL Reading with Bob
  generateScheduleEntry(
    "Wednesday",
    "14:30",
    "16:00",
    classes[1],
    tutors[0],
    "Completed",
  ), // GE Speaking with Alice (Completed)

  // Thursday Schedules
  generateScheduleEntry("Thursday", "09:00", "10:30", classes[4], tutors[1]), // IELTS Speaking with Bob
  generateScheduleEntry("Thursday", "10:30", "12:00", classes[5], tutors[0]), // Business Comm with Alice
  generateScheduleEntry("Thursday", "13:00", "14:30", classes[0], tutors[2]), // GE Grammar Basics with Charlie
  generateScheduleEntry(
    "Thursday",
    "14:30",
    "16:00",
    classes[2],
    tutors[1],
    "Canceled",
  ), // GE Writing with Bob (Canceled)

  // Friday Schedules
  generateScheduleEntry("Friday", "09:00", "10:30", classes[6], tutors[0]), // TOEFL Reading with Alice
  generateScheduleEntry("Friday", "10:30", "12:00", classes[1], tutors[2]), // GE Speaking with Charlie
  generateScheduleEntry(
    "Friday",
    "13:00",
    "14:30",
    classes[3],
    tutors[1],
    "Scheduled",
    true,
  ), // IELTS Listening with Bob (CONFLICT DEMO)
  generateScheduleEntry("Friday", "14:30", "16:00", classes[0], tutors[0]), // GE Grammar Basics with Alice
];

export default scheduleData;
