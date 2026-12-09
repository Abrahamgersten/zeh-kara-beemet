-- שתי תוכניות מנוי (אברהם, 2026-12-09):
--   'full'  - גישה לכל התכנים (מה שהיה עד היום). 1 ₪ בחודש הראשון ואז 26 ₪ לחודש.
--   'daily' - פרק חדש בכל יום בקבוצת וואטסאפ של המנויים, וגישה באתר לפרקים שנשלחו
--             בשבועיים האחרונים בלבד. 1 ₪ בחודש הראשון ואז 22 ₪ לחודש.
-- הנעילה עצמה נעשית בדפדפן (js/plan.js), כמו כל שער המנוי באתר הזה.
-- נוצר ע"י רוני המתכנת, 2026-12-09.

alter table subscribers add column if not exists plan text not null default 'full';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'subscribers_plan_check') then
    alter table subscribers add constraint subscribers_plan_check check (plan in ('full', 'daily'));
  end if;
end $$;

-- לוח הפרקים היומי: איזה פרק יוצא לקבוצה בכל יום. את הלוח ממלא Tools/daily_plan/schedule.py.
create table if not exists daily_plan_episodes (
  day        date primary key,
  slug       text not null check (slug ~ '^[a-z0-9-]{1,80}$'),
  created_at timestamptz not null default now()
);
alter table daily_plan_episodes enable row level security;

-- מנוי מחובר רואה רק את 14 הימים האחרונים (שעון ישראל), ולא את הימים שעוד לא הגיעו.
drop policy if exists "last two weeks" on daily_plan_episodes;
create policy "last two weeks" on daily_plan_episodes for select to authenticated
  using (day <= (now() at time zone 'Asia/Jerusalem')::date
     and day >  (now() at time zone 'Asia/Jerusalem')::date - 14);

grant select on daily_plan_episodes to authenticated;

-- הענקת גישה לפי תוכנית. שתי הפונקציות הישנות מוחלפות באותן פונקציות עם target_plan (ברירת מחדל: הכול).
drop function if exists admin_grant_subscriber(text, text);
create or replace function admin_grant_subscriber(target_email text, target_provider text default 'manual_admin', target_plan text default 'full')
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not authorized'; end if;
  if target_plan not in ('full', 'daily') then raise exception 'unknown plan'; end if;
  insert into subscribers (email, plan_status, provider, plan)
  values (lower(trim(target_email)), 'active', target_provider, target_plan)
  on conflict (email) do update
    set plan_status = 'active', provider = target_provider, plan = target_plan, current_period_end = null, updated_at = now();
end;
$$;
grant execute on function admin_grant_subscriber(text, text, text) to authenticated;

drop function if exists admin_grant_trial_subscriber(text, int);
create or replace function admin_grant_trial_subscriber(target_email text, months int default 1, target_plan text default 'full')
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not authorized'; end if;
  if months < 1 or months > 12 then raise exception 'months out of range'; end if;
  if target_plan not in ('full', 'daily') then raise exception 'unknown plan'; end if;
  insert into subscribers (email, plan_status, provider, current_period_end, plan)
  values (lower(trim(target_email)), 'active', 'manual_trial', now() + (months || ' months')::interval, target_plan)
  on conflict (email) do update
    set plan_status = 'active', provider = 'manual_trial', plan = target_plan,
        current_period_end = now() + (months || ' months')::interval, updated_at = now();
end;
$$;
grant execute on function admin_grant_trial_subscriber(text, int, text) to authenticated;

-- בקשות הצטרפות מדף המכירה (offer.html): טלפון, מייל להתחברות והתוכנית שנבחרה.
-- אין סליקה מחוברת: הבקשה מגיעה לאברהם (Tools/daily_plan/leads.py), והוא גובה ומעניק גישה.
create table if not exists plan_requests (
  id         bigint generated always as identity primary key,
  phone      text not null,
  email      text,
  plan       text not null check (plan in ('full', 'daily')),
  visitor    text,
  status     text not null default 'new' check (status in ('new', 'paid', 'canceled')),
  notified   boolean not null default false,
  created_at timestamptz not null default now()
);
alter table plan_requests enable row level security;

create or replace function plan_request(p_phone text, p_email text, p_plan text, p_visitor text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
  v_email text := lower(trim(coalesce(p_email, '')));
  v_vis   text := case when p_visitor ~ '^[a-f0-9-]{16,40}$' then p_visitor else null end;
begin
  if v_phone !~ '^\+?[0-9]{9,15}$' then return jsonb_build_object('ok', false, 'reason', 'phone'); end if;
  if v_email !~ '^[^@\s]{1,64}@[^@\s]{1,120}\.[a-z]{2,}$' then return jsonb_build_object('ok', false, 'reason', 'email'); end if;
  if p_plan not in ('full', 'daily') then return jsonb_build_object('ok', false, 'reason', 'plan'); end if;
  -- בלמים: לא יותר מ-200 בקשות ביום בסך הכול, ואותו טלפון עם אותה תוכנית פעם אחת ביום
  if (select count(*) from plan_requests where created_at > now() - interval '1 day') >= 200 then
    return jsonb_build_object('ok', true);
  end if;
  if exists (select 1 from plan_requests where phone = v_phone and plan = p_plan and created_at > now() - interval '1 day') then
    return jsonb_build_object('ok', true);
  end if;
  insert into plan_requests (phone, email, plan, visitor) values (v_phone, v_email, p_plan, v_vis);
  return jsonb_build_object('ok', true);
end;
$$;
grant execute on function plan_request(text, text, text, text) to anon, authenticated;

create or replace function admin_plan_requests()
returns setof plan_requests language plpgsql security definer set search_path = public stable as $$
begin
  if not is_admin() then raise exception 'not authorized'; end if;
  return query select * from plan_requests order by created_at desc limit 300;
end;
$$;
grant execute on function admin_plan_requests() to authenticated;
