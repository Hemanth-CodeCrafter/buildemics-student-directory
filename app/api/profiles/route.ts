import {profiles} from '../../../lib/db';
export const dynamic='force-dynamic';
export async function GET(){return Response.json((await profiles()).filter(p=>!p.demo),{headers:{'Cache-Control':'no-store'}})}
