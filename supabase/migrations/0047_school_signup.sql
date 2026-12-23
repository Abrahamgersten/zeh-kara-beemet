-- דף המכירה לבתי ספר (batei-sefer/), אברהם 23.12: "תוסיף אפשרות להשמיע לתלמידים תוכן תורני ואיכותי בשיעורים או בזמן
-- הארוחות או להכניס לבית - תכין לי דף מכירה ממיר".
-- מנהל ממלא שם, בית ספר וטלפון, ומקבל מיד את הדף שלו (menahel/?k=<stats_key>): שורת horim-xxxxx ב-join_campaigns,
-- בדיוק כמו admin_create_manager_page (0041). אברהם מקבל הודעה בקבוצה "רוני" (Tools/school_stories/poll.py ברוני).
-- אין כאן כסף: זו התנסות. החיוב, אם וכאשר, נקבע איתו בשיחה.
-- school_story_events: המשפך של הדף (כניסה, האזנה לדוגמה, השמעה ברצף, בחירת מסלול, התחלת טופס, שליחה). נפרד מ-offer_events
-- (0038), כדי שהדוח השבועי של המנויים (money_report.py) לא יתערבב בבתי ספר.

create table if not exists school_story_leads (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  name          text not null check (length(name) between 2 and 80),
  school        text not null check (length(school) between 2 and 120),
  phone         text not null check (phone ~ '^972[0-9]{8,9}$'),
  plan          text not null check (plan in ('class', 'school', 'network')),
  channel       text check (channel is null or channel ~ '^[a-z0-9_-]{1,40}$'),
  visitor       text check (visitor is null or length(visitor) <= 64),
  campaign_code text not null,
  notified_at   timestamptz,
  status        text not null default 'trial' check (status in ('trial', 'paid', 'cancelled', 'closed')),
  note          text
);
create index if not exists school_story_leads_phone_idx on school_story_leads (phone, created_at);
create index if not exists school_story_leads_new_idx on school_story_leads (notified_at) where notified_at is null;
alter table school_story_leads enable row level security; -- no policies: only the function below and Avraham's tools

create or replace function submit_school_lead(p_name text, p_school text, p_phone text, p_plan text default 'school',
                                              p_channel text default null, p_visitor text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_alphabet constant text := 'abcdefghijklmnopqrstuvwxyz0123456789';
  v_name   text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 80);
  v_school text := left(regexp_replace(trim(coalesce(p_school, '')), '\s+', ' ', 'g'), 120);
  v_digits text := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  v_phone  text;
  v_plan   text := case when p_plan in ('class', 'school', 'network') then p_plan else 'school' end;
  v_chan   text := case when p_channel ~ '^[a-z0-9_-]{1,40}$' then p_channel else null end;
  v_vis    text := case when length(p_visitor) between 8 and 64 then p_visitor else null end;
  v_code   text;
  v_key    text;
  v_old    school_story_leads;
begin
  if length(v_name) < 2 then raise exception 'name'; end if;
  if length(v_school) < 2 then raise exception 'school'; end if;
  -- 050-1234567 / 0501234567 / 972501234567 / +972 50 123 4567, also a landline (02-1234567)
  if v_digits ~ '^0[0-9]{8,9}$' then v_phone := '972' || substr(v_digits, 2);
  elsif v_digits ~ '^972[0-9]{8,9}$' then v_phone := v_digits;
  else raise exception 'phone';
  end if;

  -- the same school from the same phone again: the page they already have (a second visit, a second press)
  select * into v_old from school_story_leads
   where phone = v_phone and lower(school) = lower(v_school) and status <> 'cancelled'
   order by created_at desc limit 1;
  if found then
    select stats_key into v_key from join_campaigns where code = v_old.campaign_code;
    if v_key is not null then
      return jsonb_build_object('stats_key', v_key, 'school', v_old.school, 'existing', true);
    end if;
  end if;

  if (select count(*) from school_story_leads where phone = v_phone and created_at > now() - interval '1 day') >= 3
     or (select count(*) from school_story_leads where created_at > now() - interval '1 day') >= 40 then
    raise exception 'busy';
  end if;

  loop
    v_code := 'horim-';
    for i in 1..5 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from join_campaigns where code = v_code);
  end loop;
  insert into join_campaigns (code, name, description)
  values (v_code, v_school, 'דף למנהל (menahel/), נרשם בעצמו בדף בתי הספר (batei-sefer/). ' || v_name)
  returning stats_key into v_key;
  insert into school_story_leads (name, school, phone, plan, channel, visitor, campaign_code)
  values (v_name, v_school, v_phone, v_plan, v_chan, v_vis, v_code);
  return jsonb_build_object('stats_key', v_key, 'school', v_school, 'existing', false);
end;
$$;
revoke execute on function submit_school_lead(text, text, text, text, text, text) from public;
grant execute on function submit_school_lead(text, text, text, text, text, text) to anon, authenticated;

-- הערה: school_events כבר תפוס בטבלה של אתר גיוס בתי הספר לעלון (Projects/גיוס בתי ספר לעלון, kind/step/campaign).
-- ההרצה הראשונה של הקובץ הזה הוסיפה לטבלה שלהם שני אינדקסים ופונקציה בשם school_event. כאן הם מוסרים, והטבלה שלהם
-- חוזרת בדיוק למה שהייתה (ה-RLS שלה כבר היה דלוק, והאתר שלהם כותב בה עם service_role).
drop function if exists school_event(text, text, text, text);
drop index if exists school_events_time_idx;
drop index if exists school_events_visitor_idx;

create table if not exists school_story_events (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event      text not null,
  plan       text,
  channel    text,
  visitor    text
);
create index if not exists school_story_events_time_idx on school_story_events (created_at);
create index if not exists school_story_events_visitor_idx on school_story_events (visitor, created_at);
alter table school_story_events enable row level security;

create or replace function school_story_event(p_event text, p_plan text default null, p_channel text default null, p_visitor text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_plan text := case when p_plan in ('class', 'school', 'network') then p_plan else null end;
  v_chan text := case when p_channel ~ '^[a-z0-9_-]{1,40}$' then p_channel else null end;
  v_vis  text := case when length(p_visitor) between 8 and 64 then p_visitor else null end;
begin
  if p_event is null or p_event not in ('view', 'taste', 'class', 'plan', 'form', 'sent') then return; end if;
  if v_vis is not null and exists (
    select 1 from school_story_events
     where visitor = v_vis and event = p_event and plan is not distinct from v_plan
       and created_at > now() - interval '1 day') then return; end if;
  if v_vis is not null and (select count(*) from school_story_events where visitor = v_vis and created_at > now() - interval '1 day') >= 60 then return; end if;
  if (select count(*) from school_story_events where created_at > now() - interval '1 minute') >= 600 then return; end if;
  insert into school_story_events (event, plan, channel, visitor) values (p_event, v_plan, v_chan, v_vis);
end;
$$;
revoke execute on function school_story_event(text, text, text, text) from public;
grant execute on function school_story_event(text, text, text, text) to anon, authenticated;
