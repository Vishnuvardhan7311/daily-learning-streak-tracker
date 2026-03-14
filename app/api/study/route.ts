import { NextResponse } from "next/server";

let studyHistory: string[] = [];

export async function POST() {
  const today = new Date().toISOString().split("T")[0];

  if (studyHistory.includes(today)) {
    return NextResponse.json(
      { message: "You have already marked today." },
      { status: 400 }
    );
  }

  studyHistory.push(today);

  return NextResponse.json({
    message: "Study marked successfully!",
    history: studyHistory,
  });
}