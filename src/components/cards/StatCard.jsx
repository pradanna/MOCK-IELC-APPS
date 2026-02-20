import React from "react";
import Card from "../ui/Card";

const StatCard = ({ title, value, icon: Icon, trend, trendUp }) => {
  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-gray-800">{value}</h3>

        {trend && (
          <div
            className={`flex items-center mt-2 text-xs font-medium ${trendUp ? "text-green-600" : "text-red-600"}`}
          >
            <span>{trend}</span>
            <span className="ml-1">vs last month</span>
          </div>
        )}
      </div>

      <div className="p-3 bg-primary-light/30 rounded-lg text-primary">
        <Icon size={24} />
      </div>
    </Card>
  );
};

export default StatCard;
