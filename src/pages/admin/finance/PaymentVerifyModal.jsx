import React, { useState } from "react";
import { X, Check, ThumbsDown, ThumbsUp, ZoomIn } from "lucide-react";
import Button from "../ui/Button";

const DetailItem = ({ label, value, className = "" }) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-100">
    <span className="text-sm text-gray-500">{label}</span>
    <span className={`text-sm font-semibold text-gray-800 ${className}`}>
      {value}
    </span>
  </div>
);

const PaymentVerifyModal = ({ isOpen, onClose, paymentData }) => {
  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  if (!isOpen || !paymentData) {
    return null;
  }

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleClose = () => {
    setIsRejecting(false);
    setRejectionReason("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-800">
            Verifikasi Pembayaran: {paymentData.paymentId}
          </h3>
          <button
            onClick={handleClose}
            className="p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 p-6 overflow-y-auto">
          {/* Left Side: Proof Image */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700">Bukti Transfer</h4>
            <div className="relative group bg-gray-100 border border-gray-200 rounded-lg overflow-hidden">
              <img
                src={paymentData.proofImage}
                alt="Bukti Transfer"
                className="w-full h-auto object-contain"
              />
              <a
                href={paymentData.proofImage}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn size={40} className="text-white" />
              </a>
            </div>
          </div>

          {/* Right Side: Details & Actions */}
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">
                Detail Transaksi
              </h4>
              <div className="bg-gray-50/70 border border-gray-100 rounded-lg p-4 space-y-1">
                <DetailItem
                  label="Nama Pembayar"
                  value={paymentData.studentName}
                />
                <DetailItem
                  label="Tanggal Bayar"
                  value={new Date(paymentData.paymentDate).toLocaleString(
                    "id-ID",
                  )}
                />
                <DetailItem label="Metode" value={paymentData.method} />
                <DetailItem
                  label="Nominal"
                  value={formatIDR(paymentData.amount)}
                  className="text-xl text-blue-600"
                />
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Aksi</h4>
              {isRejecting ? (
                <div className="space-y-3">
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Tuliskan alasan penolakan... (e.g., Uang tidak masuk mutasi, nominal tidak sesuai)"
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="danger"
                      className="w-full justify-center"
                      icon={ThumbsDown}
                    >
                      Tolak Pembayaran
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setIsRejecting(false)}
                    >
                      Batal
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="w-full justify-center text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => setIsRejecting(true)}
                    icon={ThumbsDown}
                  >
                    Tolak
                  </Button>
                  <Button
                    variant="primary"
                    className="w-full justify-center bg-green-600 hover:bg-green-700"
                    icon={Check}
                  >
                    Verifikasi & Update Invoice
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentVerifyModal;
