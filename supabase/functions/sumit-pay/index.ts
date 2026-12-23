// sumit-pay: card payments through Sumit (Roni, 2026-12-22, Avraham: "תבנה את זה בפועל").
// Map: רוני המתכנת/Tools/sumit/README.md. Database side: migrations/0042_sumit_pay.sql.
//
//   POST {action:"start", product:"plan"|"dream", ...order fields, test_key?}  -> {ok, url, order}
//        creates the order, opens a Sumit payment page (amount from pay_catalog, never from the browser)
//   POST {action:"confirm", product, order, payment}                         -> {ok, ...what the thank-you page shows}
//        the browser comes back from Sumit with OG-PaymentID; the payment is checked with Sumit, then access opens
//   POST/GET ?action=ipn&product=..&order=..                                  -> Sumit's server call after a payment
//        (same as confirm; covers a customer who closed the page before returning)
//   POST {action:"status"|"cancel", token, reason?}                          -> the signed-in subscriber's own subscription
//        cancel.html (22.12): stops the monthly card charge in Sumit; the site stays open until the paid period ends
//
// Live vs test: an order is charged on the real Sumit account only when its product is listed in SUMIT_LIVE.
// test_key (= SUMIT_TEST_KEY) sends it to the Sumit test organization instead (test cards, no money).
// A test payment opens access like a real one (that is the point of the test); test rows have is_test=true.

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE = "https://abrahamgersten.github.io/zeh-kara-beemet/";
const FN_URL = SB_URL + "/functions/v1/sumit-pay";
const GRACE_DAYS = 3; // a subscriber keeps access 3 days past the paid month, while the monthly charge is picked up

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

function env(name: string) {
  return (Deno.env.get(name) || "").trim();
}

function liveProducts() {
  return env("SUMIT_LIVE").split(",").map((s) => s.trim()).filter(Boolean);
}

async function sumit(path: string, body: Record<string, unknown>, test: boolean) {
  const p = test ? "SUMIT_TEST_" : "SUMIT_";
  const payload = { ...body, Credentials: { CompanyID: Number(env(p + "COMPANY_ID")), APIKey: env(p + "API_KEY") } };
  const r = await fetch("https://api.sumit.co.il" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const out = await r.json().catch(() => ({ Status: -1, UserErrorMessage: "bad response " + r.status }));
  return out as { Status: number; UserErrorMessage?: string; TechnicalErrorDetails?: string; Data?: any };
}

async function rpc(fn: string, args: Record<string, unknown>) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  const t = await r.text();
  if (!r.ok) throw new Error(`${fn}: ${r.status} ${t.slice(0, 300)}`);
  return t ? JSON.parse(t) : null;
}

async function select(table: string, query: string) {
  const r = await fetch(`${SB_URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
  });
  if (!r.ok) throw new Error(`${table}: ${r.status} ${(await r.text()).slice(0, 300)}`);
  return (await r.json()) as any[];
}

async function catalog(product: string, plan: string) {
  const rows = await select("pay_catalog", `product=eq.${encodeURIComponent(product)}&plan=eq.${encodeURIComponent(plan)}&select=*`);
  return rows[0] as { item_name: string; amount: number; monthly: number | null; first_days: number | null } | undefined;
}

function clean(v: unknown, max = 120) {
  return String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);
}

// ---------- start: create the order and the payment page ----------
async function start(b: any) {
  const product = b.product;
  if (product !== "plan" && product !== "dream") return json({ ok: false, reason: "product" }, 400);
  const testKey = env("SUMIT_TEST_KEY");
  const test = !!b.test_key && !!testKey && b.test_key === testKey;
  if (!test && !liveProducts().includes(product)) return json({ ok: false, reason: "closed" });

  let order: number, plan: string, customer: Record<string, unknown>, back: string;
  if (product === "plan") {
    plan = clean(b.plan, 10);
    // one plan since 22.12 (Avraham: 34 ₪ a month); the consent box under the form is required (migration 0045)
    if (plan !== "full") return json({ ok: false, reason: "plan" }, 400);
    if (b.consent !== true) return json({ ok: false, reason: "consent" });
    const r = await rpc("pay_new_plan_request", {
      p_phone: clean(b.phone, 30), p_email: clean(b.email, 190), p_plan: plan,
      p_visitor: b.visitor ? clean(b.visitor, 40) : null, p_source: b.c ? clean(b.c, 40) : null, p_test: test,
    });
    if (!r?.ok) return json(r || { ok: false });
    order = r.id;
    const email = clean(b.email, 190).toLowerCase();
    // 23.12: the name opens the welcome email (daily_plan/welcome_mail.py) and goes on the receipt (migration 0046)
    const name = clean(b.name, 60);
    if (name) await rest("PATCH", "plan_requests", `id=eq.${order}`, { name });
    customer = { Name: name || email, EmailAddress: email, Phone: clean(b.phone, 30), SearchMode: 0 };
    back = SITE + "offer.html";
  } else {
    plan = clean(b.plan, 10);
    const r = await rpc("pay_new_dream_order", {
      p_plan: plan, p_name: clean(b.name, 80), p_phone: clean(b.phone, 30),
      p_institution: b.institution ? clean(b.institution, 120) : null, p_source: b.c ? clean(b.c, 40) : null,
      p_from: Number.isInteger(b.from) ? b.from : null, p_visitor: b.visitor ? clean(b.visitor, 40) : null, p_test: test,
    });
    if (!r?.ok) return json({ ok: false, reason: r?.error || "order" });
    order = r.id;
    // the email (on the form since 23.12) is where Sumit sends the receipt; an order without one still works
    const email = clean(b.email, 190).toLowerCase();
    customer = { Name: clean(b.institution || b.name, 120), Phone: clean(b.phone, 30), SearchMode: 0,
      ...(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? { EmailAddress: email } : {}) };
    back = SITE + "chalom/buy/";
  }
  const item = await catalog(product, plan);
  if (!item) return json({ ok: false, reason: "plan" }, 400);
  if (product === "plan") {
    // what the buyer agreed to, kept with the order: the proof of consent is on the business (Consumer Protection Law 13א(ה))
    await rpc("pay_note_consent", {
      p_request: order,
      p_terms: `${item.amount} ₪ ל-${item.first_days ?? 14} הימים הראשונים, ואחריהם ${item.monthly} ₪ בכל חודש, עד ביטול`,
    });
  }

  const ext = `${product}-${order}`;
  const query = `p=${product}&o=${order}`;
  const res = await sumit("/billing/payments/beginredirect/", {
    Customer: customer,
    Items: [{ Item: { Name: product === "plan" ? item.item_name + " - שבועיים ראשונים" : item.item_name }, Quantity: 1, UnitPrice: Number(item.amount) }],
    VATIncluded: true,
    DocumentType: 1, // חשבונית מס קבלה
    MaximumPayments: 0, // no installments
    UpdateCustomerOnSuccess: true,
    ExternalIdentifier: ext,
    RedirectURL: b.debug_no_return && test ? "https://example.com/" : `${SITE}paid.html?${query}`,
    CancelRedirectURL: back + (back.includes("?") ? "&" : "?") + "cancelled=1",
    IPNURL: `${FN_URL}?action=ipn&${query}`,
    ExpirationHours: 6,
    Language: "Hebrew",
  }, test);
  const url = res?.Data?.RedirectURL;
  if (res.Status !== 0 || !url) {
    await rpc("pay_note_error", { p_product: product, p_order: order, p_error: "beginredirect: " + (res.UserErrorMessage || res.Status) });
    return json({ ok: false, reason: "provider" });
  }
  return json({ ok: true, url, order });
}

// ---------- status / cancel: the signed-in subscriber's own subscription (cancel.html) ----------
async function rest(method: string, table: string, query: string, body: unknown) {
  const r = await fetch(`${SB_URL}/rest/v1/${table}${query ? "?" + query : ""}`, {
    method,
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`${table}: ${r.status} ${(await r.text()).slice(0, 300)}`);
}

async function mySubscription(token: unknown) {
  const t = String(token ?? "");
  if (!t) return null;
  const u = await fetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_KEY, Authorization: `Bearer ${t}` } });
  if (!u.ok) return null;
  const email = String((await u.json())?.email || "").trim().toLowerCase();
  if (!email) return null;
  const rows = await select("subscribers", `email=eq.${encodeURIComponent(email)}&select=*`);
  return { email, s: rows[0] as any };
}

function describe(email: string, s: any) {
  const active = !!s && s.plan_status === "active" && (!s.current_period_end || new Date(s.current_period_end) > new Date());
  return {
    ok: true, email, active,
    until: s?.current_period_end ?? null, // null + active = access given by hand, without charges
    card: !!(s && s.provider === "sumit" && s.provider_subscription_id),
    cancelled: !!s?.cancel_requested_at,
  };
}

async function status(b: any) {
  const me = await mySubscription(b.token);
  if (!me) return { ok: false, reason: "login" };
  return describe(me.email, me.s);
}

async function cancel(b: any) {
  const me = await mySubscription(b.token);
  if (!me) return { ok: false, reason: "login" };
  const { email, s } = me;
  const d = describe(email, s);
  if (!d.active) return { ...d, ok: false, reason: "none" };
  if (d.cancelled) return { ...d, already: true };
  const reason = clean(b.reason, 500) || null;
  let stopped = false, error: string | null = null;
  if (d.card) {
    const reqs = await select("plan_requests", `email=eq.${encodeURIComponent(email)}&sumit_recurring_id=eq.${Number(s.provider_subscription_id)}&select=is_test&limit=1`);
    const test = !!reqs[0]?.is_test;
    const r = await sumit("/billing/recurring/cancel/", {
      Customer: { ID: Number(s.provider_customer_id) }, RecurringCustomerItemID: Number(s.provider_subscription_id),
    }, test);
    if (r.Status === 0) stopped = true;
    else error = "recurring/cancel: " + (r.UserErrorMessage || r.TechnicalErrorDetails || r.Status);
  }
  const now = new Date().toISOString();
  await rest("PATCH", "subscribers", `email=eq.${encodeURIComponent(email)}`, {
    cancel_requested_at: now, cancel_reason: reason, updated_at: now, ...(stopped ? { provider_subscription_id: null } : {}),
  });
  // Avraham hears of every cancellation (daily_plan/leads.py); one that Sumit did not stop he stops by hand within 3 business days
  await rest("POST", "plan_cancellations", "", { email, until: s.current_period_end, had_card: d.card, card_stopped: stopped, error, reason });
  return { ...d, cancelled: true, stopped, card: d.card };
}

// ---------- confirm: check the payment with Sumit and open access ----------
function findPaymentId(o: any): number | null {
  if (!o || typeof o !== "object") return null;
  for (const [k, v] of Object.entries(o)) {
    const key = k.toLowerCase().replace(/[^a-z]/g, "");
    if ((key === "ogpaymentid" || key === "paymentid") && /^\d{5,}$/.test(String(v))) return Number(v);
  }
  for (const v of Object.values(o)) {
    if (v && typeof v === "object") {
      const id = (v as any).ID ?? (v as any).Id;
      if (/^\d{5,}$/.test(String(id ?? "")) && "ValidPayment" in (v as any)) return Number(id);
      const deep = findPaymentId(v);
      if (deep) return deep;
    }
  }
  return null;
}

async function confirm(product: string, orderId: number, paymentId: number) {
  if ((product !== "plan" && product !== "dream") || !orderId || !paymentId) return { ok: false, reason: "input" };
  const table = product === "plan" ? "plan_requests" : "dream_orders";
  const rows = await select(table, `id=eq.${orderId}&select=*`);
  const o = rows[0];
  if (!o || o.pay_via !== "sumit") return { ok: false, reason: "order" };
  const test = !!o.is_test;

  const got = await sumit("/billing/payments/get/", { PaymentID: paymentId }, test);
  const p = got?.Data?.Payment;
  if (got.Status !== 0 || !p) return { ok: false, reason: "lookup" };
  const item = await catalog(product, o.plan);
  const problems: string[] = [];
  if (!p.ValidPayment) problems.push("not valid");
  if (p.ExternalIdentifier !== `${product}-${orderId}`) problems.push("other order");
  if (!item || Math.abs(Number(p.Amount) - Number(item.amount)) > 0.001) problems.push("amount " + p.Amount);
  if (problems.length) {
    if (p.ValidPayment) await rpc("pay_note_error", { p_product: product, p_order: orderId, p_error: `payment ${paymentId}: ${problems.join(", ")}` });
    return { ok: false, reason: p.ValidPayment ? "mismatch" : "declined" };
  }

  if (product === "dream") {
    const g = await rpc("pay_grant_dream", { p_order: orderId, p_customer: p.CustomerID, p_payment: paymentId, p_amount: p.Amount, p_test: test });
    if (!g?.ok) return { ok: false, reason: "grant" };
    return { ok: true, product, again: g.again, phone: g.phone, plan: g.plan, site: SITE + "yedani/" };
  }

  const g = await rpc("pay_grant_plan", {
    p_request: orderId, p_customer: p.CustomerID, p_payment: paymentId, p_amount: p.Amount, p_test: test, p_grace_days: GRACE_DAYS,
  });
  if (!g?.ok) return { ok: false, reason: "grant" };
  let recurringError = "";
  if (!g.again && !g.permanent && item?.monthly) {
    // the monthly charge, on the card that was just saved, from the day the paid first two weeks end
    const rec = await sumit("/billing/recurring/charge/", {
      Customer: { ID: p.CustomerID },
      Items: [{
        Item: { Name: item.item_name + " - חודשי", Duration_Months: 1 },
        Quantity: 1, UnitPrice: Number(item.monthly), Duration_Months: 1, Recurrence: 0, Date_Start: g.recurring_start,
      }],
      VATIncluded: true,
      DocumentType: 1,
      UpdateCustomerByEmail: true,
    }, test);
    const recId = (rec?.Data?.RecurringCustomerItemIDs || []).find((x: number) => x > 0);
    if (rec.Status === 0 && recId) await rpc("pay_set_recurring", { p_request: orderId, p_recurring: recId });
    else {
      recurringError = "recurring: " + (rec.UserErrorMessage || rec.TechnicalErrorDetails || rec.Status);
      await rpc("pay_note_error", { p_product: "plan", p_order: orderId, p_error: recurringError });
    }
  }
  return {
    ok: true, product, again: g.again, email: g.email, plan: g.plan, until: g.until, permanent: g.permanent,
    monthly: item?.monthly ?? null, group: env("SUBS_GROUP_LINK") || null,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const u = new URL(req.url);
  try {
    if (u.searchParams.get("action") === "ipn") {
      let body: any = {};
      const raw = await req.text().catch(() => "");
      try { body = JSON.parse(raw); } catch { body = Object.fromEntries(new URLSearchParams(raw)); }
      const pid = findPaymentId(Object.fromEntries(u.searchParams)) || findPaymentId(body);
      console.log("ipn", u.search, raw.slice(0, 2000));
      const out = await confirm(u.searchParams.get("p") || "", Number(u.searchParams.get("o")), pid || 0);
      console.log("ipn result", JSON.stringify(out));
      return json({ ok: true });
    }
    if (req.method !== "POST") return json({ ok: false }, 405);
    const b = await req.json().catch(() => ({}));
    if (b.action === "start") return await start(b);
    if (b.action === "confirm") return json(await confirm(b.product, Number(b.order), Number(b.payment)));
    if (b.action === "status") return json(await status(b));
    if (b.action === "cancel") return json(await cancel(b));
    return json({ ok: false, reason: "action" }, 400);
  } catch (e) {
    console.error(e);
    return json({ ok: false, reason: "server" }, 500);
  }
});
