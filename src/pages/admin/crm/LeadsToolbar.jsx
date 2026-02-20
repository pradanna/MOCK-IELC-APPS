import React from "react";
import {
  Plus,
  Search,
  LayoutList,
  Kanban as KanbanIcon,
  Calendar,
  BookOpen,
  Flag,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

// Options for the dropdowns to keep the component clean
const PERIOD_OPTIONS = ["All Time", "This Month", "Last 7 Days"];
const PROGRAM_OPTIONS = [
  "All Programs",
  "General English",
  "TOEFL Prep",
  "IELTS",
  "Conversation",
  "Business English",
];
const PRIORITY_OPTIONS = ["All Priorities", "High", "Medium", "Low"];

const LeadsToolbar = ({
  searchTerm,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onNewLeadClick,
  filterPeriod,
  setFilterPeriod,
  filterProgram,
  setFilterProgram,
  filterPriority,
  setFilterPriority,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      {/* Left & Middle Section: Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full flex-wrap sm:flex-nowrap">
        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Cari nama lead..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex gap-4">
          <Select
            icon={Calendar}
            value={filterPeriod}
            onChange={setFilterPeriod}
            options={PERIOD_OPTIONS}
            className="min-w-40"
          />

          <Select
            icon={BookOpen}
            value={filterProgram}
            onChange={setFilterProgram}
            options={PROGRAM_OPTIONS}
            className="min-w-40"
          />

          <Select
            icon={Flag}
            value={filterPriority}
            onChange={setFilterPriority}
            options={PRIORITY_OPTIONS}
            className="min-w-40"
          />
        </div>
      </div>

      {/* Right Section: View Toggle & Actions */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        {/* View Mode Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => onViewModeChange("list")}
            className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow text-primary" : "text-gray-500 hover:text-gray-700"}`}
            title="List View"
          >
            <LayoutList size={18} />
          </button>
          <button
            onClick={() => onViewModeChange("board")}
            className={`p-2 rounded-md transition-colors ${viewMode === "board" ? "bg-white shadow text-primary" : "text-gray-500 hover:text-gray-700"}`}
            title="Board View"
          >
            <KanbanIcon size={18} />
          </button>
        </div>

        {/* Action Buttons */}
        <Button
          variant="primary"
          icon={Plus}
          onClick={onNewLeadClick}
          className="text-nowrap"
        >
          New Lead
        </Button>
      </div>
    </div>
  );
};

export default LeadsToolbar;
