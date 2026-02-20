export const InvoicesData = [
  {
    id: "INV-2026001",
    studentId: "ST-2026001", // Andi Wijaya
    type: "Tuition Fee", // SPP
    amount: 1500000,
    description: "SPP February 2026",
    dueDate: "2026-02-10",
    status: "Paid",
    paymentDate: "2026-02-08",
    paymentMethod: "Transfer BCA",
  },
  {
    id: "INV-2026002",
    studentId: "ST-2026001", // Andi Wijaya
    type: "Module Fee",
    amount: 300000,
    description: "TOEFL Book Module",
    dueDate: "2026-02-15",
    status: "Unpaid",
    paymentDate: null,
    paymentMethod: null,
  },
  {
    id: "INV-2026003",
    studentId: "ST-2026002", // Dewi Sartika
    type: "Tuition Fee",
    amount: 1200000,
    description: "SPP February 2026",
    dueDate: "2026-02-10",
    status: "Overdue", // Telat bayar
    paymentDate: null,
    paymentMethod: null,
  },
];
