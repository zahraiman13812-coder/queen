'use client';

import Link from 'next/link';

export default function AdminError({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
  return <main className="admin-login-page" dir="rtl"><section className="admin-login-card" role="alert">
    <h1>خطا در بارگذاری پنل مدیریت کویین</h1>
    <p>صفحه مدیریت به درستی بارگذاری نشد. دوباره تلاش کنید و در صورت تکرار، کد پیگیری و خطای Console مرورگر را بررسی کنید.</p>
    {error.digest&&<p>کد پیگیری: <code>{error.digest}</code></p>}
    <button className="primary" type="button" onClick={reset}>تلاش دوباره</button>
    <button className="outline" type="button" onClick={()=>window.location.reload()}>بارگذاری مجدد صفحه</button>
    <Link href="/">بازگشت به فروشگاه</Link>
  </section></main>;
}
