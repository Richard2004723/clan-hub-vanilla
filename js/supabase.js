// /js/supabase.js

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// Replace with your actual Supabase URL and Anon Key
const SUPABASE_URL = 'https://otehnaiayqzkagtfupha.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90ZWhuYWlheXF6a2FndGZ1cGhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0MDExODUsImV4cCI6MjA3NDk3NzE4NX0.-qa9SwYJf2RWcnlR5NoOvYJbmECEzViPwARr6gG9AQU';

// Export the client so we can use it in other files
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);