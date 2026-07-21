"use client";

// SalesChart organism - renders a Bar, Line, or Pie chart using Recharts
// The chart type is switched using three buttons at the top

import { useState } from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";

import Button from "../atoms/Button";
import Card from "../atoms/Card";

// The shape of each data point passed into this component
type SaleEntry = {
  month: string;
  sales: number;
};

type SalesChartProps = {
  data: SaleEntry[];
};

// Colors used for the Pie chart slices
const PIE_COLORS = [
  "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899",
  "#f59e0b", "#10b981", "#14b8a6", "#f97316",
  "#ef4444", "#84cc16", "#06b6d4", "#a855f7",
];

export default function SalesChart({ data }: SalesChartProps) {
  // This state tracks which chart type is currently selected
  const [chartType, setChartType] = useState("Bar");

  return (
    <Card>
      {/* Chart title and chart type buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">Monthly Sales</h2>

        {/* Buttons to switch between Bar, Line, and Pie charts */}
        <div className="flex gap-2">
          <Button label="Bar" onClick={() => setChartType("Bar")} active={chartType === "Bar"} />
          <Button label="Line" onClick={() => setChartType("Line")} active={chartType === "Line"} />
          <Button label="Pie" onClick={() => setChartType("Pie")} active={chartType === "Pie"} />
        </div>
      </div>

      {/* The chart area */}
      <ResponsiveContainer width="100%" height={350}>
        <>
          {/* Bar Chart */}
          {chartType === "Bar" && (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Sales"]} />
              <Legend />
              <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}

          {/* Line Chart */}
          {chartType === "Line" && (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Sales"]} />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          )}

          {/* Pie Chart */}
          {chartType === "Pie" && (
            <PieChart>
              <Pie
                data={data}
                dataKey="sales"
                nameKey="month"
                cx="50%"
                cy="50%"
                outerRadius={130}
                label={({ month, sales }) => `${month}: $${sales.toLocaleString()}`}
              >
                {/* Each slice gets a different color */}
                {data.map((_, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Sales"]} />
            </PieChart>
          )}
        </>
      </ResponsiveContainer>
    </Card>
  );
}
