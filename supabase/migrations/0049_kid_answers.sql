-- שאלה לילדים בסוף הפרק של קבוצת המנויים. אברהם, 27.12: "לאחר מכן יהיה צורך ליצור ממשק שמציג את השאלה ... ומזמין את הילדים
-- לכתוב או את ההורים לכתוב והתשובות הנבחרות יכנסו ... לתוך ההודעה של למחרת וגם תשלח להם אוטומטית אחד מעמודי הקומיקס במתנה".
-- הדף: q/?s=<slug>. שם פרטי, גיל, תשובה, והסכמה לפרסם עם השם הפרטי. המתנה: הקומיקס הבא בתור מתוך 25 עמודי "חיוך עם משמעות"
-- (wa-media/promo/comics/comic-NN.jpg, רוני המתכנת/Tools/daily_plan/kid_comics.py), ומוצג בדף מיד. אין טלפון ואין פרט נוסף על
-- הילד. התשובות עוברות לרוני (Tools/daily_plan/kid_answers.py), שמכניס עד חמש מהן להודעה של מחר בקבוצה "מה שולחים היום",
-- ואברהם מעביר בעצמו. כך הוא רואה כל תשובה לפני שהיא מתפרסמת.

create table if not exists kid_answers (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  slug        text not null check (slug ~ '^[a-z0-9-]{2,80}$'),
  child_name  text not null check (length(child_name) between 1 and 30),
  age         smallint check (age is null or age between 3 and 14),
  answer      text not null check (length(answer) between 2 and 400),
  consent     boolean not null default false,
  visitor     text check (visitor is null or length(visitor) <= 64),
  comic       smallint not null check (comic between 1 and 25),
  status      text not null default 'new' check (status in ('new', 'picked', 'skipped')),
  used_on     date
);
create index if not exists kid_answers_slug_idx on kid_answers (slug, created_at);
create index if not exists kid_answers_new_idx on kid_answers (created_at) where status = 'new';
alter table kid_answers enable row level security; -- no policies: only the function below and Avraham's tools (service key)

create or replace function kid_answer_submit(p_slug text, p_name text, p_age int, p_answer text,
                                             p_consent boolean default false, p_visitor text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_slug   text := lower(trim(coalesce(p_slug, '')));
  v_name   text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 30);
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
      update kid_answers set answer = v_answer, age = coalesce(v_age, age), consent = coalesce(p_consent, false), created_at = now()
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
  insert into kid_answers (slug, child_name, age, answer, consent, visitor, comic)
  values (v_slug, v_name, v_age, v_answer, coalesce(p_consent, false), v_vis, v_comic);
  return jsonb_build_object('comic', v_comic, 'again', false);
end;
$$;

revoke all on function kid_answer_submit(text, text, int, text, boolean, text) from public;
grant execute on function kid_answer_submit(text, text, int, text, boolean, text) to anon, authenticated;
