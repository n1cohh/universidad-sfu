// Valida las notas del segundo cerebro. Uso: node tools/notas.js [area ...]
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..','src','cerebro','notas'),want=process.argv.slice(2);
const NOTAS=[],bad=[],warn=[],de={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()){const n0=NOTAS.length;try{new Function('NOTAS','R',fs.readFileSync(path.join(dir,f),'utf8'))(NOTAS,(s,...v)=>String.raw(s,...v).replace(/\\([`$])/g,"$1"))}catch(e){bad.push(f+' no carga: '+e.message)}NOTAS.slice(n0).forEach(n=>de[n.id]=f)}
const ids=new Set(NOTAS.map(n=>n.id)),seen=new Set(),mapas=['mate','codigo','economia','quant','datos','sfu','aprender','dinero'].map(a=>'mapa-'+a);
const T=['mapa','recurso','concepto','metodo','comunidad','plan'],P=['Gratis','Gratis con opción de pago','De pago'],N=['Desde cero','Intermedio','Avanzado'];
let words=0;
for(const n of NOTAS){if(want.length&&!want.includes(n.area))continue;const b=m=>bad.push(n.id+': '+m);
 if(!/^[a-z0-9-]+$/.test(n.id))b('id inválido');if(seen.has(n.id))b('id repetido');seen.add(n.id);
 for(const k of ['t','r','md','svg'])if(typeof n[k]!=='string'||!n[k].trim())b('falta '+k);
 if(!T.includes(n.tipo))b('tipo');if(!Array.isArray(n.tags)||!n.tags.length||n.tags.length>4)b('tags de 1 a 4');
 if(['recurso','comunidad'].includes(n.tipo)){if(!/^https:\/\//.test(n.url||''))b('falta url');if(!P.includes(n.precio))b('precio');if(!N.includes(n.nivel))b('nivel')}
 for(const m of n.mods||[])if(!/^[mcebndkagsiqlx]\d$|^m10$/.test(m))b('módulo '+m);
 const w=n.md.split(/\s+/).length;words+=w;if(w<110||w>(n.tipo==='mapa'?560:390))b('largo '+w+' palabras');
 const L=[...n.md.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)].map(x=>x[1]);if(new Set(L).size<3)b('menos de 3 wikilinks');
 for(const l of L)if(!ids.has(l)&&!mapas.includes(l))b('enlace roto [['+l+']]');
 if(/<[a-z\/]/i.test(n.md.replace(/```[\s\S]*?```|`[^`]*`/g,'')))b('HTML en el texto');if(/\p{Extended_Pictographic}/u.test(n.t+n.r+n.md+n.svg))b('emoji');
 if((n.md.match(/\\\(/g)||[]).length!==(n.md.match(/\\\)/g)||[]).length)b('\\( sin cerrar');
 const s=n.svg;if(!/^<svg viewBox="0 0 320 200"/.test(s.trim()))b('viewBox');if(!/aria-label="[^"]{8,}/.test(s))b('aria-label');
 if(/<(script|style|image|foreignObject|defs|linearGradient)|\bid=/.test(s))b('elemento prohibido en svg');
 for(const u of s.matchAll(/url\(#([^)]+)\)/g))if(!/^g-(azul|menta|lila|ambar|rosa|cristal)$/.test(u[1]))b('degradado '+u[1]);
 for(const f of s.matchAll(/font-size="([\d.]+)/g))if(+f[1]<12)b('texto de '+f[1]);
 const st=[];for(const t of s.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)){if(t[1]){if(st.pop()!==t[2]){b('svg mal cerrado en '+t[2]);break}}else if(!t[3])st.push(t[2])}if(st.length)b('svg sin cerrar '+st);
 if(!Array.isArray(n.fuentes)||(!n.fuentes.length&&!['mapa','plan'].includes(n.tipo)))b('sin fuentes');
 for(const f of n.fuentes||[]){if(f.length!==3||!/^https?:\/\//.test(f[1]))b('fuente mal formada')}}
for(const a of want)if(!NOTAS.some(n=>n.id==='mapa-'+a))bad.push('falta mapa-'+a);
const ent={};NOTAS.forEach(n=>[...n.md.matchAll(/\[\[([^\]|]+)/g)].forEach(m=>ent[m[1]]=1));NOTAS.forEach(n=>{if(!ent[n.id]&&(!want.length||want.includes(n.area)))warn.push(n.id+' no recibe enlaces')});
console.log(`${seen.size} notas, ${words} palabras`);if(warn.length)console.log('AVISOS\n '+warn.slice(0,20).join('\n '));console.log(bad.length?'ERRORES '+bad.length+'\n '+bad.slice(0,60).join('\n '):'SIN ERRORES');process.exitCode=bad.length?1:0;
