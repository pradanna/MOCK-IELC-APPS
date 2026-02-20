import React, { useState, useEffect } from "react";
import {
  Clock,
  Play,
  Pause,
  Volume2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Button from "@/components/ui/Button";

// Mock data for the exam questions
const mockQuestions = [
  {
    id: 1,
    type: "grammar",
    text: "Complete the sentence: I ___ to the market yesterday.",
    options: ["Go", "Went", "Gone", "Going"],
  },
  {
    id: 2,
    type: "listening",
    text: "Listen to the conversation and choose the main topic.",
    options: [
      "Booking a flight",
      "Ordering food",
      "Asking for directions",
      "Planning a vacation",
    ],
  },
  {
    id: 3,
    type: "reading",
    text: "Read the passage and identify the author's primary purpose.",
    image: "https://via.placeholder.com/400x200.png?text=Reading+Passage+Image",
    options: ["To inform", "To persuade", "To entertain", "To inquire"],
  },
];

const StudentExamDemo = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(59 * 60 + 30); // 59:30
  const [selectedOption, setSelectedOption] = useState(null);

  // Countdown Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / mockQuestions.length) * 100;

  const handleNext = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null); // Reset selection for next question
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedOption(null); // Reset selection for prev question
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="relative w-full max-w-md h-[90vh] max-h-[800px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
        {/* --- 1. TOP BAR (STICKY) --- */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-sm z-10 p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-primary">General English Test</span>
            <div className="flex items-center gap-2 text-sm font-medium text-red-500">
              <Clock size={16} />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* --- 2. QUESTION CARD AREA --- */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <p className="text-sm font-semibold text-gray-500">
            Question {currentQuestionIndex + 1} of {mockQuestions.length}
          </p>
          <h2 className="text-lg font-medium text-gray-800">
            {currentQuestion.text}
          </h2>

          {/* Optional Image Placeholder */}
          {currentQuestion.image && (
            <img
              src={currentQuestion.image}
              alt="Question context"
              className="rounded-lg w-full object-cover"
            />
          )}

          {/* Optional Audio Player Placeholder */}
          {currentQuestion.type === "listening" && (
            <div className="bg-gray-100 border border-gray-200 rounded-lg p-4 flex items-center gap-4">
              <Button variant="primary" className="p-3 h-auto rounded-full">
                <Play size={18} />
              </Button>
              <div className="flex-1 h-1 bg-gray-300 rounded-full">
                <div className="w-1/4 h-1 bg-primary rounded-full"></div>
              </div>
              <Volume2 size={20} className="text-gray-500" />
            </div>
          )}

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedOption === option
                    ? "border-primary bg-primary-light/20 ring-2 ring-primary"
                    : "border-gray-300 bg-white hover:border-gray-400"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => setSelectedOption(option)}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                />
                <span className="ml-3 text-sm font-medium text-gray-700">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* --- 3. BOTTOM BAR (STICKY) --- */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex items-center justify-between">
          <Button
            variant="outline"
            icon={ChevronLeft}
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={currentQuestionIndex === mockQuestions.length - 1}
          >
            <span className="mr-2">Next</span>
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentExamDemo;
