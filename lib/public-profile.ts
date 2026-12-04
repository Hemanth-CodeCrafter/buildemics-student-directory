import {demos} from './demo';
import {publicDb} from './db';
import {schema} from './profile';
import {storedSlug} from './urls';
export async function publicProfile(slug:string){
 const key=storedSlug(slug);
 const demo=demos.find(d=>d.slug===key);if(demo)return demo;
 const {data,error}=await publicDb().from('profiles').select('slug,data,featured').eq('slug',key).eq('consent',true).eq('published',true).maybeSingle();
 if(error)throw Error(error.message);
 if(!data)return null;
 const parsed=schema.safeParse(data.data);
 return parsed.success?{...data,demo:false,data:parsed.data}:null;
}
