import {profilePath} from '../lib/urls';
import {profiles,site} from '../lib/db';export const dynamic='force-dynamic';export default async function sitemap(){return [{url:site()},...(await profiles()).filter(p=>!p.demo).map(p=>({url:site()+profilePath(p.data.name,p.slug)}))]}
