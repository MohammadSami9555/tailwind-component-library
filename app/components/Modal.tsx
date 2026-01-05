"use client";

import { useState } from "react";

export default function Modal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-center">

      {/* Open button */}
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Open Modal
      </button>

      {/* Overlay + Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-xl p-6 w-80 shadow-lg">
            <h2 className="text-xl font-semibold mb-2">
              Modal Title
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              This is a reusable Tailwind CSS modal component.
            </p>

            <button
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg"
            >
              Close
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
