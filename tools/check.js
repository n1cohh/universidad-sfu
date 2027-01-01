// Valida el contenido. Uso: node tools/check.js m e      (cursos)   |  node tools/check.js  (todo)
// --blind DIR: escribe DIR/<curso>.txt con las preguntas sin respuesta y DIR/<curso>.key.json
// --compare DIR: compara DIR/<curso>.ans.json con la clave
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','src');
let katex=null;for(const p of ['katex','/tmp/claude-0/s/989661919477/scratchpad/node_modules/katex'])try{katex=require(p);break}catch(e){}
const arg=process.argv.slice(2),fi=arg.findIndex(a=>a.startsWith('--')),mode=fi>=0?arg[fi]:null,dir=fi>=0?arg[fi+1]:null,want=arg.slice(0,fi>=0?fi:undefined);
const rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const plus=fs.readdirSync(path.join(root,'plus')).filter(f=>f.endsWith('.js')&&(!want.length||want.includes(f[0])));
let D;try{D=new Function([rd('data.js'),rd('data2.js'),...plus.map(f=>rd('plus/'+f)),rd('final.js'),'return{COURSES,PLUS,GYM,GROUPS}'].join('\n'))()}catch(e){console.log('NO CARGA:',e.message);process.exit(1)}
const bad=[],warn=[];let nq=0,longest=0,words=0;
const html=(id,s)=>{if(typeof s!=='string'||!s.trim()){bad.push(id+': texto vacío');return}
 const math=[...s.matchAll(/\\\((.*?)\\\)|\\\[([\s\S]*?)\\\]/g)];if((s.match(/\\\(/g)||[]).length!==(s.match(/\\\)/g)||[]).length)bad.push(id+': \\( sin cerrar');
 for(const m of math){const t=m[1]??m[2];if(/<[a-zA-Z\/]/.test(t))bad.push(id+': usa \\lt en vez de < dentro de fórmulas: '+t.slice(0,50));if(katex)try{katex.renderToString(t.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),{throwOnError:true,strict:false})}catch(e){bad.push(id+': KaTeX: '+e.message.slice(0,90))}}
 const plain=s.replace(/<pre>[\s\S]*?<\/pre>|<svg[\s\S]*?<\/svg>/g,'').replace(/\\\(.*?\\\)|\\\[[\s\S]*?\\\]/g,'');if(/\\(frac|sqrt|int|sum|lim|pi|cdot|times|to|le|ge)\b/.test(plain))bad.push(id+': LaTeX fuera de \\( \\): '+plain.match(/.{0,20}\\[a-z]+.{0,10}/)[0]);
 for(const t of ['p','b','ul','ol','li','table','code','pre','svg','h3','h4','tr','td','th'])if((s.match(new RegExp('<'+t+'[ >]','g'))||[]).length!==(s.match(new RegExp('</'+t+'>','g'))||[]).length)bad.push(id+': etiqueta <'+t+'> desbalanceada');
 if(/<(script|iframe|img|style)/i.test(s))bad.push(id+': etiqueta prohibida');if(/undefined|NaN/.test(plain)&&!/<code>/.test(s))warn.push(id+': undefined/NaN en el texto');if(/\p{Extended_Pictographic}/u.test(s))bad.push(id+': emoji')};
const quest=(id,q)=>{nq++;if(!Array.isArray(q)||q.length<3)return bad.push(id+': pregunta mal formada');html(id+' enunciado',q[0]);html(id+' explicación',q[2]);
 if(q[1].length!==4||new Set(q[1]).size!==4)bad.push(id+': no hay 4 opciones distintas');q[1].forEach((o,i)=>html(id+' opción '+i,String(o)));const L=q[1].map(o=>String(o).length);if(L[0]>Math.max(...L.slice(1))*1.15&&L[0]>12)longest++};
const all=new Set();const out={},key={};
for(const c of D.COURSES){if(want.length&&!want.includes(c.id))continue;c.mods.forEach((m,i)=>{const id=c.id+i,P=D.PLUS[id];
 ['t','s','x'].forEach(k=>html(id+'.'+k,m[k]));m.k.forEach((k,j)=>html(id+'.k'+j,k));m.c.forEach((k,j)=>html(id+'.c'+j,k));
 let qs=m.q;if(!P)warn.push(id+': falta PLUS');else{html(id+'.d',P.d);words+=P.d.replace(/<[^>]+>/g,' ').split(/\s+/).length;
  const n=(k,a,b)=>{if(!Array.isArray(P[k])||P[k].length<a||P[k].length>b)bad.push(`${id}.${k}: esperaba de ${a} a ${b}, hay ${P[k]&&P[k].length}`)};n('ex',3,5);n('mist',3,5);n('fr',3,5);n('cards',6,10);n('q',8,12);
  (P.ex||[]).forEach((e,j)=>{if(e.length!==3)bad.push(`${id}.ex${j}: [título, problema, solución]`);e.forEach(z=>html(`${id}.ex${j}`,z))});(P.mist||[]).forEach((e,j)=>{if(e.length!==2)bad.push(`${id}.mist${j}: [error, corrección]`);e.forEach(z=>html(`${id}.mist${j}`,z))});
  (P.fr||[]).forEach((e,j)=>{if(e.length!==3||typeof e[1]!=='number')bad.push(`${id}.fr${j}: [problema, puntos, solución]`);html(`${id}.fr${j}`,e[0]);html(`${id}.fr${j}`,e[2])});(P.cards||[]).forEach((e,j)=>{if(e.length!==2)bad.push(`${id}.cards${j}`);e.forEach(z=>html(`${id}.cards${j}`,z))});qs=[...m.q,...(P.q||[])]}
 qs.forEach((q,j)=>{quest(`${id}.${j}`,q);if(all.has(q[0]))bad.push(`${id}.${j}: pregunta repetida`);all.add(q[0]);
  if(j>=4||'lx'.includes(c.id)){let h=0;for(const ch of id+j)h=(h*31+ch.charCodeAt(0))>>>0;const o=q[1].map((t,k)=>[t,k]);for(let k=3;k>0;k--){h=(h*1103515245+12345)>>>0;const r=(h>>>8)%(k+1);[o[k],o[r]]=[o[r],o[k]]}
   (out[c.id]=out[c.id]||[]).push(`${id}.${j}) ${q[0]}\n`+o.map((x,k)=>`  ${'ABCD'[k]}. ${x[0]}`).join('\n'));(key[c.id]=key[c.id]||{})[`${id}.${j}`]='ABCD'[o.findIndex(x=>x[1]===0)]}})})}
// Programa de 18 semanas
if(!want.length){const Q=new Function([rd('data.js'),rd('data2.js'),...['a','b','c','info'].map(f=>rd('programa/'+f+'.js')),'return{PSEM,PINFO,PLIST,PNOTAS}'].join('\n'))(),ids=D.COURSES.flatMap(c=>c.mods.map((_,i)=>c.id+i)),used=Q.PSEM.flatMap(w=>w.m);
 if(Q.PSEM.length!==18)bad.push('programa: no hay 18 semanas');const need=ids.filter(i=>'bmca'.includes(i[0])).concat('e0','e1');need.forEach(i=>{if(!used.includes(i))bad.push('programa: falta el módulo '+i)});used.forEach((i,k)=>{if(!ids.includes(i)||used.indexOf(i)!==k)bad.push('programa: módulo repetido o inexistente '+i)});
 Q.PSEM.forEach((w,i)=>{const id='semana '+(i+1);['t','q','why'].forEach(k=>html(id+'.'+k,w[k]));w.goals.forEach(g=>html(id+' meta',g));if(!Q.PNOTAS[w.s[0]])bad.push(id+': nota sin título '+w.s[0]);html(id+' texto',w.s[1]);if(w.p.s.length!==4||w.o.length!==3)bad.push(id+': proyecto de 4 pasos y 3 preguntas');[...w.p.s,...w.p.ok,w.p.d].forEach(x=>html(id+' proyecto',x));w.o.flat().forEach(x=>html(id+' cierre',x));[w.tut[0],w.tut[2],...w.tut[1].flat()].forEach(x=>html(id+' tutor',x));
  [['g',w.g],['g2',w.g2||[]]].forEach(([k,a])=>a.forEach((x,j)=>{const n=`${id}.${k}${j+1}`;html(n+' enunciado',x[1]);html(n+' solución',x[2]);const each=x[2].match(/<b>([\d.]+) pts cada/),sum=each?+each[1]*(x[2].match(/<li>/g)||[]).length:[...x[2].matchAll(/<b>([\d.]+) pts\./g)].reduce((s,m)=>s+ +m[1],0);if(Math.abs(sum-10)>1e-9)bad.push(n+': los puntos suman '+sum)}))});
 Q.PINFO.forEach(x=>html('programa '+x[0],x[1]));Q.PLIST.forEach(x=>html('lista de llegada',x))}
console.log(`${nq} preguntas, ${words} palabras de lección. La correcta es claramente la más larga en ${Math.round(longest/nq*100)}% (que no pase de 35%).`);
if(warn.length)console.log('AVISOS\n '+warn.slice(0,30).join('\n '));console.log(bad.length?`ERRORES ${bad.length}\n `+bad.slice(0,60).join('\n '):'SIN ERRORES');
if(mode==='--blind'){fs.mkdirSync(dir,{recursive:true});for(const c in out){fs.writeFileSync(path.join(dir,c+'.txt'),out[c].join('\n'));fs.writeFileSync(path.join(dir,'.'+c+'.key.json'),JSON.stringify(key[c]))}}
if(mode==='--compare')for(const c in key){const f=path.join(dir,c+'.ans.json');if(!fs.existsSync(f)){console.log(c,'sin respuestas');continue}const a=JSON.parse(fs.readFileSync(f)),d=Object.keys(key[c]).filter(k=>a[k]!==key[c][k]);console.log(c,Object.keys(key[c]).length,'preguntas, diferencias:',d.map(k=>`${k} clave ${key[c][k]} tú ${a[k]}`).join('; ')||'ninguna')}
process.exitCode=bad.length?1:0;
