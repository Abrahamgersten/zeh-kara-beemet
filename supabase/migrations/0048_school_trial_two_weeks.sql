-- 0048: שבועיים ניסיון לבית ספר שנרשם בעצמו בדף המכירה (mosad/), ואחר כך הדף נחסם עד שמסדרים תשלום.
-- אברהם 23.12: "אני רוצה שזה יהיה שבועיים ואחרי שבועיים אני רוצה שזה יחסם, אלא אם כן מסדר תשלום.
-- התשלום יהיה מולנו בוואטסאפ."
--
-- school_story_leads.trial_ends: תחילת היום ה-15 בשעון ישראל, כלומר הדף פתוח עד סוף היום ה-14 אחרי ההרשמה
--   (נרשמו ב-23.12: פתוח עד 6.1 כולל). Tools/school_stories/poll.py --extend מאריך.
-- campaign_public_story_listens: דף שהניסיון שלו נגמר (או שנסגר/בוטל) מחזיר רק את השם ו-ended, בלי המספרים.
--   המספרים לא נמחקים: אחרי "שילם" (poll.py --paid N) הכול חוזר. דפים שאברהם פתח בעצמו (menahelim.html,
--   campaigns.html) אינם בטבלה הזו, ולכן אינם נחסמים לעולם.
-- הקישורים שהמנהל כבר שלח להורים הם דפי הסיפור הציבוריים (s/<slug>/?c=), וממשיכים לעבוד.

alter table school_story_leads add column if not exists trial_ends timestamptz;
update school_story_leads
   set trial_ends = (((created_at at time zone 'Asia/Jerusalem')::date + 15)::timestamp at time zone 'Asia/Jerusalem')
 where trial_ends is null;
alter table school_story_leads
  alter column trial_ends set default (((now() at time zone 'Asia/Jerusalem')::date + 15)::timestamp at time zone 'Asia/Jerusalem'),
  alter column trial_ends set not null;
-- poll.py: the reminder to Avraham two days before the end, and the message on the day the page closes (each once)
alter table school_story_leads add column if not exists remind_notified_at timestamptz;
alter table school_story_leads add column if not exists end_notified_at timestamptz;
alter table school_story_leads add column if not exists paid_at timestamptz;

-- the description said batei-sefer/ (the leaflet recruitment site); the signup is on mosad/
update join_campaigns set description = replace(description, '(batei-sefer/)', '(mosad/)')
 where code in (select campaign_code from school_story_leads) and description like '%(batei-sefer/)%';

create or replace function public.campaign_public_story_listens(p_key text)
returns jsonb
language plpgsql
stable security definer
set search_path to 'public'
as $function$
declare
  v_code text;
  v_name text;
  v_archived boolean;
  v_today timestamptz := date_trunc('day', now() at time zone 'Asia/Jerusalem') at time zone 'Asia/Jerusalem';
  v_lead school_story_leads;
begin
  if p_key is null or p_key !~ '^[a-f0-9]{16}$' then return null; end if;
  select code, name, archived into v_code, v_name, v_archived from join_campaigns where stats_key = p_key;
  if v_code is null then return null; end if;

  -- a school that opened its own page on mosad/: two weeks, then closed until it pays (0048)
  select * into v_lead from school_story_leads where campaign_code = v_code order by id desc limit 1;
  if found and v_lead.status <> 'paid' and (v_lead.status <> 'trial' or now() >= v_lead.trial_ends) then
    return jsonb_build_object('name', v_name, 'code', v_code, 'ended', true, 'trial_ends', v_lead.trial_ends,
                              'closed', v_lead.status in ('closed', 'cancelled'));
  end if;

  return jsonb_build_object(
    'name', v_name,
    'code', v_code,
    'archived', v_archived,
    'trial_ends', case when found and v_lead.status = 'trial' then v_lead.trial_ends end,
    'total', campaign_listen_counts(v_code),
    'plays_today', (select count(distinct coalesce(visitor, id::text)) from story_link_events_counted
                    where campaign_code = v_code and event_type = 'play' and occurred_at >= v_today),
    'plays_7d', (select count(distinct coalesce(visitor, id::text)) from story_link_events_counted
                 where campaign_code = v_code and event_type = 'play' and occurred_at >= v_today - interval '6 days'),
    'last', (select max(occurred_at) from story_link_events_counted where campaign_code = v_code),
    'stories', coalesce((
      select jsonb_agg(jsonb_build_object('slug', slug, 'opens', o, 'plays', p, 'finishes', f) order by p desc, o desc, slug)
      from (select slug,
                   count(distinct coalesce(visitor, id::text)) filter (where event_type = 'open') o,
                   count(distinct coalesce(visitor, id::text)) filter (where event_type = 'play') p,
                   count(distinct coalesce(visitor, id::text)) filter (where event_type = 'finish') f
            from story_link_events_counted where campaign_code = v_code group by slug) s), '[]'::jsonb));
end;
$function$;

create or replace function public.submit_school_lead(p_name text, p_school text, p_phone text, p_plan text default 'school',
                                                     p_channel text default null, p_visitor text default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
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
  v_new    school_story_leads;
begin
  if length(v_name) < 2 then raise exception 'name'; end if;
  if length(v_school) < 2 then raise exception 'school'; end if;
  -- 050-1234567 / 0501234567 / 972501234567 / +972 50 123 4567, also a landline (02-1234567)
  if v_digits ~ '^0[0-9]{8,9}$' then v_phone := '972' || substr(v_digits, 2);
  elsif v_digits ~ '^972[0-9]{8,9}$' then v_phone := v_digits;
  else raise exception 'phone';
  end if;

  -- the same school from the same phone again: the page they already have (a second visit, a second press),
  -- with its trial as it is (an ended trial is not started again by signing up again)
  select * into v_old from school_story_leads
   where phone = v_phone and lower(school) = lower(v_school) and status <> 'cancelled'
   order by created_at desc limit 1;
  if found then
    select stats_key into v_key from join_campaigns where code = v_old.campaign_code;
    if v_key is not null then
      return jsonb_build_object('stats_key', v_key, 'school', v_old.school, 'existing', true,
                                'trial_ends', case when v_old.status = 'trial' then v_old.trial_ends end,
                                'ended', v_old.status <> 'paid' and (v_old.status <> 'trial' or now() >= v_old.trial_ends));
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
  values (v_code, v_school, 'דף למנהל (menahel/), נרשם בעצמו בדף בתי הספר (mosad/). ' || v_name)
  returning stats_key into v_key;
  insert into school_story_leads (name, school, phone, plan, channel, visitor, campaign_code)
  values (v_name, v_school, v_phone, v_plan, v_chan, v_vis, v_code)
  returning * into v_new;
  return jsonb_build_object('stats_key', v_key, 'school', v_school, 'existing', false,
                            'trial_ends', v_new.trial_ends, 'ended', false);
end;
$function$;

grant execute on function public.campaign_public_story_listens(text) to anon, authenticated;
grant execute on function public.submit_school_lead(text, text, text, text, text, text) to anon, authenticated;
