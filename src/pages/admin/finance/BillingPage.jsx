import React, { useState, useMemo } from "react";
import { FinanceData } from "@/data/FinanceData";
import {
  Eye,
  MessageCircle,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  FileText,
} from "lucide-react";
import InvoiceDetailModal from "./InvoiceDetailModal";

const BillingPage = () => {
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Calculate Stats
  const stats = useMemo(() => {
    return FinanceData.reduce(
      (acc, curr) => {
        acc.totalBilled += curr.amount;
        acc.totalPaid += curr.amountPaid;
        acc.totalOutstanding += curr.amount - curr.amountPaid;
        if (curr.status === "Overdue") {
          acc.overdueAmount += curr.amount - curr.amountPaid;
          acc.overdueCount += 1;
        }
        return acc;
      },
      {
        totalBilled: 0,
        totalPaid: 0,
        totalOutstanding: 0,
        overdueAmount: 0,
        overdueCount: 0,
      },
    );
  }, []);

  // Filter Data
  const filteredData = useMemo(() => {
    return FinanceData.filter((item) => {
      const matchesStatus =
        filterStatus === "All" || item.status === filterStatus;
      const matchesSearch =
        item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.invNumber.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [filterStatus, searchTerm]);

  const formatIDR = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-700 border-green-200";
      case "Overdue":
        return "bg-red-100 text-red-700 border-red-200";
      case "Partial":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Unpaid":
        return "bg-gray-100 text-gray-700 border-gray-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Billing Overview</h1>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Tagihan"
            value={formatIDR(stats.totalBilled)}
            icon={<FileText size={20} className="text-blue-600" />}
            color="bg-blue-50 border-blue-100"
          />
          <StatCard
            title="Total Terbayar"
            value={formatIDR(stats.totalPaid)}
            icon={<CheckCircle size={20} className="text-green-600" />}
            color="bg-green-50 border-green-100"
          />
          <StatCard
            title="Total Menunggak"
            value={formatIDR(stats.totalOutstanding)}
            icon={<Clock size={20} className="text-yellow-600" />}
            color="bg-yellow-50 border-yellow-100"
          />
          <StatCard
            title="Tagihan Overdue"
            value={formatIDR(stats.overdueAmount)}
            subValue={`${stats.overdueCount} Invoice`}
            icon={<AlertCircle size={20} className="text-red-600" />}
            color="bg-red-50 border-red-100"
          />
        </div>

        {/* Toolbar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between gap-4 items-center">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search Student or Invoice..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
            <Filter size={18} className="text-gray-500" />
            {["All", "Paid", "Unpaid", "Partial", "Overdue"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  filterStatus === status
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* DataTable */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="px-6 py-4 font-semibold">Invoice</th>
                  <th className="px-6 py-4 font-semibold">Siswa</th>
                  <th className="px-6 py-4 font-semibold">Kategori</th>
                  <th className="px-6 py-4 font-semibold">Total</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">
                          {item.invNumber}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock size={10} /> Due: {item.dueDate}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">
                          {item.studentName}
                        </div>
                        <div className="text-xs text-gray-400">
                          {item.studentId}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {formatIDR(item.amount)}
                        {item.status === "Partial" && (
                          <div className="text-xs text-gray-500 font-normal">
                            Paid: {formatIDR(item.amountPaid)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedInvoice(item)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Detail"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="WA Reminder"
                          >
                            <MessageCircle size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-10 text-center text-gray-500"
                    >
                      No invoices found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Logic to handle modal visibility based on selectedInvoice */}
      {selectedInvoice && (
        <InvoiceDetailModal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          invoiceData={selectedInvoice}
        />
      )}
    </div>
  );
};

const StatCard = ({ title, value, subValue, icon, color }) => (
  <div className={`p-6 rounded-xl border ${color} shadow-sm`}>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        {subValue && (
          <p className="text-xs text-red-600 font-medium mt-1">{subValue}</p>
        )}
      </div>
      <div className="p-2 bg-white rounded-lg shadow-sm">{icon}</div>
    </div>
  </div>
);

export default BillingPage;
