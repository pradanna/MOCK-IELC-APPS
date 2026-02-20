import React from "react";
import { X, Printer, Send } from "lucide-react";
import Button from "@/components/ui/Button";

const PayslipDetailModal = ({ isOpen, onClose, payrollData }) => {
  if (!isOpen || !payrollData) {
    return null;
  }

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Derived calculations and mock data
  const period = "Februari 2026";
  const gajiPokok = payrollData.totalSessions * payrollData.sessionRate;
  const tunjangan = 0; // Mock allowance
  const totalEarnings = gajiPokok + payrollData.bonus + tunjangan;

  const deductions = {
    pph21: totalEarnings > 4000000 ? totalEarnings * 0.025 : 0, // Mock 2.5% tax if over 4jt
    kasbon: 0, // Mock loan
  };
  const totalDeductions = deductions.pph21 + deductions.kasbon;
  const netPay = totalEarnings - totalDeductions;

  const DetailRow = ({ label, value, isTotal = false }) => (
    <tr className={isTotal ? "font-bold" : ""}>
      <td className="py-2 pr-4">{label}</td>
      <td className="py-2 text-right">{formatIDR(value)}</td>
    </tr>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Content - The "A4 Paper" */}
        <div className="flex-1 overflow-y-auto p-10">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-xl font-bold text-gray-800">IELC SYSTEM</h1>
              <p className="text-xs text-gray-500 mt-1">
                Jl. Pendidikan No. 123, Jakarta
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-bold text-gray-800 tracking-wide">
                SLIP GAJI
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {period.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Personal Info */}
          <div className="border-y border-gray-200 py-4 mb-8 text-sm">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-gray-500">Nama</p>
                <p className="font-semibold text-gray-800">
                  {payrollData.tutorName}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Posisi</p>
                <p className="font-semibold text-gray-800">
                  Tutor ({payrollData.specialty})
                </p>
              </div>
              <div>
                <p className="text-gray-500">ID Karyawan</p>
                <p className="font-semibold text-gray-800">
                  {payrollData.tutorId}
                </p>
              </div>
            </div>
          </div>

          {/* Earnings & Deductions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-8 text-sm">
            <div>
              <h3 className="font-bold text-gray-800 mb-2 border-b-2 border-gray-800 pb-1">
                PENGHASILAN
              </h3>
              <table className="w-full">
                <tbody>
                  <DetailRow
                    label={`Honor Mengajar (${payrollData.totalSessions} Sesi)`}
                    value={gajiPokok}
                  />
                  <DetailRow
                    label="Bonus / Insentif"
                    value={payrollData.bonus}
                  />
                  <DetailRow label="Tunjangan" value={tunjangan} />
                </tbody>
                <tfoot className="border-t-2 border-gray-200">
                  <DetailRow
                    label="Total Penghasilan (A)"
                    value={totalEarnings}
                    isTotal
                  />
                </tfoot>
              </table>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2 border-b-2 border-gray-800 pb-1">
                POTONGAN
              </h3>
              <table className="w-full">
                <tbody>
                  <DetailRow label="PPh 21" value={deductions.pph21} />
                  <DetailRow label="Kasbon" value={deductions.kasbon} />
                </tbody>
                <tfoot className="border-t-2 border-gray-200">
                  <DetailRow
                    label="Total Potongan (B)"
                    value={totalDeductions}
                    isTotal
                  />
                </tfoot>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex justify-between items-center mb-12">
            <span className="font-bold text-lg text-blue-800">
              GAJI BERSIH (A - B)
            </span>
            <span className="font-black text-2xl text-blue-800">
              {formatIDR(netPay)}
            </span>
          </div>

          {/* Footer Signature */}
          <div className="flex justify-end text-sm text-center">
            <div>
              <p>
                Jakarta,{" "}
                {new Date().toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="mt-2 mb-16">Disetujui oleh,</p>
              <p className="font-bold text-gray-800">( Digitally Approved )</p>
              <p className="text-gray-500">HRD / Finance Dept.</p>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 rounded-b-lg flex items-center justify-end gap-3">
          <Button variant="ghost" onClick={onClose} className="mr-auto">
            <X size={18} className="mr-2" />
            Close
          </Button>
          <Button
            variant="outline"
            icon={Send}
            className="text-green-600 border-green-200 hover:bg-green-50"
          >
            Kirim ke WA
          </Button>
          <Button variant="primary" icon={Printer}>
            Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PayslipDetailModal;
