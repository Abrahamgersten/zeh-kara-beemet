-- דף המנהל (menahel/?k=<stats_key>, אברהם 20.12): מנהל ששולח סיפורים להורים רואה כמה הורים נכנסו, לחצו נגן
-- והקשיבו עד הסוף, בסך הכול ובכל סיפור. רק פונקציה לקריאה, בלי טבלה חדשה: כל כניסה כבר נרשמת שורה אחת
-- ב-story_link_events (0016), והספירה היא מ-story_link_events_counted, כמו בשאר הדוחות.
-- מחזירה גם את קוד הקמפיין, כדי שהדף יבנה את הקישורים עם הקוד. הקוד ממילא גלוי בכל קישור ששולחים; את המספרים
-- רואה רק מי שיש לו stats_key.
create or replace function campaign_public_story_listens(p_key text)
returns jsonb language plpgsql security definer set search_path = public stable as $$
declare
  v_code text;
  v_name text;
  v_archived boolean;
  v_today timestamptz := date_trunc('day', now() at time zone 'Asia/Jerusalem') at time zone 'Asia/Jerusalem';
begin
  if p_key is null or p_key !~ '^[a-f0-9]{16}$' then return null; end if;
  select code, name, archived into v_code, v_name, v_archived from join_campaigns where stats_key = p_key;
  if v_code is null then return null; end if;
  return jsonb_build_object(
    'name', v_name,
    'code', v_code,
    'archived', v_archived,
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
$$;
grant execute on function campaign_public_story_listens(text) to anon, authenticated;
