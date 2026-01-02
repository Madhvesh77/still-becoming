"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getEntryByDate, saveEntry } from "@/lib/entries";
import { getTodayDate } from "@/lib/date-utils";
import type { Entry } from "@/lib/supabase";

function WritePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get date from URL params or default to today
  const dateParam = searchParams.get("date") || getTodayDate();

  const [date, setDate] = useState(dateParam);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">(
    "idle"
  );

  // Load existing entry on mount or when date changes
  useEffect(() => {
    async function loadEntry() {
      setIsLoading(true);
      try {
        const entry = await getEntryByDate(date);
        if (entry) {
          setTitle(entry.title || "");
          setContent(entry.content);
        } else {
          // No entry exists for this date - reset form
          setTitle("");
          setContent("");
        }
      } catch (error) {
        console.error("Error loading entry:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadEntry();
  }, [date]);

  // Handle save
  async function handleSave() {
    if (!content.trim()) return;

    setIsSaving(true);
    setSaveStatus("idle");

    try {
      await saveEntry(date, title.trim() || null, content.trim());
      setSaveStatus("saved");

      // Clear saved status after 2 seconds
      setTimeout(() => {
        setSaveStatus("idle");
      }, 2000);
    } catch (error) {
      console.error("Error saving entry:", error);
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  }

  // Format date for display
  const displayDate = new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Date constraints: starts from Jan 1, 2026, no future dates
  const minDate = "2026-01-01";
  const maxDate = getTodayDate();

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-diary-text-dim">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header with date */}
        <div className="space-y-6">
          <button
            onClick={() => router.push("/")}
            className="text-diary-text-dim hover:text-diary-text transition-colors text-sm tracking-wide"
          >
            ← Home
          </button>

          <div className="space-y-2">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={minDate}
              max={maxDate}
              className="bg-transparent text-diary-text-dim text-sm border-none outline-none cursor-pointer hover:text-diary-text transition-colors"
            />
            <h1 className="text-2xl font-light text-diary-text-dim">
              {displayDate}
            </h1>
          </div>
        </div>

        {/* Entry form */}
        <div className="space-y-6">
          {/* Optional title */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (optional)"
            className="w-full bg-transparent text-diary-text text-xl font-light border-none outline-none placeholder:text-diary-text-dim/40"
          />

          {/* Content textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write..."
            rows={16}
            className="w-full bg-transparent text-diary-text font-light leading-relaxed border-none outline-none resize-none placeholder:text-diary-text-dim/40"
          />
        </div>

        {/* Save button and status */}
        <div className="flex items-center justify-between pt-6 border-t border-diary-accent">
          <div className="text-sm text-diary-text-dim">
            {saveStatus === "saved" && "Saved"}
            {saveStatus === "error" && "Error saving"}
          </div>

          <button
            onClick={handleSave}
            disabled={isSaving || !content.trim()}
            className="px-8 py-3 bg-diary-surface hover:bg-diary-accent transition-colors duration-300 text-diary-text font-light tracking-wide disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default function WritePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-diary-text-dim">Loading...</div>
        </main>
      }
    >
      <WritePageContent />
    </Suspense>
  );
}
