import React from "react";
import { CheckCircle, MessageSquare } from "lucide-react";
import Button from "../ui/Button";

const AttendanceSuccessModal = ({ isOpen, onClose, summaryData }) => {
  if (!isOpen) {
    return null;
  }

  // Default data if none is provided for demonstration
  const { studentCount = 8, material = "Unit 4: Past Tense" } =
    summaryData || {};

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all text-center p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-4">
          <CheckCircle className="h-10 w-10 text-green-600" strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900">
          Presensi Berhasil Disimpan!
        </h3>

        {/* Content */}
        <div className="mt-3 text-sm text-gray-500">
          <p>
            Laporan otomatis telah dikirim ke{" "}
            <span className="font-bold text-gray-700">
              {studentCount} Orang Tua
            </span>{" "}
            melalui WhatsApp.
          </p>
        </div>

        {/* Preview Message */}
        <div className="mt-6 text-left bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare size={16} className="text-gray-400" />
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Preview Pesan
            </h4>
          </div>
          <p className="text-sm text-gray-600 italic">
            "Halo [Orang Tua], [Siswa] hadir di kelas hari ini dan belajar
            materi tentang{" "}
            <span className="font-semibold not-italic text-gray-800">
              {material}
            </span>
            ."
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button variant="outline" onClick={onClose}>
            Kembali ke Jadwal
          </Button>
          <Button variant="primary" onClick={onClose}>
            Lihat Rekap Bulanan
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSuccessModal;
