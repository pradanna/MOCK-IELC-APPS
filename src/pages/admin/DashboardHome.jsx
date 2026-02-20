import React from "react";
import {
  Users,
  DollarSign,
  TrendingUp,
  BookOpen,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

// Import Komponen UI
import StatCard from "@/components/cards/StatCard";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

// Import Mock Data
import { LeadsData, StudentsData, InvoicesData, ClassesData } from "@/data";

const DashboardHome = () => {
  // --- SIMPLE LOGIC (Simulasi Backend) ---

  // 1. Hitung Total Siswa Aktif
  const totalStudents = StudentsData.filter(
    (s) => s.status === "Active",
  ).length;

  // 2. Hitung Total Revenue (Status 'Paid')
  const totalRevenue = InvoicesData.filter(
    (inv) => inv.status === "Paid",
  ).reduce((acc, curr) => acc + curr.amount, 0);

  // 3. Hitung Leads Baru (Status 'New')
  const newLeads = LeadsData.filter((l) => l.status === "New").length;

  // 4. Hitung Kelas Aktif
  const activeClasses = ClassesData.length;

  // Format Mata Uang IDR
  const formatIDR = (num) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Selamat datang kembali, Super Admin!
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={AlertCircle}>
            Laporan Isu
          </Button>
          <Button variant="primary" icon={TrendingUp}>
            Unduh Laporan
          </Button>
        </div>
      </div>

      {/* --- STATS CARDS (Key Metrics) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Pendapatan"
          value={formatIDR(totalRevenue)}
          icon={DollarSign}
          trend="+12.5%"
          trendUp={true}
        />
        <StatCard
          title="Siswa Aktif"
          value={totalStudents}
          icon={Users}
          trend="+5%"
          trendUp={true}
        />
        <StatCard
          title="Leads Baru"
          value={newLeads}
          icon={TrendingUp}
          trend="+2"
          trendUp={true}
        />
        <StatCard
          title="Kelas Berjalan"
          value={activeClasses}
          icon={BookOpen}
          trend="Stable"
          trendUp={true}
        />
      </div>

      {/* --- SECTION: CONTENT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COL: Recent Leads (CRM Focus) - Mengambil 2/3 lebar */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-gray-800">
              Leads Terbaru Masuk
            </h3>
            <Button variant="ghost" className="text-sm">
              Lihat Semua
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase font-bold text-xs">
                <tr>
                  <th className="px-4 py-3">Nama Calon Siswa</th>
                  <th className="px-4 py-3">Minat Program</th>
                  <th className="px-4 py-3">Tanggal Masuk</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {LeadsData.slice(0, 5).map((lead) => (
                  <tr
                    key={lead.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {lead.programInterest}
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {lead.createdAt}
                    </td>
                    <td className="px-4 py-3">
                      <Badge type="default">{lead.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-primary hover:text-primary-hover font-medium text-xs">
                        Follow Up
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* RIGHT COL: Finance & Urgent Actions - Mengambil 1/3 lebar */}
        <div className="space-y-6">
          {/* Unpaid Invoices Widget */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Tagihan Belum Lunas</h3>
              <span className="text-xs text-red-500 font-bold bg-red-50 px-2 py-1 rounded">
                Urgent
              </span>
            </div>
            <div className="space-y-4">
              {InvoicesData.filter(
                (inv) => inv.status === "Unpaid" || inv.status === "Overdue",
              )
                .slice(0, 3)
                .map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        {inv.studentId}
                      </p>{" "}
                      {/* Nanti diganti nama siswa */}
                      <p className="text-xs text-gray-500">{inv.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary text-sm">
                        {formatIDR(inv.amount)}
                      </p>
                      <p className="text-[10px] text-red-500">
                        Due: {inv.dueDate}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
            <Button variant="outline" className="w-full mt-4 text-xs">
              Lihat Semua Tagihan
            </Button>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-secondary text-white border-none">
            <h3 className="font-bold mb-4">Aksi Cepat</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                <span>Tambah Lead Baru</span>
                <ArrowRight size={16} />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                <span>Buat Invoice Manual</span>
                <ArrowRight size={16} />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                <span>Absen Kelas Hari Ini</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
