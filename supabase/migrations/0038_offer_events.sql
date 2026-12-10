-- מדידת דף המכירה (אברהם, 10.12.2026: "תוודא שדף המכירה בנוי בצורה כמה שיותר ממירה"). בלי מדידה אין שיפור.
-- כל צעד נספר פעם אחת לדפדפן בחצי שעה: view (נכנס לדף), taste (התחיל לשמוע את הטעימה), choose (לחץ על תוכנית),
-- form (התחיל למלא), sent (שלח בקשה). channel הוא הערך של ?c= בקישור (group, waiting, status...), כדי לדעת מאיפה באים.
-- RLS בלי policy, והגישה רק דרך הפונקציה. הדוח: רוני המתכנת/Tools/daily_plan/offer_report.py. נוצר ע"י רוני המתכנת.
create table if not exists offer_events (
  id         bigint generated always as identity primary key,
  event      text not null,
  plan       text,
  channel    text not null default 'direct',
  visitor    text,
  created_at timestamptz not null default now()
);
create index if not exists offer_events_time_idx on offer_events (created_at);
create index if not exists offer_events_visitor_idx on offer_events (visitor, created_at);
alter table offer_events enable row level security;

create or replace function offer_event(p_event text, p_plan text default null, p_channel text default null, p_visitor text default null)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_vis  text := case when p_visitor ~ '^[a-f0-9-]{16,40}$' then p_visitor else null end;
  v_chan text := case when p_channel ~ '^[a-z0-9-]{1,30}$' then p_channel else 'direct' end;
  v_plan text := case when p_plan in ('daily', 'full') then p_plan else null end;
begin
  if p_event is null or p_event not in ('view', 'taste', 'choose', 'form', 'sent') then return; end if;
  if v_vis is not null and exists (
    select 1 from offer_events
     where visitor = v_vis and event = p_event and plan is not distinct from v_plan
       and created_at > now() - interval '30 minutes') then return; end if;
  if v_vis is not null and (select count(*) from offer_events where visitor = v_vis and created_at > now() - interval '1 day') >= 60 then return; end if;
  if (select count(*) from offer_events where created_at > now() - interval '1 minute') >= 600 then return; end if;
  insert into offer_events (event, plan, channel, visitor) values (p_event, v_plan, v_chan, v_vis);
exception when others then
  return;
end;
$$;
grant execute on function offer_event(text, text, text, text) to anon, authenticated;
