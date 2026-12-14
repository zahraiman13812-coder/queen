import {NextResponse} from 'next/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const POST=()=>NextResponse.json({error:'فروش همکاری غیرفعال است.'},{status:410,headers:{'Cache-Control':'no-store'}});
