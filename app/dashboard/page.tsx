"use client";

import { useState } from "react";

export default function Dashboard() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <p>Total Study Days: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 bg-green-500 text-white rounded"
      >
        I Studied Today
      </button>
    </div>
  );
}