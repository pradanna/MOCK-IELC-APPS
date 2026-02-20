import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import Button from "../components/ui/Button";

// Constants for select options to keep it clean and maintainable
const SOURCE_OPTIONS = [
  "Instagram Ads",
  "Facebook",
  "Referral",
  "Walk-in",
  "Website",
];
const PROGRAM_OPTIONS = [
  "General English",
  "TOEFL Prep",
  "IELTS",
  "Conversation",
  "Business English",
];
const AGE_OPTIONS = ["SD", "SMP", "SMA", "Mahasiswa", "Umum"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
const ADMIN_OPTIONS = ["Admin Nia", "Admin Nunik", "Admin Nadia"];

const initialState = {
  name: "",
  parentName: "",
  age: AGE_OPTIONS[4], // Default to 'Umum'
  phone: "",
  email: "",
  source: SOURCE_OPTIONS[0],
  programInterest: PROGRAM_OPTIONS[0],
  priority: "Medium", // Default priority
  assignedAdmin: ADMIN_OPTIONS[2], // Default to unassigned
  notes: "",
};

const LeadFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState(initialState);

  // Effect to handle form state based on open/close and initialData
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({ ...initialState, ...initialData });
      } else {
        setFormData(initialState);
      }
    } else {
      // Optional: Reset after a delay to allow for closing animation
      const timer = setTimeout(() => setFormData(initialState), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Specific handler for priority buttons
  const handlePriorityChange = (value) => {
    setFormData((prevData) => ({
      ...prevData,
      priority: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData, initialData ? initialData.id : null);
    onClose(); // Close modal after submission
  };

  if (!isOpen) {
    return null;
  }

  return (
    // --- OVERLAY ---
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      {/* --- MODAL PANEL --- */}
      <div
        className={`bg-white rounded-xl shadow-2xl w-full max-w-3xl transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        {/* --- MODAL HEADER --- */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            {initialData ? "Edit Lead" : "Tambah Lead Baru"}
          </h2>
          <Button
            variant="ghost"
            onClick={onClose}
            className="p-2 h-auto -mr-2"
            aria-label="Close modal"
          >
            <X size={20} />
          </Button>
        </div>

        {/* --- FORM --- */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto">
            {/* --- LEFT COLUMN --- */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">
                Identitas & Kontak
              </h3>
              {/* Nama Lengkap */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John Doe"
                />
              </div>

              {/* Nama Orang Tua */}
              <div>
                <label
                  htmlFor="parentName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nama Orang Tua{" "}
                  <span className="text-gray-400">(Opsional)</span>
                </label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Jane Doe"
                />
              </div>

              {/* Usia / Jenjang */}
              <div>
                <label
                  htmlFor="age"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Usia / Jenjang
                </label>
                <select
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  {AGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* No. WhatsApp */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  No. WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="08123456789"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email <span className="text-gray-400">(Opsional)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="john.doe@example.com"
                />
              </div>
            </div>

            {/* --- RIGHT COLUMN --- */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">
                Kualifikasi & Admin
              </h3>
              {/* Sumber Info */}
              <div>
                <label
                  htmlFor="source"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Sumber Info
                </label>
                <select
                  id="source"
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  {SOURCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Minat Program */}
              <div>
                <label
                  htmlFor="programInterest"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Minat Program
                </label>
                <select
                  id="programInterest"
                  name="programInterest"
                  value={formData.programInterest}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  {PROGRAM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Prioritas */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prioritas
                </label>
                <div className="flex items-center gap-2">
                  {PRIORITY_OPTIONS.map((priority) => {
                    const isActive = formData.priority === priority;
                    let activeClass = "bg-primary text-white";
                    if (isActive && priority === "High") {
                      activeClass = "bg-red-500 text-white";
                    } else if (isActive && priority === "Medium") {
                      activeClass = "bg-yellow-500 text-white";
                    } else if (isActive && priority === "Low") {
                      activeClass = "bg-gray-500 text-white";
                    }

                    return (
                      <button
                        key={priority}
                        type="button"
                        onClick={() => handlePriorityChange(priority)}
                        className={`flex-1 px-3 py-2 text-sm rounded-lg border transition-colors ${
                          isActive
                            ? `${activeClass} border-transparent`
                            : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {priority}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Assigned Admin */}
              <div>
                <label
                  htmlFor="assignedAdmin"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Assigned Admin
                </label>
                <select
                  id="assignedAdmin"
                  name="assignedAdmin"
                  value={formData.assignedAdmin}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  {ADMIN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Catatan Tambahan */}
              <div>
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Catatan Tambahan
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Misal: Minta dihubungi setelah jam 5 sore."
                ></textarea>
              </div>
            </div>
          </div>

          {/* --- MODAL FOOTER --- */}
          <div className="flex items-center justify-end p-6 bg-gray-50 border-t border-gray-200 rounded-b-xl gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              {initialData ? "Simpan Perubahan" : "Simpan Lead"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadFormModal;
