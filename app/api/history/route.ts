import { NextResponse } from "next/server";

let studyHistory: string[] = [];

export async function GET() {
  const sortedHistory = [...studyHistory].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return NextResponse.json({
    history: sortedHistory,
  });
}