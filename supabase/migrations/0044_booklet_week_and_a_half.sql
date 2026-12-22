-- Points: a comic booklet after about a week and a half, not a week (Avraham 2026-12-22).
-- "שצורת הניקוד במשחק של זה קרה באמת תאפשר לקבל חוברת קומיקס אחרי כשבוע וחצי של עמידה במשימות ולא שבוע"
--
-- The threshold: 165 points = a week and a half for one child who does everything (0031 counted a week as 110:
-- 3 chosen daily items x 5 points x 6 days, Sunday to Friday, + 20 for the dvar torah once a week).
-- 1.5 x 110 = 165. Starting on a Sunday, a child who does everything reaches it on the Tuesday of the second week.
-- Only the booklet rows change. Points already earned are kept, and the family's cycle_points do not move.
-- On 22.12 no family stood between 110 and 165 (checked before this change), so nobody loses a prize that was ready.

update rewards set threshold_points = 165, updated_at = now()
 where link_url_he like '%/booklets/chiuch-%.pdf';
