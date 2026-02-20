import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout";
import DashboardHome from "./pages/admin/DashboardHome";
import LeadsPage from "./pages/admin/crm/LeadsPage";
import StudentsPage from "./pages/admin/students/StudentsPage";
import ClassesPage from "./pages/admin/academic/ClassesPage";
import SchedulePage from "./pages/admin/academic/SchedulePage";
import AttendancePage from "./pages/admin/academic/AttendancePage";
import BillingPage from "./pages/admin/finance/BillingPage";
import PaymentsPage from "./pages/admin/finance/PaymentsPage";
import LoginPage from "./pages/auth/LoginPage";
import TestsPage from "./pages/admin/tests/TestsPage";
import PayrollPage from "./pages/admin/finance/PayrollPage";
import StudentExamDemo from "./pages/admin/crm/StudentExamDemo";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentCourses from "./pages/student/StudentCourses";
import StudentGrades from "./pages/student/StudentGrades";
import StudentExamList from "./pages/student/StudentExamList";

// Placeholder Pages (Sisa yang belum dibuat)

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<DashboardHome />} />

          {/* CRM Routes */}
          <Route path="crm">
            <Route path="leads" element={<LeadsPage />} />{" "}
            {/* <--- Pasang di sini */}
            <Route path="tests" element={<TestsPage />} />
          </Route>

          {/* ... Sisa Route Akademik & Finance sama seperti sebelumnya ... */}
          <Route path="academic">
            <Route path="students" element={<StudentsPage />} />{" "}
            {/* <-- Updated */}
            <Route path="classes" element={<ClassesPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="attendance" element={<AttendancePage />} />
          </Route>

          <Route path="finance">
            <Route path="invoices" element={<BillingPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="payroll" element={<PayrollPage />} />
          </Route>
        </Route>
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/teacher" element={<MainLayout />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="attendance" element={<AttendancePage />} />
        </Route>
        <Route path="/student" element={<MainLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="my-courses" element={<StudentCourses />} />
          <Route path="grades" element={<StudentGrades />} />
          <Route path="exam" element={<StudentExamList />} />
        </Route>
        {/* Standalone route for the exam demo */}
        <Route path="/student-exam-demo" element={<StudentExamDemo />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
