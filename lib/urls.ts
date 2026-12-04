export function profilePath(name:string,slug:string){
 const label=name.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70).replace(/-+$/,'');
 return '/students/'+(label&&/^[0-9a-f-]{36}$/i.test(slug)?label+'--'+slug:encodeURIComponent(slug));
}
export function storedSlug(slug:string){return slug.match(/--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i)?.[1]??slug;}
