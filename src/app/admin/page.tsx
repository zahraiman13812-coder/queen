import type {Metadata} from 'next';
import AdminGate from '../components/admin-gate';
import {SiteContentProvider} from '../components/site-content';
import '../storefront-cards.css';
import '../queen-motion.css';

export const metadata:Metadata={title:'پنل مدیریت کویین',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';

// The admin login must not wait for the public storefront snapshot or its client shell.
export default function AdminPage(){
  return <SiteContentProvider><AdminGate/></SiteContentProvider>;
}
