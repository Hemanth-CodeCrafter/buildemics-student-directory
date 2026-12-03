import {z} from 'zod';
const str=z.string().max(2000);
const link=z.string().max(1000).refine(v=>!v||/^https?:\/\//i.test(v),'Use HTTP(S) URLs');
export const schema=z.object({name:z.string().min(1).max(100),school:str,grade:str,headline:str,bio:str,skills:z.array(str).max(30),subjects:z.array(str).max(30),research:z.array(z.object({title:str,description:str,link})).max(20),projects:z.array(z.object({title:str,description:str,link})).max(20),links:z.array(link).max(20)});
export type Profile=z.infer<typeof schema>;
export const blank:Profile={name:'',school:'',grade:'',headline:'',bio:'',skills:[],subjects:[],research:[],projects:[],links:[]};
