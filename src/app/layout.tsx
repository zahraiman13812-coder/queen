import type {Metadata} from 'next';
import {siteOrigin} from '../server/storefront';
import './globals.css';
import './uiverse-fields.css';
import './uiverse-buttons.css';
import './order-success.css';
import './navy-theme.css';
import './form-responsive.css';
import './queen-theme.css';
import './queen-fonts.css';

export const viewport={width:'device-width',initialScale:1,maximumScale:5};

export const metadata:Metadata={
  metadataBase:siteOrigin(),
  title:'کویین | فروشگاه کیف و کفش',
  description:'فروشگاه کویین؛ خرید اینترنتی کیف و کفش و کیف و کفش، مشاهده محصولات، سایزبندی و قیمت در فروشگاه آنلاین کویین.',
  applicationName:'فروشگاه کویین',
  keywords:['کویین','فروشگاه کویین','خرید از کویین','کیف و کفش کویین','Queen'],
  icons:{
    icon:[{url:'/icon.png',type:'image/png'},{url:'/favicon.png',type:'image/png'}],
    shortcut:'/icon.png',
    apple:'/apple-icon.png',
  },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="fa" dir="rtl"><body><div className="site-shell">{children}</div></body></html>;
}
