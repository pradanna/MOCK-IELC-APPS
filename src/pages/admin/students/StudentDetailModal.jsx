import React, { useState } from "react";
import {
  X,
  User,
  BookOpen,
  CreditCard,
  History,
  Phone,
  Mail,
  MapPin,
  Cake,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import Badge from "@/components/ui/Badge";

const TABS = [
  { id: "profil", label: "Profil", icon: User },
  { id: "akademik", label: "Akademik", icon: BookOpen },
  { id: "keuangan", label: "Keuangan", icon: CreditCard },
  { id: "riwayat", label: "Riwayat Log", icon: History },
];

const InfoCard = ({ title, children }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
    <h4 className="font-semibold text-gray-600 mb-3">{title}</h4>
    <div className="space-y-2">{children}</div>
  </div>
);

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start text-sm">
    <Icon className="w-4 h-4 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
    <div>
      <span className="text-gray-500">{label}:</span>
      <br />
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  </div>
);

const StudentDetailModal = ({ isOpen, onClose, student }) => {
  const [activeTab, setActiveTab] = useState("profil");

  if (!isOpen || !student) return null;

  const getBillingStatusInfo = (status) => {
    switch (status) {
      case "Paid":
        return {
          icon: CheckCircle,
          color: "green",
          text: "Semua tagihan lunas.",
        };
      case "Overdue":
        return {
          icon: AlertCircle,
          color: "red",
          text: "Terdapat tagihan yang sudah jatuh tempo.",
        };
      case "Unpaid":
        return {
          icon: Clock,
          color: "yellow",
          text: "Menunggu pembayaran untuk tagihan baru.",
        };
      default:
        return {
          icon: CheckCircle,
          color: "gray",
          text: "Status tidak diketahui.",
        };
    }
  };

  const billingInfo = getBillingStatusInfo(student.billingStatus);

  const renderTabContent = () => {
    switch (activeTab) {
      case "profil":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard title="Informasi Pribadi">
              <InfoItem
                icon={User}
                label="Nama Panggilan"
                value={student.nickname}
              />
              <InfoItem
                icon={Cake}
                label="Tanggal Lahir"
                value={student.birthDate}
              />
            </InfoCard>
            <InfoCard title="Informasi Orang Tua">
              <InfoItem
                icon={User}
                label="Nama Orang Tua"
                value={student.parentName}
              />
              <InfoItem
                icon={Phone}
                label="No. Telepon"
                value={student.parentPhone}
              />
            </InfoCard>
            <InfoCard title="Alamat">
              <InfoItem
                icon={MapPin}
                label="Alamat Lengkap"
                value={student.address}
              />
            </InfoCard>
          </div>
        );
      case "akademik":
        const attendanceRate = student.attendanceRate;
        let attendanceColor = "bg-yellow-400";
        if (attendanceRate >= 80) attendanceColor = "bg-green-500";
        if (attendanceRate < 50) attendanceColor = "bg-red-500";
        return (
          <div className="space-y-6">
            <InfoCard title="Kelas & Tutor Saat Ini">
              <InfoItem
                icon={BookOpen}
                label="Kelas"
                value={student.currentClass}
              />
              <InfoItem icon={User} label="Tutor" value={student.tutorName} />
            </InfoCard>
            <div>
              <h4 className="font-semibold text-gray-600 mb-2">
                Tingkat Kehadiran
              </h4>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`${attendanceColor} h-4 rounded-full flex items-center justify-center text-white text-xs font-bold`}
                  style={{ width: `${attendanceRate}%` }}
                >
                  {attendanceRate}%
                </div>
              </div>
            </div>
            <InfoCard title="Progres Belajar">
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Quiz 1: Vocabulary</span>{" "}
                  <span className="font-bold">85</span>
                </li>
                <li className="flex justify-between">
                  <span>Mid-term Grammar Test</span>{" "}
                  <span className="font-bold">78</span>
                </li>
                <li className="flex justify-between">
                  <span>Final Grade (Previous Level)</span>{" "}
                  <Badge type="success">{student.lastGrade}</Badge>
                </li>
              </ul>
            </InfoCard>
          </div>
        );
      case "keuangan":
        const quotaPercentage = (student.quotaLeft / student.quotaTotal) * 100;
        return (
          <div className="space-y-6">
            <div
              className={`p-4 rounded-lg border border-${billingInfo.color}-200 bg-${billingInfo.color}-50 flex items-center gap-3`}
            >
              <billingInfo.icon
                className={`w-6 h-6 text-${billingInfo.color}-600`}
              />
              <div>
                <h4 className={`font-bold text-${billingInfo.color}-800`}>
                  {student.billingStatus}
                </h4>
                <p className={`text-sm text-${billingInfo.color}-700`}>
                  {billingInfo.text}
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-600 mb-2">
                Sisa Kuota Sesi
              </h4>
              <div className="w-full bg-gray-200 rounded-full h-6 relative">
                <div
                  className="bg-primary h-6 rounded-full"
                  style={{ width: `${quotaPercentage}%` }}
                ></div>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  {student.quotaLeft} / {student.quotaTotal} Sesi Tersisa
                </span>
              </div>
            </div>
            <InfoCard title="Riwayat Tagihan">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-100">
                  <tr>
                    <th className="px-4 py-2">Invoice #</th>
                    <th className="px-4 py-2">Tanggal</th>
                    <th className="px-4 py-2">Jumlah</th>
                    <th className="px-4 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-medium">INV-002</td>
                    <td className="px-4 py-2">2026-02-20</td>
                    <td className="px-4 py-2">Rp 2.500.000</td>
                    <td className="px-4 py-2">
                      <Badge type="danger">Overdue</Badge>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-medium">INV-001</td>
                    <td className="px-4 py-2">2025-12-15</td>
                    <td className="px-4 py-2">Rp 2.500.000</td>
                    <td className="px-4 py-2">
                      <Badge type="success">Paid</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </InfoCard>
          </div>
        );
      case "riwayat":
        return (
          <div className="relative pl-4">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 h-full w-0.5 bg-gray-200"></div>
            <div className="space-y-8">
              {student.historyLog.map((log, index) => (
                <div key={index} className="relative flex items-start gap-4">
                  <div className="absolute left-8 top-2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
                  <div className="w-16 text-right text-xs text-gray-500 font-medium flex-shrink-0">
                    {log.date}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm">
                      {log.action}
                    </p>
                    <p className="text-xs text-gray-500">by {log.by}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-4 p-6 border-b border-gray-200">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-800">
                {student.name}
              </h2>
              <Badge type="success" size="lg">
                Active
              </Badge>
            </div>
            <p className="text-sm text-gray-500">{student.nis}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full self-start"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 px-6">
          <nav className="-mb-px flex space-x-6" aria-label="Tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDetailModal;
