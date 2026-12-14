# اصلاح مسیر پنل مدیریت کویین (برای نسخه ششم)

این بسته شامل چهار فایل کد و یک فایل تست است. پوشه src و tests را در پروژه فعلی جایگزین کنید. فایل .env.local و دیتابیس دست نمی خورند. مسیر مستقل /admin جایگزین مسیر عمومی در زمان مسیریابی Next.js می شود. احراز هویت، محدودیت ورود و بررسی دامنه دست نخورده اند.

در PowerShell و در ریشه پروژه، پس از توقف npm run dev با Ctrl+C:

```powershell
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run typecheck
npm test
npm run build
npm run dev
```

ابتدا http://localhost:3000/admin را باز کنید. اگر از سرور محلی استفاده می کنید SITE_URL در .env.local باید با مبدا محلی مطابق باشد. در Vercel دامنه اصلی پروژه با SITE_URL مطابق باشد. اگر خروجی build خطا داشت، قبل از push آن را بررسی کنید.

برای انتشار بعد از build موفق، ابتدا سرور محلی را متوقف کنید و سپس:

```powershell
git add src/app/admin src/app/components/admin-gate.tsx src/app/lib/server-api.ts tests/admin-independent-route.test.mjs
git status
git commit -m "Isolate Queen admin route and improve diagnostics"
git push origin main
```

در Vercel پس از Ready شدن نسخه جدید، دامنه اصلی پروژه با مسیر /admin را در حالت خصوصی مرورگر باز کنید. در Logs بازه را روی آخرین ۱۵ دقیقه و بدون محدودیت سطح خطا قرار دهید و مسیرهای admin را بررسی کنید. اگر صفحه خطا دارد، متن یا تصویر آن و کد HTTP و خطای Console را بفرستید. رمز مدیر، SESSION_SECRET، رشته اتصال دیتابیس و Cookie را نفرستید.

آزمون های واحد و بررسی نحوی با نسخه ششم: ۱۶۵ تست موفق. این بررسی اثبات اجرای موفق روی Vercel نیست؛ وابستگی های npm و دسترسی به دیتابیس و محیط تولید برای اجرای واقعی در دسترس نبودند. علت قطعی خطای واقعی هنوز مشخص نیست چون لاگ ارسالی درخواست admin ندارد.
