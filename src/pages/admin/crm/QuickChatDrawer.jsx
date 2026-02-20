import React, { useEffect, useRef } from "react";
import { X, Zap, Send, Badge } from "lucide-react";
import Button from "@/components/ui/Button";

// Mock data for demonstration
const mockMessages = [
  {
    id: 1,
    type: "outgoing",
    text: "Selamat siang, dengan IELC. Apakah benar ini dengan Kak/Bapak/Ibu [Nama Lead]?",
    time: "14:30",
  },
  {
    id: 2,
    type: "incoming",
    text: "Iya, benar. Ada apa ya?",
    time: "14:31",
  },
  {
    id: 3,
    type: "outgoing",
    text: "Kami ingin menginformasikan mengenai program [Minat Program] yang sebelumnya Kakak tanyakan. Apakah sekarang waktu yang tepat untuk berbicara sebentar?",
    time: "14:32",
  },
  {
    id: 4,
    type: "incoming",
    text: "Oh iya, boleh.",
    time: "14:33",
  },
];

const QuickChatDrawer = ({ isOpen, onClose, lead }) => {
  const drawerRef = useRef(null);
  const safeLead = lead || {};

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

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

  return (
    <>
      {/* --- BACKDROP --- */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* --- DRAWER PANEL --- */}
      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-drawer-title"
      >
        {/* --- HEADER --- */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0">
          <div>
            <h3
              id="chat-drawer-title"
              className="font-bold text-lg text-gray-800"
            >
              {safeLead.name || "Chat"}
            </h3>
            <p className="text-sm text-gray-500">
              {safeLead.programInterest || "No Program Selected"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {safeLead.priority && (
              <Badge type={getPriorityBadgeType(safeLead.priority)}>
                {safeLead.priority} Priority
              </Badge>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* --- BODY (CHAT AREA) --- */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {mockMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === "outgoing" ? "justify-end" : "justify-start"}`}
            >
              <div className="max-w-[80%]">
                <div
                  className={`px-4 py-2 rounded-xl ${
                    msg.type === "outgoing"
                      ? "bg-green-100 text-gray-800 rounded-br-none"
                      : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                <p
                  className={`text-xs text-gray-400 mt-1 ${msg.type === "outgoing" ? "text-right" : "text-left"}`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* --- FOOTER (INPUT) --- */}
        <div className="p-4 border-t border-gray-200 bg-white flex-shrink-0">
          <div className="flex items-center gap-2">
            <textarea
              rows="1"
              placeholder="Type a message..."
              className="flex-1 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <Button
              variant="ghost"
              className="p-2 h-auto"
              title="Quick Templates"
            >
              <Zap size={20} />
            </Button>
            <Button
              variant="primary"
              className="p-2 h-auto"
              title="Send Message"
            >
              <Send size={20} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickChatDrawer;
