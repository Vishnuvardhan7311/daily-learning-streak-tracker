"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("studyHistory");
    const dates: string[] = stored ? JSON.parse(stored) : [];

    const sortedDates = [...dates].sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime()
    );

    setHistory(sortedDates);
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen pt-12">
      <h1 className="text-4xl font-bold mb-8">Study History</h1>

      {history.length === 0 ? (
        <p className="text-lg">No study records yet.</p>
      ) : (
        <div className="border rounded-xl shadow-md p-6 w-[350px]">
          <ul className="space-y-3">
            {history.map((date, index) => (
              <li
                key={index}
                className="border-b pb-2 text-lg last:border-b-0"
              >
                {new Date(date).toDateString()}
              </li>
            ))}
          </ul>
        </div>
      )}

      <a
        href="/"
        className="mt-6 text-blue-600 underline"
      >
        Back to Dashboard
      </a>
    </div>
  );
}