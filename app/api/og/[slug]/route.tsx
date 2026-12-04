import {ImageResponse} from 'next/og';
import {publicProfile} from '../../../../lib/public-profile';
export const dynamic='force-dynamic';
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const r=await publicProfile((await params).slug);
 if(!r)return new Response('Not found',{status:404,headers:{'Cache-Control':'no-store'}});
 return new ImageResponse(<div style={{display:'flex',flexDirection:'column',width:'100%',height:'100%',background:'#F4F2FF',color:'#252829',padding:70,justifyContent:'center',gap:24}}>
 <div style={{display:'flex',fontSize:34,color:'#5C1FD0',fontWeight:700}}>buildemics. · Student Directory</div>
 <div style={{display:'flex',fontSize:68,fontWeight:700}}>{r.data.name}</div>
 <div style={{display:'flex',fontSize:32}}>{r.data.headline.slice(0,150)}</div>
 <div style={{display:'flex',fontSize:26,color:'#2F1AA3'}}>{r.demo?'Sample profile':r.featured?'Buildemics Researcher':'Student profile'}</div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'no-store'}});
}
