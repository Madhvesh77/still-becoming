"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getEntryDatesForMonth } from "@/lib/entries";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  getMonthName,
  formatDateToISO,
} from "@/lib/calendar-utils";

export default function CalendarPage() {
  const router = useRouter();
  const today = new Date();
  const todayStr = formatDateToISO(today);

  // Diary starts from January 1, 2026
  const DIARY_START_YEAR = 2026;
  const DIARY_START_MONTH = 0; // January

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [entryDates, setEntryDates] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  // Load entry dates when month/year changes
  useEffect(() => {
    async function loadEntryDates() {
      setIsLoading(true);
      try {
        const dates = await getEntryDatesForMonth(currentYear, currentMonth);
        setEntryDates(new Set(dates));
      } catch (error) {
        console.error("Error loading entry dates:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadEntryDates();
  }, [currentYear, currentMonth]);

  // Navigation functions
  const goToPreviousMonth = () => {
    // Don't allow going before January 2026
    if (
      currentYear === DIARY_START_YEAR &&
      currentMonth === DIARY_START_MONTH
    ) {
      return;
    }

    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const canGoPrevious = !(
    currentYear === DIARY_START_YEAR && currentMonth === DIARY_START_MONTH
  );

  const goToNextMonth = () => {
    // Don't allow going beyond current month
    if (
      currentYear === today.getFullYear() &&
      currentMonth === today.getMonth()
    ) {
      return;
    }

    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const canGoNext = !(
    currentYear === today.getFullYear() && currentMonth === today.getMonth()
  );

  const goToCurrentMonth = () => {
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
  };

  // Generate calendar grid
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfWeek = getFirstDayOfMonth(currentYear, currentMonth);
  const monthName = getMonthName(currentMonth);

  // Create array of all dates in the month
  const dates: Array<{
    day: number;
    date: string;
    hasEntry: boolean;
    isToday: boolean;
    isFuture: boolean;
  }> = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(currentYear, currentMonth, day);
    const dateStr = formatDateToISO(dateObj);
    const isToday = dateStr === todayStr;
    const isFuture = dateStr > todayStr;

    dates.push({
      day,
      date: dateStr,
      hasEntry: entryDates.has(dateStr),
      isToday,
      isFuture,
    });
  }

  // Days of week labels
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-diary-text-dim hover:text-diary-text transition-colors text-sm tracking-wide"
          >
            ← Home
          </Link>

          <button
            onClick={goToCurrentMonth}
            className="text-diary-text-dim hover:text-diary-text transition-colors text-sm tracking-wide"
          >
            Today
          </button>
        </div>

        {/* Month/Year navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={goToPreviousMonth}
            disabled={!canGoPrevious}
            className="text-diary-text-dim hover:text-diary-text transition-colors text-2xl px-4 disabled:opacity-20 disabled:cursor-not-allowed"
          >
            ←
          </button>

          <h1 className="text-2xl font-light tracking-wide">
            {monthName} {currentYear}
          </h1>

          <button
            onClick={goToNextMonth}
            disabled={!canGoNext}
            className="text-diary-text-dim hover:text-diary-text transition-colors text-2xl px-4 disabled:opacity-20 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>

        {/* Calendar grid */}
        {isLoading ? (
          <div className="text-center text-diary-text-dim py-12">
            Loading...
          </div>
        ) : (
          <div className="space-y-4">
            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-diary-text-dim text-sm font-light py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar dates */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: firstDayOfWeek }).map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square" />
              ))}

              {/* Actual dates */}
              {dates.map(({ day, date, hasEntry, isToday, isFuture }) => {
                const baseClassName = `
                  aspect-square flex items-center justify-center
                  border transition-all duration-300
                  ${isToday ? "border-diary-text" : "border-diary-accent"}
                  ${
                    isFuture
                      ? "bg-transparent text-diary-text-dim/30 cursor-not-allowed"
                      : hasEntry
                      ? "bg-diary-surface text-diary-text hover:bg-diary-accent"
                      : "bg-transparent text-diary-text-dim hover:bg-diary-surface"
                  }
                  relative group
                `;

                if (isFuture) {
                  return (
                    <div key={date} className={baseClassName}>
                      <span className="text-sm font-light">{day}</span>
                      {hasEntry && (
                        <div className="absolute bottom-1 w-1 h-1 bg-diary-text rounded-full" />
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={date}
                    href={`/write?date=${date}`}
                    className={baseClassName}
                  >
                    <span className="text-sm font-light">{day}</span>
                    {hasEntry && (
                      <div className="absolute bottom-1 w-1 h-1 bg-diary-text rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-xs text-diary-text-dim pt-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-diary-accent bg-diary-surface" />
            <span>Has entry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-diary-text" />
            <span>Today</span>
          </div>
        </div>
      </div>
    </main>
  );
}
