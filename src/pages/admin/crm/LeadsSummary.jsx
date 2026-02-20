import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Users, Calendar, TrendingUp } from "lucide-react";

// Generate mock data for the last 7 days
const chartData = Array.from({ length: 7 })
  .map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      name: date.toLocaleDateString("id-ID", { weekday: "short" }),
      Leads: Math.floor(Math.random() * 15) + 5, // Random leads between 5 and 20
    };
  })
  .reverse();

const StatCard = ({ title, value, icon, color, trend }) => (
  <div className={`p-5 rounded-xl border ${color} shadow-sm`}>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        {trend && (
          <p className="text-xs font-medium text-green-600 mt-1">{trend}</p>
        )}
      </div>
      <div className="p-2 bg-white rounded-lg shadow-sm">{icon}</div>
    </div>
  </div>
);

const LeadsSummary = () => {
  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Leads"
          value="1,284"
          icon={<Users size={20} className="text-blue-600" />}
          color="bg-blue-50 border-blue-100"
        />
        <StatCard
          title="Leads Bulan Ini"
          value="152"
          icon={<Calendar size={20} className="text-purple-600" />}
          color="bg-purple-50 border-purple-100"
        />
        <StatCard
          title="Conversion Rate"
          value="24.5%"
          trend="+2.1% dari bulan lalu"
          icon={<TrendingUp size={20} className="text-green-600" />}
          color="bg-green-50 border-green-100"
        />
      </div>

      {/* Chart Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Tren Masuknya Leads (7 Hari Terakhir)
        </h3>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <AreaChart
              data={chartData}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.5rem",
                  borderColor: "#e5e7eb",
                }}
              />
              <Area
                type="monotone"
                dataKey="Leads"
                stroke="#2563eb"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorLeads)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default LeadsSummary;
