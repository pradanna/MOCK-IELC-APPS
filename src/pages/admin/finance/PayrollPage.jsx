import React, { useMemo, useState } from "react";
import {
  FileText,
  CreditCard,
  CheckCircle,
  Clock,
  FilePlus,
  Users,
  DollarSign,
  PieChart,
} from "lucide-react";
import PayslipDetailModal from "./PayslipDetailModal";

// Mock data for the payroll page
const payrollData = [
  {
    id: "PAYR-001",
    tutorName: "Alice Smith",
    tutorId: "T001",
    specialty: "General English",
    totalSessions: 22,
    sessionRate: 150000,
    bonus: 500000,
    status: "Paid",
  },
  {
    id: "PAYR-002",
    tutorName: "Bob Johnson",
    tutorId: "T002",
    specialty: "IELTS, TOEFL",
    totalSessions: 18,
    sessionRate: 175000,
    bonus: 250000,
    status: "Approved",
  },
  {
    id: "PAYR-003",
    tutorName: "Charlie Brown",
    tutorId: "T003",
    specialty: "Business English",
    totalSessions: 20,
    sessionRate: 160000,
    bonus: 0,
    status: "Draft",
  },
  {
    id: "PAYR-004",
    tutorName: "Diana Prince",
    tutorId: "T004",
    specialty: "Kids Program",
    totalSessions: 25,
    sessionRate: 140000,
    bonus: 300000,
    status: "Approved",
  },
];

const PayrollPage = () => {
  const [selectedPayroll, setSelectedPayroll] = useState(null);

  // Calculate stats and derived data
  const processedData = useMemo(() => {
    return payrollData.map((p) => {
      const gajiPokok = p.totalSessions * p.sessionRate;
      const totalNetto = gajiPokok + p.bonus;
      return { ...p, gajiPokok, totalNetto };
    });
  }, []);

  const stats = useMemo(() => {
    const totalPayroll = processedData.reduce(
      (acc, curr) => acc + curr.totalNetto,
      0,
    );
    const paidCount = processedData.filter((p) => p.status === "Paid").length;
    const unpaidCount = processedData.length - paidCount;
    return { totalPayroll, paidCount, unpaidCount };
  }, [processedData]);

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Paid":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
            <CheckCircle size={14} /> Paid
          </span>
        );
      case "Approved":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
            <CheckCircle size={14} /> Approved
          </span>
        );
      case "Draft":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
            <Clock size={14} /> Draft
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

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Payroll Management
          </h1>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5">
            <FilePlus size={20} />
            Generate Payroll
          </button>
        </div>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Total Payroll (Bulan Ini)"
            value={formatIDR(stats.totalPayroll)}
            icon={<DollarSign size={20} className="text-green-600" />}
            color="bg-green-50 border-green-100"
          />
          <StatCard
            title="Tutor Sudah Dibayar"
            value={`${stats.paidCount} Tutor`}
            icon={<Users size={20} className="text-blue-600" />}
            color="bg-blue-50 border-blue-100"
          />
          <StatCard
            title="Tutor Belum Dibayar"
            value={`${stats.unpaidCount} Tutor`}
            icon={<PieChart size={20} className="text-yellow-600" />}
            color="bg-yellow-50 border-yellow-100"
          />
        </div>

        {/* DataTable */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="px-6 py-4 font-semibold">Tutor</th>
                  <th className="px-6 py-4 font-semibold text-center">
                    Total Sesi
                  </th>
                  <th className="px-6 py-4 font-semibold text-right">
                    Gaji Pokok
                  </th>
                  <th className="px-6 py-4 font-semibold text-right">
                    Bonus/Insentif
                  </th>
                  <th className="px-6 py-4 font-semibold text-right">
                    Total Netto
                  </th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {processedData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {item.tutorName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.specialty}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-gray-700">
                      {item.totalSessions}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-600">
                      {formatIDR(item.gajiPokok)}
                    </td>
                    <td className="px-6 py-4 text-right text-green-600 font-medium">
                      {formatIDR(item.bonus)}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-gray-900">
                      {formatIDR(item.totalNetto)}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Detail"
                          onClick={() => setSelectedPayroll(item)}
                        >
                          <FileText size={18} />
                        </button>
                        {item.status === "Approved" && (
                          <button
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
                            title="Bayar"
                          >
                            <CreditCard size={14} /> Bayar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal for Payroll Detail */}
      <PayslipDetailModal
        isOpen={!!selectedPayroll}
        onClose={() => setSelectedPayroll(null)}
        payrollData={selectedPayroll}
      />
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

export default PayrollPage;
