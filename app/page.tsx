import Link from "next/link";
import { getTodayDate } from "@/lib/date-utils";

export default function Home() {
  const today = getTodayDate();

  // Format today's date for display (e.g., "Thursday, January 2, 2026")
  const displayDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-2xl w-full space-y-12 text-center">
        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-4xl font-light tracking-wide">Still Becoming</h1>
          <p className="text-diary-text-dim text-lg font-light">
            {displayDate}
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4">
          <Link
            href={`/write?date=${today}`}
            className="inline-block px-12 py-4 bg-diary-surface hover:bg-diary-accent transition-colors duration-300 text-diary-text font-light text-lg tracking-wide"
          >
            Write
          </Link>

          <Link
            href="/calendar"
            className="text-diary-text-dim hover:text-diary-text transition-colors text-sm tracking-wide"
          >
            View Calendar
          </Link>
        </div>
      </div>
    </main>
  );
}
