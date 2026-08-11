/* Finance Fusion Hub - shared Supabase helper.
   This file uses the browser-safe publishable/anon key.
   Database security MUST be enforced with Supabase RLS.
*/
const SUPABASE_URL = "https://eovgrxhrhqqynjnazwkr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU";

window.financeFusionSupabase = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
