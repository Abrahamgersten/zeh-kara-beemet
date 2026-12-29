-- 0052: טלפון מחוץ לישראל בהרשמה של בית ספר מהדף באנגלית (en/mosad/).
-- אברהם 30.12: "תתרגם גם את זה קרה באמת עבור בתי ספר את דף הנחיתה".
-- עד עכשיו הטבלה קיבלה רק מספר ישראלי (school_story_leads_phone_check: ^972[0-9]{8,9}$), ולכן מנהל באמריקה
-- לא יכול להירשם. הדף באנגלית יודע את זה: כשהשרת מחזיר 'phone' על מספר בינלאומי, הוא מציע לשלוח לנו
-- את הפרטים בוואטסאפ (en/mosad/js/mosad.js, showIntl). אחרי המיגרציה הזו ההרשמה עוברת לבד.
--
-- ⚠️ נכתב ולא הורץ (30.12). להריץ רק אחרי מילה של אברהם:
--   cd "C:\Users\abrah\Desktop\Projects\רוני המתכנת\Tools\dream_orders"
--   python db.py "C:\Users\abrah\Desktop\Projects\זה קרה באמת\supabase\migrations\0052_school_lead_intl_phone.sql"
--
-- מה משתנה:
--   1. הטלפון נשמר בספרות בלבד, עם קידומת המדינה, בכל מדינה (E.164 בלי '+': 8 עד 15 ספרות).
--   2. submit_school_lead: מספר ישראלי בדיוק כמו קודם (0501234567 / 972501234567 / +972...). חדש:
--      '+' או '00' לפני המספר = מספר בינלאומי; 1 ואחריו 10 ספרות אמריקאיות = ארה"ב/קנדה;
--      10 ספרות אמריקאיות בלי קידומת (212-555-0123) = ארה"ב/קנדה (נשמר עם 1 לפניו).
--   3. תיאור הקמפיין של מי שנרשם מהדף באנגלית (channel 'en' או 'en-...') אומר שהדף שלו באנגלית.
--      לכל בית ספר אחר התיאור זהה לקודם, מילה במילה.
-- מה לא משתנה: תקופת הניסיון (ברירת המחדל של trial_ends, מ-0051), הבדיקה של "אותו בית ספר מאותו טלפון",
-- המגבלות (3 ביום מאותו טלפון, 40 ביום בסך הכול) והקוד horim-xxxxx.

alter table school_story_leads drop constraint if exists school_story_leads_phone_check;
alter table school_story_leads add constraint school_story_leads_phone_check check (phone ~ '^[1-9][0-9]{7,14}$');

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
  v_raw    text := trim(coalesce(p_phone, ''));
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
  if v_raw like '+%' or v_digits like '00%' then
    -- an international number: +1 212 555 0123, 001 212 555 0123, +44 20 7946 0958, +972 50 123 4567
    v_phone := regexp_replace(v_digits, '^00', '');
    if v_phone like '972%' then
      if v_phone !~ '^972[0-9]{8,9}$' then raise exception 'phone'; end if;
    elsif v_phone !~ '^[1-9][0-9]{7,14}$' then raise exception 'phone';
    end if;
  -- 050-1234567 / 0501234567 / 972501234567, also a landline (02-1234567): as before
  elsif v_digits ~ '^0[0-9]{8,9}$' then v_phone := '972' || substr(v_digits, 2);
  elsif v_digits ~ '^972[0-9]{8,9}$' then v_phone := v_digits;
  -- the US and Canada: 1 212 555 0123, or the ten digits alone (212-555-0123)
  elsif v_digits ~ '^1[2-9][0-9]{2}[2-9][0-9]{6}$' then v_phone := v_digits;
  elsif v_digits ~ '^[2-9][0-9]{2}[2-9][0-9]{6}$' then v_phone := '1' || v_digits;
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
  values (v_code, v_school,
          case when v_chan = 'en' or v_chan like 'en-%'
               then 'דף למנהל באנגלית (en/menahel/), נרשם בעצמו בדף בתי הספר באנגלית (en/mosad/). '
               else 'דף למנהל (menahel/), נרשם בעצמו בדף בתי הספר (mosad/). ' end || v_name)
  returning stats_key into v_key;
  insert into school_story_leads (name, school, phone, plan, channel, visitor, campaign_code)
  values (v_name, v_school, v_phone, v_plan, v_chan, v_vis, v_code)
  returning * into v_new;
  return jsonb_build_object('stats_key', v_key, 'school', v_school, 'existing', false,
                            'trial_ends', v_new.trial_ends, 'ended', false);
end;
$function$;

grant execute on function public.submit_school_lead(text, text, text, text, text, text) to anon, authenticated;
