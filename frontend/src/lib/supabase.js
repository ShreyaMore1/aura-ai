import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rirledodrqrbatrgwidj.supabase.co";

const supabaseKey = "sb_publishable_jTmaVdxJGKoVhz1yFWR_9Q_xCokdpH7";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);