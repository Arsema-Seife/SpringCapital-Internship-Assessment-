"use client";

// Dashboard page - the main page of the app
// All dashboard logic lives here: year selection, filtering, and stats calculation

import { useState } from "react";

import { salesData } from "../../data/sales";
import DashboardLayout from "../../components/templates/DashboardLayout";
import DashboardHeader from "../../components/organisms/DashboardHeader";
import StatsCard from "../../components/molecules/StatsCard";
import SalesChart from "../../components/organisms/SalesChart";

export default function DashboardPage() {
  // This state stores the currently selected year
  const [selectedYear, setSelectedYear] = useState("2024");

  // This state stores the minimum sales filter value (as a string from the input)
  const [minSales, setMinSales] = useState("");

  // Get the sales data for the selected year
  const yearData = salesData[selectedYear];

  // Filter sales above the minimum amount
  // If minSales is empty or 0, show all months
  const filteredData = yearData.filter((entry) => {
    if (!minSales || Number(minSales) === 0) return true;
    return entry.sales >= Number(minSales);
  });

  // Calculate total sales by adding all monthly values
  const totalSales = filteredData.reduce((sum, entry) => sum + entry.sales, 0);

  // Calculate average monthly sales
  const avgSales = filteredData.length > 0
    ? Math.round(totalSales / filteredData.length)
    : 0;

  // Find the month with the highest sales
  const highestEntry = filteredData.reduce(
    (max, entry) => (entry.sales > max.sales ? entry : max),
    filteredData[0] || { month: "N/A", sales: 0 }
  );

  // Find the month with the lowest sales
  const lowestEntry = filteredData.reduce(
    (min, entry) => (entry.sales < min.sales ? entry : min),
    filteredData[0] || { month: "N/A", sales: 0 }
  );

  return (
    <DashboardLayout>
      {/* Header: title, year selector, and filter */}
      <DashboardHeader
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        minSales={minSales}
        onMinSalesChange={setMinSales}
      />

      {/* Stats cards row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatsCard
          title="Total Sales"
          value={`$${totalSales.toLocaleString()}`}
        />
        <StatsCard
          title="Avg Monthly Sales"
          value={`$${avgSales.toLocaleString()}`}
        />
        <StatsCard
          title="Highest Month"
          value={`${highestEntry.month} ($${highestEntry.sales.toLocaleString()})`}
        />
        <StatsCard
          title="Lowest Month"
          value={`${lowestEntry.month} ($${lowestEntry.sales.toLocaleString()})`}
        />
      </div>

      {/* Sales chart */}
      <div className="mt-6">
        <SalesChart data={filteredData} />
      </div>
    </DashboardLayout>
  );
}
