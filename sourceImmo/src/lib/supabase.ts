/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

// Configuration Supabase
// Note: En production, ces valeurs devraient être dans des variables d'environnement (ex: .env)
// VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tdrfakjbxpykcbdxujea.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkcmZha2pieHB5a2NiZHh1amVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5MzI2NTEsImV4cCI6MjA4NzUwODY1MX0.dh_YDUkORq_qQnyzzsw7AiwQxGsvD4n5_BAyspyw6Yo';

export const supabase = createClient(supabaseUrl, supabaseKey);
