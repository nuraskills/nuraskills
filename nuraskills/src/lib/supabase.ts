import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  'https://pouzvvmobccikoqeicte.supabase.co',
  'sb_publishable_E4wYCLElC3WlzbuNImOCSA_V8yGvQjL',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
