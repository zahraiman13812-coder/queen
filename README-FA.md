# کویین | QUEEN BAGS & SHOES

نسخه ۶ فروشگاه اینترنتی کیف و کفش کویین، فارسی و راست‌چین، با لوگوی مالک و رنگ‌بندی #542B13 #75401F #B87A35 #D4A56D #E8D5C0 #FAF3E9. سه بنر اصلی از تصاویر جدید ارسالی مالک استفاده می‌کنند. هفت دسته‌بندی ثابت: کیف، کفش، کتونی، بوت، نیم بوت، ونس، صندل. بخش فروش همکاری، معرفی سه شعبه، استایل‌ساز و نوار شعار از سایت حذف شده‌اند. امکانات سفارش، موجودی، مدیریت، تخفیف و پشتیبانی حفظ شده‌اند. تصاویر گلدوزی ارسالی مالک برای دسته‌بندی‌ها حفظ شده‌اند. نسخه ۴ کارت‌های محصول سه‌بعدی تعاملی، نمای پارالاکس کالکشن، کیف چرمی شناور و ورود نوبتی عناصر را اضافه می‌کند. تصاویر دسته‌ها عکس واقعی محصول نیستند؛ در production هیچ محصول نمایشی ثبت نمی‌شود.

اگر نسخه ۴ یا ۵ کویین روی سیستم شما نصب است، فایل آپدیت V6 را روی همان پروژه جایگزین کنید. نسخه ۶ فقط بخش مستقل «دسته‌بندی محصولات» بالای کیف شناور را از صفحه اصلی حذف می‌کند. نمای متحرک کالکشن، کیف شناور، دکمه توقف حرکت و گالری پارالاکس مانند نسخه ۴ حفظ شده‌اند. گالری در نبود محصولات واقعی، تصاویر دسته‌بندی را در پایین کیف نمایش می‌دهد. دسته‌بندی‌های داخلی، فیلترهای فروشگاه و پنل مدیریت حفظ شده‌اند. فایل .env.local و دیتابیس موجود خودتان را حفظ کنید؛ این نسخه هیچ migration یا وابستگی npm جدیدی ندارد. اگر از نسخه قدیمی‌تر می‌آیید، سورس کامل و migrationهای قبلی را مطابق راهنمای V3 اجرا کنید.

## 1. پیش‌نیاز و دیتابیس Neon

Node.js 22 LTS (آخرین نسخه فرعی)، Git و حساب Neon/GitHub/Vercel لازم است. در Neon یک پروژه یا دیتابیس **جدید و خالی** برای Queen بسازید؛ از دیتابیس فروشگاه قبلی استفاده نکنید. در Connect، همان branch/database/role را انتخاب کنید. Connection pooling روشن: رشته اتصال را برای DATABASE_URL کپی کنید؛ خاموش: رشته اتصال مستقیم را برای DATABASE_URL_UNPOOLED بگیرید. SSL را حذف نکنید.

در PowerShell داخل پوشه استخراج‌شده:

```powershell
node -v
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
notepad .env.local
```

مقادیر .env.local (نمونه، باید مقادیر واقعی خودتان را جایگزین کنید):

```dotenv
DATABASE_URL=postgresql://USER:PASSWORD@HOST-pooler/DATABASE?sslmode=require&channel_binding=require
DATABASE_URL_UNPOOLED=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require&channel_binding=require
ADMIN_PASSWORD=YOUR_LONG_UNIQUE_PASSWORD
SESSION_SECRET=GENERATED_RANDOM_SECRET
SITE_URL=http://localhost:3000
MELIPAYAMAK_API_KEY=
MELIPAYAMAK_BODY_ID=
INTERNAL_CHECKOUT_TESTS=false
TEST_CHECKOUT_ENABLED=false
ALLOW_PUBLIC_TEST_CHECKOUT=false
BLUPAL_ENABLED=false
BLUPAL_API_KEY=
```

رمز پنل حداقل ۱۲ کاراکتر و SESSION_SECRET حداقل ۳۲ کاراکتر (از دستور تصادفی بالا) باشد. اگر قالب قبلی شامل رمز واقعی بوده، رمزهای آن را در سرویس مربوطه تغییر دهید. .env.local را به Git اضافه نکنید.

```powershell
npm run db:ping
npm run db:migrate
npm run db:check
npm run dev
```

سایت: http://localhost:3000 ، مدیریت: http://localhost:3000/admin ، بررسی سلامت دیتابیس: http://localhost:3000/api/store/health . با ADMIN_PASSWORD وارد شوید. در بخش تنظیمات فروشگاه، آدرس و پیوند مسیریاب را ثبت کنید؛ در صورت تمایل نمایش عمومی آدرس را فعال کنید. در بخش دسته‌بندی‌ها تصویر هر دسته را می‌توانید تغییر دهید. در بخش محصولات، نام، تصویر واقعی، قیمت، رنگ، سایز و موجودی را وارد کنید. برای کیف، سایز فری مناسب است. برای کفش اندازه واقعی را در جدول محصول وارد کنید. حداکثر حجم تصویر ۴ MiB است.

فونت: به‌صورت پیش‌فرض Tahoma/Arial fallback است. برای بازیابی فونت Vazirmatn از ZIP اصلی خودتان (خارج از پوشه Git)، این دستور اختیاری را اجرا کنید:

```powershell
npm run setup:fonts -- "C:\path\to\New folder (3)(20261214-090854).zip"
```

## 2. آزمون و بیلد

```powershell
npm test
npm run typecheck
npm run build
```

در نسخه ۶، هر ۱۶۳ آزمون واحد با Node.js 22.16 و گزینه experimental-strip-types موفق شدند. وابستگی‌های npm در محیط ساخت موجود نبودند؛ بیلد کامل، تست یکپارچه، اجرای migration روی Neon و اجرا در مرورگر هنوز نیاز به آزمون دارند. نسخه‌های وابستگی و lockfile اصلی حفظ شده‌اند. اگر npm ci خطا داد، متن خطا را بررسی کنید؛ بدون دلیل نسخه‌ها را تغییر ندهید.

## 3. GitHub

در صورت خالی بودن مخزن (بدون commit):

```powershell
git init
git branch -M main
git add .
git status
git diff --cached --stat
git check-ignore .env.local
git commit -m "Build Queen bags and shoes store"
git remote add origin https://github.com/zahraiman13812-coder/queen.git
git push -u origin main
```

اگر مخزن از قبل commit دارد، از آن clone بگیرید و فایل‌های ZIP را داخل clone کپی کنید (با جایگزینی فایل‌های هم‌نام؛ به پوشه .git دست نزنید). ابتدا فایل‌های قدیمی و تداخل‌ها را بررسی کنید؛ تاریخچه را force push نکنید. در پوشه clone:

```powershell
git status
git add .
git diff --cached --stat
git commit -m "Update Queen storefront"
git push origin main
```

اگر branch اصلی نام دیگری دارد از همان استفاده کنید. در صورت خطای identity، `git config --global user.name "Your Name"` و `git config --global user.email "YOUR_GITHUB_EMAIL"` را با اطلاعات خود تنظیم کنید. قبل از commit مطمئن شوید فایل .env.local در فهرست staged نیست. ZIP اولیه که ممکن است شامل secret باشد را در پروژه کپی نکنید.

## 4. Vercel

Dashboard > Add New > Project > Import مخزن queen.
- Framework Preset: Next.js
- Root Directory: ./ (پوشه حاوی package.json)
- Install Command: npm ci
- Build Command: npm run build
- Output Directory: Default (خود Next.js)
- Node.js: 22.x (در package.json نیز تنظیم شده)

در Settings > Environment Variables این مقادیر را برای Production ثبت کنید:

| نام | مقدار |
| --- | --- |
| DATABASE_URL | رشته pooled واقعی Neon |
| ADMIN_PASSWORD | رمز قوی مدیر (حداقل ۱۲ کاراکتر) |
| SESSION_SECRET | مقدار تصادفی واقعی (حداقل ۳۲ کاراکتر) |
| SITE_URL | آدرس HTTPS نهایی بدون اسلش انتهایی |
| INTERNAL_CHECKOUT_TESTS | false |
| TEST_CHECKOUT_ENABLED | false |
| ALLOW_PUBLIC_TEST_CHECKOUT | false |
| BLUPAL_ENABLED | false |

DATABASE_URL_UNPOOLED فقط برای اجرای migration از کامپیوتر لازم است. برای مشتریان، MELIPAYAMAK_API_KEY و MELIPAYAMAK_BODY_ID اختصاصی خود را اضافه کنید؛ بدون آن ورود پیامکی مشتری فعال نیست. برای Preview از دیتابیس و secret جدا و SITE_URL متناسب استفاده کنید، نه اطلاعات Production. در اولین Deploy اگر دامنه نهایی هنوز مشخص نیست SITE_URL را خالی بگذارید؛ در صورت در دسترس بودن VERCEL_PROJECT_PRODUCTION_URL از آن به عنوان fallback استفاده می‌شود؛ بعد از مشاهده دامنه اصلی، SITE_URL را ثبت و Redeploy کنید. دامنه نهایی می‌تواند queen.vercel.app باشد، فقط اگر Vercel آن را واقعاً به پروژه تخصیص دهد. برای استفاده تجاری، شرایط پلن Vercel را بررسی کنید.

Deploy را بزنید. پس از آماده شدن، مسیر /api/store/health باید پاسخ {"ok":true,"database":"ready"} بدهد. سپس /admin را آزمایش کنید. هر تغییر env نیاز به Redeploy دارد. Migration را پیش از deploy و پس از تغییرات schema با دیتابیس مناسب اجرا کنید (در Build Command اجرا نمی‌شود). راهنمای رسمی: https://vercel.com/docs/git و https://vercel.com/docs/environment-variables و https://neon.com/docs/connect/connection-pooling .

## 5. پیش از فروش واقعی

- عکس، قیمت، مشخصات و موجودی واقعی و اطلاعات تماس را وارد کنید. سیاست ارسال/مرجوعی و شرایط خرید را با اطلاعات واقعی اصلاح کنید.
- ورود و سفارش مشتری نیازمند حساب پیامکی خودتان است. پرداخت واقعی BluPal در قالب وجود دارد ولی خاموش است؛ کلید اختصاصی و تست کامل در محیط مناسب لازم است. تایمر دائمی قالب در سرورلس قابل اتکا نیست؛ اگر پرداخت واقعی فعال شود، استعلام/وبهوک یا زمان‌بندی معتبر و تست چرخه سفارش ضروری است. هیچ کلید بانکی واقعی در خروجی نیست.
- اطلاعات تاریخی شعبه‌ها، سفارش‌ها و فروش همکاری از دیتابیس حذف نمی‌شوند؛ فقط نمایش بخش‌ها و ثبت خرید همکاری جدید غیرفعال است.
