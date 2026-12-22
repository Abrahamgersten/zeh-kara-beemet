-- 0043: a subscription starts with two weeks for 1 ₪, then the full monthly price
-- (Avraham, 22.12: "בתוכנית המנויים רק שבועיים ראשונים יהיו בשקל 1 ואחר כך במחיר מלא").
-- pay_catalog.first_days = the days the first payment opens; the monthly charge in Sumit starts the day they end.
alter table pay_catalog add column if not exists first_days int;
update pay_catalog set first_days = 14 where product = 'plan';
update pay_catalog set first_days = null where product <> 'plan';

create or replace function pay_grant_plan(p_request bigint, p_customer bigint, p_payment bigint, p_amount numeric,
                                          p_test boolean, p_grace_days int default 3)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r plan_requests;
  s subscribers;
  v_permanent boolean := false;
  v_first interval;
begin
  update plan_requests set sumit_payment_id = p_payment, sumit_customer_id = p_customer, amount = p_amount,
         status = 'paid', paid_at = now(), pay_error = null
   where id = p_request and sumit_payment_id is null
  returning * into r;
  if r.id is null then
    select * into r from plan_requests where id = p_request;
    if r.id is null then return jsonb_build_object('ok', false, 'error', 'no_request'); end if;
    select * into s from subscribers where email = r.email;
    return jsonb_build_object('ok', r.sumit_payment_id = p_payment, 'again', true, 'email', r.email, 'plan', r.plan,
                              'until', s.current_period_end, 'recurring', r.sumit_recurring_id);
  end if;
  -- the first paid period: two weeks (pay_catalog.first_days)
  select make_interval(days => coalesce(first_days, 14)) into v_first from pay_catalog where product = 'plan' and plan = r.plan;
  v_first := coalesce(v_first, interval '14 days');
  select (plan_status = 'active' and current_period_end is null) into v_permanent from subscribers where email = r.email;
  insert into subscribers (email, plan_status, provider, provider_customer_id, current_period_end, plan, first_payment_at, last_event_at)
  values (r.email, 'active', 'sumit', p_customer::text,
          now() + v_first + make_interval(days => p_grace_days), r.plan, now(), now())
  on conflict (email) do update set
    plan_status = 'active',
    provider = case when coalesce(v_permanent, false) then subscribers.provider else 'sumit' end,
    provider_customer_id = excluded.provider_customer_id,
    plan = case when coalesce(v_permanent, false) then subscribers.plan else excluded.plan end,
    current_period_end = case when coalesce(v_permanent, false) then null
      else greatest(coalesce(subscribers.current_period_end, now()), now()) + v_first + make_interval(days => p_grace_days) end,
    first_payment_at = coalesce(subscribers.first_payment_at, now()),
    last_event_at = now(), updated_at = now()
  returning * into s;
  insert into sumit_payments (payment_id, customer_id, product, order_id, kind, amount, is_test, paid_at)
  values (p_payment, p_customer, 'plan', p_request, 'first', p_amount, p_test, now()) on conflict do nothing;
  return jsonb_build_object('ok', true, 'again', false, 'email', s.email, 'plan', s.plan, 'until', s.current_period_end,
                            'permanent', coalesce(v_permanent, false),
                            -- the monthly charge starts when the paid first period ends (grace days are not charged)
                            'recurring_start', (s.current_period_end - make_interval(days => p_grace_days))::date);
end;
$$;
