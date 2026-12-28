-- The owner no longer wants plan notes to say that no password is needed.
update public.product_entry
set info = replace(info, ' و رمز عبور از شما نمی‌خواهیم', '')
where info like '% و رمز عبور از شما نمی‌خواهیم%';
