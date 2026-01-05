"use client";

export default function Navbar() {
  return (
    <nav className="w-full shadow-sm border-b bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold">
          Tailwind UI Library
        </h1>

        <div className="flex gap-3">

          {/* Components Page Button */}
          <button
            onClick={() => (window.location.href = "/components-page")}
            className="px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Components
          </button>

          {/* Docs Page Button */}
          <button
            onClick={() => (window.location.href = "/docs")}
            className="px-3 py-1 rounded-md border hover:bg-gray-100 transition"
          >
            Docs
          </button>

        </div>
      </div>
    </nav>
  );
}
