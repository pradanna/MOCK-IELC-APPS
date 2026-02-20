import React from "react";
import { X, CheckCircle, XCircle } from "lucide-react";
import Button from "@/components/ui/Button";

// Mock questions for the review
const MOCK_REVIEW_QUESTIONS = [
  {
    id: 1,
    question: "I ___ to school yesterday.",
    studentAnswer: "Went",
    correctAnswer: "Went",
    isCorrect: true,
  },
  {
    id: 2,
    question: "She ___ playing tennis now.",
    studentAnswer: "Is",
    correctAnswer: "Is",
    isCorrect: true,
  },
  {
    id: 3,
    question: "They ___ been to Bali twice.",
    studentAnswer: "Has",
    correctAnswer: "Have",
    isCorrect: false,
  },
  {
    id: 4,
    question: "If I ___ you, I would study harder.",
    studentAnswer: "Was",
    correctAnswer: "Were",
    isCorrect: false,
  },
  {
    id: 5,
    question: "The book ___ by J.K. Rowling.",
    studentAnswer: "Was written",
    correctAnswer: "Was written",
    isCorrect: true,
  },
];

const TestReviewModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  const isPassing = data.score >= 70;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Test Review</h2>
            <p className="text-sm text-gray-500">
              {data.studentName} • {data.packageName}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`px-4 py-2 rounded-lg font-bold text-lg ${isPassing ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
            >
              Score: {data.score}
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {MOCK_REVIEW_QUESTIONS.map((q, index) => (
            <div
              key={q.id}
              className="p-4 border border-gray-100 rounded-lg bg-gray-50/50"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {q.isCorrect ? (
                    <CheckCircle className="text-green-500" size={20} />
                  ) : (
                    <XCircle className="text-red-500" size={20} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800 mb-2">
                    Q{index + 1}. {q.question}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500">Answer:</span>
                    <span
                      className={`font-medium ${q.isCorrect ? "text-green-600" : "text-red-600"}`}
                    >
                      {q.studentAnswer}
                    </span>
                    {!q.isCorrect && (
                      <span className="text-gray-400 ml-2">
                        (Correct: {q.correctAnswer})
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Close Review
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TestReviewModal;
