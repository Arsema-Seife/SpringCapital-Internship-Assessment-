# Sales Dashboard

A simple sales dashboard built as an internship assessment project. It displays monthly sales data for 2022, 2023, and 2024 using charts and summary statistics.

---

## Technologies Used

- **Next.js 15** (App Router) - React framework for building the app
- **TypeScript** - Adds type safety to JavaScript
- **Tailwind CSS** - Utility-first CSS for styling
- **Recharts** - Chart library for React

---

## Folder Structure

```
sales-dashboard/
├── app/
│   ├── page.tsx              # Home page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard page
│   ├── layout.tsx            # Root layout (wraps all pages)
│   └── globals.css           # Global styles
├── components/
│   ├── atoms/
│   │   ├── Button.tsx        # Simple button
│   │   ├── Card.tsx          # White box wrapper
│   │   ├── Input.tsx         # Number input field
│   │   └── Select.tsx        # Dropdown select
│   ├── molecules/
│   │   ├── StatsCard.tsx     # Stat title + value card
│   │   ├── YearSelector.tsx  # Year dropdown
│   │   └── SalesFilter.tsx   # Minimum sales input
│   ├── organisms/
│   │   ├── DashboardHeader.tsx  # Title + controls
│   │   └── SalesChart.tsx       # Bar/Line/Pie chart
│   └── templates/
│       └── DashboardLayout.tsx  # Page layout wrapper
├── data/
│   └── sales.ts              # Mock sales data for 2022–2024 (inspired by Kaggle retail datasets)
└── README.md
```

---

## How to Install and Run

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and go to:

```
http://localhost:3000
```

---

## Features

### Home Page
- Project title and description
- Button that navigates to the dashboard

### Dashboard
- **4 Stats Cards** - Total Sales, Average Monthly Sales, Highest Month, Lowest Month
- **Year Selection** - Switch between 2022, 2023, and 2024
- **Sales Filter** - Enter a minimum sales value to filter out low months
- **Bar Chart** - Default chart showing monthly sales
- **Chart Switching** - Switch between Bar, Line, and Pie chart with buttons

---

## Future Improvements

- Connect to a real API instead of using mock data
- Add a search bar to look up specific months
- Better UI with animations and transitions
- User authentication (login/logout)
- Export data to CSV
- Compare multiple years side by side
