// StatsCard molecule - shows a single statistic (title + value)
// Uses the Card atom as the wrapper

import Card from "../atoms/Card";

type StatsCardProps = {
  title: string;
  value: string;
};

export default function StatsCard({ title, value }: StatsCardProps) {
  return (
    <Card>
      {/* Stat label */}
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      {/* Stat value */}
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </Card>
  );
}
