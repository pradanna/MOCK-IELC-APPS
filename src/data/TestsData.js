// src/data/TestsData.js

/**
 * Defines the available test packages that can be assigned to leads/students.
 */
export const TestPackagesData = [
  {
    id: "pkg-kids-01",
    name: "Kids Starter A",
    category: "Kids",
    description: "Visual-based questions for young learners.",
    duration: 30, // in minutes
    questionCount: 20,
    passingGrade: 70, // out of 100
  },
  {
    id: "pkg-adult-ge-01",
    name: "General English Placement",
    category: "Adult",
    description: "Assesses grammar, vocabulary, and reading skills.",
    duration: 60, // in minutes
    questionCount: 50,
    passingGrade: 70, // out of 100
  },
  {
    id: "pkg-toefl-pred-01",
    name: "TOEFL Prediction",
    category: "TOEFL",
    description: "Full-length test covering Listening, Structure, and Reading.",
    duration: 120, // in minutes
    questionCount: 140,
    passingGrade: 550, // out of 677
  },
];

/**
 * Mock data representing the results of completed placement tests.
 */
export const TestResultsData = [
  {
    id: "res-001",
    studentName: "Budi Santoso", // Linked from LeadsData
    packageId: "pkg-adult-ge-01",
    packageName: "General English Placement",
    score: 85,
    levelRecommendation: "Upper-Intermediate 1",
    durationTaken: "55 mins",
    status: "Graded",
    date: "2024-05-20",
  },
  {
    id: "res-002",
    studentName: "Siti Aminah", // Linked from LeadsData
    packageId: "pkg-adult-ge-01",
    packageName: "General English Placement",
    score: 62,
    levelRecommendation: "Pre-Intermediate 2",
    durationTaken: "48 mins",
    status: "Graded",
    date: "2024-05-19",
  },
  {
    id: "res-003",
    studentName: "Michael Chen",
    packageId: "pkg-toefl-pred-01",
    packageName: "TOEFL Prediction",
    score: 580,
    levelRecommendation: "Advanced TOEFL Prep",
    durationTaken: "115 mins",
    status: "Graded",
    date: "2024-05-18",
  },
  {
    id: "res-004",
    studentName: "Rina Hartono",
    packageId: "pkg-kids-01",
    packageName: "Kids Starter A",
    score: 95,
    levelRecommendation: "Kids Level 2",
    durationTaken: "25 mins",
    status: "Graded",
    date: "2024-05-17",
  },
  {
    id: "res-005",
    studentName: "David Lee",
    packageId: "pkg-toefl-pred-01",
    packageName: "TOEFL Prediction",
    score: 480,
    levelRecommendation: "Intermediate TOEFL Prep",
    durationTaken: "120 mins",
    status: "Graded",
    date: "2024-05-16",
  },
  {
    id: "res-006",
    studentName: "Ahmad Fauzi", // Linked from LeadsData
    packageId: "pkg-adult-ge-01",
    packageName: "General English Placement",
    score: 45,
    levelRecommendation: "Beginner 2",
    durationTaken: "50 mins",
    status: "Graded",
    date: "2024-05-15",
  },
  {
    id: "res-007",
    studentName: "Putri Wulandari",
    packageId: "pkg-adult-ge-01",
    packageName: "General English Placement",
    score: 78,
    levelRecommendation: "Intermediate 3",
    durationTaken: "58 mins",
    status: "Graded",
    date: "2024-05-14",
  },
  {
    id: "res-008",
    studentName: "Kevin Wijaya",
    packageId: "pkg-toefl-pred-01",
    packageName: "TOEFL Prediction",
    score: null,
    levelRecommendation: null,
    durationTaken: "10 mins (incomplete)",
    status: "Pending Review",
    date: "2024-05-21",
  },
  {
    id: "res-009",
    studentName: "Lina Marlina",
    packageId: "pkg-kids-01",
    packageName: "Kids Starter A",
    score: 65,
    levelRecommendation: "Kids Level 1",
    durationTaken: "30 mins",
    status: "Graded",
    date: "2024-05-12",
  },
  {
    id: "res-010",
    studentName: "Eko Prasetyo",
    packageId: "pkg-adult-ge-01",
    packageName: "General English Placement",
    score: 92,
    levelRecommendation: "Advanced 1",
    durationTaken: "45 mins",
    status: "Graded",
    date: "2024-05-11",
  },
];
