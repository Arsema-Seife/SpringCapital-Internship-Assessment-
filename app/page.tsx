// Home page - the landing page of the app
// Shows the project title, a short description, and a button to go to the dashboard

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center px-6">
        {/* Project title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Sales Dashboard
        </h1>

        {/* Short description */}
        <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
          A simple yearly sales overview built with Next.js, Tailwind CSS, and Recharts.
          View monthly trends for 2022, 2023, and 2024.
        </p>

        {/* Button that navigates to the dashboard page */}
        <Link
          href="/dashboard"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-blue-700 transition-colors"
        >
          View Dashboard
        </Link>
      </div>
    </div>
  );
}
