"use client";

import { useState } from "react";

const tabs = ["Home", "Profile", "Settings"];

export default function Tabs() {
  const [active, setActive] = useState("Home");

  return (
    <div className="w-full max-w-md">
      <div className="flex justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-2 rounded-lg border transition 
              ${
                active === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-gray-100"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4 p-4 rounded-xl border bg-white/60 backdrop-blur">
        {active === "Home" && <p>Welcome to home tab 🏠</p>}
        {active === "Profile" && <p>Your profile information 👤</p>}
        {active === "Settings" && <p>Update your settings ⚙️</p>}
      </div>
    </div>
  );
}
