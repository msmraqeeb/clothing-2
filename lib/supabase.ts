
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nwwmgaqvfxotobgvljni.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53d21nYXF2ZnhvdG9iZ3Zsam5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0OTUyMDAsImV4cCI6MjA4NTA3MTIwMH0.kifnmijCMD54wTHybDvcE5UFVq04oGNxp3mfXOMonMI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
