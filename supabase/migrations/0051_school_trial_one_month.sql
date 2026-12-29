-- 0051: שינוי תקופת הניסיון לבתי ספר (mosad/) מ-שבועיים לחודש.
-- אברהם 29.12 (ציטוט דרך בצלאל): "אם הקלטתי חודש אז שיהיה חודש ותבקש מרוני לשנות את האתר".
-- הניסיון: 30 ימים (trial_ends = תחילת היום ה-31 בשעון ישראל, כלומר הדף פתוח עד סוף היום ה-30 אחרי ההרשמה).
-- שמות שנמצאים בתנועה (mosad.config.js, mosad/index.html, menahel/index.html, poll.py) עודכנו בנפרד.
-- בתי ספר קיימים שנרשמו לשבועיים: trial_ends שלהם לא שונה כאן —
--   להאריך ביד ב-poll.py --extend N [ימים] אחרי שאברהם מאשר.

alter table school_story_leads
  alter column trial_ends set default (((now() at time zone 'Asia/Jerusalem')::date + 31)::timestamp at time zone 'Asia/Jerusalem');
