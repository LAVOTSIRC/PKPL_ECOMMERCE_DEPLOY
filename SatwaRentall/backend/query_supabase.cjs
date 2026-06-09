const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://bnteqctvnwaplnuarzrs.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJudGVxY3R2bndhcGxudWFyenJzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTI3NzA5OSwiZXhwIjoyMDk0ODUzMDk5fQ.ToGAZ8UebKOhdqhN6QsygRTuKN1TW35Dw3XIjmIdT5g';
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data, error } = await supabase
      .from("bookings")
      .select("*, vehicles(*), game_accounts(*)")
      .order("created_at", { ascending: false });
  console.log('Result:', data, error);
}

check();
