"use client";

import { useState } from "react";

export default function StudyButton({ onStudy }: { onStudy: () => void }) {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    const today = new Date().toISOString().split("T")[0];

    const stored = localStorage.getItem("studyHistory");
    const history: string[] = stored ? JSON.parse(stored) : [];

    if (history.includes(today)) {
      setMessage("You already marked today.");
      return;
    }

    const updated = [...history, today];

    localStorage.setItem("studyHistory", JSON.stringify(updated));

    setMessage("Study marked successfully!");

    onStudy();
  };

  return (
    <div>
      <button
        onClick={handleClick}
        className="bg-green-500 text-white px-6 py-3 rounded mt-4"
      >
        I Studied Today
      </button>

      {message && (
        <p className="mt-3 text-sm text-gray-700">{message}</p>
      )}
    </div>
  );
}