import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Settings,
  ClipboardList,
  Calendar,
  CheckSquare,
  FileText,
  CreditCard,
  Briefcase,
} from "lucide-react";

// --- MENU CONFIGURATION ---
// Kita taruh config di sini agar mudah diedit/ditambah tanpa ubah logic render
const MENU_ITEMS = [
  {
    title: "General",
    items: [
      {
        path: "/admin",
        label: "Dashboard",
        icon: LayoutDashboard,
        roles: ["admin"],
      },
      {
        path: "/teacher",
        label: "Dashboard",
        icon: LayoutDashboard,
        roles: ["teacher"],
      },
      {
        path: "/student",
        label: "Dashboard",
        icon: LayoutDashboard,
        roles: ["student"],
      },
    ],
  },
  {
    title: "CRM / Marketing",
    roles: ["admin"],
    items: [
      { path: "/admin/crm/leads", label: "Leads Pipeline", icon: Users },
      {
        path: "/admin/crm/tests",
        label: "Placement Tests",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "Akademik",
    items: [
      {
        path: "/admin/academic/students",
        label: "Data Siswa",
        icon: Users,
        roles: ["admin"],
      },
      {
        path: "/admin/academic/classes",
        label: "Manajemen Kelas",
        icon: BookOpen,
        roles: ["admin"],
      },
      {
        path: "/admin/academic/schedule",
        label: "Jadwal Pelajaran",
        icon: Calendar,
        roles: ["admin"],
      },
      {
        path: "/teacher/schedule",
        label: "My Schedule",
        icon: Calendar,
        roles: ["teacher"],
      },
      {
        path: "/teacher/classes",
        label: "My Classes",
        icon: BookOpen,
        roles: ["teacher"],
      },
      {
        path: "/teacher/attendance",
        label: "Attendance",
        icon: CheckSquare,
        roles: ["teacher"],
      },
      {
        path: "/student/my-courses",
        label: "My Courses",
        icon: BookOpen,
        roles: ["student"],
      },
      {
        path: "/student/grades",
        label: "Grades & Report",
        icon: FileText,
        roles: ["student"],
      },
      {
        path: "/student/exam",
        label: "Online Exams",
        icon: ClipboardList,
        roles: ["student"],
      },
    ],
  },
  {
    title: "Finance",
    roles: ["admin"],
    items: [
      {
        path: "/admin/finance/invoices",
        label: "Tagihan & Invoice",
        icon: FileText,
      },
      {
        path: "/admin/finance/payments",
        label: "Data Pembayaran",
        icon: CreditCard,
      },
      {
        path: "/admin/finance/payroll",
        label: "Payroll Tutor",
        icon: Briefcase,
      },
    ],
  },
];

const Sidebar = ({ role = "admin" }) => {
  // Filter menu based on role
  const filteredMenu = MENU_ITEMS.map((section) => {
    // Check section level role
    if (section.roles && !section.roles.includes(role)) return null;

    // Filter items
    const items = section.items.filter(
      (item) => !item.roles || item.roles.includes(role),
    );

    if (items.length === 0) return null;

    return { ...section, items };
  }).filter(Boolean);

  return (
    <aside className="w-64 bg-secondary text-white flex flex-col shadow-2xl flex-shrink-0 h-screen sticky top-0">
      {/* 1. BRAND LOGO */}
      <div className="h-16 flex items-center justify-center border-b border-gray-800 flex-shrink-0">
        <h1 className="text-xl font-bold tracking-wider">
          IELC{" "}
          <span
            className={
              role === "teacher"
                ? "text-green-400"
                : role === "student"
                  ? "text-yellow-400"
                  : "text-primary"
            }
          >
            {role === "teacher"
              ? "TEACHER"
              : role === "student"
                ? "STUDENT"
                : "SYSTEM"}
          </span>
        </h1>
      </div>

      {/* 2. NAVIGATION MENU (Scrollable) */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-6 custom-scrollbar">
        {filteredMenu.map((section, index) => (
          <div key={index}>
            {/* Section Label */}
            {section.title !== "General" && (
              <div className="px-3 mb-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                {section.title}
              </div>
            )}

            {/* Menu Items Loop */}
            <div className="space-y-1">
              {section.items.map((item) => (
                <SidebarItem
                  key={item.path}
                  to={item.path}
                  icon={item.icon}
                  label={item.label}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* 3. BOTTOM ACTIONS (Footer) */}
      <div className="p-4 border-t border-gray-800 bg-secondary flex-shrink-0">
        <button className="flex items-center space-x-3 text-gray-400 hover:text-white w-full px-3 py-2 rounded-md transition-colors hover:bg-secondary-light group">
          <Settings
            size={20}
            className="group-hover:rotate-90 transition-transform duration-300"
          />
          <span className="text-sm font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};

// --- SUB-COMPONENT: Single Item ---
// Dipisah agar kodenya bersih dan logic Active State terisolasi
const SidebarItem = ({ to, icon: Icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
          isActive
            ? "bg-primary text-white shadow-md shadow-red-900/30"
            : "text-gray-400 hover:bg-secondary-light hover:text-white"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className="group-hover:scale-110 transition-transform duration-200">
            <Icon size={20} />
          </span>
          <span className="ml-3 text-sm font-medium">{label}</span>
          {isActive && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white/20 rounded-r-full" />
          )}
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;
