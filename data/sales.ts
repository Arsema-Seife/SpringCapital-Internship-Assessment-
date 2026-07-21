// This file contains the mock sales data for 2022, 2023, and 2024
// Data is inspired by retail sales datasets found on Kaggle (https://www.kaggle.com/)
// Numbers are hand-crafted to reflect real seasonal patterns (higher in Q4, dips in Q1)
// No actual data is fetched from Kaggle — this is all local mock data

export const salesData: Record<string, { month: string; sales: number }[]> = {
  "2022": [
    { month: "Jan", sales: 4200 },
    { month: "Feb", sales: 3800 },
    { month: "Mar", sales: 5100 },
    { month: "Apr", sales: 4700 },
    { month: "May", sales: 5300 },
    { month: "Jun", sales: 6100 },
    { month: "Jul", sales: 5800 },
    { month: "Aug", sales: 6400 },
    { month: "Sep", sales: 5900 },
    { month: "Oct", sales: 7200 },
    { month: "Nov", sales: 8500 },
    { month: "Dec", sales: 9100 },
  ],
  "2023": [
    { month: "Jan", sales: 4800 },
    { month: "Feb", sales: 4200 },
    { month: "Mar", sales: 5600 },
    { month: "Apr", sales: 5100 },
    { month: "May", sales: 6200 },
    { month: "Jun", sales: 6800 },
    { month: "Jul", sales: 6300 },
    { month: "Aug", sales: 7100 },
    { month: "Sep", sales: 6700 },
    { month: "Oct", sales: 8100 },
    { month: "Nov", sales: 9400 },
    { month: "Dec", sales: 10200 },
  ],
  "2024": [
    { month: "Jan", sales: 5300 },
    { month: "Feb", sales: 4900 },
    { month: "Mar", sales: 6200 },
    { month: "Apr", sales: 5800 },
    { month: "May", sales: 7100 },
    { month: "Jun", sales: 7600 },
    { month: "Jul", sales: 7200 },
    { month: "Aug", sales: 8000 },
    { month: "Sep", sales: 7500 },
    { month: "Oct", sales: 9200 },
    { month: "Nov", sales: 10800 },
    { month: "Dec", sales: 11500 },
  ],
};
