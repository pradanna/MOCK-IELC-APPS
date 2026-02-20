import React, { useMemo } from "react";
import { PaymentsData } from "@/data/PaymentsData";
import {
  ShieldCheck,
  CheckCircle,
  Clock,
  XCircle,
  Banknote,
  Landmark,
  Wallet,
  ArrowDown,
  Hourglass,
} from "lucide-react";

const PaymentsPage = () => {
  // Calculate Stats
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    let totalToday = 0;
    let pendingCount = 0;

    PaymentsData.forEach((p) => {
      if (
        new Date(p.paymentDate).toDateString() === today &&
        p.status === "Verified"
      ) {
        totalToday += p.amount;
      }
      if (p.status === "Pending") {
        pendingCount++;
      }
    });

    return { totalToday, pendingCount };
  }, []);

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Verified":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
            <CheckCircle size={14} /> Verified
          </span>
        );
      case "Pending":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
            <Clock size={14} /> Pending
          </span>
        );
      case "Rejected":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
            <XCircle size={14} /> Rejected
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
            {status}
          </span>
        );
    }
  };

  const getMethodBadge = (method) => {
    if (method.includes("Transfer") || method.includes("VA")) {
      return (
        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
          <Landmark size={14} /> {method}
        </span>
      );
    }
    if (method === "QRIS" || method === "GoPay") {
      return (
        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
          <Wallet size={14} /> {method}
        </span>
      );
    }
    if (method === "Cash") {
      return (
        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
          <Banknote size={14} /> {method}
        </span>
      );
    }
    return method;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Data Pembayaran & Mutasi
        </h1>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Uang Masuk (Hari Ini)"
            value={formatIDR(stats.totalToday)}
            icon={<ArrowDown size={20} className="text-green-600" />}
            color="bg-green-50 border-green-100"
          />
          <StatCard
            title="Menunggu Verifikasi"
            value={`${stats.pendingCount} Pembayaran`}
            icon={<Hourglass size={20} className="text-yellow-600" />}
            color="bg-yellow-50 border-yellow-100"
          />
        </div>

        {/* DataTable */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="px-6 py-4 font-semibold">ID & Tanggal</th>
                  <th className="px-6 py-4 font-semibold">Siswa & Invoice</th>
                  <th className="px-6 py-4 font-semibold">Nominal</th>
                  <th className="px-6 py-4 font-semibold">Metode</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {PaymentsData.map((item) => (
                  <tr
                    key={item.paymentId}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {item.paymentId}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(item.paymentDate).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {item.studentName}
                      </div>
                      <div className="text-xs text-gray-400">
                        {item.invoiceId}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {formatIDR(item.amount)}
                    </td>
                    <td className="px-6 py-4">{getMethodBadge(item.method)}</td>
                    <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                    <td className="px-6 py-4 text-center">
                      {item.status === "Pending" && (
                        <button className="flex items-center justify-center gap-2 w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm">
                          <ShieldCheck size={16} />
                          Verifikasi
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className={`p-6 rounded-xl border ${color} shadow-sm`}>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      </div>
      <div className="p-2 bg-white rounded-lg shadow-sm">{icon}</div>
    </div>
  </div>
);

export default PaymentsPage;
