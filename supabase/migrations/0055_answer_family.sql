-- שם משפחה או עיר ליד התשובה. אברהם, 31.12: "בממשק ... התשובות צריך שיהיה אפשרות להוציא שם משפחה או לחילופין שם עיר".
-- שדה אחד, לא חובה. מוצג ליד השם הפרטי בדף התשובות ובהודעת הבוקר. דף ישן שנשמר במטמון שולח בלי p_family וממשיך לעבוד.

alter table kid_answers add column if not exists family text check (family is null or length(family) <= 40);

create or replace function kid_answer_reset_approval()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.answer is distinct from old.answer or new.child_name is distinct from old.child_name
     or new.age is distinct from old.age or new.consent is distinct from old.consent
     or new.family is distinct from old.family then
    new.approved := null;
  end if;
  return new;
end;
$$;

-- פרמטר חדש = חתימה חדשה. הישנה מוסרת כדי שלא יהיו שתי פונקציות באותו שם
drop function if exists kid_answer_submit(text, text, int, text, boolean, text);

create or replace function kid_answer_submit(p_slug text, p_name text, p_age int, p_answer text,
                                             p_consent boolean default false, p_visitor text default null,
                                             p_family text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_slug   text := lower(trim(coalesce(p_slug, '')));
  v_name   text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 30);
  v_family text := nullif(trim(left(regexp_replace(trim(coalesce(p_family, '')), '\s+', ' ', 'g'), 40)), '');
  v_answer text := left(regexp_replace(trim(coalesce(p_answer, '')), '[ \t]+', ' ', 'g'), 400);
  v_age    smallint := case when p_age between 3 and 14 then p_age else null end;
  v_vis    text := case when length(p_visitor) between 8 and 64 then p_visitor else null end;
  v_old    kid_answers;
  v_comic  smallint;
begin
  if v_slug !~ '^[a-z0-9-]{2,80}$' then raise exception 'slug'; end if;
  if length(v_name) < 1 then raise exception 'name'; end if;
  if length(v_answer) < 2 then raise exception 'answer'; end if;

  -- the same child on the same question again (a second press, a fix): the newest answer replaces the old one, same comic
  if v_vis is not null then
    select * into v_old from kid_answers
     where visitor = v_vis and slug = v_slug and lower(child_name) = lower(v_name) and status = 'new'
     order by created_at desc limit 1;
    if found then
      update kid_answers set answer = v_answer, age = coalesce(v_age, age), family = coalesce(v_family, family),
             consent = coalesce(p_consent, false), created_at = now()
       where id = v_old.id;
      return jsonb_build_object('comic', v_old.comic, 'again', true);
    end if;
    -- a little guard against a stuck button or a script: up to 12 answers a day from one browser
    if (select count(*) from kid_answers where visitor = v_vis and created_at > now() - interval '1 day') >= 12 then
      raise exception 'limit';
    end if;
  end if;

  -- every child gets the next comic in turn; a child who already answered gets the one after their last
  select coalesce(
           (select comic % 25 + 1 from kid_answers where v_vis is not null and visitor = v_vis order by created_at desc limit 1),
           (select count(*) % 25 + 1 from kid_answers))::smallint
    into v_comic;
  insert into kid_answers (slug, child_name, family, age, answer, consent, visitor, comic)
  values (v_slug, v_name, v_family, v_age, v_answer, coalesce(p_consent, false), v_vis, v_comic);
  return jsonb_build_object('comic', v_comic, 'again', false);
end;
$$;

revoke all on function kid_answer_submit(text, text, int, text, boolean, text, text) from public;
grant execute on function kid_answer_submit(text, text, int, text, boolean, text, text) to anon, authenticated;

create or replace function answers_view(p_key text)
returns jsonb
language plpgsql
security definer
set search_path = public
stable
as $$
begin
  if not exists (select 1 from answers_view_keys where key = lower(trim(coalesce(p_key, '')))) then
    return jsonb_build_object('valid', false);
  end if;
  return jsonb_build_object(
    'valid', true,
    'bedtime', coalesce((
      select jsonb_agg(jsonb_build_object('day', q.day, 'question', q.question, 'topic', q.topic, 'icon', q.icon) order by q.day desc)
        from bedtime_questions q), '[]'::jsonb),
    'answers', coalesce((
      select jsonb_agg(jsonb_build_object('id', a.id, 'slug', a.slug, 'name', a.child_name, 'family', a.family, 'age', a.age,
                                          'answer', a.answer, 'consent', a.consent, 'approved', a.approved,
                                          'at', a.created_at) order by a.created_at)
        from kid_answers a), '[]'::jsonb));
end;
$$;

create or replace function answers_public()
returns jsonb
language sql
security definer
set search_path = public
stable
as $$
  select jsonb_build_object(
    'valid', true,
    'bedtime', coalesce((
      select jsonb_agg(jsonb_build_object('day', q.day, 'question', q.question, 'topic', q.topic) order by q.day desc)
        from bedtime_questions q
       where exists (select 1 from kid_answers a where a.slug = 'bq-' || to_char(q.day, 'YYYYMMDD') and a.consent and a.approved)),
      '[]'::jsonb),
    'answers', coalesce((
      select jsonb_agg(jsonb_build_object('slug', a.slug, 'name', a.child_name, 'family', a.family, 'age', a.age,
                                          'answer', a.answer, 'consent', true, 'at', a.created_at) order by a.created_at)
        from kid_answers a where a.consent and a.approved), '[]'::jsonb));
$$;
