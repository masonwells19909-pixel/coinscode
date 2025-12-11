import { createClient } from '@supabase/supabase-js';

// Use environment variables if available, otherwise fallback to the provided credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ghfkccclghbeosuupadb.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoZmtjY2NsZ2hiZW9zdXVwYWRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzOTMyMzEsImV4cCI6MjA4MDk2OTIzMX0.k6p6IDEIY1jB2nYhF8weOHhmOCPPK-Yudk_tvFO4xAc';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  balance: number;
  ads_watched: number;
  referral_code: string;
  referrer_id: string | null;
  vip_level: number;
  mining_balance: number;
  last_withdrawal: string | null;
  created_at: string;
};
