import React, { useState } from "react";
import {
  X,
  MessageCircle,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Target,
  FileText,
  Clock,
  CheckCircle,
  User,
  Users,
  ShieldAlert,
} from "lucide-react";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import Card from "../ui/Card";

const LeadDetailDrawer = ({ isOpen, onClose, lead }) => {
  const [activeTab, setActiveTab] = useState("profile");

  // Handle safe access to lead data
  const safeLead = lead || {};

  // Helper for priority badge color
  const getPriorityBadgeType = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
      default:
        return "default";
    }
  };

  const getActivities = () => {
    let activities = [
      {
        text: "Lead Created",
        sub: "System",
        time: safeLead.createdAt,
        icon: Clock,
      },
      // Mock activities for demonstration
      {
        text: "Follow up via WA",
        sub: "Admin Staff (Mock)",
        time: "21 Oct, 14:30",
        icon: MessageCircle,
      },
      {
        text: "Placement Test Link Sent",
        sub: "System (Mock)",
        time: "22 Oct, 09:15",
        icon: FileText,
      },
    ];

    if (safeLead.lastContactedAt) {
      // Prepend last contact as the most recent activity
      activities.unshift({
        text: "Last Contacted",
        sub: `by ${safeLead.assignedAdmin || "Admin"}`,
        time: safeLead.lastContactedAt,
        icon: Phone,
      });
    }
    return activities;
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-visibility duration-300 ${
        isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
    >
      {/* --- OVERLAY --- */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* --- DRAWER PANEL --- */}
      <div
        className={`relative w-full md:w-[480px] bg-white h-full shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* --- HEADER --- */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {safeLead.name || "Lead Details"}
            </h2>
            <div className="mt-1">
              <Badge type={safeLead.status === "New" ? "info" : "default"}>
                {safeLead.status || "Unknown"}
              </Badge>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* --- ACTION BAR --- */}
        <div className="p-4 grid grid-cols-2 gap-3 bg-gray-50 border-b border-gray-100 flex-shrink-0">
          <button className="flex items-center justify-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors shadow-sm">
            <MessageCircle size={18} className="mr-2" />
            Chat WhatsApp
          </button>
          <Button variant="primary" icon={UserCheck}>
            Convert to Student
          </Button>
        </div>

        {/* --- TABS NAVIGATION --- */}
        <div className="flex border-b border-gray-200 flex-shrink-0">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "profile"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Profile & Test
          </button>
          <button
            onClick={() => setActiveTab("activity")}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "activity"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Activity Log
          </button>
        </div>

        {/* --- CONTENT AREA --- */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "profile" ? (
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Phone size={18} className="text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {safeLead.phone || "-"}
                      </p>
                      <p className="text-xs text-gray-500">Mobile</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail size={18} className="text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {safeLead.email || "-"}
                      </p>
                      <p className="text-xs text-gray-500">Email</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin size={18} className="text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Jakarta, Indonesia
                      </p>
                      <p className="text-xs text-gray-500">Location (Mock)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lead Profile */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Lead Profile
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <User size={18} className="text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {safeLead.age ? `${safeLead.age} years old` : "-"}
                      </p>
                      <p className="text-xs text-gray-500">Age</p>
                    </div>
                  </div>
                  {safeLead.age < 17 && safeLead.parentName && (
                    <div className="flex items-start">
                      <Users size={18} className="text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {safeLead.parentName}
                        </p>
                        <p className="text-xs text-gray-500">Parent/Guardian</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start">
                    <ShieldAlert
                      size={18}
                      className="text-gray-400 mt-0.5 mr-3"
                    />
                    <div>
                      <Badge type={getPriorityBadgeType(safeLead.priority)}>
                        {safeLead.priority || "Normal"}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        Priority Level
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Marketing Source */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Marketing Source
                </h3>
                <div className="flex items-center p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <Target className="text-blue-500 mr-3" size={20} />
                  <div>
                    <p className="font-semibold text-blue-900">
                      {safeLead.source || "Direct"}
                    </p>
                    <p className="text-xs text-blue-600">
                      Campaign: Q3 Promo (Mock)
                    </p>
                  </div>
                </div>
              </div>

              {/* Placement Test Result */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Placement Test
                </h3>
                <Card className="bg-gray-50 border-gray-200">
                  {safeLead.testResult ? (
                    <>
                      <div className="flex justify-between items-start">
                        <div className="flex items-center">
                          <FileText className="text-primary mr-2" size={20} />
                          <span className="font-bold text-gray-800">
                            Result
                          </span>
                        </div>
                        {safeLead.testDate && (
                          <span className="text-xs text-gray-500">
                            {safeLead.testDate.split(" ")[0]}
                          </span>
                        )}
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-200 text-center mt-3">
                        <p className="text-xs text-gray-500">
                          Result / Suggested Level
                        </p>
                        <p className="font-bold text-primary text-lg mt-1">
                          {safeLead.testResult}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      <FileText className="mx-auto text-gray-300" size={28} />
                      <p className="mt-2 text-sm">No test result available.</p>
                    </div>
                  )}
                </Card>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Activity Log Timeline */}
              <div className="relative pl-4 border-l-2 border-gray-200 space-y-6">
                {getActivities().map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-0 bg-white border-2 border-gray-200 rounded-full p-1">
                      <item.icon size={12} className="text-gray-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {item.text}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500">
                          {item.sub}
                        </span>
                        <span className="text-xs text-gray-400">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* --- FOOTER INFO --- */}
        <div className="p-4 border-t border-gray-100 text-center text-xs text-gray-400 flex-shrink-0">
          Lead ID: {safeLead.id} • Created: {safeLead.createdAt}
        </div>
      </div>
    </div>
  );
};

export default LeadDetailDrawer;
