"use client";

import { useState } from "react";

type ToastType = "success" | "error" | "warning" | "info";

export default function Toast() {
  const [toasts, setToasts] = useState<
    { id: number; message: string; type: ToastType }[]
  >([]);

  const showToast = (message: string, type: ToastType) => {
    const id = Date.now();
    setToasts([...toasts, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2000);
  };

  return (
    <div className="space-y-3">
      {/* Buttons */}
      <div className="flex gap-2 flex-wrap justify-center">
        <button
          onClick={() => showToast("Saved successfully!", "success")}
          className="px-3 py-1 rounded-lg bg-green-600 text-white"
        >
          Success
        </button>

        <button
          onClick={() => showToast("Something went wrong!", "error")}
          className="px-3 py-1 rounded-lg bg-red-600 text-white"
        >
          Error
        </button>

        <button
          onClick={() => showToast("Be careful!", "warning")}
          className="px-3 py-1 rounded-lg bg-yellow-500 text-black"
        >
          Warning
        </button>

        <button
          onClick={() => showToast("Here is some info", "info")}
          className="px-3 py-1 rounded-lg bg-blue-600 text-white"
        >
          Info
        </button>
      </div>

      {/* Toast container */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`
              px-4 py-2 rounded-xl shadow text-white
              ${
                t.type === "success"
                  ? "bg-green-600"
                  : t.type === "error"
                  ? "bg-red-600"
                  : t.type === "warning"
                  ? "bg-yellow-600"
                  : "bg-blue-600"
              }
            `}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
