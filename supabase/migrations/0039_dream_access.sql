-- "ידעני והחלום הגדול": כניסה אישית לאתר המלא (dream/) עם הטלפון של הרוכש (החלטת אברהם, 16.12.2026).
-- מי ששילם נרשם ב-dream_access (Tools/dream_orders/poll.py --paid / --grant). האתר שואל את dream_enter בכל כניסה.
-- אין קוד ב-SMS (עולה כסף): במקומו מספר המכשירים לכל טלפון מוגבל (max_devices), כדי שמספר שעובר הלאה ייחסם.
create table if not exists dream_access (
  phone text primary key,
  plan text not null default 'family',
  max_devices int not null default 3,
  name text,
  order_id bigint,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz
);
create table if not exists dream_devices (
  phone text not null references dream_access(phone) on delete cascade,
  device text not null,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (phone, device)
);
alter table dream_access enable row level security;
alter table dream_devices enable row level security;

create or replace function dream_phone(p text) returns text language sql immutable as $$
  select case
    when d like '972%' then d
    when d like '0%' then '972' || substr(d, 2)
    else d end
  from (select regexp_replace(coalesce(p, ''), '\D', '', 'g') as d) x
$$;

create or replace function dream_enter(p_phone text, p_device text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_phone text := dream_phone(p_phone);
  v_acc dream_access%rowtype;
  v_count int;
begin
  if length(v_phone) < 9 or length(v_phone) > 15 or p_device is null or length(p_device) < 16 or length(p_device) > 64 then
    return jsonb_build_object('ok', false, 'reason', 'bad');
  end if;
  select * into v_acc from dream_access where phone = v_phone and revoked_at is null;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'unknown');
  end if;
  update dream_devices set last_seen = now() where phone = v_phone and device = p_device;
  if not found then
    select count(*) into v_count from dream_devices where phone = v_phone;
    if v_count >= v_acc.max_devices then
      return jsonb_build_object('ok', false, 'reason', 'devices');
    end if;
    insert into dream_devices (phone, device) values (v_phone, p_device) on conflict do nothing;
  end if;
  return jsonb_build_object('ok', true, 'plan', v_acc.plan);
end $$;
revoke all on function dream_enter(text, text) from public;
grant execute on function dream_enter(text, text) to anon, authenticated;
