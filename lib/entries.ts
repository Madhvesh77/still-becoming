"use server";

import { supabase } from "./supabase";
import type { Entry } from "./supabase";

/**
 * Fetch an entry for a specific date
 * @param date - ISO date string (YYYY-MM-DD)
 * @returns Entry if found, null otherwise
 */
export async function getEntryByDate(date: string): Promise<Entry | null> {
  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq("date", date)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      // No rows returned - entry doesn't exist
      return null;
    }
    console.error("Error fetching entry:", error);
    throw new Error("Failed to fetch entry");
  }

  return data;
}

/**
 * Create or update an entry for a specific date
 * @param date - ISO date string (YYYY-MM-DD)
 * @param title - Optional entry title
 * @param content - Entry content
 * @returns The created or updated entry
 */
export async function saveEntry(
  date: string,
  title: string | null,
  content: string
): Promise<Entry> {
  // Try to update existing entry first
  const { data: existingEntry } = await supabase
    .from("entries")
    .select("id")
    .eq("date", date)
    .single();

  if (existingEntry) {
    // Update existing entry
    const { data, error } = await supabase
      .from("entries")
      .update({ title, content })
      .eq("date", date)
      .select()
      .single();

    if (error) {
      console.error("Error updating entry:", error);
      throw new Error("Failed to update entry");
    }

    return data;
  } else {
    // Create new entry
    const { data, error } = await supabase
      .from("entries")
      .insert({ date, title, content })
      .select()
      .single();

    if (error) {
      console.error("Error creating entry:", error);
      throw new Error("Failed to create entry");
    }

    return data;
  }
}
