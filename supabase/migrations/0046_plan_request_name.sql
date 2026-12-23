-- 23.12 (Avraham: "שיהיה גם אישי: שלום [שם]"): the subscription form asks how to address the family.
-- sumit-pay writes it after pay_new_plan_request; the welcome email (daily_plan/welcome_mail.py) opens with it.
alter table plan_requests add column if not exists name text;
