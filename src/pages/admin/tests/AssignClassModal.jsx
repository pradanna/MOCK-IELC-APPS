import React, { useState } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

const CLASS_SCHEDULE_OPTIONS = [
  "Intermediate A (Mon/Thu 16:00)",
  "Intermediate B (Tue/Fri 19:00)",
  "Weekend Class (Sat 09:00)",
];

const AssignClassModal = ({ isOpen, onClose, data, onConfirm }) => {
  const [selectedSchedule, setSelectedSchedule] = useState(
    CLASS_SCHEDULE_OPTIONS[0],
  );

  if (!isOpen || !data) return null;

  const handleConfirm = () => {
    onConfirm({
      studentId: data.id,
      schedule: selectedSchedule,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Assign Class</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-600 font-medium mb-1">Student</p>
            <p className="text-lg font-bold text-blue-900">
              {data.studentName}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recommended Level
            </label>
            <div className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-600 font-medium">
              {data.levelRecommendation || "N/A"}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Class Schedule
            </label>
            <Select
              value={selectedSchedule}
              onChange={setSelectedSchedule}
              options={CLASS_SCHEDULE_OPTIONS}
              className="w-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirm}>
            Confirm Assignment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssignClassModal;
