import React from "react";
import { X, Printer, Send, CreditCard, Copy, QrCode } from "lucide-react";
import Button from "@/components/ui/Button";

const InvoiceDetailModal = ({ isOpen, onClose, invoiceData }) => {
  if (!isOpen || !invoiceData) {
    return null;
  }

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Calculations
  const subtotal = invoiceData.items.reduce((acc, item) => acc + item.price, 0);
  const discount = 0; // Mock discount for now
  const tax = subtotal * 0.11; // PPN 11%
  const grandTotal = subtotal - discount + tax;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Content - The "A4 Paper" */}
        <div className="flex-1 overflow-y-auto p-10">
          {/* Header */}
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                IELC <span className="text-primary">SYSTEM</span>
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Jl. Pendidikan No. 123, Jakarta Selatan
                <br />
                DKI Jakarta, 12345, Indonesia
                <br />
                info@ielc.co.id
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-bold text-gray-300 tracking-wider">
                INVOICE
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {invoiceData.invNumber}
              </p>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-8 mb-10 text-sm">
            <div>
              <p className="text-gray-500 font-semibold mb-2">BILL TO</p>
              <p className="font-bold text-gray-800">
                {invoiceData.studentName}
              </p>
              <p className="text-gray-600">
                Jl. Cendrawasih No. 45 (Mock Address)
                <br />
                Jakarta, Indonesia
              </p>
            </div>
            <div className="text-right">
              <div className="grid grid-cols-2">
                <span className="font-semibold text-gray-500">
                  Invoice Date:
                </span>
                <span className="text-gray-800">
                  {new Date().toLocaleDateString("id-ID")}
                </span>
                <span className="font-semibold text-gray-500">Due Date:</span>
                <span className="text-gray-800">{invoiceData.dueDate}</span>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left border-collapse mb-10">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="px-4 py-3 font-semibold">Description</th>
                <th className="px-4 py-3 font-semibold text-center">Qty</th>
                <th className="px-4 py-3 font-semibold text-right">
                  Unit Price
                </th>
                <th className="px-4 py-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {invoiceData.items.map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.desc}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-600">1</td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {formatIDR(item.price)}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-800">
                    {formatIDR(item.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary Section */}
          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-800">
                  {formatIDR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Discount</span>
                <span className="font-medium text-gray-800">
                  {formatIDR(discount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">PPN (11%)</span>
                <span className="font-medium text-gray-800">
                  {formatIDR(tax)}
                </span>
              </div>
              <div className="border-t border-gray-200 my-2"></div>
              <div className="flex justify-between text-base">
                <span className="font-bold text-gray-800">Grand Total</span>
                <span className="font-bold text-gray-900">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="mt-12 pt-8 border-t border-dashed border-gray-200">
            {invoiceData.status === "Paid" ? (
              <div className="relative h-24 flex items-center justify-center">
                <div className="absolute border-8 border-green-500 text-green-500 rounded-lg px-10 py-4 transform -rotate-12 opacity-80">
                  <h2 className="text-5xl font-black tracking-widest uppercase">
                    Paid
                  </h2>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Cara Pembayaran
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Powered by <span className="font-bold">Midtrans</span>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {/* QRIS */}
                  <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="w-40 h-40 bg-white p-2 border rounded-md flex items-center justify-center">
                      <QrCode size={140} className="text-gray-800" />
                    </div>
                    <p className="text-xs text-center text-gray-600 mt-4 font-medium">
                      Scan QRIS via Mobile Banking / E-Wallet
                    </p>
                  </div>

                  {/* Payment Methods & VA */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Pilih Metode Pembayaran
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-3 py-1 text-xs font-bold border-2 border-primary text-primary rounded-md cursor-pointer">
                          QRIS
                        </span>
                        <span className="px-3 py-1 text-xs font-bold border border-gray-300 text-gray-600 rounded-md cursor-pointer hover:border-gray-500">
                          BCA VA
                        </span>
                        <span className="px-3 py-1 text-xs font-bold border border-gray-300 text-gray-600 rounded-md cursor-pointer hover:border-gray-500">
                          Mandiri VA
                        </span>
                        <span className="px-3 py-1 text-xs font-bold border border-gray-300 text-gray-600 rounded-md cursor-pointer hover:border-gray-500">
                          GoPay
                        </span>
                      </div>
                    </div>

                    <div className="bg-gray-100 border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 font-semibold mb-1">
                        Virtual Account Number
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold font-mono text-gray-800">
                          9012834567890123
                        </span>
                        <button className="flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
                          <Copy size={14} />
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-center text-xs text-gray-400 mt-8">
                  Pembayaran akan terverifikasi otomatis dalam &lt; 1 menit.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 rounded-b-lg flex items-center justify-end gap-3">
          <Button variant="ghost" onClick={onClose} className="mr-auto">
            <X size={18} className="mr-2" />
            Close
          </Button>
          <Button variant="outline" icon={Printer}>
            Cetak PDF
          </Button>
          <Button
            variant="outline"
            icon={Send}
            className="text-green-600 border-green-200 hover:bg-green-50"
          >
            Kirim ke WA
          </Button>
          <Button variant="primary" icon={CreditCard}>
            Input Pembayaran
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetailModal;
