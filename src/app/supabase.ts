import { createClient } from "@supabase/supabase-js";

// url api

const supabaseKey = "sb_publishable_Hn2W1BeSSbw2oHZuSB5suw_sh7hvjjA";
const supabaseUrl = "https://ejmltnmkeclphtrkxojn.supabase.co";

export const supabase = createClient(supabaseUrl, supabaseKey);
