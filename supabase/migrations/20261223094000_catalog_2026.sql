-- Official web prices and corrected copy, checked by hand on 2026-12-23.
-- Every plan starts as an inquiry, so a price here is an estimate until an admin opens it for sale.
-- Turkish prices apply to accounts that belong to Turkey, which the plan notes say. US prices are
-- kept for comparison only.
-- `price` and `is_available` only matter to the old storefront, which will show these as unavailable.

-- The whole catalog as it was, for the rollback. The private schema is out of reach of the API.
create table private.category_before_2026 as table public.category;
create table private.company_before_2026 as table public.company;
create table private.product_before_2026 as table public.product;
create table private.product_entry_before_2026 as table public.product_entry;
create table private.product_plans_before_2026 as table public.product_plans;

-- Small copies of the pictures ship with the site, so they need no paid resizing. The originals
-- stay in Storage.
update public.product set
  image_small_url = '/catalog/' || slug || '.webp',
  image_big_url = '/catalog/' || slug || '-cover.webp'
where slug in (
  'Adobe-Creative-Cloud', 'Amazon-Prime-Video', 'HBO-Max', 'apple-music', 'apple', 'appletvplus',
  'capcutpro', 'castBox', 'chat-gpt', 'claude-ai', 'corsurai', 'disneyPLus',
  'geminiPro', 'linkedin', 'netflix', 'perplexity-ai', 'photoshop', 'soundcloud',
  'spotify', 'udemy', 'youtube'
);
update public.category set image_url = '/catalog/category-' || slug || '.webp'
where slug in ('movies', 'socialmedia', 'music', 'ai');
update public.company set image_url = '/catalog/company-' || slug || '.webp'
where slug in ('apple', 'adobe');

insert into public.product (title, type, caption, slug, explanation, image_small_url, image_big_url) values (
  'اکانت Canva (کنوا)', 'اکانت', 'طراحی ساده با قالب آماده', 'canva',
  'کنوا ابزار طراحی آنلاین است؛ برای پست، ارائه، رزومه و ویدیو بدون نیاز به دانش طراحی.
قالب آماده برای شبکه‌های اجتماعی و چاپ
حذف پس‌زمینه عکس با یک کلیک
کار روی وب و موبایل',
  '/catalog/canva.webp', '/catalog/canva-cover.webp'
);

-- The shop's own texts stay as they were written and indexed. Only what is wrong or out of date
-- changes: two descriptions belonged to other products, the rest are single words and lines.
update public.product set
  caption = 'یادگیری هوشمند، همیشه همراه',
  explanation = 'یودمی یکی از بزرگ‌ترین فروشگاه‌های دوره ویدیویی است؛ از برنامه‌نویسی و طراحی تا زبان و مدیریت. دوره‌ها جداگانه فروخته می‌شوند و قیمتشان با تخفیف‌های یودمی مرتب عوض می‌شود.
دسترسی به دوره روی حساب خودتان
تماشا روی وب و موبایل
برای استعلام، لینک دوره را بفرستید'
where slug = 'udemy';

update public.product set
  explanation = 'اپل تی‌وی سرویس پخش فیلم و سریال اپل است؛ خانه مجموعه‌هایی مثل Severance، Ted Lasso و Silo.
سریال و فیلم اختصاصی بدون تبلیغ
تماشا روی آیفون، آیپد، مک، وب و تلویزیون هوشمند
قابل اشتراک با پنج عضو خانواده'
where slug = 'appletvplus';

update public.product set type = 'اکانت' where type = 'subscription';
update public.product set title = 'اکانت Photoshop (فوتوشاپ)' where slug = 'photoshop';
update public.product set title = 'اکانت Perplexity AI' where slug = 'perplexity-ai';
update public.product set title = 'اکانت LinkedIn (لینکدین پرمیوم)' where slug = 'linkedin';

do $$
declare fix record;
begin
  -- One at a time: an UPDATE changes a row once, and some descriptions need several corrections.
  for fix in select * from (values
    ('chat-gpt', ' (مثل GPT-5)', ''),
    ('chat-gpt', 'خبری ازشون نیست', 'خیلی محدودن'),
    ('geminiPro', 'مدل Gemini 2.5 Pro', 'مدل‌های پیشرفته Gemini'),
    ('geminiPro', 'Veo 3', 'Flow'),
    ('geminiPro', '2 ترابایت', 'تا ۲۰ ترابایت'),
    ('perplexity-ai', 'استفاده نامحدود و بدون وقفه', 'سقف استفاده خیلی بیشتر از نسخه رایگان'),
    ('HBO-Max', 'کیفیت 4K و صدای دالبی', 'کیفیت 4K و صدای دالبی تو پلن Premium'),
    ('HBO-Max', 'پخش زنده ورزش و اخبار CNN، از NBA تا خبرای داغ', ''),
    ('Amazon-Prime-Video', 'موسیقی و پادکست با پرایم موزیک، shuffle play بدون دردسر', ''),
    ('corsurai', 'سینتکس با اون
با کل پروژه شما آشناست؛ دیگه نیازی نیست بین صدها فایل سردرگم بشید', 'سینتکس با اون'),
    ('corsurai', 'انقلاب واقعیه .', 'انقلاب واقعیه. از اکتبر ۲۰۲۶ اسمش شده Grok Build و اشتراکش همون The X Subscription است.'),
    ('apple', 'برن .', 'برن. از اکتبر ۲۰۲۶ اشتراک‌های SuperGrok، Cursor و X Premium یکی شدن و اسمشون The X Subscription است.')
  ) as fixes (slug, wrong, correct)
  loop
    update public.product set explanation = replace(explanation, fix.wrong, fix.correct)
    where slug = fix.slug;
  end loop;
end $$;

create temporary table new_entries (
  slug text, model text, description text, features text, info text, months smallint[]
) on commit drop;
insert into new_entries values
  ('chat-gpt', 'Go', 'شروع اقتصادی‌تر از Plus', 'سقف بیشتر برای پیام و آپلود و ساخت تصویر، حافظه طولانی‌تر، ممکن است تبلیغ نمایش دهد', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('chat-gpt', 'Plus', 'شارژ قانونی حساب شما', 'استفاده از مدل پیشرفته، سرعت بیشتر، قابل استفاده روی تمام دستگاه‌ها، قابلیت شارژ ماهانه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('chat-gpt', 'Pro 100', 'برای کار سنگین', 'مدل Pro، بدون محدودیت پنج‌ساعته، بیشترین سقف تحقیق عمیق و حافظه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('chat-gpt', 'Pro 200', 'سقف هفتگی بیشتر از Pro 100', 'قیمت جهانی ۲۰۰ دلار در ماه، دسترسی تقریبا نامحدود، سرعت بالا، قابل استفاده روی تمام دستگاه‌ها', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('claude-ai', 'Pro', 'برای کار روزانه', 'استفاده بیشتر از نسخه رایگان، Claude Code و افزونه کروم، مدل‌های بیشتر، پروژه‌ها', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('claude-ai', 'Max', 'پنج برابر Pro', '۵ برابر سقف استفاده Pro، دسترسی در اولویت', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('claude-ai', 'Ultra', 'نام جدید Max 20x', 'بالاترین سقف استفاده، مناسب کار مداوم با کد و فایل‌های بزرگ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('geminiPro', 'Google AI Plus', '۴۰۰ گیگابایت فضا', 'دو برابر سقف رایگان Gemini، Gemini در جیمیل، ۴۰۰ گیگابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('geminiPro', 'Google AI Pro', '۵ ترابایت فضا', 'چهار برابر سقف رایگان Gemini، هزار اعتبار Flow در ماه، ۵ ترابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('geminiPro', 'Google AI Ultra 5x', '۲۰ ترابایت فضا', 'پنج برابر سقف Pro، ده هزار اعتبار Flow در ماه، ۲۰ ترابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('apple', 'Plus', 'شروع کار با Grok', 'سهمیه پایه مشترک برای Grok و Grok Build، تیک X Premium، تبلیغ کمتر در X', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
سازنده سرویس هیچ فروشنده واسطی را تایید نکرده است و خرید فقط برای همان حسابی است که پرداخت با آن انجام می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('apple', 'Premium', 'نزدیک‌ترین جایگزین SuperGrok و Cursor Pro', 'چهار برابر سهمیه Plus، ساخت تصویر و ویدیو، عامل‌های ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
سازنده سرویس هیچ فروشنده واسطی را تایید نکرده است و خرید فقط برای همان حسابی است که پرداخت با آن انجام می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('apple', 'Super', 'برای کار سنگین', '۱۵ برابر سهمیه Plus، دسترسی زودهنگام، سرعت بیشتر در ساعت شلوغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
سازنده سرویس هیچ فروشنده واسطی را تایید نکرده است و خرید فقط برای همان حسابی است که پرداخت با آن انجام می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('corsurai', 'Premium', 'نزدیک‌ترین جایگزین SuperGrok و Cursor Pro', 'چهار برابر سهمیه Plus، ساخت تصویر و ویدیو، عامل‌های ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پلن‌های قدیمی Cursor Pro برای مشتری جدید فروخته نمی‌شوند.
سازنده سرویس هیچ فروشنده واسطی را تایید نکرده است و خرید فقط برای همان حسابی است که پرداخت با آن انجام می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('corsurai', 'Super', 'برای کار سنگین', '۱۵ برابر سهمیه Plus، دسترسی زودهنگام، سرعت بیشتر در ساعت شلوغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پلن‌های قدیمی Cursor Pro برای مشتری جدید فروخته نمی‌شوند.
سازنده سرویس هیچ فروشنده واسطی را تایید نکرده است و خرید فقط برای همان حسابی است که پرداخت با آن انجام می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('perplexity-ai', 'Pro', 'جستجو و تحقیق عمیق', 'تحقیق عمیق، انتخاب بین مدل‌های مطرح، اتصال به بیش از ۴۰۰ برنامه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('perplexity-ai', 'Max', 'بالاترین سقف استفاده', 'همه امکانات Pro، ده هزار اعتبار ماهانه، دسترسی زودتر به امکانات تازه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('netflix', 'Basic', 'یک دستگاه', 'کیفیت 720p، یک دستگاه هم‌زمان، بدون تبلیغ، دانلود روی یک دستگاه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود. هر حساب برای یک خانه است.', array[1]::smallint[]),
  ('netflix', 'Standard', 'کیفیت اچ‌دی', 'کیفیت اچ‌دی، دو دستگاه هم‌زمان، دانلود روی موبایل، بدون تبلیغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود. هر حساب برای یک خانه است.', array[1]::smallint[]),
  ('netflix', 'Premium', 'تماشای آفلاین', 'کیفیت فور‌کا، چهار دستگاه هم‌زمان، پروفایل کودک، تماشای آفلاین', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود. هر حساب برای یک خانه است.', array[1]::smallint[]),
  ('spotify', 'Individual', 'بدون تبلیغ', 'بدون تبلیغ، کیفیت بالا، دانلود برای گوش دادن آفلاین، پخش بی‌وقفه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.
اعضای پلن Duo و Family باید در یک نشانی زندگی کنند.', array[1]::smallint[]),
  ('spotify', 'Duo', 'دو حساب', 'بدون تبلیغ، دانلود و پخش آفلاین، دو حساب Premium جدا', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.
اعضای پلن Duo و Family باید در یک نشانی زندگی کنند.', array[1]::smallint[]),
  ('spotify', 'Family', 'شش کاربر', 'شش کاربر، کنترل والدین، حساب جداگانه، تخفیف گروهی', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.
اعضای پلن Duo و Family باید در یک نشانی زندگی کنند.', array[1]::smallint[]),
  ('youtube', 'Premium', 'بدون تبلیغ', 'بدون تبلیغ، کیفیت فول اچ‌دی، دانلود ویدیو، پخش در پس‌زمینه، همراه با YouTube Music Premium', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('youtube', 'Premium Family', 'مدیر و پنج عضو', 'بدون تبلیغ، پخش در پس‌زمینه، همراه با YouTube Music Premium، برای اعضای یک خانه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('youtube', 'Premium Lite', 'ارزان‌ترین پلن', 'بیشتر ویدیوها بدون تبلیغ، پخش در پس‌زمینه برای بیشتر ویدیوها، بدون YouTube Music Premium', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('apple-music', 'Individual', 'دسترسی کامل', 'دسترسی کامل، کیفیت دالبی، آفلاین، بدون تبلیغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('apple-music', 'Family', 'لیست پخش مشترک', '۶ کاربر، همگام‌سازی با آی‌کلاد، لیست پخش مشترک، کنترل والدین', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('appletvplus', 'Apple TV', 'اشتراک مستقل', 'فیلم و سریال‌های اختصاصی اپل بدون تبلیغ، اشتراک با پنج عضو خانواده', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
Apple TV را همراه iCloud+ ارائه می‌کنیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('appletvplus', 'iCloud+ 50 GB', 'شامل Apple TV', 'شامل Apple TV و Apple Arcade، ۵۰ گیگابایت فضای iCloud، اشتراک با پنج عضو خانواده', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
Apple TV را همراه iCloud+ ارائه می‌کنیم.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1]::smallint[]),
  ('Amazon-Prime-Video', 'Amazon Prime', 'شامل Prime Video', 'فیلم و سریال‌های Prime Video، مزایای عضویت در فروشگاه آمازون همان کشور', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.', array[1, 12]::smallint[]),
  ('HBO-Max', 'Basic with Ads', 'همراه با تبلیغ', 'کیفیت 1080p، دو دستگاه هم‌زمان، همراه با تبلیغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('HBO-Max', 'Standard', 'بدون تبلیغ', 'کیفیت 1080p، دو دستگاه هم‌زمان، ۳۰ دانلود', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('HBO-Max', 'Premium', 'بالاترین کیفیت', 'کیفیت 4K و Dolby Atmos، چهار دستگاه هم‌زمان، ۱۰۰ دانلود', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پیش از هر پرداخت شرایط حساب شما را بررسی می‌کنیم.', array[1, 12]::smallint[]),
  ('disneyPLus', 'Standard with Ads', 'همراه با تبلیغ', 'چهار دستگاه هم‌زمان، همراه با تبلیغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.', array[1, 12]::smallint[]),
  ('disneyPLus', 'Premium', 'دسترسی به همه محتوا', 'کیفیت فور‌کا، چهار کاربر، قابلیت کودک، دسترسی به همه محتوا، بدون تبلیغ', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.', array[1, 12]::smallint[]),
  ('soundcloud', 'Artist', 'برای شروع انتشار', 'سه ساعت آپلود، انتشار و درآمد از دو قطعه در ماه، یک اعتبار مسترینگ در ماه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پلن شنونده Go+ فعلا در سابلی ارائه نمی‌شود.', array[12]::smallint[]),
  ('soundcloud', 'Artist Pro', 'برای هنرمند حرفه‌ای', 'آپلود نامحدود، انتشار و درآمد نامحدود، آمار شنونده‌ها', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
پلن شنونده Go+ فعلا در سابلی ارائه نمی‌شود.', array[12]::smallint[]),
  ('photoshop', 'Photography 1 TB', 'فتوشاپ و لایت‌روم', 'Photoshop روی دسکتاپ و موبایل، Lightroom و Lightroom Classic، یک ترابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
ورود روی دو دستگاه ممکن است و استفاده هم‌زمان روی یکی.', array[1, 12]::smallint[]),
  ('photoshop', 'Photoshop', 'فقط فتوشاپ', 'Photoshop روی دسکتاپ، وب و موبایل، Adobe Express Premium، ۱۰۰ گیگابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
ورود روی دو دستگاه ممکن است و استفاده هم‌زمان روی یکی.', array[1, 12]::smallint[]),
  ('Adobe-Creative-Cloud', 'Creative Cloud Standard', 'بیش از ۲۰ برنامه', 'Photoshop و Illustrator و Premiere و برنامه‌های دیگر، ۲۵ اعتبار هوش مصنوعی در ماه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
ورود روی دو دستگاه ممکن است و استفاده هم‌زمان روی یکی.', array[1, 12]::smallint[]),
  ('Adobe-Creative-Cloud', 'Creative Cloud Pro', 'همراه با هوش مصنوعی بیشتر', 'همه برنامه‌های Standard، چهار هزار اعتبار هوش مصنوعی در ماه، ۱۰۰ گیگابایت فضای ابری', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
ورود روی دو دستگاه ممکن است و استفاده هم‌زمان روی یکی.', array[1, 12]::smallint[]),
  ('capcutpro', 'Pro', 'همه امکانات حرفه‌ای', 'همه قالب‌ها و امکانات Pro، ۱۲۰۰ اعتبار هوش مصنوعی در ماه، یک ترابایت فضا، تا پنج دستگاه', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.', array[1, 12]::smallint[]),
  ('canva', 'Canva Pro', 'یک نفر', 'میلیون‌ها عکس و قالب آماده، حذف پس‌زمینه و تغییر اندازه خودکار، سهمیه بیشتر هوش مصنوعی', 'فعال‌سازی روی حساب شخصی خودتان انجام می‌شود و رمز عبور از شما نمی‌خواهیم.
قیمت نهایی به شرایط حساب شما بستگی دارد و پیش از پرداخت در تلگرام تایید می‌شود.
کنوا خرید از فروشنده‌های تاییدنشده را نمی‌پذیرد و ممکن است چنین اشتراکی را لغو کند.', array[1, 12]::smallint[]);

create temporary table new_options (
  slug text, model text, months smallint, currency text, price numeric, tax_pct numeric,
  is_eligible boolean, source_url text, note text
) on commit drop;
insert into new_options values
  ('chat-gpt', 'Go', 1, 'USD', 7, 0, true, 'https://chatgpt.com/pricing/', 'What the shop owner pays at checkout, tax included. The pricing page itself listed 6 USD in December 2026'),
  ('chat-gpt', 'Plus', 1, 'USD', 20, 20, true, 'https://chatgpt.com/pricing/', 'OpenAI adds 20% tax to this plan for a Turkish billing address'),
  ('chat-gpt', 'Pro 100', 1, 'USD', 100, 20, true, 'https://chatgpt.com/pricing/', 'OpenAI adds 20% tax to this plan for a Turkish billing address'),
  ('chat-gpt', 'Pro 200', 1, 'USD', 200, 20, true, 'https://chatgpt.com/pricing/', 'OpenAI adds 20% tax to this plan for a Turkish billing address'),
  ('claude-ai', 'Pro', 1, 'USD', 20, 20, true, 'https://claude.com/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('claude-ai', 'Pro', 12, 'USD', 200, 20, true, 'https://claude.com/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('claude-ai', 'Max', 1, 'USD', 100, 20, true, 'https://claude.com/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('claude-ai', 'Ultra', 1, 'USD', 200, 20, true, 'https://claude.com/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('geminiPro', 'Google AI Plus', 1, 'USD', 4.99, 0, false, 'https://gemini.google/us/subscriptions/?hl=en', 'Applies only to an account that genuinely belongs to the United States'),
  ('geminiPro', 'Google AI Plus', 1, 'TRY', 199.99, 0, true, 'https://gemini.google/subscriptions/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('geminiPro', 'Google AI Pro', 1, 'USD', 19.99, 0, false, 'https://gemini.google/us/subscriptions/?hl=en', 'Applies only to an account that genuinely belongs to the United States'),
  ('geminiPro', 'Google AI Pro', 1, 'TRY', 869.99, 0, true, 'https://one.google.com/about/plans', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('geminiPro', 'Google AI Pro', 12, 'USD', 199.99, 0, false, 'https://one.google.com/intl/en_us/about/google-ai-plans/', 'Applies only to an account that genuinely belongs to the United States'),
  ('geminiPro', 'Google AI Pro', 12, 'TRY', 8699.99, 0, true, 'https://one.google.com/about/plans', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('geminiPro', 'Google AI Ultra 5x', 1, 'USD', 99.99, 0, false, 'https://gemini.google/us/subscriptions/?hl=en', 'Applies only to an account that genuinely belongs to the United States'),
  ('geminiPro', 'Google AI Ultra 5x', 1, 'TRY', 4749.99, 0, true, 'https://gemini.google/subscriptions/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('apple', 'Plus', 1, 'USD', 8, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('apple', 'Plus', 12, 'USD', 80, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('apple', 'Premium', 1, 'USD', 30, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('apple', 'Premium', 12, 'USD', 300, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('apple', 'Super', 1, 'USD', 100, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('apple', 'Super', 12, 'USD', 1000, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('corsurai', 'Premium', 1, 'USD', 30, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('corsurai', 'Premium', 12, 'USD', 300, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('corsurai', 'Super', 1, 'USD', 100, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('corsurai', 'Super', 12, 'USD', 1000, 20, true, 'https://docs.grok.com/x-subscription/pricing', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('perplexity-ai', 'Pro', 1, 'USD', 20, 20, true, 'https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('perplexity-ai', 'Pro', 12, 'USD', 200, 20, true, 'https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('perplexity-ai', 'Max', 1, 'USD', 200, 20, true, 'https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('perplexity-ai', 'Max', 12, 'USD', 2000, 20, true, 'https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max', 'Official price excludes tax. 20% Turkish VAT assumed for a Turkish billing address; confirm at the first checkout'),
  ('netflix', 'Basic', 1, 'USD', 3.99, 0, true, 'https://help.netflix.com/en/node/24926/ir', 'Official Netflix price for accounts created in Iran'),
  ('netflix', 'Basic', 1, 'TRY', 259.99, 0, false, 'https://help.netflix.com/en/node/24926/tr', 'Applies only to an account that genuinely belongs to Turkey'),
  ('netflix', 'Standard', 1, 'USD', 7.99, 0, true, 'https://help.netflix.com/en/node/24926/ir', 'Official Netflix price for accounts created in Iran'),
  ('netflix', 'Standard', 1, 'TRY', 389.99, 0, false, 'https://help.netflix.com/en/node/24926/tr', 'Applies only to an account that genuinely belongs to Turkey'),
  ('netflix', 'Premium', 1, 'USD', 9.99, 0, true, 'https://help.netflix.com/en/node/24926/ir', 'Official Netflix price for accounts created in Iran'),
  ('netflix', 'Premium', 1, 'TRY', 499.99, 0, false, 'https://help.netflix.com/en/node/24926/tr', 'Applies only to an account that genuinely belongs to Turkey'),
  ('spotify', 'Individual', 1, 'USD', 12.99, 0, false, 'https://www.spotify.com/us/premium/', 'Applies only to an account that genuinely belongs to the United States'),
  ('spotify', 'Individual', 1, 'TRY', 115, 0, true, 'https://www.spotify.com/tr-tr/premium/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('spotify', 'Duo', 1, 'USD', 18.99, 0, false, 'https://www.spotify.com/us/premium/', 'Applies only to an account that genuinely belongs to the United States'),
  ('spotify', 'Duo', 1, 'TRY', 159, 0, true, 'https://www.spotify.com/tr-tr/premium/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('spotify', 'Family', 1, 'USD', 21.99, 0, false, 'https://www.spotify.com/us/premium/', 'Applies only to an account that genuinely belongs to the United States'),
  ('spotify', 'Family', 1, 'TRY', 199, 0, true, 'https://www.spotify.com/tr-tr/premium/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('youtube', 'Premium', 1, 'TRY', 119.99, 0, true, 'https://www.youtube.com/premium?gl=TR&hl=en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('youtube', 'Premium', 12, 'TRY', 1199.99, 0, true, 'https://www.youtube.com/premium?gl=TR&hl=en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('youtube', 'Premium Family', 1, 'TRY', 239.99, 0, true, 'https://www.youtube.com/premium?gl=TR&hl=en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('youtube', 'Premium Lite', 1, 'TRY', 79.99, 0, true, 'https://www.youtube.com/premium?gl=TR&hl=en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('apple-music', 'Individual', 1, 'USD', 11.99, 0, false, 'https://www.apple.com/apple-music/', 'Applies only to an account that genuinely belongs to the United States'),
  ('apple-music', 'Individual', 1, 'TRY', 89.99, 0, true, 'https://www.apple.com/tr/apple-music/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('apple-music', 'Family', 1, 'USD', 19.99, 0, false, 'https://www.apple.com/apple-music/', 'Applies only to an account that genuinely belongs to the United States'),
  ('apple-music', 'Family', 1, 'TRY', 149.99, 0, true, 'https://www.apple.com/tr/apple-music/', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('appletvplus', 'Apple TV', 1, 'USD', 14.99, 0, false, 'https://tv.apple.com/llms.txt', 'Applies only to an account that genuinely belongs to the United States'),
  ('appletvplus', 'Apple TV', 12, 'USD', 99, 0, false, 'https://tv.apple.com/llms.txt', 'Applies only to an account that genuinely belongs to the United States'),
  ('appletvplus', 'iCloud+ 50 GB', 1, 'TRY', 49.99, 0, true, 'https://support.apple.com/en-us/108047', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('Amazon-Prime-Video', 'Amazon Prime', 1, 'USD', 14.99, 0, false, 'https://www.amazon.com/amazonprime', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('Amazon-Prime-Video', 'Amazon Prime', 1, 'TRY', 99.9, 0, true, 'https://www.amazon.com.tr/prime', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('Amazon-Prime-Video', 'Amazon Prime', 12, 'USD', 139, 0, false, 'https://www.amazon.com/amazonprime', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Basic with Ads', 1, 'USD', 10.99, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Basic with Ads', 1, 'TRY', 199.9, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('HBO-Max', 'Basic with Ads', 12, 'USD', 109.99, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Basic with Ads', 12, 'TRY', 1918.8, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('HBO-Max', 'Standard', 1, 'USD', 18.49, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Standard', 1, 'TRY', 259.9, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('HBO-Max', 'Standard', 12, 'USD', 184.99, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Standard', 12, 'TRY', 2590.8, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('HBO-Max', 'Premium', 1, 'USD', 22.99, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Premium', 1, 'TRY', 349.9, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('HBO-Max', 'Premium', 12, 'USD', 229.99, 0, false, 'https://help.hbomax.com/us/Answer/Detail/000002547', 'Applies only to an account that genuinely belongs to the United States. Tax is added'),
  ('HBO-Max', 'Premium', 12, 'TRY', 3502.8, 0, true, 'https://www.hbomax.com/tr/en', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('disneyPLus', 'Standard with Ads', 1, 'USD', 12.49, 0, false, 'https://www.disneyplus.com/', 'Applies only to an account that genuinely belongs to the United States'),
  ('disneyPLus', 'Standard with Ads', 1, 'TRY', 249.9, 0, true, 'https://www.disneyplus.com/tr-tr', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('disneyPLus', 'Standard with Ads', 12, 'TRY', 2499, 0, true, 'https://www.disneyplus.com/tr-tr', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('disneyPLus', 'Premium', 1, 'USD', 21.49, 0, false, 'https://www.disneyplus.com/', 'Applies only to an account that genuinely belongs to the United States'),
  ('disneyPLus', 'Premium', 1, 'TRY', 449.9, 0, true, 'https://www.disneyplus.com/tr-tr', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('disneyPLus', 'Premium', 12, 'USD', 214.99, 0, false, 'https://www.disneyplus.com/', 'Applies only to an account that genuinely belongs to the United States'),
  ('disneyPLus', 'Premium', 12, 'TRY', 4499, 0, true, 'https://www.disneyplus.com/tr-tr', 'Applies only to an account that genuinely belongs to Turkey. Consumer price, tax included'),
  ('soundcloud', 'Artist', 12, 'TRY', 659.88, 20, true, 'https://checkout.soundcloud.com/artist', 'Applies only to an account that genuinely belongs to Turkey. SoundCloud does not say whether Turkish tax is included; 20% assumed'),
  ('soundcloud', 'Artist Pro', 12, 'TRY', 1739.88, 20, true, 'https://checkout.soundcloud.com/artist', 'Applies only to an account that genuinely belongs to Turkey. SoundCloud does not say whether Turkish tax is included; 20% assumed'),
  ('photoshop', 'Photography 1 TB', 1, 'USD', 29.99, 0, false, 'https://www.adobe.com/creativecloud/photography/compare-plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('photoshop', 'Photography 1 TB', 1, 'TRY', 999, 0, true, 'https://www.adobe.com/tr/products/photoshop/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('photoshop', 'Photography 1 TB', 12, 'USD', 239.88, 0, false, 'https://www.adobe.com/creativecloud/photography/compare-plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('photoshop', 'Photography 1 TB', 12, 'TRY', 8028, 0, true, 'https://www.adobe.com/tr/products/photoshop/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('photoshop', 'Photoshop', 1, 'USD', 34.49, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('photoshop', 'Photoshop', 1, 'TRY', 1155.38, 0, true, 'https://www.adobe.com/tr/products/photoshop/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('photoshop', 'Photoshop', 12, 'USD', 263.88, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('photoshop', 'Photoshop', 12, 'TRY', 8868, 0, true, 'https://www.adobe.com/tr/products/photoshop/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Standard', 1, 'USD', 82.49, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Standard', 1, 'TRY', 2699, 0, true, 'https://www.adobe.com/tr/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Standard', 12, 'USD', 599.88, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Standard', 12, 'TRY', 20388, 0, true, 'https://www.adobe.com/tr/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Pro', 1, 'USD', 104.99, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Pro', 1, 'TRY', 3449, 0, true, 'https://www.adobe.com/tr/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Pro', 12, 'USD', 779.88, 0, false, 'https://www.adobe.com/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to the United States'),
  ('Adobe-Creative-Cloud', 'Creative Cloud Pro', 12, 'TRY', 26388, 0, true, 'https://www.adobe.com/tr/creativecloud/plans.html', 'Applies only to an account that genuinely belongs to Turkey. Tax included'),
  ('capcutpro', 'Pro', 1, 'TRY', 499.99, 20, true, 'https://www.capcut.com/pricing', 'Applies only to an account that genuinely belongs to Turkey. CapCut adds tax after signing in; 20% assumed'),
  ('capcutpro', 'Pro', 12, 'TRY', 2999.99, 20, true, 'https://www.capcut.com/pricing', 'Applies only to an account that genuinely belongs to Turkey. CapCut adds tax after signing in; 20% assumed'),
  ('canva', 'Canva Pro', 1, 'TRY', 240, 0, true, 'https://www.canva.com/tr_tr/pricing/', 'Applies only to an account that genuinely belongs to Turkey. Tax included outside the US and Canada'),
  ('canva', 'Canva Pro', 12, 'TRY', 1920, 0, true, 'https://www.canva.com/tr_tr/pricing/', 'Applies only to an account that genuinely belongs to Turkey. Tax included outside the US and Canada');

with entries as (
  insert into public.product_entry (product_id, model, description, features, info, region, need_login)
  select p.id, n.model, n.description, n.features, n.info, 'global', false
  from new_entries n
  join public.product p using (slug)
  returning id, product_id, model
), plans as (
  insert into public.product_plans (product_entry_id, title, months, price, is_available, status)
  select e.id, case m.months when 12 then 'سالانه' else 'ماهانه' end, m.months, 0, false, 'inquiry'
  from entries e
  join public.product p on p.id = e.product_id
  join new_entries n on n.slug = p.slug and n.model = e.model
  cross join unnest(n.months) as m (months)
  returning id, product_entry_id, months
)
insert into public.plan_purchase_options
  (plan_id, currency, price, tax_pct, is_eligible, source_url, verified_at, note)
select plans.id, o.currency, o.price, o.tax_pct, o.is_eligible, o.source_url, '2026-12-23', o.note
from plans
join entries e on e.id = plans.product_entry_id
join public.product p on p.id = e.product_id
join new_options o on o.slug = p.slug and o.model = e.model and o.months = plans.months;

-- iCloud+ now comes with Apple TV, so the shop does not sell it on its own.
update public.product_plans pl set status = 'unavailable'
from public.product_entry e
join public.product p on p.id = e.product_id
where e.id = pl.product_entry_id and p.slug = 'appletvplus' and pl.months is not null;
