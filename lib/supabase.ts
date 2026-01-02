import { createClient } from "@supabase/supabase-js";

// Supabase client configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Entry {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  title: string | null;
  content: string;
  created_at: string;
  updated_at: string;
}
