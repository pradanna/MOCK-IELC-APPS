import React from "react";
import {
  Award,
  TrendingUp,
  FileDown,
  BookOpen,
  Star,
  Target,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const StudentGrades = () => {
  // Mock Data
  const summary = {
    averageScore: 88.5,
    totalUnits: 12,
    rank: "Top 10%",
    gpa: 3.8,
  };

  const progressData = [
    { name: "Placement", score: 65 },
    { name: "Unit 1 Quiz", score: 72 },
    { name: "Mid-Term", score: 78 },
    { name: "Unit 3 Quiz", score: 85 },
    { name: "Final Exam", score: 92 },
  ];

  const grades = [
    {
      id: 1,
      subject: "General English - Pre-Int A",
      category: "Speaking",
      score: 85,
      grade: "A",
      comment: "Excellent fluency and pronunciation.",
      status: "Passed",
    },
    {
      id: 2,
      subject: "General English - Pre-Int A",
      category: "Writing",
      score: 78,
      grade: "B+",
      comment: "Good structure, watch out for grammar.",
      status: "Passed",
    },
    {
      id: 3,
      subject: "General English - Pre-Int A",
      category: "Listening",
      score: 92,
      grade: "A",
      comment: "Perfect understanding of details.",
      status: "Passed",
    },
    {
      id: 4,
      subject: "General English - Pre-Int A",
      category: "Reading",
      score: 88,
      grade: "A-",
      comment: "Strong comprehension skills.",
      status: "Passed",
    },
    {
      id: 5,
      subject: "IELTS Foundation",
      category: "Mock Test",
      score: 65, // Normalized for chart if needed, but display can be different
      displayScore: "6.5",
      grade: "B",
      comment: "Good start, needs more practice on Writing Task 2.",
      status: "Passed",
    },
  ];

  // Helper for status badge
  const getStatusColor = (status) => {
    return status === "Passed"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <Award className="mr-3 text-indigo-600" />
            Laporan Nilai & Akademik
          </h1>
          <p className="text-gray-500 mt-1">
            Pantau performa belajar dan hasil ujianmu di sini.
          </p>
        </div>
        <button className="flex items-center px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95">
          <FileDown className="mr-2" size={20} />
          Download Transcript
        </button>
      </div>

      {/* 1. Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* GPA / Average Big Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <div>
            <p className="text-indigo-100 font-medium mb-1">
              Grade Point Average
            </p>
            <h2 className="text-5xl font-bold tracking-tight">{summary.gpa}</h2>
          </div>
          <div className="mt-4 flex items-center text-indigo-100 text-sm">
            <Star className="mr-1" size={16} fill="currentColor" />
            <span>Excellent Performance</span>
          </div>
        </div>

        {/* Average Score */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <TrendingUp size={24} />
            </div>
            <span className="text-gray-500 font-medium">Rata-rata Nilai</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">
            {summary.averageScore}
          </h3>
          <p className="text-green-500 text-sm font-medium mt-1 flex items-center">
            +2.5% <span className="text-gray-400 ml-1">dari semester lalu</span>
          </p>
        </div>

        {/* Total Credits */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <BookOpen size={24} />
            </div>
            <span className="text-gray-500 font-medium">Total Units</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">
            {summary.totalUnits}
          </h3>
          <p className="text-gray-400 text-sm mt-1">Modules Completed</p>
        </div>

        {/* Rank */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
              <Target size={24} />
            </div>
            <span className="text-gray-500 font-medium">Class Rank</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{summary.rank}</h3>
          <p className="text-gray-400 text-sm mt-1">Keep it up!</p>
        </div>
      </div>

      {/* 2. Grade Visualization (Chart) */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">Progress Akademik</h3>
          <p className="text-gray-500 text-sm">
            Grafik perkembangan nilai ujianmu sepanjang periode ini.
          </p>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={progressData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f3f4f6"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#4f46e5"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorScore)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Detailed Grades Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800">Detail Nilai</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Subject / Module</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4">Teacher's Comment</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {grades.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-800 block">
                      {item.subject}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-800">
                    {item.displayScore || item.score}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-bold ${item.grade.startsWith("A") ? "text-green-600" : item.grade.startsWith("B") ? "text-blue-600" : "text-orange-600"}`}
                    >
                      {item.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    "{item.comment}"
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentGrades;
