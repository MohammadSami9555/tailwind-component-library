"use client";

import { useState } from "react";

export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative">
      <pre className="bg-black text-white p-4 rounded-xl overflow-x-auto">
        {code}
      </pre>

      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 px-2 py-1 text-sm bg-white text-black rounded-md"
      >
        {copied ? "Copied ✔" : "Copy"}
      </button>
    </div>
  );
}
