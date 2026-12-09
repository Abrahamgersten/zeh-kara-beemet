// מודול התחברות + זכאות משותף לכל הדפים (עברית ואנגלית כאחד - הלוגיקה
// לא תלוית-שפה, כל דף מעביר את הכתובות הרלוונטיות לו כפרמטרים).
// נוצר ע"י רוני המתכנת, 2026-09-22. ראו הפרוטוקול: "רוני המתכנת\Docs\פרוטוקול
// מערכת הרשמה ותשלום - זה קרה באמת.md".
//
// נטען כמודול ES (import), ישירות מה-CDN של Supabase - בלי שלב build, עקבי
// עם עקרון "אתר סטטי טהור" של האתר הזה.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "./supabase-config.js";

let _client = null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  if (!_client) _client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return _client;
}

export { isSupabaseConfigured };

export async function getSession() {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export function onAuthStateChange(callback) {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  supabase.auth.onAuthStateChange((_event, session) => callback(session));
}

export async function signInWithGoogle(redirectTo) {
  const supabase = getSupabaseClient();
  if (!supabase) return { error: "not configured" };
  return supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
}

export async function signInWithMagicLink(email, redirectTo) {
  const supabase = getSupabaseClient();
  if (!supabase) return { error: "not configured" };
  return supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
}

export async function signOut() {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  await supabase.auth.signOut();
}

/** קוראת claim_subscriber() (משייכת שורת subscribers תואמת-אימייל אם עוד לא
 * שויכה - לא עושה כלום אם אין התאמה), ואז מחזירה את שורת המנוי של המשתמש
 * המחובר (או null אם אין לו שורה כלל). */
export async function fetchEntitlement() {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  await supabase.rpc("claim_subscriber");
  const { data } = await supabase.from("subscribers").select("plan_status, email, current_period_end, plan").maybeSingle();
  return data || null;
}

/** פעיל, וגם - אם יש current_period_end (מנוי משלם עם תאריך-חידוש, או גישת-
 * נסיון שהוענקה ע"י אברהם ל-admin.html) - שהתאריך הזה עוד לא עבר. גישה
 * שהוענקה "לצמיתות" (admin_grant_subscriber) לא מקבלת current_period_end
 * בכלל, ולכן לעולם לא פוקעת מהבדיקה הזאת. */
export function isEntitled(row) {
  if (!row || row.plan_status !== "active") return false;
  if (!row.current_period_end) return true;
  return new Date(row.current_period_end).getTime() > Date.now();
}

/** מסירה את מסך-ה"טוען" (ראו class="auth-pending" ב-body של כל דף מוגן/ציבורי -
 * מונע הבזק תוכן לפני שהבדיקה הסתיימה). */
export function revealPage() {
  document.body.classList.remove("auth-pending");
}

/** תוכנית "פרק חדש כל יום" (plan = 'daily', אברהם 2026-12-09): טוענת את הפרקים של השבועיים האחרונים (הטבלה
 * daily_plan_episodes, שהשרת מגיש ממנה רק את 14 הימים האחרונים) ומוסרת אותם ל-js/plan.js, שנועל את השאר.
 * מנוי מלא: לא עושה כלום. מנוי מלא שמוסיף ?plan=daily לכתובת רואה את האתר כמו מנוי בתוכנית הזו (לבדיקה). */
export async function loadPlan(row) {
  const preview = /[?&]plan=daily(?:&|$)/.test(location.search);
  if (!preview && !(row && row.plan === "daily")) return;
  let list = [];
  try {
    const { data } = await getSupabaseClient().from("daily_plan_episodes").select("day, slug").order("day", { ascending: false });
    list = data || [];
  } catch (e) {
    // without the list every episode stays closed, and the bar says the first episode is on its way
  }
  window.zkbDailyPlan = list;
  if (window.ZkbPlan) window.ZkbPlan.set(list);
}

/** שער לדף מוגן (index.html/en/index.html בלבד): מוודא session + מנוי פעיל,
 * אחרת מפנה. מריצים ראשון בדף, לפני שה-app.js הרגיל בונה את התוכן.
 * מחזירה true רק כשהדף נחשף בפועל למשתמש זכאי (וכל שאר המקרים false) - כדי
 * שקוד תלוי-זכאות (כמו אתחול ווידג'ט הנקודות) ידע מתי מותר לו לרוץ. */
export async function guardGatedPage({ loginUrl, offerUrl }) {
  if (!isSupabaseConfigured()) {
    // המערכת עוד לא הוקמה (שלב פיתוח/לפני מסירה) - לא חוסמים, רק חושפים.
    revealPage();
    return false;
  }
  const session = await getSession();
  if (!session) {
    window.location.replace(loginUrl);
    return false;
  }
  const row = await fetchEntitlement();
  if (!isEntitled(row)) {
    window.location.replace(offerUrl);
    return false;
  }
  await loadPlan(row);
  revealPage();
  return true;
}
