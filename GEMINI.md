# PROJECT CONTEXT: MOCK-IELC-APPS

## 1. IDENTITY & GOALS

- **App Name**: MOCK-IELC-APPS
- **Type**: Web Application Mockup (React + Vite)
- **Domain**: English Course Management System (CRM, Academic/SIAKAD, Finance).
- **Goal**: Create a high-fidelity mockup using React components and structured JSON mock data to simulate database relationships.
- **Target User**: Super Admin / Staff.

## 2. TECH STACK

- **Core**: React (Vite), JavaScript (ES6+).
- **Styling**: Tailwind CSS v4 (No `tailwind.config.js` for colors, use CSS variables in `index.css`).
- **Icons**: `lucide-react`.
- **Routing**: `react-router-dom`.
- **State Management**: Local State (`useState`, `useEffect`) consuming JSON Mock Data.

## 3. DESIGN SYSTEM (STRICT)

### Color Palette

- **Primary**: Red (`#DC2626` / `bg-primary`). Used for: Active states, CTA Buttons, Highlights.
- **Secondary**: Black/Dark (`#111827` / `bg-secondary`). Used for: Sidebar, Footer, Text Headings.
- **Background**: Light Gray (`#F9FAFB` / `bg-gray-50`).

### UI Component Rules (Atomic Design)

DO NOT create raw HTML elements for basic UI. ALWAYS use existing components:

1.  **Buttons**: Import `Button` from `../components/ui/Button`. Variants: `primary`, `secondary`, `outline`, `ghost`, `danger`.
2.  **Cards**: Import `Card` from `../components/ui/Card`.
3.  **Badges**: Import `Badge` from `../components/ui/Badge`. Type: `success`, `warning`, `danger`, `info`.
4.  **Icons**: Use `lucide-react` icons.

## 4. DIRECTORY STRUCTURE

src/
├── components/
│ ├── layouts/ # Sidebar.jsx, MainLayout.jsx
│ ├── ui/ # Button.jsx, Card.jsx, Badge.jsx (Reusable atoms)
│ └── cards/ # StatCard.jsx (Business specific widgets)
├── data/ # MOCK DATABASE (JSON)
│ ├── LeadsData.js # CRM: Pipeline, Contact info
│ ├── StudentsData.js # ACADEMIC: Active students (linked to Leads)
│ ├── TutorsData.js # ACADEMIC: Teachers info
│ ├── ClassesData.js # ACADEMIC: Schedule, Room, Capacity
│ ├── InvoicesData.js # FINANCE: Billing, Status (Paid/Unpaid)
│ └── index.js # Barrel export file
├── pages/
│ ├── DashboardHome.jsx # Super Admin Dashboard
│ ├── crm/ # Leads, Tests pages
│ ├── academic/ # Students, Classes, Schedule pages
│ └── finance/ # Invoices, Payments, Payroll pages
└── App.jsx # Routing configuration

5. BUSINESS LOGIC & DATA RELATIONS
   Treat src/data/\*.js as Read-Only Database Tables.

A. Module CRM (Marketing)
Entity: LeadsData

Flow: Lead Status: New -> Contacted -> Placement Test Scheduled -> Tested -> Converted (becomes Student) or Lost.

Key Fields: id, name, status, programInterest, testDate.

B. Module ACADEMIC (SIAKAD)
Entity: StudentsData (Linked to Lead ID), ClassesData, TutorsData.

Flow: Students are assigned to Classes. Tutors manage Classes.

Key Fields: studentId, classId, attendanceRate.

C. Module FINANCE
Entity: InvoicesData

Flow: Invoice generated for Student. Status: Unpaid -> Paid / Overdue.

Key Fields: studentId, amount, status (Paid = Green, Unpaid = Red).

6. CODING CONVENTIONS
   Format: Functional Components with Hooks.

Data Fetching: Import directly from src/data. Example: import { LeadsData } from '../data'.

Tables: Use simple HTML table with Tailwind classes for now (or create a Table component if complex).

Language:

Code/Variables: English (e.g., totalRevenue, isSidebarOpen).

UI Labels/Content: Indonesian (e.g., "Tambah Siswa", "Status Pembayaran").

7. CURRENT PROGRESS
   [x] Setup Vite + Tailwind v4.

[x] Defined Mock Data Schema (Leads, Students, Invoices).

[x] Created Layouts (Sidebar, Header).

[x] Created Base UI Components (Card, Button, Badge).

[x] Created Dashboard Home (Statistics & Overview).

[ ] NEXT: Implement CRM Module (Leads List & Kanban).

```

```
