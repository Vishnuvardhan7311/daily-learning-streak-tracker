"use client";

import { useEffect, useState } from "react";
import StudyButton from "@/components/StudyButton";
import { calculateStreak } from "@/lib/streakLogic";

export default function Home() {
  const [history, setHistory] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);

  const loadData = () => {
    const stored = localStorage.getItem("studyHistory");
    const dates: string[] = stored ? JSON.parse(stored) : [];

    setHistory(dates);
    setStreak(calculateStreak(dates));
  };

  useEffect(() => {
    loadData();
  }, []);

  const lastStudied =
    history.length > 0
      ? new Date(history[history.length - 1]).toDateString()
      : "None";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">

      <h1 className="text-5xl font-bold mb-10">
        Daily Learning Tracker
      </h1>

      <div className="border rounded-xl p-8 shadow-md text-center">

        <p className="text-lg">Current Streak: {streak} days</p>

        <p className="text-lg">Total Study Days: {history.length}</p>

        <p className="text-lg">Last Studied: {lastStudied}</p>

        <StudyButton onStudy={loadData} />

        <a
          href="/history"
          className="block mt-4 text-blue-600 underline"
        >
          View Study History
        </a>

      </div>
    </div>
  );
}