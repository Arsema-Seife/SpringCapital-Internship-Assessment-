// YearSelector molecule - lets the user pick a year (2022, 2023, 2024)
// Uses the Select atom

import Select from "../atoms/Select";

type YearSelectorProps = {
  selectedYear: string;
  onYearChange: (year: string) => void;
};

export default function YearSelector({ selectedYear, onYearChange }: YearSelectorProps) {
  // The three available years
  const years = ["2022", "2023", "2024"];

  return (
    <Select
      label="Select Year"
      value={selectedYear}
      onChange={onYearChange}
      options={years}
    />
  );
}
