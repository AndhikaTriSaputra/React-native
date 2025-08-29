
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient, processLock } from '@supabase/supabase-js'

export const supabase = createClient(
  "https://rxeanxdlqbzdqlidfccb.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4ZWFueGRscWJ6ZHFsaWRmY2NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4MTk2MzYsImV4cCI6MjA3MTM5NTYzNn0.oFqq_Dy7LhvlQRGmBFX9jH57Kw4w66botm6YV5juAkY",
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      lock: processLock,
    },
  })
        