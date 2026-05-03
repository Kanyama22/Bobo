import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = typeof process !== 'undefined' && process.env.VITE_SUPABASE_URL ? process.env.VITE_SUPABASE_URL : import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = typeof process !== 'undefined' && process.env.VITE_SUPABASE_PUBLISHABLE_KEY ? process.env.VITE_SUPABASE_PUBLISHABLE_KEY : import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);