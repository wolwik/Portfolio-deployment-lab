import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pjfgsvkuiugqskvubbjl.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqZmdzdmt1aXVncXNrdnViYmpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM3NzY2NjUsImV4cCI6MjA4OTM1MjY2NX0.bhYrziYcqFAExHQCWoc-DVaOaHrszWHcAGrdKcuGApY";
export const supabase = createClient(supabaseUrl, supabaseKey);
