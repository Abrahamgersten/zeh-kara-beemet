-- 0042: card payments through Sumit (Roni, 2026-12-22, Avraham: "תבנה את זה בפועל").
-- The edge function sumit-pay (service role) is the only caller of everything here:
-- it opens the Sumit payment page, verifies the payment with Sumit, and then calls pay_grant_* to open access,
-- exactly like "שילם N" did by hand (leads.py --paid, dream_orders/poll.py --paid).

-- 1) Server-side prices. The pages show prices from js/plans.config.js and chalom/js/offer.config.js;
--    the amount actually charged comes only from here (Tools/sumit/check_prices.py compares the three).
create table if not exists pay_catalog (
  product    text not null,          -- plan | dream
  plan       text not null,
  item_name  text not null,          -- printed on the payment page and on the receipt
  amount     numeric not null,       -- charged now (plan: the first month)
  monthly    numeric,                -- plan only: charged every month from the second month
  primary key (product, plan)
);
alter table pay_catalog enable row level security;
insert into pay_catalog (product, plan, item_name, amount, monthly) values
  ('plan',  'daily',  'זה קרה באמת - פרק חדש כל יום', 1, 26),
  ('plan',  'full',   'זה קרה באמת - המנוי המלא', 1, 29),
  ('dream', 'family', 'ידעני והחלום הגדול - למשפחה', 53, null),
  ('dream', 'class',  'ידעני והחלום הגדול - לכיתה', 149, null),
  ('dream', 'school', 'ידעני והחלום הגדול - למוסד', 490, null)
on conflict (product, plan) do nothing;

-- 2) Payment columns on the two order tables.
alter table plan_requests
  add column if not exists pay_via text,                 -- 'sumit' = the customer pays by card; null = the old manual flow
  add column if not exists sumit_customer_id bigint,
  add column if not exists sumit_payment_id bigint unique,
  add column if not exists sumit_recurring_id bigint,
  add column if not exists amount numeric,
  add column if not exists is_test boolean not null default false,
  add column if not exists paid_at timestamptz,
  add column if not exists pay_error text,
  add column if not exists source text;
alter table dream_orders
  add column if not exists pay_via text,
  add column if not exists sumit_customer_id bigint,
  add column if not exists sumit_payment_id bigint unique,
  add column if not exists amount numeric,
  add column if not exists is_test boolean not null default false,
  add column if not exists paid_at timestamptz,
  add column if not exists pay_error text;

-- 3) Every verified Sumit payment (first payments and monthly renewals), so nothing is applied twice.
create table if not exists sumit_payments (
  payment_id  bigint primary key,
  customer_id bigint,
  product     text not null,          -- plan | dream
  order_id    bigint,
  kind        text not null default 'first',   -- first | renewal | failed
  amount      numeric,
  is_test     boolean not null default false,
  paid_at     timestamptz,
  created_at  timestamptz not null default now()
);
alter table sumit_payments enable row level security;

-- 4) New orders that will be paid by card (they return the order id, unlike plan_request/dream_order).
create or replace function pay_new_plan_request(p_phone text, p_email text, p_plan text, p_visitor text default null,
                                                p_source text default null, p_test boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
  v_email text := lower(trim(coalesce(p_email, '')));
  v_vis   text := case when p_visitor ~ '^[a-f0-9-]{16,40}$' then p_visitor else null end;
  v_src   text := case when lower(coalesce(p_source, '')) ~ '^[a-z0-9-]{2,40}$' then lower(p_source) else null end;
  s subscribers;
  v_id bigint;
begin
  if v_phone !~ '^\+?[0-9]{9,15}$' then return jsonb_build_object('ok', false, 'reason', 'phone'); end if;
  if v_email !~ '^[^@\s]{1,64}@[^@\s]{1,120}\.[a-z]{2,}$' then return jsonb_build_object('ok', false, 'reason', 'email'); end if;
  if p_plan not in ('full', 'daily') then return jsonb_build_object('ok', false, 'reason', 'plan'); end if;
  -- already subscribed with this email: no second payment (a permanent subscriber, or a card subscription that runs)
  select * into s from subscribers where email = v_email;
  if s.id is not null and s.plan_status = 'active'
     and (s.current_period_end is null or (s.provider = 'sumit' and s.current_period_end > now())) then
    return jsonb_build_object('ok', false, 'reason', 'already', 'plan', s.plan);
  end if;
  if (select count(*) from plan_requests where created_at > now() - interval '1 day') >= 300 then
    return jsonb_build_object('ok', false, 'reason', 'busy');
  end if;
  -- the same email + plan within an hour that was not paid yet: reuse it (double click, back button)
  select id into v_id from plan_requests
   where email = v_email and plan = p_plan and pay_via = 'sumit' and sumit_payment_id is null and is_test = p_test
     and created_at > now() - interval '1 hour' order by id desc limit 1;
  if v_id is null then
    insert into plan_requests (phone, email, plan, visitor, pay_via, is_test, source)
    values (v_phone, v_email, p_plan, v_vis, 'sumit', p_test, v_src) returning id into v_id;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

create or replace function pay_new_dream_order(p_plan text, p_name text, p_phone text, p_institution text default null,
                                               p_source text default null, p_from int default null, p_visitor text default null,
                                               p_test boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_name  text := left(trim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g')), 80);
  v_inst  text := nullif(left(trim(regexp_replace(coalesce(p_institution, ''), '[[:cntrl:]<>]', '', 'g')), 120), '');
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
  v_source text := nullif(lower(trim(coalesce(p_source, ''))), '');
  v_visitor text := p_visitor;
  v_id bigint;
begin
  if p_plan is null or p_plan not in ('family', 'class', 'school') then return jsonb_build_object('ok', false, 'error', 'plan'); end if;
  if length(v_name) < 2 then return jsonb_build_object('ok', false, 'error', 'name'); end if;
  if v_phone !~ '^\+?[0-9]{9,15}$' then return jsonb_build_object('ok', false, 'error', 'phone'); end if;
  if v_source is not null and v_source !~ '^[a-z0-9-]{2,40}$' then v_source := null; end if;
  if v_visitor is not null and v_visitor !~ '^[a-f0-9-]{16,40}$' then v_visitor := null; end if;
  select id into v_id from dream_orders
   where phone = v_phone and plan = p_plan and pay_via = 'sumit' and sumit_payment_id is null and is_test = p_test
     and created_at > now() - interval '1 hour' order by id desc limit 1;
  if v_id is null then
    if (select count(*) from dream_orders where created_at > now() - interval '1 hour') >= 60 then
      return jsonb_build_object('ok', false, 'error', 'busy');
    end if;
    insert into dream_orders (plan, name, phone, institution, source, from_chapter, visitor, pay_via, is_test)
    values (p_plan, v_name, v_phone, v_inst, v_source, case when p_from between 1 and 99 then p_from else null end,
            v_visitor, 'sumit', p_test)
    returning id into v_id;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

-- 5) Payment verified by sumit-pay: open access, once (the first caller wins; a second call returns again=true).
create or replace function pay_grant_plan(p_request bigint, p_customer bigint, p_payment bigint, p_amount numeric,
                                          p_test boolean, p_grace_days int default 3)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r plan_requests;
  s subscribers;
  v_permanent boolean := false;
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
  select (plan_status = 'active' and current_period_end is null) into v_permanent from subscribers where email = r.email;
  insert into subscribers (email, plan_status, provider, provider_customer_id, current_period_end, plan, first_payment_at, last_event_at)
  values (r.email, 'active', 'sumit', p_customer::text,
          now() + interval '1 month' + make_interval(days => p_grace_days), r.plan, now(), now())
  on conflict (email) do update set
    plan_status = 'active',
    provider = case when coalesce(v_permanent, false) then subscribers.provider else 'sumit' end,
    provider_customer_id = excluded.provider_customer_id,
    plan = case when coalesce(v_permanent, false) then subscribers.plan else excluded.plan end,
    current_period_end = case when coalesce(v_permanent, false) then null
      else greatest(coalesce(subscribers.current_period_end, now()), now()) + interval '1 month' + make_interval(days => p_grace_days) end,
    first_payment_at = coalesce(subscribers.first_payment_at, now()),
    last_event_at = now(), updated_at = now()
  returning * into s;
  insert into sumit_payments (payment_id, customer_id, product, order_id, kind, amount, is_test, paid_at)
  values (p_payment, p_customer, 'plan', p_request, 'first', p_amount, p_test, now()) on conflict do nothing;
  return jsonb_build_object('ok', true, 'again', false, 'email', s.email, 'plan', s.plan, 'until', s.current_period_end,
                            'permanent', coalesce(v_permanent, false),
                            -- the monthly charge starts when the paid month ends (grace days are not charged)
                            'recurring_start', (s.current_period_end - make_interval(days => p_grace_days))::date);
end;
$$;

create or replace function pay_set_recurring(p_request bigint, p_recurring bigint)
returns void language sql security definer set search_path = public as $$
  update plan_requests set sumit_recurring_id = p_recurring where id = p_request;
  update subscribers set provider_subscription_id = p_recurring::text, updated_at = now()
   where email = (select email from plan_requests where id = p_request) and provider = 'sumit';
$$;

create or replace function pay_note_error(p_product text, p_order bigint, p_error text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_product = 'plan' then update plan_requests set pay_error = left(p_error, 500) where id = p_order;
  elsif p_product = 'dream' then update dream_orders set pay_error = left(p_error, 500) where id = p_order;
  end if;
end;
$$;

create or replace function pay_grant_dream(p_order bigint, p_customer bigint, p_payment bigint, p_amount numeric, p_test boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  o dream_orders;
  v_plan text;
  v_max int;
  v_phone text;
begin
  update dream_orders set sumit_payment_id = p_payment, sumit_customer_id = p_customer, amount = p_amount,
         status = 'paid', paid_at = now(), pay_error = null
   where id = p_order and sumit_payment_id is null
  returning * into o;
  if o.id is null then
    select * into o from dream_orders where id = p_order;
    if o.id is null then return jsonb_build_object('ok', false, 'error', 'no_order'); end if;
    return jsonb_build_object('ok', o.sumit_payment_id = p_payment, 'again', true, 'phone', dream_phone(o.phone), 'plan', o.plan);
  end if;
  -- the same as dream_orders/poll.py grant(): school -> institution; devices family 3, class 5, institution 30
  v_plan := case o.plan when 'school' then 'institution' when 'class' then 'class' else 'family' end;
  v_max := case v_plan when 'institution' then 30 when 'class' then 5 else 3 end;
  insert into dream_access (phone, plan, max_devices, name, order_id)
  values (dream_phone(o.phone), v_plan, v_max, o.name, o.id)
  on conflict (phone) do update set plan = excluded.plan, max_devices = excluded.max_devices, revoked_at = null,
    name = coalesce(excluded.name, dream_access.name), order_id = coalesce(excluded.order_id, dream_access.order_id)
  returning phone into v_phone;
  insert into sumit_payments (payment_id, customer_id, product, order_id, kind, amount, is_test, paid_at)
  values (p_payment, p_customer, 'dream', p_order, 'first', p_amount, p_test, now()) on conflict do nothing;
  return jsonb_build_object('ok', true, 'again', false, 'phone', v_phone, 'plan', o.plan, 'max_devices', v_max);
end;
$$;

-- 6) Only the service role (the edge function and the local tools) may call these.
do $$
declare f text;
begin
  foreach f in array array[
    'pay_new_plan_request(text, text, text, text, text, boolean)',
    'pay_new_dream_order(text, text, text, text, text, int, text, boolean)',
    'pay_grant_plan(bigint, bigint, bigint, numeric, boolean, int)',
    'pay_set_recurring(bigint, bigint)',
    'pay_note_error(text, bigint, text)',
    'pay_grant_dream(bigint, bigint, bigint, numeric, boolean)'] loop
    execute 'revoke all on function ' || f || ' from public, anon, authenticated';
    execute 'grant execute on function ' || f || ' to service_role';
  end loop;
end $$;
grant select on pay_catalog to service_role;
grant select, insert, update on sumit_payments, plan_requests, dream_orders, subscribers, dream_access to service_role;
