import React, { useState, useMemo } from "react";
import scheduleData from "@/data/ScheduleData";
import ScheduleActionModal from "./ScheduleActionModal";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Generate time slots from 08:00 to 21:00 (30 min intervals)
// 08:00 is index 0 for calculation, but grid rows start at 2 (1 is header)
const startHour = 8;
const endHour = 21;
const totalSlots = (endHour - startHour) * 2; // 26 slots

const SchedulePage = () => {
  const [view, setView] = useState("Weekly");
  const [selectedTutor, setSelectedTutor] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentDate] = useState(new Date());

  // Extract unique tutors for filter
  const tutors = useMemo(() => {
    const unique = new Set(scheduleData.map((s) => s.tutorName));
    return ["All", ...Array.from(unique)];
  }, []);

  // Filter data based on selection
  const filteredSchedule = useMemo(() => {
    return scheduleData.filter((item) => {
      if (selectedTutor !== "All" && item.tutorName !== selectedTutor)
        return false;
      return true;
    });
  }, [selectedTutor]);

  // Helper to calculate grid position
  const getGridPosition = (day, startTime, endTime) => {
    const dayIndex = days.indexOf(day);
    if (dayIndex === -1) return {};

    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);

    // Calculate row start
    // (Hour - StartHour) * 2 + (Minute / 30) + 2 (1 for header row, +1 for 1-based index)
    const rowStart = (startH - startHour) * 2 + startM / 30 + 2;

    // Calculate span
    const durationMins = endH * 60 + endM - (startH * 60 + startM);
    const span = durationMins / 30;

    return {
      gridColumnStart: dayIndex + 2, // +1 for time column, +1 for 1-based
      gridRowStart: rowStart,
      gridRowEnd: `span ${span}`,
    };
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 p-6 font-sans">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        {/* Month/Year Navigation */}
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600">
            &lt;
          </button>
          <h2 className="text-2xl font-bold text-gray-800">
            {currentDate.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </h2>
          <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600">
            &gt;
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex bg-gray-200 rounded-lg p-1">
          {["Daily", "Weekly", "Monthly"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                view === v
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Filter by Tutor */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-600">Tutor:</label>
          <select
            value={selectedTutor}
            onChange={(e) => setSelectedTutor(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {tutors.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content: Weekly Grid */}
      <div className="flex-1 overflow-auto bg-white rounded-xl shadow-sm border border-gray-200 relative">
        <div className="grid grid-cols-[80px_repeat(7,1fr)] grid-rows-[3rem_repeat(26,3rem)] min-w-[1000px]">
          {/* Header Row: Corner */}
          <div className="sticky top-0 z-30 bg-gray-50 border-b border-gray-200 border-r h-12"></div>

          {/* Header Row: Days */}
          {days.map((day) => (
            <div
              key={day}
              className="sticky top-0 z-20 bg-gray-50 border-b border-gray-200 h-12 flex items-center justify-center font-semibold text-gray-700"
            >
              {day}
            </div>
          ))}

          {/* Time Slots Column */}
          <div className="row-start-2 row-span-full col-start-1 border-r border-gray-100 bg-gray-50">
            {Array.from({ length: totalSlots }).map((_, i) => {
              // Show label only for full hours
              const isFullHour = i % 2 === 0;
              const hour = startHour + Math.floor(i / 2);
              const timeLabel = `${String(hour).padStart(2, "0")}:00`;

              return (
                <div key={i} className="h-12 border-b border-gray-100 relative">
                  {isFullHour && (
                    <span className="absolute -top-3 right-2 text-xs text-gray-400 font-medium bg-gray-50 px-1">
                      {timeLabel}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Day Columns Background Grid */}
          {days.map((day, dayIdx) => (
            <div
              key={`bg-${day}`}
              className="row-start-2 row-span-full border-r border-gray-100 relative"
              style={{ gridColumnStart: dayIdx + 2 }}
            >
              {Array.from({ length: totalSlots }).map((_, i) => (
                <div key={i} className="h-12 border-b border-gray-100"></div>
              ))}
            </div>
          ))}

          {/* Events Overlay */}
          {filteredSchedule.map((event) => {
            const style = getGridPosition(
              event.day,
              event.startTime,
              event.endTime,
            );
            if (!style.gridColumnStart) return null;

            return (
              <div
                key={event.id}
                style={{
                  ...style,
                  borderLeftColor: event.color,
                }}
                className={`
                  m-1 p-2 rounded-md border-l-4 bg-blue-50/90 hover:bg-blue-100 
                  cursor-move transition-all shadow-sm text-xs flex flex-col justify-between overflow-hidden z-10
                  ${event.isConflict ? "ring-2 ring-red-500 animate-pulse" : ""}
                `}
                onClick={() => setSelectedEvent(event)}
              >
                <div>
                  <div className="font-bold text-gray-800 truncate">
                    {event.className}
                  </div>
                  <div className="text-gray-600 truncate">
                    {event.tutorName}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-gray-500 font-mono">
                    {event.startTime} - {event.endTime}
                  </span>
                  {event.isConflict && (
                    <span className="bg-red-100 text-red-600 px-1 rounded text-[10px] font-bold border border-red-200">
                      ⚠️ Conflict
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Info Modal */}
      <ScheduleActionModal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        eventData={selectedEvent}
      />
    </div>
  );
};

export default SchedulePage;
