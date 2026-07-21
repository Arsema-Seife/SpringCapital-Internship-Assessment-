// SalesFilter molecule - lets the user type a minimum sales value
// Only months with sales >= that value will be shown in the chart
// Uses the Input atom

import Input from "../atoms/Input";

type SalesFilterProps = {
  minSales: string;
  onMinSalesChange: (value: string) => void;
};

export default function SalesFilter({ minSales, onMinSalesChange }: SalesFilterProps) {
  return (
    <Input
      label="Minimum Sales"
      value={minSales}
      onChange={onMinSalesChange}
      placeholder="e.g. 5000"
    />
  );
}
