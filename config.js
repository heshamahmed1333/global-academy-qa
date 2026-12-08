// Supabase Configuration for Global Academy Qatar
const SUPABASE_URL = "https://hmqebgiiruqhwpnkccxm.supabase.co";
const SUPABASE_KEY = "sb_publishable_6ljU_5RKXOsiuQStuIgdJg_pSg-iltA";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Secondary client used strictly by Admin to create new student/teacher accounts without losing current admin session
const supabaseAdminCreator = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

async function getCurrentUserAndProfile() {
  const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
  if (sessionError || !session) {
    return { user: null, profile: null };
  }
  const { data: profile, error: profileError } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  if (profileError) {
    return { user: session.user, profile: null };
  }
  return { user: session.user, profile };
}

async function logoutUser() {
  await supabaseClient.auth.signOut();
  window.location.href = "login.html";
}
