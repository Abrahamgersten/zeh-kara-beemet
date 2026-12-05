-- אתר הטעימה של "ידעני והחלום הגדול" (chalom/) ודף המכירה שלו (chalom/buy/), אברהם 4.12.2026:
-- "אתר נוסף שרק הפרק הראשון זמין, ומי שלוחץ על שאר הפרקים מופנה לדף מכירה".
--
-- 1. dream_events: מעקב אחרי כל שלב במשפך (בלי שום פרט מזהה), כדי לדעת איפה אנשים נושרים.
--    action   page-open, play, heard (הפרק הסתיים), quiz-close, invite-view, invite-tap, invite-close,
--             band-tap, locked-tap, sticky-tap, buy-open, plan-<id>, order-open, order-sent, order-fail, pay-tap
--    source   קוד הקמפיין מה-?c= (parents, teachers...), או direct
--    audience family / school (מה-?for=school)
--    detail   מספר הפרק הנעול שנלחץ, או המסלול
--    אותו דפדפן ואותה פעולה נספרים פעם אחת ב-10 דקות.
-- 2. dream_orders: הזמנה מדף המכירה (מסלול, שם, טלפון, שם המוסד). אין סליקה באתר: אברהם חוזר ללקוח בוואטסאפ.
--    קריאה רק דרך מפתח הניהול (רוני המתכנת/Tools/dream_orders).

create table if not exists dream_events (
  id          bigint generated always as identity primary key,
  action      text not null,
  source      text,
  audience    text,
  detail      text,
  visitor     text,
  occurred_at timestamptz not null default now()
);
create index if not exists dream_events_time_idx on dream_events (occurred_at);
create index if not exists dream_events_visitor_idx on dream_events (visitor, action, occurred_at);
alter table dream_events enable row level security;

create or replace function log_dream_event(p_action text, p_visitor text default null, p_source text default null,
                                           p_audience text default null, p_detail text default null)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_visitor  text := p_visitor;
  v_source   text := nullif(lower(trim(coalesce(p_source, ''))), '');
  v_audience text := case when p_audience in ('family', 'school') then p_audience else null end;
  v_detail   text := nullif(lower(trim(coalesce(p_detail, ''))), '');
begin
  if p_action is null or p_action !~ '^[a-z0-9-]{2,40}$' then return; end if;
  if v_visitor is not null and v_visitor !~ '^[a-f0-9-]{16,40}$' then v_visitor := null; end if;
  if v_source is not null and v_source !~ '^[a-z0-9-]{2,40}$' then v_source := null; end if;
  if v_detail is not null and v_detail !~ '^[a-z0-9-]{1,20}$' then v_detail := null; end if;
  if v_visitor is not null and exists (
    select 1 from dream_events
    where visitor = v_visitor and action = p_action and coalesce(detail, '') = coalesce(v_detail, '')
      and occurred_at > now() - interval '10 minutes'
  ) then
    return;
  end if;
  if (select count(*) from dream_events where occurred_at > now() - interval '1 minute') >= 1000 then
    return;
  end if;
  insert into dream_events (action, source, audience, detail, visitor)
  values (p_action, v_source, v_audience, v_detail, v_visitor);
exception when others then
  return;
end;
$$;
revoke all on function log_dream_event(text, text, text, text, text) from public;
grant execute on function log_dream_event(text, text, text, text, text) to anon, authenticated;

create table if not exists dream_orders (
  id          bigint generated always as identity primary key,
  plan        text not null,
  name        text not null,
  phone       text not null,
  institution text,
  source      text,
  from_chapter int,
  visitor     text,
  status      text not null default 'new',   -- new / paid / cancelled (אברהם מעדכן דרך רוני)
  notified_at timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists dream_orders_time_idx on dream_orders (created_at);
alter table dream_orders enable row level security;

create or replace function dream_order(p_plan text, p_name text, p_phone text, p_institution text default null,
                                       p_source text default null, p_from int default null, p_visitor text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_name  text := left(trim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g')), 80);
  v_inst  text := nullif(left(trim(regexp_replace(coalesce(p_institution, ''), '[[:cntrl:]<>]', '', 'g')), 120), '');
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
  v_source text := nullif(lower(trim(coalesce(p_source, ''))), '');
  v_visitor text := p_visitor;
  v_id bigint;
begin
  if p_plan is null or p_plan not in ('family', 'class', 'school') then return jsonb_build_object('ok', false, 'error', 'plan'); end if;
  if length(v_name) < 2 then return jsonb_build_object('ok', false, 'error', 'name'); end if;
  if v_phone !~ '^\+?[0-9]{9,15}$' then return jsonb_build_object('ok', false, 'error', 'phone'); end if;
  if v_source is not null and v_source !~ '^[a-z0-9-]{2,40}$' then v_source := null; end if;
  if v_visitor is not null and v_visitor !~ '^[a-f0-9-]{16,40}$' then v_visitor := null; end if;
  -- אותה הזמנה שנשלחה פעמיים (לחיצה כפולה, רענון): נחשבת אחת
  select id into v_id from dream_orders
   where phone = v_phone and plan = p_plan and created_at > now() - interval '30 minutes' limit 1;
  if v_id is not null then return jsonb_build_object('ok', true, 'again', true); end if;
  -- בלם הצפה: לא יותר מ-40 הזמנות בשעה מכל העולם
  if (select count(*) from dream_orders where created_at > now() - interval '1 hour') >= 40 then
    return jsonb_build_object('ok', false, 'error', 'busy');
  end if;
  insert into dream_orders (plan, name, phone, institution, source, from_chapter, visitor)
  values (p_plan, v_name, v_phone, v_inst, v_source, case when p_from between 1 and 99 then p_from else null end, v_visitor);
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function dream_order(text, text, text, text, text, int, text) from public;
grant execute on function dream_order(text, text, text, text, text, int, text) to anon, authenticated;
