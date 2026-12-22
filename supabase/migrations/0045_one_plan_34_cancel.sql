-- 0045 (22.12.2026, Avraham): one subscription plan only, 34 ₪ a month ("אני רוצה שתעלה את המחירים ל-34 שקל למנוי חודשי"),
-- the first two weeks still 1 ₪. The "new episode every day" plan is no longer sold (nobody paid for it; its site code stays).
-- Also: the buyer's consent to the monthly renewal is kept (Consumer Protection Law 13א(ה): the proof of consent is on the business),
-- and a subscriber can cancel by himself on the site (cancel.html -> sumit-pay action "cancel").

update pay_catalog set monthly = 34, item_name = 'זה קרה באמת - מנוי משפחתי' where product = 'plan' and plan = 'full';
delete from pay_catalog where product = 'plan' and plan = 'daily';

alter table plan_requests
  add column if not exists renew_consent_at timestamptz,
  add column if not exists renew_terms text;

alter table subscribers
  add column if not exists cancel_requested_at timestamptz,
  add column if not exists cancel_reason text;

-- every cancellation from the site; daily_plan/leads.py tells Avraham (notified) in the group "רוני"
create table if not exists plan_cancellations (
  id           bigserial primary key,
  email        text not null,
  until        timestamptz,
  had_card     boolean not null default false,  -- a monthly card charge existed
  card_stopped boolean not null default false,  -- Sumit confirmed it stopped
  error        text,
  reason       text,                            -- "מה היה חסר לכם?" (optional)
  created_at   timestamptz not null default now(),
  notified     boolean not null default false
);
alter table plan_cancellations enable row level security;
grant select, insert, update on plan_cancellations to service_role;
grant usage, select on sequence plan_cancellations_id_seq to service_role;

create or replace function pay_note_consent(p_request bigint, p_terms text)
returns void language sql security definer set search_path = public as $$
  update plan_requests set renew_consent_at = now(), renew_terms = left(p_terms, 300) where id = p_request;
$$;
revoke all on function pay_note_consent(bigint, text) from public, anon, authenticated;
grant execute on function pay_note_consent(bigint, text) to service_role;
