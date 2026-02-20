import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TestResultsData, TestPackagesData } from "@/data/TestsData";
import DataTable from "@/components/ui/DataTable";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  Eye,
  CheckCircle,
  Activity,
  Star,
  FileClock,
  Clock,
  List,
  Link,
  Edit,
  Play,
} from "lucide-react";
import TestReviewModal from "./TestReviewModal";
import AssignClassModal from "./AssignClassModal";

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

// Helper component for Test Package Cards
const TestPackageCard = ({ pkg }) => {
  const navigate = useNavigate();
  const handleGenerateLink = () => {
    alert("Link ujian berhasil disalin! Siap dikirim ke WhatsApp.");
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-gray-800">{pkg.name}</h3>
        <Badge>{pkg.category}</Badge>
      </div>
      {/* Body */}
      <p className="text-sm text-gray-500 mb-4 flex-grow">{pkg.description}</p>
      <div className="flex items-center gap-6 text-sm text-gray-600 mb-5">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-gray-400" />
          <span>{pkg.duration} mins</span>
        </div>
        <div className="flex items-center gap-2">
          <List size={16} className="text-gray-400" />
          <span>{pkg.questionCount} questions</span>
        </div>
      </div>
      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-2">
        <Button
          onClick={handleGenerateLink}
          variant="primary"
          size="sm"
          icon={Link}
        >
          Generate Link
        </Button>
        <Button variant="outline" size="sm" icon={Edit}>
          Edit Soal
        </Button>
        <Button
          onClick={() => navigate("/student-exam-demo")}
          variant="outline"
          size="sm"
          icon={Play}
        >
          Coba Soal
        </Button>
      </div>
    </div>
  );
};

const TestsPage = () => {
  const [activeTab, setActiveTab] = useState("results");
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  const handleAssignConfirm = (assignmentDetails) => {
    alert(
      `Success! ${selectedResult.studentName} assigned to ${assignmentDetails.schedule}.`,
    );
    setIsAssignOpen(false);
  };

  // 1. Total Tested This Month
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const totalTestedThisMonth = TestResultsData.filter((result) => {
    const resultDate = new Date(result.date);
    return (
      resultDate.getMonth() === currentMonth &&
      resultDate.getFullYear() === currentYear
    );
  }).length;

  // 2. Average Score (for General English tests)
  const geResults = TestResultsData.filter(
    (r) => r.packageId === "pkg-adult-ge-01" && r.score !== null,
  );
  const averageGeScore =
    geResults.length > 0
      ? (
          geResults.reduce((acc, curr) => acc + curr.score, 0) /
          geResults.length
        ).toFixed(1)
      : "N/A";

  // 3. Pending Review
  const pendingReviewCount = TestResultsData.filter(
    (r) => r.status === "Pending Review",
  ).length;

  // --- DataTable Columns Definition ---
  const testResultColumns = [
    {
      header: "Student Name",
      accessor: "studentName",
      render: (result) => (
        <div className="font-medium text-gray-900">{result.studentName}</div>
      ),
    },
    {
      header: "Test Package",
      accessor: "packageName",
      className: "text-gray-600",
    },
    {
      header: "Score",
      accessor: "score",
      render: (result) => {
        if (result.score === null) {
          return <span className="text-gray-400">N/A</span>;
        }
        const testPackage = TestPackagesData.find(
          (p) => p.id === result.packageId,
        );
        const passingGrade = testPackage ? testPackage.passingGrade : 0;
        const isPass = result.score >= passingGrade;

        return (
          <span
            className={`font-bold ${isPass ? "text-green-600" : "text-red-600"}`}
          >
            {result.score}
          </span>
        );
      },
    },
    {
      header: "Level Recommendation",
      accessor: "levelRecommendation",
      render: (result) =>
        result.levelRecommendation ? (
          <Badge type="success">{result.levelRecommendation}</Badge>
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      header: "Duration",
      accessor: "durationTaken",
      className: "text-gray-500",
    },
    {
      header: "Date",
      accessor: "date",
      className: "text-gray-500",
    },
    {
      header: "Action",
      accessor: "action",
      render: (result) => (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={Eye}
            onClick={() => {
              setSelectedResult(result);
              setIsReviewOpen(true);
            }}
          >
            Review
          </Button>
          {result.status === "Graded" && (
            <Button
              variant="primary"
              size="sm"
              icon={CheckCircle}
              onClick={() => {
                setSelectedResult(result);
                setIsAssignOpen(true);
              }}
            >
              Assign Class
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Placement Test Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Review hasil tes, kelola paket soal, dan tetapkan kelas untuk siswa.
        </p>
      </div>

      {/* --- TAB NAVIGATION --- */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("results")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === "results"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Student Results
          </button>
          <button
            onClick={() => setActiveTab("packages")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === "packages"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Test Packages
          </button>
        </nav>
      </div>

      {/* --- TAB CONTENT --- */}
      {activeTab === "results" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              icon={Activity}
              title="Tested This Month"
              value={totalTestedThisMonth}
            />
            <StatCard
              icon={Star}
              title="Average GE Score"
              value={averageGeScore}
              description="Based on General English tests"
            />
            <StatCard
              icon={FileClock}
              title="Pending Review"
              value={pendingReviewCount}
            />
          </div>
          <DataTable data={TestResultsData} columns={testResultColumns} />
        </div>
      )}

      {activeTab === "packages" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TestPackagesData.map((pkg) => (
            <TestPackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}

      {/* --- MODAL INTEGRATIONS --- */}
      <TestReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        data={selectedResult}
      />
      <AssignClassModal
        isOpen={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        data={selectedResult}
        onConfirm={handleAssignConfirm}
      />
    </div>
  );
};

export default TestsPage;
