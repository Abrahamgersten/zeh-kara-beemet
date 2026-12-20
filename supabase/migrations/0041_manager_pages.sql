-- דפים למנהלים (אברהם 20.12: "אם אני רוצה ליצור דפים חדשים כאלה עבור עוד בתי ספר, יש אפשרות לתת לי גישה לזה?").
-- מסך הניהול menahelim.html: כותבים שם של בית ספר ומקבלים קישור לדף המנהל (menahel/?k=<stats_key>), ולמטה כל הדפים
-- עם המספרים. כל דף הוא שורה ב-join_campaigns עם קוד horim-xxxxx, בדיוק כמו Tools/manager_link/new_manager_link.py ברוני.
-- בלי טבלה חדשה. רק אברהם (is_admin) יכול ליצור ולראות. שינוי שם: admin_update_join_campaign (0013), כמו ב-campaigns.html.

create or replace function admin_create_manager_page(p_name text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_alphabet constant text := 'abcdefghijklmnopqrstuvwxyz0123456789';
  v_code text;
  v_row  join_campaigns;
begin
  if not is_admin() then
    raise exception 'not authorized';
  end if;
  if p_name is null or length(trim(p_name)) = 0 then
    raise exception 'חסר שם בית הספר';
  end if;
  loop
    v_code := 'horim-';
    for i in 1..5 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from join_campaigns where code = v_code);
  end loop;
  insert into join_campaigns (code, name, description)
  values (v_code, left(trim(p_name), 120), 'דף למנהל (menahel/): שולח סיפורים להורים ורואה כמה הקשיבו.')
  returning * into v_row;
  return jsonb_build_object('code', v_row.code, 'name', v_row.name, 'description', v_row.description,
                            'stats_key', v_row.stats_key, 'archived', v_row.archived, 'created_at', v_row.created_at);
end;
$$;
grant execute on function admin_create_manager_page(text) to authenticated;

-- every principal's page, newest first, with the numbers of its parents (the same counting as the page itself, 0040)
create or replace function admin_manager_pages()
returns jsonb
language plpgsql
security definer
set search_path = public
stable
as $$
declare
  v_today timestamptz := date_trunc('day', now() at time zone 'Asia/Jerusalem') at time zone 'Asia/Jerusalem';
begin
  if not is_admin() then
    raise exception 'not authorized';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'code', c.code, 'name', c.name, 'description', c.description, 'stats_key', c.stats_key,
             'archived', c.archived, 'created_at', c.created_at,
             'total', campaign_listen_counts(c.code),
             'plays_7d', (select count(distinct coalesce(e.visitor, e.id::text)) from story_link_events_counted e
                          where e.campaign_code = c.code and e.event_type = 'play' and e.occurred_at >= v_today - interval '6 days'),
             'last', (select max(e.occurred_at) from story_link_events_counted e where e.campaign_code = c.code))
           order by c.created_at desc)
    from join_campaigns c
    where c.code like 'horim-%'), '[]'::jsonb);
end;
$$;
grant execute on function admin_manager_pages() to authenticated;

-- only a logged-in user may even call them (and is_admin() inside lets only Avraham through)
revoke execute on function admin_create_manager_page(text) from public, anon;
revoke execute on function admin_manager_pages() from public, anon;
