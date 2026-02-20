import React, { useState, useEffect } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  FileText,
} from "lucide-react";

const MOCK_EXAM = {
  title: "Mid-Term English Exam: Level Intermediate",
  duration: 60 * 60, // 60 minutes in seconds
  totalQuestions: 20,
  questions: Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    text: `Question number ${i + 1}: What is the correct form of the verb in this sentence? "She _____ to the store yesterday."`,
    options: [
      { id: "a", text: "go" },
      { id: "b", text: "went" },
      { id: "c", text: "gone" },
      { id: "d", text: "going" },
    ],
  })),
};

const StudentExamDemo = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(MOCK_EXAM.duration);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Auto-submit logic could go here
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Navigation Handlers
  const handleNext = () => {
    if (currentQuestionIndex < MOCK_EXAM.totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleAnswer = (optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [MOCK_EXAM.questions[currentQuestionIndex].id]: optionId,
    }));
  };

  const handleJumpToQuestion = (index) => {
    setCurrentQuestionIndex(index);
    setIsSidebarOpen(false); // Close sidebar on mobile after selection
  };

  // Calculate Progress
  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / MOCK_EXAM.totalQuestions) * 100;

  const currentQuestion = MOCK_EXAM.questions[currentQuestionIndex];

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans text-gray-800 overflow-hidden">
      {/* --- 1. EXAM HEADER --- */}
      <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-4 md:px-6 z-20 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <FileText size={20} />
          </div>
          <div>
            <h1 className="text-sm md:text-base font-bold text-gray-800 truncate max-w-[200px] md:max-w-md">
              {MOCK_EXAM.title}
            </h1>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="font-medium text-indigo-600">
                Soal {currentQuestionIndex + 1}
              </span>
              <span>dari {MOCK_EXAM.totalQuestions}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Timer */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-mono font-bold text-lg ${timeLeft < 300 ? "bg-red-100 text-red-600 animate-pulse" : "bg-gray-100 text-gray-700"}`}
          >
            <Clock size={18} />
            {formatTime(timeLeft)}
          </div>

          {/* Mobile Sidebar Toggle */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Progress Bar (Thin line below header) */}
      <div className="w-full bg-gray-200 h-1 flex-shrink-0">
        <div
          className="bg-indigo-600 h-1 transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* --- 2. MAIN QUESTION AREA --- */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24">
          <div className="max-w-3xl mx-auto">
            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 mb-6">
              <div className="mb-6">
                <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  Question {currentQuestionIndex + 1}
                </span>
                <h2 className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed">
                  {currentQuestion.text}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswer(option.id)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group ${
                        isSelected
                          ? "border-indigo-600 bg-indigo-50 shadow-sm"
                          : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-4 transition-colors ${
                          isSelected
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-100 text-gray-500 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                        }`}
                      >
                        {option.id.toUpperCase()}
                      </div>
                      <span
                        className={`text-base ${isSelected ? "font-semibold text-indigo-900" : "text-gray-700"}`}
                      >
                        {option.text}
                      </span>
                      {isSelected && (
                        <CheckCircle
                          className="ml-auto text-indigo-600"
                          size={20}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className={`flex items-center px-6 py-3 rounded-xl font-bold transition-colors ${
                  currentQuestionIndex === 0
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-gray-600 hover:bg-white hover:shadow-sm bg-gray-100"
                }`}
              >
                <ChevronLeft size={20} className="mr-2" />
                Previous
              </button>

              {currentQuestionIndex === MOCK_EXAM.totalQuestions - 1 ? (
                <button
                  onClick={() => setShowFinishModal(true)}
                  className="flex items-center px-8 py-3 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200 transition-all transform hover:scale-105"
                >
                  Selesai Ujian
                  <CheckCircle size={20} className="ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center px-8 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all transform hover:scale-105"
                >
                  Next Question
                  <ChevronRight size={20} className="ml-2" />
                </button>
              )}
            </div>
          </div>
        </main>

        {/* --- 3. SIDEBAR (QUESTION GRID) --- */}
        <aside
          className={`fixed inset-y-0 right-0 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-30 flex flex-col md:relative md:transform-none md:w-72 md:shadow-none md:border-l md:border-gray-200 ${
            isSidebarOpen
              ? "translate-x-0"
              : "translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Question Map</h3>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-5 gap-3">
              {MOCK_EXAM.questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = currentQuestionIndex === idx;

                return (
                  <button
                    key={q.id}
                    onClick={() => handleJumpToQuestion(idx)}
                    className={`aspect-square rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                      isCurrent
                        ? "ring-2 ring-indigo-600 ring-offset-2 bg-white text-indigo-600 border-2 border-indigo-600"
                        : isAnswered
                          ? "bg-green-500 text-white shadow-sm hover:bg-green-600"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-4 h-4 rounded bg-green-500 mr-3"></div>
                <span>Sudah Dijawab ({answeredCount})</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-4 h-4 rounded bg-gray-100 mr-3"></div>
                <span>
                  Belum Dijawab ({MOCK_EXAM.totalQuestions - answeredCount})
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <div className="w-4 h-4 rounded border-2 border-indigo-600 mr-3"></div>
                <span>Sedang Dikerjakan</span>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <button
              onClick={() => setShowFinishModal(true)}
              className="w-full py-3 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200 transition-all"
            >
              Submit Exam
            </button>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
      </div>

      {/* --- 4. FINISH MODAL --- */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Selesaikan Ujian?
              </h3>
              <p className="text-gray-500">
                Anda telah menjawab{" "}
                <span className="font-bold text-gray-800">{answeredCount}</span>{" "}
                dari{" "}
                <span className="font-bold text-gray-800">
                  {MOCK_EXAM.totalQuestions}
                </span>{" "}
                soal.
                {answeredCount < MOCK_EXAM.totalQuestions && (
                  <span className="block mt-1 text-red-500 font-medium">
                    Masih ada soal yang belum dijawab!
                  </span>
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowFinishModal(false)}
                className="flex-1 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Kembali
              </button>
              <button
                onClick={() => {
                  alert("Exam Submitted!"); // Replace with actual submit logic
                  setShowFinishModal(false);
                }}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200 transition-colors"
              >
                Ya, Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentExamDemo;
