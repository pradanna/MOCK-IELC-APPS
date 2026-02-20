import React, { useState } from "react";
import { StudentsData } from "@/data/StudentsData";
import DataTable from "@/components/ui/DataTable";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Users, BarChart2, UserX, User } from "lucide-react";
import StudentDetailModal from "./StudentDetailModal";
import AcademicStudentsToolbar from "./AcademicStudentsToolbar";
import StudentRegistrationModal from "./StudentRegistrationModal";

// Helper component for Stat Cards
const StatCard = ({ icon: Icon, title, value, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
    <div className="bg-primary-light/20 text-primary p-3 rounded-lg">
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      {description && (
        <p className="text-xs text-gray-400 mt-1">{description}</p>
      )}
    </div>
  </div>
);

const StudentsPage = () => {
  const [students, setStudents] = useState(StudentsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [filterClass, setFilterClass] = useState("Semua Kelas");
  const [filterPayment, setFilterPayment] = useState("Semua Status");
  const [filterAttendance, setFilterAttendance] = useState("Semua Kehadiran");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // --- Logic for Stat Cards ---
  const totalStudents = students.length;
  const activeClasses = new Set(students.map((s) => s.currentClass)).size;
  const lowAttendanceCount = students.filter(
    (s) => s.attendanceRate < 70,
  ).length;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.nis.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesClass =
      filterClass === "Semua Kelas" ||
      student.currentClass.includes(filterClass);

    const matchesPayment =
      filterPayment === "Semua Status" ||
      student.billingStatus === filterPayment;

    let matchesAttendance = true;
    if (filterAttendance === "Rendah (<70%)") {
      matchesAttendance = student.attendanceRate < 70;
    } else if (filterAttendance === "Normal (>70%)") {
      matchesAttendance = student.attendanceRate > 70;
    }

    return matchesSearch && matchesClass && matchesPayment && matchesAttendance;
  });

  // --- DataTable Columns Definition ---
  const studentColumns = [
    {
      header: "Siswa",
      accessor: "name",
      render: (student) => (
        <div className="flex items-center gap-3">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="font-bold text-gray-900">{student.name}</div>
            <div className="text-xs text-gray-500">{student.nis}</div>
            <div className="text-xs text-primary font-medium mt-1">
              {student.program} - {student.level}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "Kelas & Tutor",
      accessor: "currentClass",
      render: (student) => (
        <div>
          <div className="font-medium text-gray-800">
            {student.currentClass}
          </div>
          <div className="text-sm text-gray-500">
            Tutor: {student.tutorName}
          </div>
        </div>
      ),
    },
    {
      header: "Kehadiran",
      accessor: "attendanceRate",
      render: (student) => {
        const rate = student.attendanceRate;
        let colorClass = "bg-yellow-400";
        if (rate >= 80) colorClass = "bg-green-500";
        if (rate < 50) colorClass = "bg-red-500";

        return (
          <div className="w-24">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-bold text-gray-700">{rate}%</span>
              {rate < 50 && (
                <UserX
                  size={14}
                  className="text-red-500"
                  title="Attendance is very low"
                />
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className={`${colorClass} h-1.5 rounded-full`}
                style={{ width: `${rate}%` }}
              ></div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Sisa Kuota",
      accessor: "quotaLeft",
      render: (student) => (
        <div className="text-center">
          <span className="font-bold text-lg text-gray-800">
            {student.quotaLeft}
          </span>
          <span className="text-sm text-gray-500">
            {" "}
            / {student.quotaTotal} Sesi
          </span>
        </div>
      ),
    },
    {
      header: "Status Bayar",
      accessor: "billingStatus",
      render: (student) => {
        let type = "default";
        if (student.billingStatus === "Paid") type = "success";
        if (student.billingStatus === "Overdue") type = "danger";
        if (student.billingStatus === "Unpaid") type = "warning";
        return <Badge type={type}>{student.billingStatus}</Badge>;
      },
    },
    {
      header: "Aksi",
      accessor: "action",
      render: (student) => (
        <Button
          variant="outline"
          size="sm"
          icon={User}
          onClick={() => {
            setSelectedStudent(student);
            // setIsModalOpen(true); // Will be used for profile view
            setIsModalOpen(true);
          }}
        >
          Lihat Profil
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Data Siswa Aktif</h1>
        <p className="text-sm text-gray-500">
          Kelola dan pantau semua siswa yang terdaftar di IELC.
        </p>
      </div>

      {/* --- TOP STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={Users}
          title="Total Siswa Aktif"
          value={totalStudents}
        />
        <StatCard
          icon={BarChart2}
          title="Jumlah Kelas Berjalan"
          value={activeClasses}
        />
        <StatCard
          icon={UserX}
          title="Peringatan Kehadiran"
          value={lowAttendanceCount}
          description="Siswa dengan kehadiran < 70%"
        />
      </div>

      {/* --- TOOLBAR --- */}
      <AcademicStudentsToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        // Pass dummy props for unused filters to prevent errors
        filterClass={filterClass}
        setFilterClass={setFilterClass}
        filterPayment={filterPayment}
        setFilterPayment={setFilterPayment}
        filterAttendance={filterAttendance}
        setFilterAttendance={setFilterAttendance}
        onAddStudent={() => setIsAddModalOpen(true)}
      />

      {/* --- MAIN TABLE --- */}
      <DataTable data={filteredStudents} columns={studentColumns} />

      <StudentDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        student={selectedStudent}
      />

      <StudentRegistrationModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={(newStudent) => {
          setStudents([newStudent, ...students]);
          setIsAddModalOpen(false);
        }}
      />
    </div>
  );
};

export default StudentsPage;
