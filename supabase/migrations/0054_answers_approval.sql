-- אישור תשובות לפני פרסום. אברהם, 31.12: "אני רוצה שהקישור שאפשר לראות את התשובה יהיה זמין לכולם, אבל אני צריך
-- מקום ששם אני אוכל לאשר את מה שאנשים כתבו כדי שכולם יוכלו לראות".
-- הדף: tshuvot.html (לכולם: רק תשובה שאושרה, וגם ההורים הסכימו). tshuvot.html?k=<key> (רק אברהם: הכל, וכפתורי אישור).
-- approved: null = ממתינה, true = מוצגת לכולם, false = הוסתרה.

alter table kid_answers add column if not exists approved boolean;

-- תשובה שנערכה אחרי שאושרה חוזרת להמתנה
create or replace function kid_answer_reset_approval()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.answer is distinct from old.answer or new.child_name is distinct from old.child_name
     or new.age is distinct from old.age or new.consent is distinct from old.consent then
    new.approved := null;
  end if;
  return new;
end;
$$;
drop trigger if exists kid_answers_reset_approval on kid_answers;
create trigger kid_answers_reset_approval before update on kid_answers
  for each row execute function kid_answer_reset_approval();

create or replace function answers_approve(p_key text, p_id bigint, p_ok boolean)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from answers_view_keys where key = lower(trim(coalesce(p_key, '')))) then
    return jsonb_build_object('valid', false);
  end if;
  update kid_answers set approved = p_ok where id = p_id and (consent or p_ok is not true);
  return jsonb_build_object('valid', true, 'saved', found);
end;
$$;
revoke all on function answers_approve(text, bigint, boolean) from public;
grant execute on function answers_approve(text, bigint, boolean) to anon, authenticated;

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
      select jsonb_agg(jsonb_build_object('id', a.id, 'slug', a.slug, 'name', a.child_name, 'age', a.age, 'answer', a.answer,
                                          'consent', a.consent, 'approved', a.approved, 'at', a.created_at) order by a.created_at)
        from kid_answers a), '[]'::jsonb));
end;
$$;

-- לכולם, בלי מפתח: רק מה שאושר, ורק שאלות שיש להן תשובה כזו (שאלה שנבחרה לתאריך עתידי לא נחשפת)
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
      select jsonb_agg(jsonb_build_object('slug', a.slug, 'name', a.child_name, 'age', a.age, 'answer', a.answer,
                                          'consent', true, 'at', a.created_at) order by a.created_at)
        from kid_answers a where a.consent and a.approved), '[]'::jsonb));
$$;
revoke all on function answers_public() from public;
grant execute on function answers_public() to anon, authenticated;
