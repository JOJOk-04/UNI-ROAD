import { createClient } from '@supabase/supabase-js'

// Estos datos los sacas de tu panel de Supabase (Settings > API)
const supabaseUrl = 'https://evjdzqoeqiagxwrrvojw.supabase.co'
const supabaseAnonKey = 'sb_publishable_qzoB4y74Z8eRfjs-xXv8Gw_QTTqN7Ms'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)