import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { handle } from '@/lib/service';
import { HttpError } from '@/lib/domain';
export const runtime='nodejs';
export const dynamic='force-dynamic';
async function route(req,{params}){try{const {path}=await params;let body={};if(['POST','PUT','DELETE'].includes(req.method)){const origin=req.headers.get('origin');if(origin&&origin!==req.nextUrl.origin&&origin!==`${req.headers.get('x-forwarded-proto')||req.nextUrl.protocol.replace(':','')}://${req.headers.get('host')}`)throw new HttpError(403,'Invalid request origin');const raw=await req.text();if(raw.length>1e6)throw new HttpError(413,'Request too large');if(raw){try{body=JSON.parse(raw)}catch{throw new HttpError(400,'Invalid JSON')}if(!body||typeof body!=='object'||Array.isArray(body))throw new HttpError(400,'Invalid body');}}const {data,status,headers}=await handle(prisma,{path,method:req.method,query:req.nextUrl.searchParams,body,token:req.cookies.get('gdj_session')?.value});return NextResponse.json(data,{status,headers:{'Cache-Control':'no-store',...headers}});}catch(e){if(!(e instanceof HttpError))console.error(e);return NextResponse.json({error:e instanceof HttpError?e.message:'Something went wrong. Check database configuration and server logs.'},{status:e instanceof HttpError?e.status:500,headers:{'Cache-Control':'no-store'}});}}
export {route as GET,route as POST,route as PUT,route as DELETE};
