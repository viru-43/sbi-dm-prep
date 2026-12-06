-- 003: lesson IDs become module-scoped ("1.2" -> "M09-1.2"), because every module now has its own
-- Lesson 1.1, 1.2, ... Before this migration only the M09 pilot had lessons, so every existing
-- unscoped row is an M09 lesson. Rows already in the "Mxx-u.v" form are left alone.

UPDATE lesson_progress
   SET lesson_id = 'M09-' || lesson_id
 WHERE lesson_id NOT GLOB 'M[0-9][0-9]-*';
