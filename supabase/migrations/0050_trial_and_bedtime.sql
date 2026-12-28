-- שני דברים מאותה בקשה של אברהם, 28.12.2026:
--
-- 1. שבועיים התנסות בתוכנית המנויים. המילים שלו: "באתר שיהיה פתוח לחברים שניכנסים להתנסות של השבועיים בתוכנית המנויים
--    שהסיפורים יהיו מוגבלים ויהיה כתוב שהם זמינים למנויים - וכל שאר התכנים שיהיו פתוחים".
--    לכל מחזור יש קוד אחד, והקישור index.html?trial=<קוד> נמצא בתיאור של קבוצת ההתנסות בוואטסאפ. בלי התחברות.
--    ends_at ריק = המחזור עוד פתוח (אברהם עוד לא קבע מתי הוא נגמר). אחרי ends_at האתר מפנה לדף המנוי.
--    רוני המתכנת/Tools/daily_plan/trial.py מנהל את המחזורים; js/trial.js ו-js/plan.js עושים את השאר באתר.
--
-- 2. שאלה לפני השינה לתוכנית המנויים. המילים שלו: "אני רוצה שהשאלות לא יהיו מתוך הסיפורים, אלא שאני יוכל לבחור אותה
--    בממשק מיוחד שלי מתוך רשימת השאלות שנתתי לך ביום חמישי", "שהממשק יהיה צבעוני ויזמין כמה וכמה מבני המשפחה לענות",
--    "שזו שאלה שניתן להציג לילדים בזמן ההשכבה - לשמוע את התשובות ולענות והתשובות יופיעו בקבוצת המנויים".
--    הוא בוחר שאלה ליום ב-sheelot.html (רק הוא, is_admin). המשפחות עונות ב-sheela/?d=<יום>. כל בן משפחה הוא שורה
--    ב-kid_answers (מיגרציה 0049) עם slug = 'bq-YYYYMMDD', כך שהקומיקס במתנה והבחירה של הבוקר עובדים כמו בשאלה לילדים.
--    רוני המתכנת/Tools/daily_plan/bedtime.py מוסיף את השאלה להודעה של 17:00, ולמחרת ב-8:00 עד 15 תשובות.

-- ------------------------------------------------------------------ 1. trial cohorts

create table if not exists trial_cohorts (
  code        text primary key check (code ~ '^[a-f0-9]{16}$'),
  name        text not null check (length(name) between 1 and 60),
  group_code  text check (group_code is null or group_code ~ '^[A-Za-z0-9]{10,40}$'),
  starts_at   timestamptz,
  ends_at     timestamptz,
  created_at  timestamptz not null default now()
);
alter table trial_cohorts enable row level security; -- no policies: only the functions below and Avraham's tools

create table if not exists trial_events (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  code        text not null,
  visitor     text check (visitor is null or length(visitor) <= 64),
  kind        text not null check (kind in ('enter', 'lock', 'offer'))
);
create index if not exists trial_events_code_idx on trial_events (code, created_at);
alter table trial_events enable row level security;

create or replace function trial_state(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
stable
as $$
declare
  c trial_cohorts;
begin
  select * into c from trial_cohorts where code = lower(trim(coalesce(p_code, '')));
  if not found then
    return jsonb_build_object('valid', false);
  end if;
  return jsonb_build_object(
    'valid', true,
    'name', c.name,
    'ends_at', c.ends_at,
    'ended', c.ends_at is not null and c.ends_at <= now(),
    'started', c.starts_at is null or c.starts_at <= now());
end;
$$;

create or replace function trial_event(p_code text, p_visitor text, p_kind text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := lower(trim(coalesce(p_code, '')));
  v_vis  text := case when length(p_visitor) between 8 and 64 then p_visitor else null end;
begin
  if p_kind not in ('enter', 'lock', 'offer') or not exists (select 1 from trial_cohorts where code = v_code) then
    return;
  end if;
  -- "enter" once a day per browser; the other kinds up to 20 a day per browser
  if p_kind = 'enter' and v_vis is not null and exists (
       select 1 from trial_events where code = v_code and visitor = v_vis and kind = 'enter'
          and created_at > date_trunc('day', now() at time zone 'Asia/Jerusalem') at time zone 'Asia/Jerusalem') then
    return;
  end if;
  if v_vis is not null and (select count(*) from trial_events where visitor = v_vis and created_at > now() - interval '1 day') >= 20 then
    return;
  end if;
  insert into trial_events (code, visitor, kind) values (v_code, v_vis, p_kind);
end;
$$;

revoke all on function trial_state(text) from public;
revoke all on function trial_event(text, text, text) from public;
grant execute on function trial_state(text) to anon, authenticated;
grant execute on function trial_event(text, text, text) to anon, authenticated;

-- ------------------------------------------------------------------ 2. the bedtime question

create table if not exists bedtime_questions (
  day         date primary key,
  question    text not null check (length(question) between 5 and 300),
  topic       text check (topic is null or length(topic) <= 60),
  icon        text check (icon is null or icon ~ '^[a-z0-9-]{1,40}$'),
  picked_at   timestamptz not null default now()
);
alter table bedtime_questions enable row level security;

-- the answer page: the question of a day (not a day still to come), or with no day the newest one up to today
create or replace function bedtime_get(p_day date default null)
returns jsonb
language sql
security definer
set search_path = public
stable
as $$
  select to_jsonb(q) - 'picked_at'
    from bedtime_questions q
   where q.day <= (now() at time zone 'Asia/Jerusalem')::date
     and (p_day is null or q.day = p_day)
   order by q.day desc
   limit 1;
$$;

create or replace function admin_bedtime_pick(p_day date, p_question text, p_topic text default null, p_icon text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_q text := regexp_replace(trim(coalesce(p_question, '')), '\s+', ' ', 'g');
begin
  if not is_admin() then raise exception 'not admin'; end if;
  if p_day is null or p_day < (now() at time zone 'Asia/Jerusalem')::date - 1 then raise exception 'day'; end if;
  insert into bedtime_questions (day, question, topic, icon)
  values (p_day, v_q, nullif(trim(coalesce(p_topic, '')), ''), nullif(p_icon, ''))
  on conflict (day) do update set question = excluded.question, topic = excluded.topic, icon = excluded.icon, picked_at = now();
  return jsonb_build_object('day', p_day, 'question', v_q);
end;
$$;

create or replace function admin_bedtime_clear(p_day date)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not is_admin() then raise exception 'not admin'; end if;
  delete from bedtime_questions where day = p_day;
end;
$$;

-- his screen: the questions from 14 days back on, with how many family members answered and how many may be published
create or replace function admin_bedtime_list()
returns jsonb
language plpgsql
security definer
set search_path = public
stable
as $$
begin
  if not is_admin() then raise exception 'not admin'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'day', q.day, 'question', q.question, 'topic', q.topic, 'icon', q.icon,
             'answers', (select count(*) from kid_answers a where a.slug = 'bq-' || to_char(q.day, 'YYYYMMDD')),
             'consent', (select count(*) from kid_answers a where a.slug = 'bq-' || to_char(q.day, 'YYYYMMDD') and a.consent),
             'families', (select count(distinct coalesce(a.visitor, a.id::text)) from kid_answers a where a.slug = 'bq-' || to_char(q.day, 'YYYYMMDD')))
           order by q.day desc)
      from bedtime_questions q
     where q.day >= (now() at time zone 'Asia/Jerusalem')::date - 14), '[]'::jsonb);
end;
$$;

revoke all on function bedtime_get(date) from public;
revoke all on function admin_bedtime_pick(date, text, text, text) from public;
revoke all on function admin_bedtime_clear(date) from public;
revoke all on function admin_bedtime_list() from public;
grant execute on function bedtime_get(date) to anon, authenticated;
grant execute on function admin_bedtime_pick(date, text, text, text) to authenticated;
grant execute on function admin_bedtime_clear(date) to authenticated;
grant execute on function admin_bedtime_list() to authenticated;
