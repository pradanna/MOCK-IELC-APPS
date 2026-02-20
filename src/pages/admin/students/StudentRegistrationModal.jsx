import React, { useState, useEffect } from "react";
import { X, User, Camera } from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

// Mock options for dropdowns
const PROGRAM_OPTIONS = [
  "General English",
  "TOEFL Prep",
  "IELTS",
  "Conversation",
  "Business English",
  "Kids",
];
const LEVEL_OPTIONS = {
  "General English": [
    "Beginner 1",
    "Elementary 2",
    "Intermediate 3",
    "Advanced 1",
  ],
  "TOEFL Prep": ["Intermediate TOEFL", "Advanced TOEFL"],
  IELTS: ["IELTS Foundation", "IELTS Advanced"],
  Kids: ["Kids Starter", "Kids Level 1", "Kids Level 2"],
  Conversation: ["Intermediate", "Advanced"],
  "Business English": ["Intermediate", "Advanced"],
};

const StudentRegistrationModal = ({ isOpen, onClose, initialData }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (isOpen) {
      // If converting from a lead, pre-fill the form
      if (initialData) {
        setFormData({
          fullName: initialData.name || "",
          emergencyPhone: initialData.phone || "",
          program: initialData.programInterest || PROGRAM_OPTIONS[0],
          fatherName: initialData.parentName || "",
          nickname: "",
          gender: "Laki-laki",
          birthDate: "",
          address: "",
          motherName: "",
          studentId: `ST-2024-${String(Math.floor(Math.random() * 900) + 100).padStart(3, "0")}`,
          level: "",
          startDate: new Date().toISOString().split("T")[0],
        });
      } else {
        // Reset form for a completely new registration
        setFormData({
          fullName: "",
          nickname: "",
          gender: "Laki-laki",
          birthDate: "",
          address: "",
          fatherName: "",
          motherName: "",
          emergencyPhone: "",
          studentId: `ST-2024-${String(Math.floor(Math.random() * 900) + 100).padStart(3, "0")}`,
          program: PROGRAM_OPTIONS[0],
          level: "",
          startDate: new Date().toISOString().split("T")[0],
        });
      }
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting Registration:", formData);
    alert(`Registrasi untuk ${formData.fullName} berhasil!`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">
              Registrasi Siswa Baru
            </h2>
            <Button
              variant="ghost"
              onClick={onClose}
              className="p-2 h-auto -mr-2"
            >
              <X size={20} />
            </Button>
          </div>

          {/* Body */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 max-h-[70vh] overflow-y-auto">
            {/* Column 1 */}
            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2 mb-4">
                  Informasi Pribadi
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed">
                      <User size={32} className="text-gray-400" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Foto Profil
                      </label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        icon={Camera}
                        className="mt-1"
                      >
                        Unggah Foto
                      </Button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName || ""}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Panggilan
                    </label>
                    <input
                      type="text"
                      name="nickname"
                      value={formData.nickname || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="gender"
                          value="Laki-laki"
                          checked={formData.gender === "Laki-laki"}
                          onChange={handleChange}
                          className="h-4 w-4 text-primary focus:ring-primary"
                        />{" "}
                        <span className="ml-2 text-sm">Laki-laki</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="gender"
                          value="Perempuan"
                          checked={formData.gender === "Perempuan"}
                          onChange={handleChange}
                          className="h-4 w-4 text-primary focus:ring-primary"
                        />{" "}
                        <span className="ml-2 text-sm">Perempuan</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tanggal Lahir
                    </label>
                    <input
                      type="date"
                      name="birthDate"
                      value={formData.birthDate || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Alamat
                    </label>
                    <textarea
                      name="address"
                      rows="3"
                      value={formData.address || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                  </div>
                </div>
              </section>
            </div>

            {/* Column 2 */}
            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2 mb-4">
                  Informasi Wali
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Ayah
                    </label>
                    <input
                      type="text"
                      name="fatherName"
                      value={formData.fatherName || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Ibu
                    </label>
                    <input
                      type="text"
                      name="motherName"
                      value={formData.motherName || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      No. Telepon Darurat
                    </label>
                    <input
                      type="tel"
                      name="emergencyPhone"
                      value={formData.emergencyPhone || ""}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2 mb-4">
                  Detail Akademik & Pembayaran
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      NIS (Nomor Induk Siswa)
                    </label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId || ""}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-200 bg-gray-100 rounded-lg text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Program
                    </label>
                    <Select
                      options={PROGRAM_OPTIONS}
                      value={formData.program}
                      onChange={(val) => handleSelectChange("program", val)}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Level
                    </label>
                    <Select
                      options={LEVEL_OPTIONS[formData.program] || []}
                      value={formData.level}
                      onChange={(val) => handleSelectChange("level", val)}
                      className="w-full"
                      placeholder="Pilih Level"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tanggal Mulai
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate || ""}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end p-6 bg-gray-50 border-t border-gray-200 rounded-b-xl gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Selesaikan Registrasi
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentRegistrationModal;
