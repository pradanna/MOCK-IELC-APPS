import React from "react";
import {
  Search,
  BookOpen,
  CreditCard,
  BarChart2,
  UserPlus,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

// Options for the dropdown filters
const CLASS_OPTIONS = [
  "Semua Kelas",
  "Class A",
  "Class B",
  "IELTS-1",
  "Kids Fun",
];
const PAYMENT_STATUS_OPTIONS = ["Semua Status", "Paid", "Unpaid", "Overdue"];
const ATTENDANCE_OPTIONS = [
  "Semua Kehadiran",
  "Rendah (<70%)",
  "Normal (>70%)",
];

const AcademicStudentsToolbar = ({
  searchTerm,
  onSearchChange,
  filterClass,
  setFilterClass,
  filterPayment,
  setFilterPayment,
  filterAttendance,
  setFilterAttendance,
  onAddStudent,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      {/* Left Section: Search Input */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto flex-wrap sm:flex-nowrap">
        <div className="relative w-full sm:w-64">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Cari NIS atau nama siswa..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Middle Section: Filter Dropdowns */}
        <Select
          icon={BookOpen}
          value={filterClass}
          onChange={setFilterClass}
          options={CLASS_OPTIONS}
          placeholder="Filter Kelas"
          className="min-w-[160px]"
        />

        <Select
          icon={CreditCard}
          value={filterPayment}
          onChange={setFilterPayment}
          options={PAYMENT_STATUS_OPTIONS}
          placeholder="Filter Status Bayar"
          className="min-w-[160px]"
        />

        <Select
          icon={BarChart2}
          value={filterAttendance}
          onChange={setFilterAttendance}
          options={ATTENDANCE_OPTIONS}
          placeholder="Filter Kehadiran"
          className="min-w-[160px]"
        />
      </div>

      {/* Right Section: Action Button */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <Button variant="primary" icon={UserPlus} onClick={onAddStudent}>
          Registrasi Siswa
        </Button>
      </div>
    </div>
  );
};

export default AcademicStudentsToolbar;
