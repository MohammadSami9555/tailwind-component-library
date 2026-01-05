"use client";

import { useState } from "react";

export default function Inputs() {
  const [show, setShow] = useState(false);

  return (
    <div className="w-full max-w-3xl space-y-4">

      {/* Text Input */}
      <div className="text-left">
        <label className="font-medium">Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full mt-1 rounded-xl border px-3 py-2 bg-white/70 backdrop-blur outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Email Input */}
      <div className="text-left">
        <label className="font-medium">Email</label>
        <input
          type="email"
          placeholder="Enter email"
          className="w-full mt-1 rounded-xl border px-3 py-2 bg-white/70 backdrop-blur outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Password Input */}
      <div className="text-left">
        <label className="font-medium">Password</label>

        <div className="flex items-center mt-1 border rounded-xl bg-white/70 backdrop-blur">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter password"
            className="w-full px-3 py-2 outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="px-3 text-sm"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div className="text-left">
        <label className="font-medium">Message</label>
        <textarea
          rows={3}
          placeholder="Write your message..."
          className="w-full mt-1 rounded-xl border px-3 py-2 bg-white/70 backdrop-blur outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Select */}
      <div className="text-left">
        <label className="font-medium">Select Option</label>
        <select
          className="w-full mt-1 rounded-xl border px-3 py-2 bg-white/70 backdrop-blur outline-none"
        >
          <option>React</option>
          <option>Next.js</option>
          <option>Tailwind CSS</option>
        </select>
      </div>

    </div>
  );
}
