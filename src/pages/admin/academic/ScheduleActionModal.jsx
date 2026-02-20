import React from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";

const DetailItem = ({ emoji, label, value }) => (
  <div className="flex items-center text-sm">
    <span className="w-6 text-center">{emoji}</span>
    <span className="text-gray-500 mr-2">{label}:</span>
    <span className="font-medium text-gray-800">{value}</span>
  </div>
);

const ScheduleActionModal = ({ isOpen, onClose, eventData }) => {
  const navigate = useNavigate();

  if (!isOpen || !eventData) {
    return null;
  }

  // Mock data for details not present in eventData
  const studentCount = Math.floor(Math.random() * 10) + 2;
  const room = eventData.className.includes("IELTS") ? "Room B-2" : "Online";

  const handleStartAttendance = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/academic/attendance/`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-sm transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              {eventData.className}
            </h3>
            <p className="text-sm text-gray-500">{eventData.level}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="space-y-3">
            <DetailItem emoji="👨‍🏫" label="Tutor" value={eventData.tutorName} />
            <DetailItem
              emoji="👥"
              label="Students"
              value={`${studentCount} enrolled`}
            />
            <DetailItem emoji="📍" label="Room" value={room} />
            <DetailItem emoji="⚡" label="Status" value="Scheduled" />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-gray-50/70 border-t border-gray-100 rounded-b-xl space-y-2">
          <Button
            variant="primary"
            className="w-full justify-center"
            onClick={handleStartAttendance}
          >
            Mulai Absensi
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="w-full justify-center">
              Reschedule
            </Button>
            <button className="w-full text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg py-2 transition-colors">
              Cancel Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleActionModal;
