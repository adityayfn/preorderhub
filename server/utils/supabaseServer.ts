import { createClient, SupabaseClient } from "@supabase/supabase-js"

// Taruh variabel di luar agar jadi Singleton (tidak dibuat ulang tiap request)
let supabaseInstance: SupabaseClient | null = null

export const useServerSupabase = () => {
  // Hanya buat instance jika belum ada
  if (!supabaseInstance) {
    // ✅ AMAN: Dipanggil di dalam fungsi yang dieksekusi oleh API
    const config = useRuntimeConfig()

    supabaseInstance = createClient(
      config.public.supabaseUrl,
      config.public.supabasePublishableKey,
    )
  }

  return supabaseInstance
}
