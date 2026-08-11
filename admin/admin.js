/* =========================================================
   FINANCE FUSION HUB
   ADMIN - SUPABASE CONFIGURATION
   ========================================================= */

const SUPABASE_URL =
    "https://eovgrxhrhqqynjnazwkr.supabase.co";

const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU";


/* =========================================================
   INITIALIZE SUPABASE
   ========================================================= */

window.supabaseClient = null;

function initializeSupabase() {

    if (!window.supabase) {

        console.error(
            "Supabase library has not been loaded."
        );

        return false;
    }

    if (
        !SUPABASE_URL ||
        !SUPABASE_ANON_KEY ||
        SUPABASE_ANON_KEY === "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU"
    ) {

        console.error(
            "Supabase URL or anon key is missing."
        );

        return false;
    }

    try {

        window.supabaseClient =
            window.supabase.createClient(
                SUPABASE_URL,
                SUPABASE_ANON_KEY
            );

        console.log(
            "Supabase initialized successfully."
        );

        return true;

    } catch (error) {

        console.error(
            "Supabase initialization failed:",
            error
        );

        return false;
    }
}


/* =========================================================
   START
   ========================================================= */

initializeSupabase();