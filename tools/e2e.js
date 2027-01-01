// Pruebas de punta a punta con Playwright.
//   python3 build.py && node tools/e2e.js            (todo)
//   node tools/e2e.js quiz plan                      (solo las pruebas cuyo nombre contiene esas palabras)
// Variables opcionales:
//   E2E_ROOT   carpeta que tiene index.html (por defecto, la raíz del repositorio)
//   E2E_LIBS   carpeta node_modules con katex y pyodide, para servirlos desde disco cuando no hay red
//   E2E_PORT   puerto del servidor local (8201)
const http=require('http'),fs=require('fs'),path=require('path');
let chromium;try{({chromium}=require('playwright'))}catch(e){console.log('Falta playwright: npm i playwright');process.exit(2)}
const ROOT=process.env.E2E_ROOT||path.join(__dirname,'..'),PORT=+process.env.E2E_PORT||8201,
 LIBS=[process.env.E2E_LIBS,path.join(ROOT,'node_modules'),path.join(__dirname,'..','node_modules')].find(d=>d&&fs.existsSync(path.join(d,'katex'))),
 URL=`http://127.0.0.1:${PORT}/index.html`,KEY='uni-sfu-1',only=process.argv.slice(2);
const mime=f=>/\.m?js$/.test(f)?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.wasm')?'application/wasm':f.endsWith('.json')?'application/json':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream';
const server=http.createServer((q,s)=>{const f=path.join(ROOT,path.normalize('/'+decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':mime(f),'cache-control':'no-store'});s.end(d)})});
const local=(dir,after)=>r=>{const f=path.join(LIBS,dir,r.request().url().split(after)[1].split('?')[0]);fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),contentType:mime(f),headers:{'access-control-allow-origin':'*'}}):r.abort()};
let browser;
async function open({w=1200,h=900,state,init,at}={}){const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});if(at)await ctx.clock.setFixedTime(new Date(at));
 if(LIBS){await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/KaTeX\/[^/]+\//,local('katex/dist',/KaTeX\/[^/]+\//));await ctx.route(/cdn\.jsdelivr\.net\/pyodide\/[^/]+\/full\//,local('pyodide','/full/'))}
 await ctx.route(/fonts\.(googleapis|gstatic)\.com|youtube|ytimg/,r=>r.abort());
 if(state!==undefined)await ctx.addInitScript(([k,v])=>{if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem(k,v)}},[KEY,typeof state==='string'?state:JSON.stringify(state)]);
 if(init)await ctx.addInitScript(init);
 const page=await ctx.newPage(),errs=[];page.on('pageerror',e=>errs.push(String(e.message)));page.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load resource/.test(m.text()))errs.push(m.text())});page.on('dialog',d=>{errs.push('dialog: '+d.message());d.dismiss()});
 const go=async hash=>{await page.goto(URL+'#'+hash);await page.waitForSelector('#view > *')};
 const S=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),KEY);
 return{ctx,page,errs,go,S}}
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${m}: esperaba ${JSON.stringify(b)}, salió ${JSON.stringify(a)}`)};
const ok=(c,m)=>{if(!c)throw new Error(m)};
const today=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
// Responde el test que está en pantalla eligiendo siempre la primera opción. Devuelve cuántas preguntas hubo.
async function answerQuiz(page,clip){let n=0;for(;;){if(await page.$('.res'))return n;await page.waitForSelector('.opts button:enabled');
 if(clip)clip.push(...await page.$$eval('.opts button>span',a=>a.filter(s=>s.offsetWidth<4||s.offsetHeight<10||s.scrollHeight>s.clientHeight+1).map(s=>s.textContent.slice(0,30))));
 await page.keyboard.press('1');await page.waitForSelector('#nx');n++;await page.click('#nx')}}
// Estado de una versión anterior de la app, tal como quedaba guardado.
const OLD={xp:340,best:{m0:100,m1:75,c0:88},err:[{q:'Simplify \\(e^{2\\ln 3}\\).',o:[{t:'9',ok:true},{t:'6',ok:false},{t:'8',ok:false},{t:'\\(e^6\\)',ok:false}],e:'\\(e^{2\\ln3}=e^{\\ln 9}=9\\).',m:'m0',lv:0,due:'2020-01-01'}],days:[today()],exams:[{id:'mmid',t:'Midterm: MATH 151',p:70,d:'2026-11-02'},{id:'mfin',t:'Final: MATH 151',p:85,d:'2026-11-20'}],code:{g_suma:'def par(a, s):\n    return None'},done:{g_gcd:1},n:40,ok:31,tab:'Summer 2027',chk:{'0-0':true},today:{d:today(),x:['m']},drill:27};
const T={
async 'carga limpia: todas las vistas, sin errores ni desborde, a 1200 y 380 px'(){
 for(const w of[1200,380]){const{ctx,page,errs,go}=await open({w});
  const routes=['inicio','programa','semana-1','semana-6.guia','semana-10.tutor','semana-18.cierre','cursos','plan','repaso','tarjetas','errores','practica','formulas','ruta','examenes','diagnostico','datos','buscar','calculo','gimnasio','sql','proyectos','entrevistas','m0','m1','c0','b0','q0','g_suma','ruta-que-no-existe'];
  for(const r of routes){await go(r);ok(await page.$('#view h1'),`${r} a ${w}px no tiene h1`);
   const over=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);ok(over<=1,`${r} a ${w}px se desborda ${over}px a lo ancho`);
   const bad=await page.evaluate(()=>[...document.querySelectorAll('#view a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>!/^#[\w-]+(\.[a-z]+)?$/.test(h)));eq(bad,[],`${r}: rutas que no son nombres simples`)}
  eq(errs,[],`errores de consola a ${w}px`);await ctx.close()}},
async 'todos los módulos: cada paso abre sin errores, sin fórmulas rotas y sin desborde a 380 px'(){
 const a=await open();await a.go('cursos');const ids=[];
 for(const g of await a.page.$$eval('.tabs button',b=>b.map(x=>x.dataset.tab))){await a.page.click(`.tabs [data-tab="${g}"]`);ids.push(...await a.page.$$eval('a.slot',s=>s.map(x=>x.getAttribute('href').slice(1))))}
 await a.ctx.close();ok(ids.length>=90,'módulos encontrados: '+ids.length);const bad=[],N=6;let steps=0;
 await Promise.all([...Array(N)].map(async(_,k)=>{const{ctx,page,errs,go}=await open({w:380,h:800});
  for(let i=k;i<ids.length;i+=N){const id=ids[i];await go(id);const tabs=await page.$$eval('.steps [role=tab]',t=>t.map(x=>x.id));if(tabs.length<5)bad.push(`${id}: solo ${tabs.length} pasos`);
   for(const t of tabs){await page.click('#'+t);steps++;const r=await page.evaluate(()=>{const p=document.getElementById('panel');return{empty:!p||!p.children.length||p.textContent.trim().length<20,tex:[...p.querySelectorAll('.katex-error')].map(e=>e.textContent.slice(0,40)),raw:(()=>{const c=p.cloneNode(true);c.querySelectorAll('.katex,pre,code,textarea').forEach(e=>e.remove());return(c.textContent.match(/\\(?:frac|sqrt|lim|int|sum|cdot|le|ge|to)\b|\\\(|\\\[/)||[])[0]})(),lab:/no pudo cargar/.test(p.textContent),over:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
    if(r.empty)bad.push(`${id} ${t}: vacío`);if(r.tex.length)bad.push(`${id} ${t}: fórmula que no compila: ${r.tex[0]}`);if(r.raw&&!/t-lab/.test(t))bad.push(`${id} ${t}: LaTeX sin delimitadores (${r.raw})`);if(r.lab)bad.push(`${id} ${t}: laboratorio que no carga`);if(r.over>1)bad.push(`${id} ${t}: se desborda ${r.over}px`)}}
  if(errs.length)bad.push('errores: '+errs.slice(0,3).join(' | '));await ctx.close()}));
 eq(bad.slice(0,25),[],`problemas en ${bad.length} de ${steps} pasos`)},
async 'un respaldo viejo carga y conserva todo'(){
 const{ctx,page,errs,go,S}=await open({state:OLD});await go('inicio');
 eq(await page.textContent('#xp'),'340','XP');ok((await page.textContent('.score b')).startsWith('2'),'módulos aprobados');
 await go('datos');await page.click('#cp');const code=await page.inputValue('#bk');ok(code.length>100,'código de respaldo');
 const s=await S();eq(s.drill,27,'récord de cálculo mental');eq(s.best.m1,75,'nota guardada');eq(s.err.length,1,'cuaderno de errores');ok(s.plan&&s.plan.t==='2027-05-10','fecha por defecto del término');
 await ctx.close();
 // el código viejo (base64 del JSON viejo) se pega en una página nueva
 const b=await open();await b.go('datos');await b.page.fill('#bk',Buffer.from(JSON.stringify(OLD),'utf8').toString('base64'));await b.page.click('#ld');
 await b.page.waitForFunction(()=>document.getElementById('msg').textContent.includes('cargado'));eq(await b.page.textContent('#xp'),'340','XP tras cargar el código viejo');
 // y también desde un archivo, con el código nuevo
 await b.page.evaluate(k=>localStorage.removeItem(k),KEY);await b.go('inicio');await b.page.reload();await b.go('datos');
 await b.page.setInputFiles('#bf',{name:'respaldo.txt',mimeType:'text/plain',buffer:Buffer.from(code)});await b.page.waitForFunction(()=>document.getElementById('msg').textContent.includes('cargado'));
 eq((await b.S()).best.c0,88,'nota tras cargar el archivo');await b.page.fill('#bk','esto no es un código');await b.page.click('#ld');ok((await b.page.textContent('#msg')).includes('no es válido'),'rechaza basura');
 eq(errs.concat(b.errs),[],'errores');await b.ctx.close()},
async 'módulo: pasos con teclado, ejemplos por pasos, problemas con nota y notas personales'(){
 const{ctx,page,errs,go,S}=await open({w:380,h:800});await go('m1');
 const tabs=await page.$$eval('.steps [role=tab]',a=>a.map(x=>x.textContent.replace(/^\d+/,'').replace(', hecho','')));ok(tabs[0]==='Lección'&&tabs[tabs.length-1]==='Test','orden de pasos: '+tabs);
 ok(await page.$('#panel .prose'),'falta la lección a fondo');
 await page.focus('.steps [aria-selected=true]');await page.keyboard.press('ArrowRight');eq(await page.getAttribute('.steps [aria-selected=true]','id'),'t-ex','flecha derecha pasa a Ejemplos');
 ok(await page.$eval('#xs0',e=>e.hidden),'la solución empieza oculta');await page.click('#xn0');ok(await page.$eval('#xs0',e=>!e.hidden&&e.children.length>=1),'primer paso visible');
 const len=()=>page.$eval('#xs0',e=>e.textContent.length),one=await len();ok(/falta/.test(await page.textContent('#xn0')),'quedan pasos por ver');await page.click('#xa0');ok(await len()>one,'ver toda la solución');ok(await page.$eval('#xn0',e=>e.hidden),'sin más pasos');
 await page.click('#sn');ok((await S()).mp.m1[1]&2,'Ejemplos queda hecho');ok(await page.$('.steps .done'),'marca visual de hecho');
 await page.click('#t-fr');await page.click('#fv0');ok(await page.$eval('#fs0',e=>!e.hidden&&e.textContent.length>20),'solución del problema');
 await page.click('#fp0 [data-p="7"]');eq((await S()).fr['m1.0'][0],7,'nota del problema guardada');
 await page.click('details.more summary');await page.fill('#nt','Repasar el conjugado');await page.waitForFunction(()=>document.getElementById('nts').textContent.includes('Guardado'));
 await page.reload();await page.waitForSelector('#panel > *');eq(await page.getAttribute('.steps [aria-selected=true]','id'),'t-fr','recuerda el paso');eq(await page.inputValue('#nt'),'Repasar el conjugado','recuerda la nota');
 ok((await page.textContent('#fg0')).startsWith('7 de'),'recuerda la nota del problema');
 const small=await page.evaluate(()=>[...document.querySelectorAll('#view button, .steps button')].filter(b=>b.offsetParent&&(b.offsetHeight<44)).map(b=>b.textContent.trim().slice(0,20)));eq(small,[],'botones de menos de 44 px');
 eq(errs,[],'errores');await ctx.close()},
async 'test: 10 preguntas del banco, guarda historial y nota'(){
 const{ctx,page,errs,go,S}=await open();await go('m1');await page.click('#t-test');await page.click('#quiz');
 eq((await page.textContent('.quiz header b')).trim(),'1 / 10','el test tiene 10 preguntas');const clip=[],n=await answerQuiz(page,clip);eq(n,10,'preguntas respondidas');eq(clip,[],'opciones vacías o recortadas');
 const s=await S();ok(s.best.m1!=null,'nota guardada');eq(s.n,10,'contador');ok(Object.keys(s.qs).filter(k=>k.startsWith('m1.')).length>=8,'historial por pregunta');eq(s.ma.m1[1],10,'acierto por módulo');
 ok(s.err.length===10-s.ok,'los fallos van al cuaderno');ok(s.act[today()]>=10,'actividad del día');
 // segundo intento: sale otra selección y el contador sigue
 await page.click('#again');eq(await answerQuiz(page),10,'segundo intento');eq((await S()).n,20,'contador tras el segundo intento');
 eq(errs,[],'errores');await ctx.close()},
async 'tarjetas: sesión, cuatro notas, intervalos y cola diaria'(){
 const{ctx,page,errs,go,S}=await open();await go('m1');await page.click('#t-cards');await page.click('#cgo');
 await page.waitForSelector('#flip');ok(await page.$eval('#fbk',e=>e.hidden),'el reverso empieza oculto');await page.keyboard.press('Enter');
 const labels=await page.$$eval('.grades button',b=>b.map(x=>x.textContent));eq(labels.length,4,'cuatro notas');ok(/Otra vez/.test(labels[0])&&/Fácil/.test(labels[3]),'nombres de las notas');
 await page.keyboard.press('3');let s=await S();const k=Object.keys(s.fc);eq(k.length,1,'una tarjeta calificada');ok(s.fc[k[0]][1]===1,'Bien en una tarjeta nueva: 1 día');
 await page.click('#flip');await page.click('[data-g="0"]');await page.click('#flip');await page.click('[data-g="3"]');s=await S();ok(Object.values(s.fc).some(c=>c[1]===4),'Fácil: 4 días');ok(Object.values(s.fc).some(c=>c[1]===0),'Otra vez: vuelve hoy');
 await go('repaso');ok(/tarjeta/.test(await page.textContent('a[href="#tarjetas"]')),'Repaso muestra las tarjetas');ok(+(await page.textContent('#due'))>0,'contador en el menú');
 await go('tarjetas');ok(await page.$('#cgo'),'la cola diaria incluye el módulo empezado');eq(errs,[],'errores');await ctx.close()},
async 'examen final: reparto parejo, Parte B y nota combinada'(){
 const{ctx,page,errs,go,S}=await open();await go('examenes');await page.click('[data-ex="mfin"]');await page.waitForSelector('.pal');
 const run=(await S()).run,mc=run.qs.filter(q=>!q.fr),B=run.qs.filter(q=>q.fr);eq(mc.length,30,'30 preguntas en la Parte A');ok(B.length>=1,'hay Parte B');
 const per={};mc.forEach(q=>per[q.m]=(per[q.m]||0)+1);const v=Object.values(per);ok(Object.keys(per).length===11&&Math.max(...v)-Math.min(...v)<=1,'reparto parejo entre módulos: '+JSON.stringify(per));
 for(let i=0;i<5;i++)await page.keyboard.press('1');await page.reload();await page.waitForSelector('#view > *');await go('examenes');await page.click('#resume');eq(Object.keys((await S()).run.a).length,5,'el examen a medias se retoma');
 await page.click('.pal .pb');ok(/Parte B/.test(await page.textContent('.quiz')),'se ve el problema de la Parte B');
 await page.click('#sub');ok(/faltan/.test(await page.textContent('#ask')),'avisa antes de entregar');await page.click('#sub');await page.waitForSelector('.res');
 const a=(await S()).exams[0].a;for(let j=0;j<B.length;j++)await page.click(`[data-b="${j}"][data-p="${B[j].pts}"]`);const E=(await S()).exams[0];eq(E.b,100,'Parte B calificada');eq(E.p,Math.round(.7*a+30),'nota combinada 70/30');
 ok((await page.textContent('#rp')).trim()===E.p+'%','la nota en pantalla se actualiza');ok(await page.$('.rev'),'revisión de preguntas');eq(errs,[],'errores');await ctx.close()},
async 'diagnóstico: resultado por módulo y efecto en el plan'(){
 const{ctx,page,errs,go,S}=await open();await go('diagnostico');await page.click('[data-ex="diag"]');await page.waitForSelector('.pal');const n=(await S()).run.qs.length;ok(n>=20,'diagnóstico de '+n);
 for(let i=0;i<n;i++)await page.keyboard.press('1');await page.click('#sub');await page.waitForFunction(()=>location.hash==='#diagnostico'&&/Resultado/.test(document.querySelector('h1').textContent));
 const d=(await S()).diag;ok(d&&Object.keys(d.per).length>=20,'guarda el resultado por módulo');ok(await page.$('.rows'),'barras por curso');ok(/Puntos débiles/.test(await page.textContent('#view')),'lista de puntos débiles');
 ok(await page.$('.rev'),'revisión al terminar');eq(errs,[],'errores');await ctx.close()},
async 'plan: determinista, cambia con las horas y avisa si no alcanza'(){
 // lunes fijo: el domingo es día libre y no hay tareas que pulsar
 const{ctx,page,errs,go,S}=await open({at:'2027-01-04T15:00:00Z'});await go('plan');const wk=()=>page.$eval('.wk',e=>e.textContent);const a=await wk();await page.reload();await page.waitForSelector('.wk');eq(await wk(),a,'el mismo plan al recargar');
 ok((await page.$$('.wk article')).length===7,'semana de 7 días');eq(await page.inputValue('#pt'),'2027-05-10','fecha de inicio del término');ok(/calendario académico/i.test(await page.textContent('#pth')),'la fecha dice de dónde sale');
 await page.fill('#ph','2');await page.dispatchEvent('#ph','change');await page.waitForSelector('#puse');ok(/no llegas/.test(await page.textContent('.note.warn')),'avisa que no alcanza');
 await page.click('#puse');const h=(await S()).plan.h;ok(h>2,'usa las horas necesarias: '+h);ok(/Vas a tiempo/.test(await page.textContent('#view')),'con esas horas alcanza');
 await page.fill('#ph',String(h-1));await page.dispatchEvent('#ph','change');await page.waitForSelector('#puse');ok(true,'una hora menos ya no alcanza');
 await page.click('#pwn');ok(/Semana del/.test(await page.textContent('#pwh')),'semana siguiente');
 // completar un paso de hoy lo marca en Inicio
 await page.fill('#ph','11');await page.dispatchEvent('#ph','change');await go('inicio');const first=await page.$('.today a[data-m]');const id=await first.getAttribute('data-m');await first.click();await page.waitForSelector('#sn');
 const bits=(await S()).today.t.find(t=>t.id===id).bits;for(let b=0;b<9;b++)if(bits>>b&1&&b<8){await page.click(`.steps [data-b="${b}"]`);await page.click('#sn')}
 await go('inicio');ok(await page.$eval(`.today a[data-m="${id}"]`,e=>e.closest('li').classList.contains('done')),'la tarea de hoy queda hecha');eq(errs,[],'errores');await ctx.close()},
async 'programa: 18 semanas, guía con nota, texto, cierre y plan conectado'(){
 const{ctx,page,errs,go,S}=await open({at:'2027-01-04T15:00:00Z'});await go('programa');eq((await page.$$('.pw li')).length,18,'semanas');ok(/4 ene al 10 ene/.test(await page.textContent('.pw li:first-child')),'la semana 1 empieza el 4 de enero');ok(/3 may al 9 may/.test(await page.textContent('#semana-18, a[href="#semana-18"]')),'la 18 termina el 9 de mayo');
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#ics')]);const ics=fs.readFileSync(await dl.path(),'utf8');eq((ics.match(/BEGIN:VEVENT/g)||[]).length,18,'eventos del calendario');ok(/DTSTART;VALUE=DATE:20270104\r\nDTEND;VALUE=DATE:20270111/.test(ics),'fechas del calendario');ok(ics.split('\r\n').every(l=>Buffer.byteLength(l)<=75),'líneas del calendario');
 await go('semana-1');await page.click('#wt-guia');ok(/semana-1\.guia$/.test(page.url()),'la pestaña queda en la dirección');ok(await page.$('#gs-g-0[hidden]'),'la solución empieza oculta');
 for(let j=0;j<3;j++){await page.click(`#gv-g-${j}`);await page.click(`[data-gp="g-${j}"][data-p="8"]`)}ok(/24 de 60/.test(await page.textContent('#gt-g')),'suma de la guía');eq((await S()).gp['w1.2'],8,'guarda los puntos');
 await page.click('#wt-proyecto');await page.click('[data-chk="w1-p0"]');await page.click('#wt-texto');await page.fill('#wt','one two three');await page.click('#wt-cierre');eq((await S()).notes.w1,'one two three','guarda el texto al salir');ok(/llevas 24 de 60/.test(await page.textContent('#view')),'el cierre ve la guía');
 await page.focus('#wt-cierre');await page.keyboard.press('ArrowRight');ok(await page.evaluate(()=>document.activeElement.id==='wt-resumen'),'flechas entre pestañas');
 await go('programa');ok(/80%/.test(await page.textContent('.bol')),'la nota sale de la guía');
 // lo hecho sale del plan, y la versión esencial quita proyecto y texto
 await go('plan');const all=async()=>{const t=[];for(;;){t.push(await page.textContent('.wk'));if(t.length>1)break;await page.click('#pwn')}return t.join(' ')};let t=await all();ok(!/Semana 1Guía, problemas 1 a 3/.test(t)&&!/Semana 1Proyecto, paso 1/.test(t),'no repite lo hecho');ok(/Semana 1Guía, problemas 4 a 6/.test(t)&&/Semana 1Proyecto, paso 2/.test(t),'agenda lo que falta');
 await go('programa');await page.click('[data-lite="1"]');await go('plan');t=await all();ok(!/Proyecto, paso/.test(t)&&/Guía, problemas/.test(t),'versión esencial');
 eq(errs,[],'errores');await ctx.close()},
async 'programa: todas las semanas y pestañas, sin fórmulas rotas ni desborde a 380 px'(){
 const{ctx,page,errs,go}=await open({w:380});const bad=[];await go('semana-1');for(let i=1;i<=18;i++)for(const k of['resumen','tutor','guia','proyecto','texto','cierre']){
  const r=await page.evaluate(async h=>{location.hash=h;await new Promise(r=>setTimeout(r,20));document.querySelectorAll('[data-gv]').forEach(b=>b.click());document.querySelectorAll('#view details').forEach(d=>d.open=true);const v=document.getElementById('view');return[document.documentElement.scrollWidth-innerWidth,v.querySelectorAll('.katex-error').length,/undefined|NaN|\\\(/.test(v.innerText),document.title]},`semana-${i}.${k}`);
  if(r[0]>0||r[1]||r[2]||!r[3].startsWith('Semana '+i+':'))bad.push([i,k,r])}
 eq(bad,[],'semanas con problemas');eq(errs,[],'errores');await ctx.close()},
async 'búsqueda: atajo "/", resultados y salto al paso'(){
 const{ctx,page,errs,go,S}=await open();await go('cursos');await page.keyboard.press('/');await page.waitForSelector('#sq');ok(await page.evaluate(()=>document.activeElement.id==='sq'),'el atajo enfoca la búsqueda');
 await page.keyboard.type('squeeze');await page.waitForSelector('.sres a');const tags=await page.$$eval('.sres .tag',a=>a.map(x=>x.textContent.split(' · ')[0]));ok(tags.length>=3,'resultados: '+tags.length);
 await page.fill('#sq','regla cadena');await page.waitForFunction(()=>/resultado/.test(document.getElementById('sn').textContent));
 await page.fill('#sq','limites');await page.waitForFunction(()=>{const t=document.querySelector('.sres .tag');return t&&/^Módulo/.test(t.textContent)&&/Límites/.test(t.parentNode.textContent)});ok(true,'sin tildes encuentra el módulo y lo pone primero');
 const card=await page.$('.sres a[data-b="6"]')||await page.$('.sres a[data-b]');const b=+(await card.getAttribute('data-b')),m=await card.getAttribute('data-m');await card.click();await page.waitForSelector('#panel > *');eq((await S()).mp[m][0],b,'abre el módulo en el paso del resultado');
 eq(errs,[],'errores');await ctx.close()},
async 'cálculo mental: niveles, 2 minutos y 80 en 8'(){
 const{ctx,page,errs,go,S}=await open({state:OLD});await go('calculo');ok(/27/.test(await page.textContent('#view')),'muestra el récord viejo');
 const solve=async()=>{const q=await page.textContent('#dq');return await page.evaluate(q=>{const m=q.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/');let r;if(/de/.test(m)&&/%/.test(m)){const a=m.match(/([\d.]+)% de ([\d.]+)/);r=a[1]*a[2]/100}else if(/más|menos/.test(m)){const a=m.match(/([\d.]+) (más|menos) ([\d.]+)%/);r=a[1]*(1+(a[2]==='más'?1:-1)*a[3]/100)}else if(/ de /.test(m)){const a=m.match(/(\d+)\/(\d+) de (\d+)/);r=a[1]*a[3]/a[2]}else if(/decimal/.test(m)){const a=m.match(/(\d+)\/(\d+)/);r=a[1]/a[2]}else if(/²/.test(m))r=parseFloat(m)**2;else r=Function('return '+m)();return String(+r.toFixed(4))},q)};
 for(const l of[1,2,3]){if(l>1)await page.click('a[href="#calculo"]');await page.click(`[data-dr="${l}"]`);for(let i=0;i<6;i++){await page.fill('#da',await solve())}
  eq((await page.textContent('#dst')).trim(),'Correctas: 6',`nivel ${l}: 6 respuestas correctas`);await page.click('#dend');await page.waitForSelector('.res')}
 let s=await S();eq(s.drill,27,'el récord del nivel 1 no baja');eq(s.dr[2],6,'récord del nivel 2');
 await page.click('a[href="#calculo"]');await page.click('[data-dr="80"]');eq((await page.textContent('#clk')).trim(),'8:00','8 minutos');await page.fill('#da',await solve());await page.keyboard.press('Enter');await page.fill('#da','999999');await page.keyboard.press('Enter');await page.fill('#da',await solve());await page.keyboard.press('Enter');
 ok(/Pregunta 4 de 80 · puntaje 1/.test(await page.textContent('#dst')),'80 en 8: acierto suma y error resta: '+await page.textContent('#dst'));await page.click('#dend');eq((await S()).dr.e,1,'récord de 80 en 8');eq(errs,[],'errores');await ctx.close()},
async 'práctica: gimnasio, SQL, proyectos y entrevistas abren, guardan y no se desbordan a 380 px'(){
 const part=async f=>{const o=await open({w:380,h:800});o.over=async n=>{const v=await o.page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);ok(v<=1,`${n} se desborda ${v}px`)};
  o.all=async(route,sel)=>{await o.go(route);return o.page.$$eval(sel,a=>a.map(x=>x.getAttribute('href').slice(1)))};await f(o);eq(o.errs,[],'errores');await o.ctx.close()};
 await Promise.all([
  part(async({page,go,over,all})=>{const gym=await all('gimnasio','#view a[href^="#g_"]');ok(gym.length>=20,'problemas de Python: '+gym.length);
   for(const id of gym){await go(id);ok(await page.$('#py'),id+' sin editor');await over(id)}
   await go(gym[0]);await page.fill('#py','x = 1\n');await page.waitForTimeout(500);await page.reload();await page.waitForSelector('#py');eq(await page.inputValue('#py'),'x = 1\n','el código se guarda solo');
   await page.click('#rst');ok((await page.inputValue('#py'))!=='x = 1\n','Reiniciar devuelve el código inicial')}),
  part(async({page,go,over,all,S})=>{const sql=await all('sql','#view a[href^="#sql_"]');for(const id of sql){await go(id);ok(await page.$('#py')&&await page.$('#view pre'),id+' sin tablas o sin editor');await over(id)}
   const pro=await all('proyectos','#view a[href^="#p_"]');for(const id of pro){await go(id);ok(await page.$('[data-chk]'),id+' sin pasos');await over(id)}
   if(pro.length){await go(pro[0]);await page.click('[data-chk]');ok(Object.keys((await S()).chk).some(k=>k.startsWith(pro[0]+'-')),'el paso del proyecto se guarda');await go('proyectos');ok(/1 de/.test(await page.textContent(`a[href="#${pro[0]}"]`)),'la lista muestra el avance')}}),
  part(async({page,go,over,all,S})=>{const mock=await all('entrevistas','#view a[href^="#mock_"]');
   for(const id of mock){await go(id);await page.click('#mgo');let n=0;for(;;){if(!n)await over(id);await page.click('#mv');ok(await page.$eval('#ma',e=>!e.hidden&&e.textContent.length>40),id+': respuesta vacía');n++;await page.click('#mn');if(!(await page.$('#mv')))break}
    ok(n>=1&&/terminada/.test(await page.textContent('#mk')),id+' no termina');eq((await S()).done[id],1,id+' queda hecha')}})])},
async 'Python en un Worker: pruebas, y un bucle infinito se puede detener'(){
 if(!LIBS&&!process.env.E2E_NET){console.log('   (omitida: sin pyodide local; usa E2E_NET=1 para bajarlo de la red)');return}
 const{ctx,page,errs,go,S}=await open();await go('g_suma');await page.fill('#py','def par(a, s):\n    v = {}\n    for i, x in enumerate(a):\n        if s - x in v:\n            return (v[s - x], i)\n        v[x] = i\n    return None\n');
 await page.click('#run');await page.waitForFunction(()=>/de 3 pruebas/.test(document.getElementById('out').textContent),null,{timeout:40000});ok(/3 de 3/.test(await page.textContent('#out')),'pasa las pruebas: '+await page.textContent('#out'));eq((await S()).done.g_suma,1,'queda resuelto');
 ok(await page.evaluate(()=>performance.getEntriesByType('resource').every(r=>!/pyodide\.asm/.test(r.name))),'pyodide no se cargó en la página, solo en el Worker');
 await page.fill('#py','def par(a, s):\n    while True:\n        pass\n');await page.click('#run');await page.waitForSelector('#stop:not([hidden])');await page.waitForTimeout(600);
 ok(await page.evaluate(()=>new Promise(r=>setTimeout(()=>r(true),50))),'la página sigue respondiendo durante el bucle');await page.click('#stop');await page.waitForFunction(()=>/Detenido/.test(document.getElementById('out').textContent));
 await page.fill('#py','def par(a, s):\n    return None\n');await page.click('#run');await page.waitForFunction(()=>/de 3 pruebas/.test(document.getElementById('out').textContent),null,{timeout:40000});ok(/1 de 3/.test(await page.textContent('#out')),'vuelve a correr después de detener');
 eq(errs,[],'errores');await ctx.close()},
async 'sin Workers, Python corre en la página'(){
 if(!LIBS&&!process.env.E2E_NET)return;const{ctx,page,errs,go}=await open({init:()=>{delete window.Worker;window.Worker=undefined}});await go('g_gcd');await page.fill('#py','def mcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n');
 await page.click('#run');await page.waitForFunction(()=>/de 3 pruebas/.test(document.getElementById('out').textContent),null,{timeout:40000});ok(/3 de 3/.test(await page.textContent('#out')),'pasa las pruebas sin Worker');eq(errs,[],'errores');await ctx.close()},
async 'sin almacenamiento y dentro de un iframe aislado, la app funciona'(){
 const{ctx,page,errs,go}=await open({init:()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denegado','SecurityError')}})}});
 await go('inicio');ok(await page.$('.hero'),'carga sin localStorage');await go('m1');await page.click('#sn');await go('datos');ok(/no está guardando/.test(await page.textContent('#view')),'avisa que no guarda');eq(errs,[],'errores sin almacenamiento');await ctx.close();
 const b=await open();await b.page.setContent(`<iframe sandbox="allow-scripts" src="${URL}#m1" style="width:1000px;height:800px"></iframe>`);const f=b.page.frames()[1];await f.waitForSelector('#panel > *');
 await f.click('#t-vid');ok(!(await f.$('#panel iframe')),'no incrusta videos dentro de un marco');ok(await f.$('#panel .vcard'),'muestra enlaces a los videos');eq(b.errs,[],'errores en el iframe');await b.ctx.close()},
async 'orden: Macro en el primer término, con dos módulos de Micro delante'(){
 const{ctx,page,errs,go}=await open({at:'2026-12-29T15:00:00Z'});await go('cursos');const c=await page.textContent('#view');ok(/ECON 105/.test(c)&&!/ECON 103 /.test(c.replace(/chocan[^.]*/,'')),'Summer 2027 muestra Macro');
 await go('plan');const seen=[];for(let i=0;i<60;i++){seen.push(...await page.$$eval('.wk a[href]',a=>a.map(x=>x.getAttribute('href'))));if(await page.isDisabled('#pwn'))break;await page.click('#pwn')}
 const at=h=>seen.indexOf(h);ok(at('#e0')>=0&&at('#e1')>at('#e0')&&at('#a0')>at('#e1'),'orden e0, e1, a0: '+[at('#e0'),at('#e1'),at('#a0')]);ok(at('#e2')>seen.lastIndexOf('#a6'),'el resto de Micro va después de Macro');ok(seen.lastIndexOf('#e1')<at('#a0'),'no se repiten');eq(errs,[],'errores');await ctx.close()},
async 'primer ciclo: créditos del IB, enlace para cargar notas y MATH 150'(){
 const{ctx,page,errs,go,S}=await open();await go('cursos');ok(/MATH 150/.test(await page.textContent('#view'))&&!/MATH 151/.test(await page.textContent('#view')),'el curso es MATH 150');await page.click('a.note[href="#ciclo"]');await page.waitForSelector('#iba');
 await page.click('#iba');await page.selectOption('#ibk0','ec');await page.selectOption('#ibg0','6');ok(/No te matricules en ECON 103, ECON 105/.test(await page.textContent('#ibo')),'avisa lo que no hay que repetir');
 await page.uncheck('#ibd');ok(/^8/.test((await page.textContent('#ibo .stat')).trim()),'sin diploma suma solo HL');await page.click('[data-ibx="0"]');eq((await S()).ib.r.length,0,'se quita');
 await go('ciclo&ib=ecH7.maH6.fiS4.abS3.zzH9&d=1');await page.waitForSelector('#ibk3');eq(await page.evaluate(()=>location.hash),'#ciclo','el enlace se limpia');const o=await page.textContent('#ibo');ok(/MATH 151 \(3\) y MATH 152/.test(o)&&/suma 23/.test(o)&&/98%/.test(o),'cálculo del enlace: '+o.slice(0,200));
 await page.reload();await page.waitForSelector('#ibk3');for(const w of [1200,380]){await page.setViewportSize({width:w,height:800});ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sin desborde a '+w)}eq(errs,[],'errores');await ctx.close()},
async 'tamaño del texto y lectura'(){
 const{ctx,page,errs,go,S}=await open();await go('m1');const base=await page.$eval('#panel p',e=>parseFloat(getComputedStyle(e).fontSize));ok(base>=16,'texto de lectura de 16 px o más: '+base);
 await page.click('#aa');const big=await page.$eval('#panel p',e=>parseFloat(getComputedStyle(e).fontSize));ok(big>base,'el botón agranda el texto');eq((await S()).fs,1,'se guarda');
 await page.reload();await page.waitForSelector('#panel p');eq(await page.$eval('#panel p',e=>parseFloat(getComputedStyle(e).fontSize)),big,'se mantiene al recargar');
 const tiny=await page.evaluate(()=>{const out=new Set();for(const e of document.querySelectorAll('body *')){if(!e.offsetParent||!e.childNodes.length)continue;if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<13.5&&!e.closest('.katex,svg'))out.add(e.tagName+'.'+e.className)}return[...out]});eq(tiny,[],'texto demasiado chico');
 eq(errs,[],'errores');await ctx.close()}};
(async()=>{await new Promise(r=>server.listen(PORT,'127.0.0.1',r));browser=await chromium.launch();const t0=Date.now();
 const names=Object.keys(T).filter(n=>!only.length||only.some(o=>n.includes(o)));let bad=0;
 await Promise.all(names.map(async n=>{const t=Date.now();try{await T[n]();console.log(`ok     ${n}  (${((Date.now()-t)/1000).toFixed(1)} s)`)}catch(e){bad++;console.log(`FALLA  ${n}\n       ${String(e.message).split('\n').slice(0,6).join('\n       ')}`)}}));
 await browser.close();server.close();console.log(`${names.length-bad} de ${names.length} pruebas pasan en ${((Date.now()-t0)/1000).toFixed(1)} s`);process.exit(bad?1:0)})();
