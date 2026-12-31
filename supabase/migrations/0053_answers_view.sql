-- דף התשובות: אברהם, 31.12: "תיצור לי קישור ששם ניתן יהיה לראות את התשובות שאנשים ענו".
-- הדף: tshuvot.html?k=<key>. מי שיש לו את הקישור רואה את כל התשובות (שם פרטי, גיל, תשובה, והאם ההורים הסכימו לפרסם),
-- לפי שאלה: השאלות לפני השינה (bq-YYYYMMDD) והשאלות מתוך הסיפורים. בלי מפתח נכון לא חוזר כלום. מפתח חדש: שורה חדשה בטבלה
-- (ומחיקת הישנה סוגרת את הקישור הישן).

create table if not exists answers_view_keys (
  key         text primary key check (key ~ '^[a-f0-9]{16}$'),
  note        text,
  created_at  timestamptz not null default now()
);
alter table answers_view_keys enable row level security; -- no policies: only the function below and Avraham's tools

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
      select jsonb_agg(jsonb_build_object('slug', a.slug, 'name', a.child_name, 'age', a.age, 'answer', a.answer,
                                          'consent', a.consent, 'at', a.created_at) order by a.created_at)
        from kid_answers a), '[]'::jsonb));
end;
$$;

revoke all on function answers_view(text) from public;
grant execute on function answers_view(text) to anon, authenticated;
