// DashboardHeader organism - shows the page title, year selector, and sales filter
// Groups multiple molecules together at the top of the dashboard

import YearSelector from "../molecules/YearSelector";
import SalesFilter from "../molecules/SalesFilter";

type DashboardHeaderProps = {
  selectedYear: string;
  onYearChange: (year: string) => void;
  minSales: string;
  onMinSalesChange: (value: string) => void;
};

export default function DashboardHeader({
  selectedYear,
  onYearChange,
  minSales,
  onMinSalesChange,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Sales Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Monthly sales overview by year</p>
      </div>

      {/* Controls: year dropdown and minimum sales filter */}
      <div className="flex flex-wrap gap-4 items-end">
        <YearSelector selectedYear={selectedYear} onYearChange={onYearChange} />
        <SalesFilter minSales={minSales} onMinSalesChange={onMinSalesChange} />
      </div>
    </div>
  );
}
