// ───────────────────────── LABORATORIOS INTERACTIVOS ─────────────────────────
// Interfaz:  LABS[idDeMódulo] = [ {t, d, mount(el)} , ... ]     (idDeMódulo = id del curso + índice, p. ej. 'm1')
//   t      título corto del laboratorio.
//   d      una frase: qué idea vas a ver moverse.
//   mount  recibe un elemento vacío, dibuja el laboratorio adentro y devuelve una función que lo desmonta
//          (apaga temporizadores y observadores, quita lo que agregó). Llamarla dos veces no rompe nada.
// Cada laboratorio abre con una predicción; los controles aparecen cuando respondes o la saltas.
// Sin red ni librerías. Usa las variables de color de shell.html y la clase .btn. Único global: LABS.
// El CSS propio se inyecta una sola vez en <style id="lab-css">.
const LABS=(()=>{
'use strict';
const SVG='http://www.w3.org/2000/svg',TAU=2*Math.PI;
let uidN=0;const uid=()=>'lab'+(++uidN);
const el=(tag,a,...kids)=>{const e=document.createElement(tag);if(a)for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}for(const c of kids.flat())if(c!=null)e.append(c);return e};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const still=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// Números: punto decimal, coma de miles, signo menos tipográfico.
const num=(x,d=2)=>{if(Number.isNaN(x))return'—';if(!isFinite(x))return x>0?'∞':'−∞';const s=Math.abs(x).toFixed(d);return(x<0&&+s!==0?'−':'')+s};
const big=(x,d=0)=>isFinite(x)?(x<0?'−':'')+Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):num(x);
const usd=x=>(x<0?'−$':'$')+Math.abs(Math.round(x)).toLocaleString('en-US');
const pct=(x,d=0)=>num(100*x,d)+'%';
const sci=x=>{if(!isFinite(x))return num(x);if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));return Math.abs(e)<4?String(+x.toPrecision(3)).replace('-','−'):num(x/10**e,1)+' × 10'+String(e).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])};
// Azar con semilla: el mismo laboratorio muestra lo mismo hasta que pides datos nuevos.
const rng=seed=>{let a=seed>>>0;const r=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 r.normal=()=>{let u=0;while(u===0)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(TAU*r())};r.int=(lo,hi)=>lo+Math.floor(r()*(hi-lo+1));return r};
const erf=x=>{const s=x<0?-1:1,z=Math.abs(x),t=1/(1+.3275911*z);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z))};
const Phi=x=>.5*(1+erf(x/Math.SQRT2));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sdev=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)*(x-m),0)/(a.length-1))};

const CSS=`
.lab-box{--vio:#d09bff;--amb:#ffc07a;display:grid;gap:14px;font-size:16px;line-height:1.45}
.lab-box p{margin:0;max-width:68ch}.lab-body{display:grid;gap:14px}
.lab-ask{display:grid;gap:10px;border-radius:16px;padding:16px;background:#0b0f15;box-shadow:inset 0 0 0 1px #4ca3ff40}
.lab-tag{display:block;font-size:14px;font-weight:600;color:var(--sky);margin-bottom:2px}
.lab-q{font-size:17px;font-weight:500}
.lab-box .lab-d{margin:0 0 12px;color:var(--dim);font-size:15px;line-height:1.45}
.lab-opts{display:grid;gap:8px}
.lab-opts button{display:block;width:100%;text-align:left;font:inherit;font-weight:500;color:var(--ink);background:var(--glass);box-shadow:var(--rim);border:0;border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer}
.lab-opts button:hover:enabled{filter:brightness(1.3)}.lab-opts button:disabled{cursor:default;color:var(--dim)}
.lab-opts button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--sky);color:var(--ink)}
.lab-opts button.yes{background:#04331f;box-shadow:inset 0 0 0 1px var(--ok);color:var(--ink)}.lab-opts button.no{background:#3d1118;box-shadow:inset 0 0 0 1px var(--no);color:var(--ink)}
.lab-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px 20px;align-items:end}
.lab-f{display:grid;gap:2px}
.lab-box .lab-f label,.lab-box .lab-l{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0;font-size:15px;font-weight:400;color:var(--dim)}
.lab-box output{flex:none;color:var(--ink);font-variant-numeric:tabular-nums;font-weight:500;white-space:nowrap}
.lab-box input[type=range]{width:100%;height:34px;margin:0;accent-color:var(--blue);cursor:pointer}
.lab-box select,.lab-box input[type=number]{width:100%;min-height:44px;background:var(--edge,#050505);color:var(--ink);border:1px solid #6a6a6a;border-radius:10px;padding:6px 10px;font:inherit}
.lab-box .lab-ck{display:flex;align-items:center;gap:10px;min-height:44px;margin:0;font-size:15px;font-weight:400;color:var(--ink);cursor:pointer}
.lab-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lab-box .btn{min-height:44px;font-size:16px;padding:8px 14px}
.lab-link{background:none;border:0;color:var(--sky);font:inherit;font-size:15px;min-height:44px;padding:0 4px;cursor:pointer;text-decoration:underline}
.lab-seg{display:flex;flex-wrap:wrap;gap:4px}
.lab-seg button{min-height:40px;border:0;border-radius:10px;padding:6px 12px;background:var(--glass);box-shadow:var(--rim);color:var(--ink);font:inherit;font-size:15px;cursor:pointer}
.lab-seg button[aria-pressed=true]{background:var(--lit,#0a4796);box-shadow:var(--litrim,inset 0 0 0 1px #4ca3ff99);color:#e4f5ff}
.lab-box svg.lab-fig.lab-fig{display:block;width:100%;max-width:none;margin:0;background:#000;border-radius:14px;box-shadow:inset 0 0 0 1px #ffffff1f;overflow:hidden;user-select:none;-webkit-user-select:none}
.lab-fig text{font-size:13px;fill:var(--dim);font-variant-numeric:tabular-nums}
.lab-fig line,.lab-fig path,.lab-fig polyline,.lab-fig circle,.lab-fig rect,.lab-fig polygon{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lab-fig .ax{stroke:#6a6a6a;stroke-width:1}.lab-fig .gr{stroke:#ffffff17;stroke-width:1}
.lab-fig .s0{stroke:var(--ink)}.lab-fig .s1{stroke:var(--sky)}.lab-fig .s2{stroke:var(--mint)}.lab-fig .s3{stroke:var(--vio)}.lab-fig .s4{stroke:var(--amb)}.lab-fig .s5{stroke:var(--no)}.lab-fig .sd{stroke:#7d7d7d}.lab-fig .sk{stroke:#000}
.lab-fig .f0{fill:var(--ink)}.lab-fig .f1{fill:var(--sky)}.lab-fig .f2{fill:var(--mint)}.lab-fig .f3{fill:var(--vio)}.lab-fig .f4{fill:var(--amb)}.lab-fig .f5{fill:var(--no)}.lab-fig .fd{fill:#7d7d7d}.lab-fig .fk{fill:#000}.lab-fig .fg{fill:#1d1d1d}
.lab-fig .a0{fill:var(--ink);fill-opacity:.14}.lab-fig .a1{fill:var(--sky);fill-opacity:.24}.lab-fig .a2{fill:var(--mint);fill-opacity:.24}.lab-fig .a3{fill:var(--vio);fill-opacity:.24}.lab-fig .a4{fill:var(--amb);fill-opacity:.26}.lab-fig .a5{fill:var(--no);fill-opacity:.3}
.lab-fig .dash{stroke-dasharray:5 5}.lab-fig .dot{stroke-dasharray:1 5}.lab-fig .thin{stroke-width:1}.lab-fig .w3{stroke-width:3}.lab-fig .w4{stroke-width:4}.lab-fig .faint{opacity:.45}
.lab-fig text.t0{fill:var(--ink)}.lab-fig text.t1{fill:var(--sky)}.lab-fig text.t2{fill:var(--mint)}.lab-fig text.t3{fill:var(--vio)}.lab-fig text.t4{fill:var(--amb)}.lab-fig text.t5{fill:var(--no)}.lab-fig text.tk{fill:#000;font-weight:600}.lab-fig text.b{font-weight:600}
.lab-fig text.halo{paint-order:stroke;stroke:#000;stroke-width:4px;stroke-linejoin:round}
.lab-h{cursor:grab;touch-action:none;stroke:#000;stroke-width:2}.lab-h:focus-visible{outline:none;stroke:#fff;stroke-width:3}
.lab-fig[tabindex]:focus-visible{outline:2px solid var(--sky);outline-offset:3px}
.lab-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,112px),1fr));gap:8px}
.lab-stats div{display:grid;align-content:start;gap:1px;background:var(--glass);box-shadow:var(--rim);border-radius:12px;padding:8px 12px}
.lab-stats span{font-size:14px;line-height:1.25;color:var(--dim)}.lab-stats b{font-size:18px;font-weight:500;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.lab-stats .ok b{color:var(--ok)}.lab-stats .no b{color:var(--no)}
.lab-note{border-left:3px solid var(--sky);padding:2px 0 2px 12px;color:var(--ink)}.lab-note b{font-weight:600}
.lab-small{font-size:14px;color:var(--dim)}
.lab-key{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;color:var(--dim)}.lab-key span{display:inline-flex;align-items:center;gap:7px}.lab-key i{flex:none;width:16px;height:4px;border-radius:2px;background:var(--ink)}.lab-key i.sq{height:12px;opacity:.55}
.lab-key .k1{background:var(--sky)}.lab-key .k2{background:var(--mint)}.lab-key .k3{background:var(--vio)}.lab-key .k4{background:var(--amb)}.lab-key .k5{background:var(--no)}.lab-key .kd{background:#7d7d7d}
.lab-code{margin:0;background:var(--edge,#050505);box-shadow:inset 0 0 0 1px #ffffff1f;border-radius:14px;padding:10px 0;overflow-x:auto;font:14px/1.55 ui-monospace,Menlo,Consolas,monospace;white-space:pre;tab-size:4}
.lab-code span{display:block;padding:0 12px;border-left:3px solid transparent}.lab-code .on{background:#0a479680;border-left-color:var(--sky);color:#fff}
.lab-tbl{width:100%;border-collapse:collapse;font-size:15px;font-variant-numeric:tabular-nums}.lab-tbl th,.lab-tbl td{text-align:right;padding:4px 6px;border-bottom:1px solid #ffffff1a;font-weight:400}.lab-tbl th{color:var(--dim);font-size:14px}.lab-tbl td:first-child,.lab-tbl th:first-child{text-align:left}
.lab-scroll{overflow-x:auto}
`;
const css=()=>{if(document.getElementById('lab-css'))return;const s=document.createElement('style');s.id='lab-css';s.textContent=CSS;document.head.append(s)};

// ── Controles ──
const ctl=host=>{const d=el('div',{class:'lab-ctl'});host.append(d);return d};
const row=host=>{const d=el('div',{class:'lab-row'});host.append(d);return d};
const btn=(host,text,on,cls)=>{const b=el('button',{type:'button',class:'btn'+(cls?' '+cls:''),text});b.addEventListener('click',on);host.append(b);return b};
const slider=(host,label,min,max,step,val,fmt,on)=>{const id=uid(),out=el('output',{for:id}),inp=el('input',{type:'range',id,min,max,step,value:val});
 const show=()=>{out.textContent=fmt?fmt(+inp.value):inp.value;inp.setAttribute('aria-valuetext',out.textContent)};
 inp.addEventListener('input',()=>{show();on&&on(+inp.value)});show();host.append(el('div',{class:'lab-f'},el('label',{for:id},el('span',{text:label}),out),inp));
 return{get v(){return+inp.value},set(v){inp.value=v;show()},lim(a,b){inp.min=a;inp.max=b;show()},inp}};
const seg=(host,label,opts,val,on)=>{let cur=val;const g=el('div',{class:'lab-seg',role:'group','aria-label':label});
 const bs=opts.map((o,i)=>{const b=el('button',{type:'button','aria-pressed':String(i===cur),text:o});b.addEventListener('click',()=>{api.set(i);on&&on(i)});g.append(b);return b});
 const api={get v(){return cur},set(i){cur=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}};
 host.append(el('div',{class:'lab-f'},el('span',{class:'lab-l',text:label}),g));return api};
const pick=(host,label,opts,val,on)=>{const id=uid(),s=el('select',{id},opts.map((o,i)=>el('option',{value:i,text:o,selected:i===val})));s.addEventListener('change',()=>on&&on(+s.value));
 host.append(el('div',{class:'lab-f'},el('label',{for:id,text:label}),s));return{get v(){return+s.value},set(i){s.value=i}}};
const check=(host,label,val,on)=>{const c=el('input',{type:'checkbox'});c.checked=!!val;c.addEventListener('change',()=>on&&on(c.checked));host.append(el('label',{class:'lab-ck'},c,el('span',{text:label})));return{get v(){return c.checked},set(v){c.checked=!!v}}};
const field=(host,label,val,min,max)=>{const id=uid(),i=el('input',{type:'number',id,value:val,min,max,step:1,inputmode:'numeric'});host.append(el('div',{class:'lab-f'},el('label',{for:id,text:label}),i));
 return{get v(){const x=Math.round(+i.value);return isFinite(x)?clamp(x,min,max):min},set(v){i.value=v},inp:i}};
const stats=(host,labels)=>{const cells=labels.map(l=>{const b=el('b',{text:'—'});return{d:el('div',null,el('span',{text:l}),b),b}});host.append(el('div',{class:'lab-stats'},cells.map(c=>c.d)));
 const set=(...v)=>v.forEach((x,i)=>{if(x!=null&&cells[i])cells[i].b.textContent=x});set.mark=(i,c)=>{cells[i].d.className=c||''};set.label=(i,s)=>{cells[i].d.firstChild.textContent=s};return set};
const note=(host,cls)=>{const p=el('p',{class:cls||'lab-note',role:'status'});host.append(p);return h=>{if(p.innerHTML!==h)p.innerHTML=h}};
// Leyenda fuera del dibujo: [texto, color 0-5 o 'd', esÁrea]
const key=(host,items)=>{const p=el('p',{class:'lab-key'},items.map(it=>el('span',null,el('i',{class:'k'+it[1]+(it[2]?' sq':'')}),it[0])));host.append(p);return p};
const small=(host,html)=>{const p=el('p',{class:'lab-small',html});host.append(p);return p};
// Reproductor: Paso, Reproducir o Pausa, Reiniciar. step() devuelve true si quedan pasos.
// Con movimiento reducido, "Reproducir" pasa a ser "Ir al final" y salta sin animar.
const player=(host,ctx,o)=>{let id=0,done=false;const r=row(host),quiet=still();
 const stop=()=>{if(id){clearInterval(id);id=0;bPlay.textContent='Reproducir'}};
 const mark=more=>{done=!more;bStep.disabled=bPlay.disabled=done;if(done)stop()};
 const one=()=>{const more=o.step();o.paint();mark(more);return more};
 const bStep=btn(r,o.stepLabel||'Paso',()=>{stop();one()});
 const bPlay=btn(r,quiet?'Ir al final':'Reproducir',()=>{if(id)return stop();if(quiet){let k=0,more=true;while(more&&k++<(o.cap||5000))more=o.step();o.paint();return mark(more)}
  id=setInterval(one,typeof o.ms==='function'?o.ms():o.ms||300);bPlay.textContent='Pausa'},'go');
 btn(r,o.resetLabel||'Reiniciar',()=>{stop();o.reset();o.paint();mark(true)});
 ctx.off(stop);return{stop,ready(){stop();mark(true)},row:r}};

// ── Dibujo ──
const lin=(a,b,c,d)=>{const f=x=>c+(x-a)*(d-c)/(b-a);f.inv=y=>a+(y-c)*(b-a)/(d-c);return f};
// La figura mide su ancho real y dibuja en píxeles: el texto de 13 px se lee igual en un teléfono.
const figure=(host,ctx,label,ratio,draw,o={})=>{const svg=document.createElementNS(SVG,'svg'),base=document.createElementNS(SVG,'g');
 svg.setAttribute('class','lab-fig');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);svg.append(base);host.append(svg);
 const wide=()=>Math.floor(svg.getBoundingClientRect().width)||0;let last=0;
 const F={svg,W:320,H:200,paint(){const w=wide();last=w;F.W=Math.max(230,w||320);F.H=Math.round(clamp(typeof ratio==='function'?ratio(F.W):F.W*ratio,o.min||170,o.max||430));
  svg.setAttribute('viewBox','0 0 '+F.W+' '+F.H);svg.style.height=(w&&w<230?F.H*w/230:F.H)+'px';base.innerHTML=draw(F.W,F.H)||''},
  at(e){const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*F.W/(r.width||F.W),(e.clientY-r.top)*F.H/(r.height||F.H)]}};
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(()=>{const w=wide();if(w&&w!==last)F.paint()});ro.observe(svg);ctx.off(()=>ro.disconnect())}
 return F};
const frame=(W,H,x0,x1,y0,y1,p=[40,14,12,26])=>({X:lin(x0,x1,p[0],W-p[2]),Y:lin(y0,y1,H-p[3],p[1]),x0,x1,y0,y1,l:p[0],t:p[1],r:W-p[2],b:H-p[3],W,H});
const r1=v=>(+v).toFixed(1);
const ln=(x1,y1,x2,y2,c)=>`<line class="${c}" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`;
const tx=(x,y,s,c='',a='start')=>`<text class="${c}" x="${r1(x)}" y="${r1(y)}" text-anchor="${a}">${s}</text>`;
const ci=(x,y,r,c)=>`<circle class="${c}" cx="${r1(x)}" cy="${r1(y)}" r="${r}"/>`;
const rc=(x,y,w,h,c,rx=0)=>`<rect class="${c}" x="${r1(Math.min(x,x+w))}" y="${r1(Math.min(y,y+h))}" width="${r1(Math.abs(w))}" height="${r1(Math.abs(h))}" rx="${rx}"/>`;
const pa=(d,c)=>d?`<path class="${c}" d="${d}"/>`:'';
const pg=(pts,c)=>`<polygon class="${c}" points="${pts.map(p=>r1(p[0])+','+r1(p[1])).join(' ')}"/>`;
const arrow=(x1,y1,x2,y2,c,h=7)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<1)return'';const hh=Math.min(h,L);
 return ln(x1,y1,x2-Math.cos(a)*hh*.6,y2-Math.sin(a)*hh*.6,c)+pg([[x2,y2],[x2-hh*Math.cos(a-.45),y2-hh*Math.sin(a-.45)],[x2-hh*Math.cos(a+.45),y2-hh*Math.sin(a+.45)]],c.replace(/\bs(\d|d)\b/,'f$1'))};
const curve=(f,F,a,b,n=220)=>{let d='',pen=0;const sp=F.y1-F.y0,lo=F.y0-sp,hi=F.y1+sp;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y<lo||y>hi){pen=0;continue}d+=(pen?'L':'M')+r1(F.X(x))+' '+r1(F.Y(y));pen=1}return d};
const clip=(F,inner)=>{const id=uid();return`<clipPath id="${id}"><rect x="${F.l}" y="${F.t}" width="${F.r-F.l}" height="${F.b-F.t}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`};
const ticks=(a,b,n=5)=>{const raw=(b-a)/n,p=10**Math.floor(Math.log10(raw)),m=raw/p,s=(m<1.5?1:m<3.5?2:m<7.5?5:10)*p,out=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+s*1e-9;v+=s)out.push(+v.toFixed(10));return out};
// Ejes con marcas. o: xt, yt (listas o número aproximado de marcas), fx, fy, xl, yl, grid.
const axes=(F,o={})=>{let s='';const fx=o.fx||(v=>String(v).replace('-','−')),fy=o.fy||fx,xt=Array.isArray(o.xt)?o.xt:ticks(F.x0,F.x1,o.xt||Math.max(2,Math.round((F.r-F.l)/70))),yt=Array.isArray(o.yt)?o.yt:ticks(F.y0,F.y1,o.yt||Math.max(2,Math.round((F.b-F.t)/45)));
 const ya=F.y0<0&&F.y1>0?F.Y(0):F.b,xa=F.x0<0&&F.x1>0?F.X(0):F.l;
 for(const v of yt){const y=F.Y(v);if(y<F.t-1||y>F.b+1)continue;if(o.grid)s+=ln(F.l,y,F.r,y,'gr');s+=tx(F.l-6,y+4.5,fy(v),'','end')}
 for(const v of xt){const x=F.X(v);if(x<F.l-1||x>F.r+1)continue;if(o.grid)s+=ln(x,F.t,x,F.b,'gr');s+=tx(x,F.b+17,fx(v),'',x>F.r-12?'end':x<F.l+8?'start':'middle')}
 s+=ln(F.l,ya,F.r,ya,'ax')+ln(xa,F.t,xa,F.b,'ax');
 if(o.xl)s+=tx(F.r,F.b+34,o.xl,'','end');if(o.yl)s+=tx(Math.max(4,F.l-34),F.t-7,o.yl);return s};
// Punto que se arrastra con el dedo o el ratón y se mueve con las flechas (Mayús = pasos grandes).
const handle=(fig,label,o)=>{const c=document.createElementNS(SVG,'circle');c.setAttribute('class','lab-h '+(o.c||'f1'));c.setAttribute('r',o.r||10);c.setAttribute('tabindex','0');c.setAttribute('role','slider');c.setAttribute('aria-label',label);fig.svg.append(c);
 const place=()=>{const F=o.F(),p=o.get();c.setAttribute('cx',r1(F.X(p[0])));c.setAttribute('cy',r1(F.Y(p[1])));c.setAttribute('aria-valuenow',+p[0].toFixed(2));c.setAttribute('aria-valuetext','x '+num(p[0])+', y '+num(p[1]))};
 let drag=false;c.addEventListener('pointerdown',e=>{drag=true;try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();c.focus()});
 c.addEventListener('pointermove',e=>{if(!drag)return;const F=o.F(),p=fig.at(e);o.set(F.X.inv(p[0]),F.Y.inv(p[1]))});
 const up=()=>{drag=false};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!k)return;e.preventDefault();const p=o.get(),s=o.step||[.1,.1],m=e.shiftKey?5:1;o.set(p[0]+k[0]*s[0]*m,p[1]+k[1]*s[1]*m)});
 return{place,el:c,remove(){c.remove()}}};

// ── Armazón de un laboratorio: predicción primero, después los controles ──
// ask = [pregunta, [opciones], índiceCorrecto, por qué]
const lab=(t,d,ask,build)=>({t,d,mount(host){css();const offs=[];let dead=false,open=false;
 const ctx={off(f){offs.push(f);return f},every(ms,f){const id=setInterval(f,ms),stop=()=>clearInterval(id);offs.push(stop);return stop}};
 const root=el('div',{class:'lab-box'}),body=el('div',{class:'lab-body'});host.append(root);if(d)root.append(el('p',{class:'lab-d',text:d}));
 const start=()=>{if(open||dead)return;open=true;root.append(body);build(body,ctx)};
 if(!ask)start();else{let mine=-1;const why=el('p',{class:'lab-why',role:'status'}),acts=el('div',{class:'lab-row'});
  const bs=ask[1].map((o,i)=>el('button',{type:'button','aria-pressed':'false',html:o,onclick(){mine=i;bs[i].setAttribute('aria-pressed','true');lock('Anotado. Compruébalo abajo y después mira la respuesta.')}}));
  const lock=msg=>{bs.forEach(b=>b.disabled=true);why.textContent=msg;acts.replaceChildren(el('button',{type:'button',class:'lab-link',text:'Ver la respuesta',onclick:show}));start()};
  const show=()=>{bs[ask[2]].classList.add('yes');if(mine>=0&&mine!==ask[2])bs[mine].classList.add('no');why.innerHTML=(mine<0?'':mine===ask[2]?'<b>Acertaste.</b> ':'<b>No era esa.</b> ')+ask[3];acts.replaceChildren()};
  acts.append(el('button',{type:'button',class:'lab-link',text:'Saltar la predicción',onclick(){lock('Sin predicción. Juega con los controles y después mira la respuesta.')}}));
  root.append(el('div',{class:'lab-ask'},el('p',{class:'lab-q'},el('span',{class:'lab-tag',text:'Predice antes de tocar nada'}),el('span',{html:ask[0]})),el('div',{class:'lab-opts',role:'group','aria-label':'Tu predicción'},bs),why,acts))}
 return()=>{if(dead)return;dead=true;for(const f of offs.splice(0))try{f()}catch(_){}root.remove()}}});

// ═════════════ CÁLCULO ═════════════
const two=host=>{const d=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px;align-items:start'});host.append(d);return d};
const simpson=(f,a,b,n=2000)=>{let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);return s*(b-a)/(3*n)};
const bisect=(f,a,b)=>{let fa=f(a);for(let i=0;i<200;i++){const m=(a+b)/2,fm=f(m);if(fa*fm<=0)b=m;else{a=m;fa=fm}}return(a+b)/2};

// m0 · Interés compuesto con aportes mensuales
const investFV=(dep,years,r,infl)=>{const i=(1+r)**(1/12)-1,out=[];let v=0;for(let y=0;y<=years;y++){out.push({y,put:dep*12*y,nom:v,real:v/(1+infl)**y});for(let m=0;m<12;m++)v=v*(1+i)+dep}return out};
const labInvest=lab('Aportar cada mes: la curva del interés compuesto','Mueve aporte, años, rendimiento e inflación y mira cuánto del total sale de lo que pones y cuánto del crecimiento.',
['Pones $300 al mes durante 30 años y la inversión rinde 7% anual todos los años (un supuesto). Habrás aportado $108,000. ¿Cuánto hay al final, antes de descontar la inflación?',['Cerca de $160,000','Cerca de $350,000','Cerca de $1,000,000'],1,
 'Son unos $351,000. Cada aporte crece por un factor distinto: el primero se multiplica por 1.07³⁰ ≈ 7.6 y el último por 1. La suma es una serie geométrica. Ojo con la inflación: a 2% anual, esos $351,000 compran lo que hoy compran unos $194,000.'],
(B,ctx)=>{const c=ctl(B),S={dep:300,years:30,r:7,inf:2};let D=[];
 slider(c,'Aporte mensual',50,2000,50,S.dep,usd,v=>{S.dep=v;go()});slider(c,'Años',1,45,1,S.years,v=>v+(v===1?' año':' años'),v=>{S.years=v;go()});
 slider(c,'Rendimiento nominal anual',0,12,.5,S.r,v=>num(v,1)+'%',v=>{S.r=v;go()});slider(c,'Inflación anual',0,8,.5,S.inf,v=>num(v,1)+'%',v=>{S.inf=v;go()});
 const fig=figure(B,ctx,'Valor de la inversión por año: aportado, valor nominal y valor en dólares de hoy',.62,(W,H)=>{const top=Math.max(D[D.length-1].nom,D[D.length-1].put,1),F=frame(W,H,0,S.years,0,top*1.08,[50,16,12,40]);
  const line=k=>D.map((d,i)=>(i?'L':'M')+r1(F.X(d.y))+' '+r1(F.Y(d[k]))).join(''),area=k=>line(k)+`L${r1(F.X(S.years))} ${F.b}L${F.l} ${F.b}Z`;
  return axes(F,{fy:v=>v>=1e6?num(v/1e6,1)+'M':v>=1e3?Math.round(v/1e3)+'k':String(v),xl:'años',grid:1})+pa(area('nom'),'a1')+pa(area('put'),'a0')+pa(line('put'),'sd')+pa(line('real'),'s2')+pa(line('nom'),'s1 w3')
   +tx(F.l+8,F.t+14,'Valor nominal','t1')+tx(F.l+8,F.t+31,'En dólares de hoy','t2')+tx(F.l+8,F.t+48,'Lo que aportaste')});
 const st=stats(B,['Aportaste','Valor nominal','En dólares de hoy','Rendimiento real','El dinero se duplica cada']),nt=note(B);
 small(B,'<b>Supuestos, no pronósticos.</b> El rendimiento es idéntico todos los años, aportas al final de cada mes, no hay impuestos ni comisiones y la inflación es constante. Ningún mercado se porta así: hay años de −30% y décadas planas. Esto sirve para entender la forma de la curva, no para prometer un número ni para recomendar una inversión.');
 function go(){const r=S.r/100,p=S.inf/100;D=investFV(S.dep,S.years,r,p);const e=D[D.length-1],half=D.find(d=>d.nom>=e.nom/2);
  st(usd(e.put),usd(e.nom),usd(e.real),num(((1+r)/(1+p)-1)*100,2)+'%',r>0?num(Math.log(2)/Math.log(1+r),1)+' años':'nunca');
  nt(r>0?`De los ${usd(e.nom)} finales, ${usd(e.nom-e.put)} (${pct(1-e.put/e.nom)}) son crecimiento y el resto son tus aportes. ${S.years>3?`La primera mitad del total tarda ${half.y} años en juntarse; la segunda mitad, solo ${S.years-half.y}.`:''} Con inflación de ${num(S.inf,1)}%, ese total compra lo que hoy compran ${usd(e.real)}.`:`Con rendimiento 0% solo tienes lo que pusiste, y la inflación se come parte: ${usd(e.put)} dentro de ${S.years} años compran lo que hoy compran ${usd(e.real)}.`);fig.paint()}
 go()});

// m1 · Límite: épsilon y delta con zoom
const labLimit=lab('El juego de épsilon y delta','Alguien te fija una tolerancia ε en la altura. Tú respondes con una distancia δ. Si siempre puedes responder, el límite existe.',
['f(x) = (x² − 1)/(x − 1) no está definida en x = 1: ahí da 0/0. ¿Qué pasa con sus valores cuando x se acerca a 1?',['Se disparan, porque divides entre casi cero','No se acercan a nada: en 1 no hay función','Se acercan a 2 tanto como quieras'],2,
 'Para todo x ≠ 1, (x² − 1)/(x − 1) = x + 1. El límite no mira el punto, mira el vecindario: cerca de 1 los valores están cerca de 2. En el laboratorio, prueba también «Salto» y «Oscila» para ver cómo se ve un límite que no existe.'],
(B,ctx)=>{const FN=[{n:'Hueco',d:'f(x) = (x² − 1)/(x − 1), cuando x → 1. ¿Límite 2?',a:1,L:2,f:x=>x+1,hole:1,sup:d=>d},
  {n:'sin x / x',d:'f(x) = sin x / x, cuando x → 0. ¿Límite 1?',a:0,L:1,f:x=>x===0?NaN:Math.sin(x)/x,hole:1,sup:d=>1-Math.sin(d)/d},
  {n:'Salto',d:'f(x) = x si x &lt; 1, y x + 1 si x &gt; 1. ¿Límite 1.5 cuando x → 1?',a:1,L:1.5,f:x=>x<1?x:x>1?x+1:NaN,sup:d=>.5+d,hmin:1.1},
  {n:'Oscila',d:'f(x) = sin(1/x), cuando x → 0. ¿Límite 0?',a:0,L:0,f:x=>x===0?NaN:Math.sin(1/x),sup:()=>1,att:1,hmin:1.3}];
 const S={k:0,e:-.6,dr:.5};const c=ctl(B);
 const eps=()=>10**S.e,hx=()=>clamp(2.5*eps(),.004,1.5),hy=()=>clamp(Math.max(2.5*eps(),FN[S.k].hmin||0),.004,1.5),dl=()=>S.dr*hx();
 seg(c,'Función',FN.map(f=>f.n),0,i=>{S.k=i;go()});const what=small(B,'');
 slider(c,'Tolerancia ε (el reto)',-3,0,.05,S.e,v=>'ε = '+(+(10**v).toPrecision(2)),v=>{S.e=v;go()});
 const sd=slider(c,'Distancia δ (tu respuesta)',.02,1,.01,S.dr,()=>'δ = '+(+dl().toPrecision(2)),v=>{S.dr=v;go()});
 const fig=figure(B,ctx,'Gráfica con la banda de tolerancia ε alrededor de L y la franja de ancho δ alrededor de a',.72,(W,H)=>{const fn=FN[S.k],e=eps(),d=dl(),F=frame(W,H,fn.a-hx(),fn.a+hx(),fn.L-hy(),fn.L+hy(),[52,14,12,26]);
  const dp=v=>String(+v.toPrecision(4)),path=curve(fn.f,F,F.x0,F.x1,1400),id1=uid(),id2=uid(),x1=F.X(fn.a-d),x2=F.X(fn.a+d),y1=Math.max(F.t,F.Y(fn.L+e)),y2=Math.min(F.b,F.Y(fn.L-e));
  return axes(F,{xt:[F.x0,fn.a,F.x1],yt:[F.y0,fn.L,F.y1],fx:dp})+rc(F.l,y1,F.r-F.l,y2-y1,'a2')+rc(x1,F.t,x2-x1,F.b-F.t,'a1')
   +`<clipPath id="${id1}"><rect x="${r1(x1)}" y="${F.t}" width="${r1(x2-x1)}" height="${F.b-F.t}"/></clipPath><clipPath id="${id2}"><rect x="${r1(x1)}" y="${r1(y1)}" width="${r1(x2-x1)}" height="${r1(y2-y1)}"/></clipPath>`
   +clip(F,pa(path,'sd'))+`<g clip-path="url(#${id1})">${pa(path,'s5 w3')}</g><g clip-path="url(#${id2})">${pa(path,'s0 w3')}</g>`
   +(fn.hole?`<circle class="s0 fk" cx="${r1(F.X(fn.a))}" cy="${r1(F.Y(fn.L))}" r="4.5"/>`:'')
   +tx(F.r-4,y1+14,'L + ε','t2 halo','end')+tx(F.r-4,y2-5,'L − ε','t2 halo','end')+tx(x1+3,F.b-5,'a − δ','t1 halo')+tx(x2-3,F.t+13,'a + δ','t1 halo','end')});
 const st=stats(B,['ε','δ','Peor |f(x) − L| en la franja','Veredicto']),nt=note(B);
 function go(){const fn=FN[S.k],e=eps(),d=dl(),s=fn.sup(d),ok=fn.att?s<e:s<=e*(1+1e-12);what.innerHTML=fn.d;sd.set(S.dr);
  st(String(+e.toPrecision(2)),String(+d.toPrecision(2)),String(+s.toPrecision(3)),ok?'δ sirve':'δ no sirve');st.mark(3,ok?'ok':'no');
  nt([`Aquí |f(x) − 2| = |x − 1|, así que cualquier δ ≤ ε gana, por chico que sea ε. Da igual que f(1) no exista: el límite nunca mira ese punto. Fíjate que la ventana se acerca cuando achicas ε y el dibujo no cambia.`,
   `Cerca de 0, sin x / x ≈ 1 − x²/6: la curva es casi plana. Basta δ ≈ √(6ε) = ${+Math.sqrt(6*e).toPrecision(2)}, mucho más ancho que ε. Para cada ε hay un δ: el límite es 1.`,
   e<.5?`Con ε menor que 0.5 no hay δ que sirva: por la izquierda la función vale cerca de 1 y por la derecha cerca de 2. Ningún L queda a menos de ε de los dos lados a la vez, así que el límite no existe (los límites laterales sí: 1 y 2).`:`Con una tolerancia tan floja el salto cabe en la banda si δ ≤ ε − 0.5 = ${num(e-.5,2)}. Pero la definición exige ganar para <b>todo</b> ε, también los chicos. Baja ε.`,
   e<1?`Por más que achiques δ, sin(1/x) sigue pasando por 1 y por −1 infinitas veces antes de llegar a 0. Ningún δ sirve y el límite no existe. Mira cómo al acercar la ventana aparecen cada vez más ondas.`:`Con ε = 1 casi todo cabe, porque el seno nunca pasa de 1. Baja ε para ver el problema.`][S.k]);fig.paint()}
 go()});

// m3 · De la secante a la tangente
const labSecant=lab('De la secante a la tangente','Acerca el segundo punto y mira cómo la pendiente entre dos puntos se convierte en la derivada.',
['Mides la pendiente entre dos puntos de una curva y acercas el segundo al primero. Con distancia h = 0 la fórmula da 0/0. ¿Qué pasa con la pendiente justo antes?',['Se estabiliza en un número','Se va a 0, porque los puntos se juntan','Salta sin patrón, porque 0/0 no existe'],0,
 'El cociente [f(a + h) − f(a)]/h se acerca a un número fijo aunque arriba y abajo tiendan a 0: ese número es f′(a), la pendiente de la tangente. La excepción es una esquina: prueba |x| en a = 0.'],
(B,ctx)=>{const FN=[{n:'x²',f:x=>x*x,df:x=>2*x,x:[-3,3],y:[-1.5,9],a:1},{n:'sin x',f:Math.sin,df:Math.cos,x:[-4,4],y:[-2.2,2.2],a:.5},{n:'eˣ',f:Math.exp,df:Math.exp,x:[-3,2.3],y:[-1.5,9],a:.5},{n:'|x|',f:Math.abs,df:x=>x>0?1:x<0?-1:NaN,x:[-3,3],y:[-1,4],a:0}];
 const S={k:0,a:1,s:.8,tan:false},c=ctl(B),hv=()=>2*Math.sign(S.s)*Math.abs(S.s)**3;
 seg(c,'Función',FN.map(f=>f.n),0,i=>{S.k=i;S.a=FN[i].a;sa.lim(FN[i].x[0]+.5,FN[i].x[1]-.5);sa.set(S.a);go()});
 const sa=slider(c,'Punto a',-2.5,2.5,.05,S.a,v=>'a = '+num(v,2),v=>{S.a=v;go()});
 slider(c,'Distancia h',-1,1,.005,S.s,()=>'h = '+num(hv(),4),v=>{S.s=v;go()});check(c,'Mostrar la tangente',false,v=>{S.tan=v;go()});
 const fig=figure(B,ctx,'Curva con la recta secante por dos puntos y, si la activas, la tangente',.7,(W,H)=>{const fn=FN[S.k],F=frame(W,H,fn.x[0],fn.x[1],fn.y[0],fn.y[1],[30,12,10,24]),a=S.a,h=hv(),fa=fn.f(a),fb=fn.f(a+h),m=(fb-fa)/h,d=fn.df(a);
  let g=pa(curve(fn.f,F,F.x0,F.x1),'s1');if(S.tan&&isFinite(d))g+=ln(F.X(F.x0),F.Y(fa+d*(F.x0-a)),F.X(F.x1),F.Y(fa+d*(F.x1-a)),'s2 dash');
  if(h!==0)g+=ln(F.X(F.x0),F.Y(fa+m*(F.x0-a)),F.X(F.x1),F.Y(fa+m*(F.x1-a)),'s4')+ln(F.X(a),F.Y(fa),F.X(a+h),F.Y(fa),'sd dash thin')+ln(F.X(a+h),F.Y(fa),F.X(a+h),F.Y(fb),'sd dash thin')+ci(F.X(a+h),F.Y(fb),5,'f4');
  return axes(F)+clip(F,g+ci(F.X(a),F.Y(fa),5,'f0'))+tx(F.l+6,F.t+14,'Secante','t4 halo')+(S.tan?tx(F.l+6,F.t+31,'Tangente','t2 halo'):'')});
 const st=stats(B,['h','Subida f(a + h) − f(a)','Pendiente de la secante','f′(a) exacta']);
 const tb=el('table',{class:'lab-tbl'});B.append(el('div',{class:'lab-scroll'},tb));const nt=note(B);
 function go(){const fn=FN[S.k],a=S.a,h=hv(),m=(fn.f(a+h)-fn.f(a))/h,d=fn.df(a),q=x=>(fn.f(a+x)-fn.f(a))/x;
  st(num(h,4),h?num(fn.f(a+h)-fn.f(a),4):'0',h?num(m,4):'0/0',S.tan?(isFinite(d)?num(d,4):'no existe'):'activa la tangente');
  tb.innerHTML='<tr><th>|h|</th><th>Pendiente con h &gt; 0</th><th>Pendiente con h &lt; 0</th></tr>'+[1,.1,.01,.001].map(x=>`<tr><td>${x}</td><td>${num(q(x),5)}</td><td>${num(q(-x),5)}</td></tr>`).join('');
  nt(!isFinite(d)?'En la esquina de |x| la pendiente es 1 por la derecha y −1 por la izquierda, para cualquier h. Las dos columnas no se acercan al mismo número: |x| no tiene derivada en 0, aunque sea continua.'
   :h===0?'Con h = 0 los dos puntos son el mismo y la fórmula da 0/0. Por eso la derivada se define como límite: lo que importa es a qué número se acercan las pendientes, no el valor en h = 0.'
   :`Con h = ${num(h,4)} la secante tiene pendiente ${num(m,4)}. En la tabla, las dos columnas se aprietan hacia el mismo número cuando |h| se achica: ese número es f′(${num(a,2)})${S.tan?' = '+num(d,4):''}.`);fig.paint()}
 go()});

// m5 · Related rates: la escalera
const labLadder=lab('La escalera que resbala','El pie se aleja de la pared a velocidad constante. Mira qué hace la punta.',
['Una escalera de 5 m está apoyada en una pared. Jalas el pie a 1 m/s constante. ¿Cómo baja la punta?',['También a 1 m/s: la escalera es rígida','Cada vez más rápido','Cada vez más lento, porque le queda menos pared'],1,
 'x² + y² = 25 se cumple en todo momento. Derivando respecto al tiempo: 2x·x′ + 2y·y′ = 0, así que y′ = −(x/y)·x′. Con x = 3, y = 4 la punta baja a 0.75 m/s; con x = 4, y = 3, a 1.33 m/s; cerca del suelo y → 0 y la velocidad crece sin tope. Dos cantidades atadas por una ecuación no tienen por qué cambiar al mismo ritmo.'],
(B,ctx)=>{const S={L:5,v:1,x:1},c=ctl(B),y=()=>Math.sqrt(Math.max(0,S.L*S.L-S.x*S.x)),vy=()=>-S.x*S.v/y();
 slider(c,'Largo de la escalera',3,8,.5,S.L,v=>num(v,1)+' m',v=>{S.L=v;sx.lim(.2,v-.02);S.x=Math.min(S.x,v-.02);sx.set(S.x);go()});
 slider(c,'Velocidad del pie',.5,2,.1,S.v,v=>num(v,1)+' m/s',v=>{S.v=v;go()});
 const sx=slider(c,'Distancia del pie a la pared',.2,S.L-.02,.02,S.x,v=>'x = '+num(v,2)+' m',v=>{S.x=v;go()});
 const pl=player(B,ctx,{ms:50,step(){S.x=Math.min(S.L-.02,S.x+S.v*.05);sx.set(S.x);return S.x<S.L-.021},paint:go,reset(){S.x=1;sx.set(1)},cap:400});
 const T=two(B);
 const f1=figure(T,ctx,'Escalera apoyada en la pared con las velocidades del pie y de la punta',.9,(W,H)=>{const M=S.L+.5,u=Math.min((W-70)/M,(H-48)/M),ox=34,oy=H-30,Y=y(),px=ox+S.x*u,py=oy-Y*u,ay=Math.min(-vy()*u*1.1,oy-py-4,H*.5);
  return rc(ox-8,oy-M*u,8,M*u,'fg')+ln(ox,oy,ox,oy-M*u,'ax')+ln(ox-8,oy,W-8,oy,'ax')+ln(px,oy,ox,py,'s0 w4')
   +arrow(px,oy+12,px+S.v*u*1.1,oy+12,'s1')+tx(px+S.v*u*1.1+5,oy+16,num(S.v,1)+' m/s','t1')
   +arrow(ox+14,py,ox+14,py+Math.max(ay,2),'s4')+tx(ox+22,py+Math.min(Math.max(ay,2),40)/2+4,num(-vy(),2)+' m/s','t4 halo')
   +tx(ox-4,(py+oy)/2,'y','t0','end')+tx((ox+px)/2,oy-6,'x','t0','middle')+ci(px,oy,4,'f1')+ci(ox,py,4,'f4')},{max:330});
 const f2=figure(T,ctx,'Rapidez de la punta según la distancia del pie',.9,(W,H)=>{const F=frame(W,H,0,S.L,0,6,[34,22,12,40]),f=x=>x*S.v/Math.sqrt(S.L*S.L-x*x);
  return axes(F,{xl:'x, distancia del pie (m)',yl:'rapidez de la punta (m/s)',grid:1})+clip(F,ln(F.l,F.Y(S.v),F.r,F.Y(S.v),'s1 dash')+pa(curve(f,F,0,S.L-1e-4,300),'s4 w3')+ci(F.X(S.x),F.Y(Math.min(f(S.x),6.6)),5,'f4'))+tx(F.r-4,F.Y(S.v)-6,'pie','t1','end')},{max:330});
 const st=stats(B,['x (pie)','y (punta)','dx/dt','dy/dt','Ángulo con el piso']),nt=note(B);
 function go(){const Y=y(),r=S.x/Y;st(num(S.x,2)+' m',num(Y,2)+' m',num(S.v,2)+' m/s',num(vy(),2)+' m/s',num(Math.atan2(Y,S.x)*180/Math.PI,1)+'°');
  nt(`dy/dt = −(x/y)·dx/dt. Ahora x/y = ${num(S.x,2)}/${num(Y,2)} = ${num(r,2)}, así que la punta baja a ${num(r*S.v,2)} m/s. ${r<.98?'Mientras x &lt; y (más de 45°), la punta va más lenta que el pie.':r<1.02?'A 45° exactos, x = y y las dos velocidades coinciden.':'Pasados los 45°, x &gt; y y la punta va más rápido que el pie; cerca del suelo el cociente explota.'}`);f1.paint();f2.paint()}
 go()});

// m7 · Optimización: la caja sin tapa
const labBox=lab('La caja sin tapa','Recorta un cuadrado en cada esquina de una hoja, dobla y busca el corte que da más volumen.',
['Recortas un cuadrado de lado x en cada esquina de una hoja de 30 × 20 cm y doblas los bordes para hacer una caja sin tapa. ¿Qué corte da la caja más grande?',['El más chico posible, para no desperdiciar cartón','Uno intermedio, cerca de 4 cm','5 cm: un cuarto del lado corto'],1,
 'V(x) = x(30 − 2x)(20 − 2x). Con x chico la caja es ancha pero sin altura; con x grande es alta pero sin base. El máximo está donde V′(x) = 0: 12x² − 200x + 600 = 0, que da x ≈ 3.92 cm y V ≈ 1056 cm³. La otra raíz (12.74) no sirve porque x debe ser menor que 10.'],
(B,ctx)=>{const S={a:30,b:20,x:2,best:false},c=ctl(B),V=x=>x*(S.a-2*x)*(S.b-2*x),dV=x=>S.a*S.b-4*(S.a+S.b)*x+12*x*x,xs=()=>((S.a+S.b)-Math.sqrt(S.a*S.a-S.a*S.b+S.b*S.b))/6,lim=()=>{const m=Math.min(S.a,S.b)/2;sx.lim(0,m);S.x=Math.min(S.x,m);sx.set(S.x)};
 slider(c,'Largo de la hoja',10,40,1,S.a,v=>v+' cm',v=>{S.a=v;lim();go()});slider(c,'Ancho de la hoja',10,40,1,S.b,v=>v+' cm',v=>{S.b=v;lim();go()});
 const sx=slider(c,'Corte x',0,10,.05,S.x,v=>'x = '+num(v,2)+' cm',v=>{S.x=v;go()});check(c,'Marcar el corte óptimo',false,v=>{S.best=v;go()});
 const fig=figure(B,ctx,'La hoja con las esquinas recortadas y la gráfica del volumen según el corte',w=>w<470?w*1.25:w*.5,(W,H)=>{const side=W>=470,nw=side?W*.46:W,nh=side?H:H*.44,u=Math.min((nw-40)/S.a,(nh-56)/S.b),w=S.a*u,h=S.b*u,x0=(nw-w)/2,y0=(nh-h)/2,q=S.x*u;
  let g=rc(x0,y0,w,h,'a0')+rc(x0+q,y0+q,w-2*q,h-2*q,'a1');for(const[cx,cy]of[[x0,y0],[x0+w-q,y0],[x0,y0+h-q],[x0+w-q,y0+h-q]])g+=rc(cx,cy,q,q,'a5');
  g+=`<rect class="sd thin" x="${r1(x0)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(h)}"/><rect class="s1 dash thin" x="${r1(x0+q)}" y="${r1(y0+q)}" width="${r1(Math.max(0,w-2*q))}" height="${r1(Math.max(0,h-2*q))}"/>`;
  g+=tx(x0+w/2,y0+h/2+4,num(S.a-2*S.x,1)+' × '+num(S.b-2*S.x,1),'t1 halo','middle')+tx(x0+w/2,y0-6,S.a+' cm','','middle')+tx(x0+q/2,y0+h+15,'x','t5','middle');
  const m=Math.min(S.a,S.b)/2,vm=V(xs()),F=side?frame(W,H,0,m,0,vm*1.18,[W*.5+46,22,12,40]):{...frame(W,H,0,m,0,vm*1.18,[46,H*.48+20,12,40])},X=F.X,Y=F.Y,v=V(S.x),d=dV(S.x),dx=m*.16;
  g+=axes(F,{xl:'corte x (cm)',yl:'volumen (cm³)',grid:1})+clip(F,pa(curve(V,F,0,m),'s1 w3')+ln(X(S.x-dx),Y(v-d*dx),X(S.x+dx),Y(v+d*dx),'s4')+(S.best?ln(X(xs()),F.t,X(xs()),F.b,'s2 dash'):'')+ci(X(S.x),Y(v),5,'f0'));
  if(S.best)g+=tx(X(xs())+5,F.b-6,'x* = '+num(xs(),2),'t2 halo');return g},{max:520});
 const st=stats(B,['Corte x','Base','Altura','Volumen','V′(x)']),nt=note(B);
 function go(){const v=V(S.x),d=dV(S.x),flat=Math.abs(d)<.012*S.a*S.b;st(num(S.x,2)+' cm',num(S.a-2*S.x,1)+' × '+num(S.b-2*S.x,1)+' cm',num(S.x,2)+' cm',big(v,0)+' cm³',num(d,1));
  nt(flat?`V′(x) ≈ 0: la recta naranja (la tangente) está casi plana. Estás en la cima: el máximo es V = ${big(V(xs()),0)} cm³ en x = ${num(xs(),2)} cm.`
   :d>0?`V′(x) = ${num(d,1)} es positiva: cada milímetro más de corte todavía agrega volumen. Ganas altura más rápido de lo que pierdes base. Sigue subiendo x.`
   :`V′(x) = ${num(d,1)} es negativa: ya te pasaste. Cada milímetro más de corte le quita a la base más de lo que agrega de altura.`);fig.paint()}
 go()});

// m8 · Método de Newton
const labNewton=lab('Newton: seguir la tangente hasta el eje','Elige dónde empezar y avanza paso a paso. Verás por qué converge tan rápido y cuándo falla.',
['Aplicas Newton a x² − 2 = 0 empezando en x₀ = 1 para calcular √2. En cada paso, ¿cuánto mejora la aproximación?',['Gana un decimal correcto por paso','El error baja a la mitad, como en bisección','Los decimales correctos más o menos se duplican'],2,
 '1 → 1.5 → 1.41667 → 1.4142157 → 1.41421356237. Los decimales correctos van 0, 2, 5, 11: cerca de una raíz simple el error nuevo es proporcional al cuadrado del anterior. Pero no siempre llega: prueba x³ − 2x + 2 empezando en 0, y ∛x.'],
(B,ctx)=>{const FN=[{n:'x² − 2',f:x=>x*x-2,df:x=>2*x,x:[-.6,4.2],y:[-3,12],r:[.2,4],x0:1,root:Math.SQRT2},
  {n:'cos x − x',f:x=>Math.cos(x)-x,df:x=>-Math.sin(x)-1,x:[-2,3.2],y:[-3.5,2.5],r:[-1.5,3],x0:2.5,root:bisect(x=>Math.cos(x)-x,0,1)},
  {n:'x³ − 2x + 2',f:x=>x*x*x-2*x+2,df:x=>3*x*x-2,x:[-2.6,2.2],y:[-4,6],r:[-2.5,2],x0:0,root:bisect(x=>x*x*x-2*x+2,-2,-1)},
  {n:'∛x',f:Math.cbrt,df:x=>1/(3*Math.cbrt(x)**2),x:[-9,9],y:[-2.6,2.6],r:[-2,2],x0:.5,root:0}];
 const S={k:0,xs:[1]},c=ctl(B);
 seg(c,'Ecuación f(x) = 0',FN.map(f=>f.n),0,i=>{S.k=i;s0.lim(FN[i].r[0],FN[i].r[1]);s0.set(FN[i].x0);S.xs=[FN[i].x0];go()});
 const s0=slider(c,'Punto de partida x₀',.2,4,.05,1,v=>'x₀ = '+num(v,2),v=>{S.xs=[v];go()});
 const r=row(B),bs=btn(r,'Un paso de Newton',()=>{const fn=FN[S.k],x=S.xs[S.xs.length-1],d=fn.df(x),nx=x-fn.f(x)/d;if(isFinite(nx)&&S.xs.length<14)S.xs.push(nx);go()},'go');btn(r,'Volver a x₀',()=>{S.xs=[S.xs[0]];go()});
 const fig=figure(B,ctx,'Gráfica de f con las tangentes de cada paso de Newton',.68,(W,H)=>{const fn=FN[S.k],F=frame(W,H,fn.x[0],fn.x[1],fn.y[0],fn.y[1],[30,12,10,24]);let g=pa(curve(fn.f,F,F.x0,F.x1,300),'s1');const n=S.xs.length;
  S.xs.forEach((x,i)=>{const fa=i<n-3?' faint':'';if(Math.abs(x)>100)return;g+=ln(F.X(x),F.Y(0),F.X(x),F.Y(fn.f(x)),'sd dash thin'+fa);if(i<n-1)g+=ln(F.X(x),F.Y(fn.f(x)),F.X(S.xs[i+1]),F.Y(0),'s4'+fa);g+=ci(F.X(x),F.Y(0),i===n-1?5:3.5,i===n-1?'f0':'f4'+fa)});
  const sub='₀₁₂₃₄₅₆₇₈₉',lab=i=>'x'+String(i).split('').map(d=>sub[d]).join(''),x=S.xs[n-1];
  return axes(F)+clip(F,g)+(x>F.x0&&x<F.x1?tx(clamp(F.X(x),F.l+14,F.r-14),F.Y(0)+(fn.f(x)>0?17:-9),lab(n-1),'t0 halo','middle'):'')});
 const st=stats(B,['Pasos','Aproximación actual','|f(xₙ)| ahora','Raíz verdadera']);const tb=el('table',{class:'lab-tbl'});B.append(el('div',{class:'lab-scroll'},tb));const nt=note(B);
 function go(){const fn=FN[S.k],n=S.xs.length,x=S.xs[n-1],dig=v=>{const e=Math.abs(v-fn.root);return e<1e-15?'15 o más':String(Math.max(0,Math.floor(-Math.log10(e))))};
  st(String(n-1),num(x,8),sci(Math.abs(fn.f(x))),num(fn.root,8));bs.disabled=n>=14||!isFinite(x-fn.f(x)/fn.df(x));
  tb.innerHTML='<tr><th>n</th><th>xₙ</th><th>Decimales correctos</th></tr>'+S.xs.map((v,i)=>[i,v]).slice(-6).map(([i,v])=>`<tr><td>${i}</td><td>${Math.abs(v)<1e5?num(v,10):sci(v)}</td><td>${dig(v)}</td></tr>`).join('');
  const cyc=n>=3&&Math.abs(x-S.xs[n-3])<1e-9&&Math.abs(x-S.xs[n-2])>1e-6,far=n>=3&&Math.abs(x-fn.root)>Math.abs(S.xs[n-2]-fn.root)&&Math.abs(S.xs[n-2]-fn.root)>Math.abs(S.xs[n-3]-fn.root);
  nt(!isFinite(x-fn.f(x)/fn.df(x))?'Aquí f′(xₙ) = 0: la tangente es horizontal y nunca cruza el eje. Newton no puede dar el siguiente paso. Cambia x₀.'
   :cyc?`Ciclo: ${num(S.xs[n-2],2)} → ${num(x,2)} → ${num(S.xs[n-2],2)} → … La tangente en cada punto apunta justo al otro. Newton no garantiza llegar: depende de dónde empiezas. Mueve x₀ un poco y vuelve a intentar.`
   :S.k===3&&n>1?'Cada paso te manda al doble de distancia y del otro lado: xₙ₊₁ = −2xₙ. En la raíz la tangente de ∛x es vertical, y la fórmula x − f/f′ se aleja en vez de acercarse.'
   :far?'Los últimos pasos se alejan de la raíz. Lejos de ella la tangente es una mala guía; Newton brilla solo cuando ya estás cerca.'
   :n===1?'xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ): desde el punto de la curva bajas por la tangente hasta cruzar el eje, y ese cruce es el siguiente intento.'
   :`Mira la última columna: los decimales correctos crecen cada vez más rápido. Con error e, el siguiente error es más o menos C·e², por eso 0.01 pasa a 0.0001 y luego a 0.00000001.`);fig.paint()}
 go()});

// n0 · Sumas de Riemann   (n3: la misma idea con trapecios)
const riemannLab=(rule0,ask)=>lab('Sumas de Riemann','Cambia cuántos rectángulos usas y dónde mides la altura, y mira cómo se cierra el error.',ask,
(B,ctx)=>{const FN=[{n:'x² en [0, 2]',f:x=>x*x,a:0,b:2,ex:'8/3'},{n:'sin x en [0, π]',f:Math.sin,a:0,b:Math.PI,ex:'2'},{n:'1/x en [1, 4]',f:x=>1/x,a:1,b:4,ex:'ln 4'},{n:'e^(−x²) en [−2, 2]',f:x=>Math.exp(-x*x),a:-2,b:2,ex:'sin fórmula elemental'}];
 const NS=[1,2,3,4,5,6,8,10,12,16,20,24,32,40,50,64,80,100,128,160,200],RU=['Izquierda','Derecha','Punto medio','Trapecio'],S={k:0,i:3,r:rule0},c=ctl(B);
 const sum=(fn,n,r)=>{const h=(fn.b-fn.a)/n;let s=0;for(let i=0;i<n;i++){const x=fn.a+i*h;s+=r===0?fn.f(x):r===1?fn.f(x+h):r===2?fn.f(x+h/2):(fn.f(x)+fn.f(x+h))/2}return s*h};
 pick(c,'Función e intervalo',FN.map(f=>f.n),0,i=>{S.k=i;go()});seg(c,'Altura de cada pieza',RU,S.r,i=>{S.r=i;go()});slider(c,'Número de piezas',0,NS.length-1,1,S.i,v=>'n = '+NS[v],v=>{S.i=v;go()});
 const fig=figure(B,ctx,'Área bajo la curva aproximada con rectángulos o trapecios',.6,(W,H)=>{const fn=FN[S.k],n=NS[S.i],h=(fn.b-fn.a)/n;let top=0;for(let i=0;i<=100;i++)top=Math.max(top,fn.f(fn.a+(fn.b-fn.a)*i/100));
  const F=frame(W,H,fn.a,fn.b,0,top*1.12,[34,12,12,24]),o=n<=64?' s1 thin':'';let g='';
  for(let i=0;i<n;i++){const x=fn.a+i*h,x2=x+h;if(S.r===3)g+=pg([[F.X(x),F.b],[F.X(x),F.Y(fn.f(x))],[F.X(x2),F.Y(fn.f(x2))],[F.X(x2),F.b]],'a1'+o);else{const y=fn.f(S.r===0?x:S.r===1?x2:x+h/2);g+=rc(F.X(x),F.Y(y),F.X(x2)-F.X(x),F.b-F.Y(y),'a1'+o)}}
  return axes(F,{fx:v=>String(+v.toFixed(2))})+g+pa(curve(fn.f,F,fn.a,fn.b),'s0')});
 const st=stats(B,['Piezas','Suma','Valor exacto','Error','Al duplicar n, el error se divide entre']),nt=note(B);
 function go(){const fn=FN[S.k],n=NS[S.i],ex=simpson(fn.f,fn.a,fn.b),s=sum(fn,n,S.r),e=s-ex,e2=sum(fn,2*n,S.r)-ex;
  st(String(n),num(s,6),num(ex,6)+(fn.ex.length<6?' = '+fn.ex:''),sci(e),Math.abs(e2)>1e-13?num(Math.abs(e/e2),2):'—');
  nt(S.r<2?`Con alturas por la ${S.r?'derecha':'izquierda'} el error baja como 1/n: el doble de piezas, más o menos la mitad del error. ${fn.f(fn.b)>fn.f(fn.a)===(S.r===1)?'Aquí la suma se pasa':'Aquí la suma se queda corta'} porque cada rectángulo ${fn.f(fn.b)>fn.f(fn.a)===(S.r===1)?'sobresale de':'queda debajo de'} la curva${S.k===1||S.k===3?' en un tramo y al revés en el otro (por simetría los errores se cancelan casi por completo)':''}.`
   :`Con ${S.r===2?'punto medio':'trapecios'} el error baja como 1/n²: el doble de piezas, la cuarta parte del error. Por eso punto medio con 10 piezas le gana a izquierda con 100. ${S.r===2?'El punto medio compensa: lo que sobra de un lado falta del otro.':'El trapecio reemplaza cada tramo de curva por una recta; se equivoca solo por la curvatura.'}`);fig.paint()}
 go()});

// n7 · Polinomios de Taylor
const labTaylor=lab('Polinomios de Taylor','Sube el grado y mira hasta dónde el polinomio logra pegarse a la función, y dónde ya no puede.',
['ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + … Quieres ln 3, o sea x = 2. Si usas cada vez más términos, ¿te acercas?',['Sí, a cualquier precisión con suficientes términos','Sí, pero muy lento','No: con más términos la suma se aleja'],2,
 'La serie de ln(1 + x) solo converge para −1 &lt; x ≤ 1. En x = 2 los términos 2ⁿ/n crecen sin límite y las sumas parciales oscilan cada vez más lejos. Una serie de Taylor tiene un radio de convergencia; fuera de él, más grado empeora. Para sin, cos y eˣ el radio es infinito.'],
(B,ctx)=>{const fact=k=>{let r=1;for(let i=2;i<=k;i++)r*=i;return r};
 const FN=[{n:'sin x',f:Math.sin,c:k=>k%2?((k-1)/2%2?-1:1)/fact(k):0,x:[-8,8],y:[-2.6,2.6],p:3,s:'x − x³/3! + x⁵/5! − x⁷/7! + …'},{n:'cos x',f:Math.cos,c:k=>k%2?0:(k/2%2?-1:1)/fact(k),x:[-8,8],y:[-2.6,2.6],p:3,s:'1 − x²/2! + x⁴/4! − x⁶/6! + …'},
  {n:'eˣ',f:Math.exp,c:k=>1/fact(k),x:[-4,4],y:[-2,14],p:2,s:'1 + x + x²/2! + x³/3! + …'},{n:'ln(1 + x)',f:x=>x>-1?Math.log(1+x):NaN,c:k=>k?(k%2?1:-1)/k:0,x:[-1.6,3],y:[-3.2,3.2],p:.5,R:1,s:'x − x²/2 + x³/3 − x⁴/4 + …'},
  {n:'1/(1 − x)',f:x=>x===1?NaN:1/(1-x),c:()=>1,x:[-2.5,2.5],y:[-5,7],p:.5,R:1,s:'1 + x + x² + x³ + …'}];
 const S={k:0,n:3,x:3},c=ctl(B),T=(fn,n,x)=>{let s=0,p=1;for(let k=0;k<=n;k++){s+=fn.c(k)*p;p*=x}return s};
 pick(c,'Función (serie centrada en 0)',FN.map(f=>f.n),0,i=>{S.k=i;S.x=FN[i].p;sx.lim(FN[i].x[0],FN[i].x[1]);sx.set(S.x);go()});
 slider(c,'Grado del polinomio',0,15,1,S.n,v=>'n = '+v,v=>{S.n=v;go()});const sx=slider(c,'Punto de prueba',-8,8,.05,S.x,v=>'x = '+num(v,2),v=>{S.x=v;go()});
 const fig=figure(B,ctx,'La función y su polinomio de Taylor del grado elegido',.66,(W,H)=>{const fn=FN[S.k],F=frame(W,H,fn.x[0],fn.x[1],fn.y[0],fn.y[1],[30,12,10,24]),t=x=>T(fn,S.n,x),fx=fn.f(S.x),tv=t(S.x);
  let g=(fn.R?rc(F.X(-fn.R),F.t,F.X(fn.R)-F.X(-fn.R),F.b-F.t,'a2'):'')+pa(curve(fn.f,F,F.x0,F.x1,400),'s0')+pa(curve(t,F,F.x0,F.x1,400),'s4 w3')+ln(F.X(S.x),F.t,F.X(S.x),F.b,'sd dash thin');
  if(isFinite(fx))g+=ln(F.X(S.x),F.Y(fx),F.X(S.x),F.Y(clamp(tv,F.y0-1,F.y1+1)),'s5 w3')+ci(F.X(S.x),F.Y(fx),4.5,'f0');g+=ci(F.X(S.x),F.Y(tv),4.5,'f4');
  return axes(F)+clip(F,g)+tx(F.l+6,F.t+14,fn.n,'t0 halo')+tx(F.l+6,F.t+31,'Taylor grado '+S.n,'t4 halo')+(fn.R?tx(F.X(0),F.b-6,'|x| &lt; 1','t2 halo','middle'):'')});
 const st=stats(B,['Grado','f(x)','Tₙ(x)','Error |f − Tₙ|']),nt=note(B);
 function go(){const fn=FN[S.k],fx=fn.f(S.x),tv=T(fn,S.n,S.x),e=Math.abs(fx-tv);st(String(S.n),num(fx,6),Math.abs(tv)<1e7?num(tv,6):sci(tv),isFinite(e)?sci(e):'—');
  nt(`<b>${fn.n} = ${fn.s}</b> `+(fn.R?(Math.abs(S.x)<1?`Estás dentro de |x| &lt; 1 (zona verde): cada término nuevo es más chico que el anterior y el polinomio se pega a la función. Cuanto más cerca de 0, más rápido.`:`Estás fuera del radio de convergencia. Aquí |x|ⁿ crece más rápido de lo que el coeficiente lo frena: sube el grado y mira el error aumentar. Ningún polinomio de esta serie sirve en este x.`)
   :`Esta serie converge para todo x, pero el polinomio solo se pega a la función en un tramo alrededor de 0 que se ensancha con el grado. Lejos de 0 necesitas muchos términos: compara el error en x = ${S.k===2?'3':'6'} con grado 5 y con grado 15.`));fig.paint()}
 go()});

// b2 · Círculo unitario
const labCircle=lab('El círculo unitario','Mueve el ángulo: coseno y seno son las coordenadas del punto, y de ahí salen todos los signos y simetrías.',
['Sin calculadora: ¿cuál es mayor, sin 100° o sin 80°?',['sin 100°, porque el ángulo es mayor','sin 80°, porque 100° ya pasó del máximo','Son iguales'],2,
 'El seno es la altura del punto sobre el círculo. 80° y 100° están a la misma distancia de 90°, uno a cada lado, así que tienen la misma altura: sin(180° − θ) = sin θ. Los dos valen 0.9848. Lo que cambia es el coseno: uno es positivo y el otro negativo.'],
(B,ctx)=>{const S={t:35},c=ctl(B),gcd=(a,b)=>b?gcd(b,a%b):a,D=Math.PI/180;
 const st0=slider(c,'Ángulo θ',0,360,1,S.t,v=>v+'°',v=>{S.t=v;go()});const r=row(B);btn(r,'−15°',()=>{S.t=(Math.ceil(S.t/15)*15-15+360)%360;st0.set(S.t);go()});btn(r,'+15°',()=>{S.t=(Math.floor(S.t/15)*15+15)%360;st0.set(S.t);go()});
 const EX={0:'0',30:'1/2',45:'√2/2',60:'√3/2',90:'1'},TX={0:'0',30:'√3/3',45:'1',60:'√3',90:'no existe'},ref=t=>{const m=t%180;return m>90?180-m:m};
 const exact=(t,fn)=>{const q=ref(t),a=fn==='sin'?q:fn==='cos'?90-q:q,tab=fn==='tan'?TX:EX;if(!(a in tab))return null;const v=fn==='sin'?Math.sin(t*D):fn==='cos'?Math.cos(t*D):Math.tan(t*D),s=tab[a];return s==='0'||s==='no existe'?s:(v<0?'−':'')+s};
 let FC=null;
 const fig=figure(B,ctx,'Círculo unitario con el punto en el ángulo θ, y las ondas de seno y coseno',w=>w<520?w*1.45:w*.52,(W,H)=>{const side=W>=520,cw=side?W*.5:W,ch=side?H:H*.62,R=Math.min(cw,ch)/2-48,cx=cw/2,cy=ch/2,t=S.t*D,x=Math.cos(t),y=Math.sin(t),px=cx+R*x,py=cy-R*y;
  FC={X:lin(-1,1,cx-R,cx+R),Y:lin(-1,1,cy+R,cy-R)};
  let g=ln(cx-R-16,cy,cx+R+16,cy,'ax')+ln(cx,cy-R-16,cx,cy+R+16,'ax')+ci(cx,cy,R,'sd')+tx(cx+R+20,cy-6,'0°')+tx(cx,cy-R-18,'90°','','middle')+tx(cx-R-18,cy+4,'180°','','end')+tx(cx,cy+R+27,'270°','','middle');
  const tn=Math.tan(t);if(Math.abs(tn)<=1.6)g+=ln(cx+R,cy,cx+R,cy-R*tn,'s3 w3')+ln(cx,cy,cx+R,cy-R*tn,'sd dash thin');
  const ar=Math.min(26,R*.3);g+=`<path class="s3 thin" d="M${r1(cx+ar)} ${r1(cy)}A${ar} ${ar} 0 ${S.t>180?1:0} 0 ${r1(cx+ar*x)} ${r1(cy-ar*y)}"/>`;
  g+=ln(cx,cy,px,cy,'s1 w4')+ln(px,cy,px,py,'s2 w4')+ln(cx,cy,px,py,'s0')+tx(cx+R*x/2,cy+(y>=0?17:-8),'cos','t1 halo','middle')+tx(px+(x>=0?7:-7),cy-R*y/2+4,'sin','t2 halo',x>=0?'start':'end');
  const F=side?frame(W,H,0,360,-1.25,1.25,[W*.5+34,26,12,30]):frame(W,H,0,360,-1.25,1.25,[34,H*.66,12,26]);
  g+=axes(F,{xt:[0,90,180,270,360],yt:[-1,0,1],fx:v=>v+'°',fy:v=>String(v).replace('-','−')})+pa(curve(a=>Math.cos(a*D),F,0,360),'s1')+pa(curve(a=>Math.sin(a*D),F,0,360),'s2')+ln(F.X(S.t),F.t,F.X(S.t),F.b,'sd dash thin')+ci(F.X(S.t),F.Y(x),4.5,'f1')+ci(F.X(S.t),F.Y(y),4.5,'f2');
  hd.place();return g},{max:560});
 const hd=handle(fig,'Punto sobre el círculo',{c:'f0',r:9,F:()=>FC,get:()=>[Math.cos(S.t*D),Math.sin(S.t*D)],set(x,y){S.t=(Math.round(Math.atan2(y,x)/D)+360)%360;st0.set(S.t);go()}});hd.el.setAttribute('tabindex','-1');hd.el.setAttribute('aria-hidden','true');
 const st=stats(B,['Ángulo','En radianes','cos θ','sin θ','tan θ']),nt=note(B);
 function go(){const t=S.t,g=gcd(t,180),n=t/g,d=180/g,rad=t===0?'0':(n===1?'':n)+'π'+(d===1?'':'/'+d),v=(fn,val)=>{const e=exact(t,fn);return e==='no existe'?e:num(val,4)+(e&&e!=='0'?' = '+e:'')};
  st(t+'°',rad+(t?' ≈ '+num(t*D,3):''),v('cos',Math.cos(t*D)),v('sin',Math.sin(t*D)),v('tan',Math.tan(t*D)));
  const q=t%90===0?null:Math.floor(t/90),QN=['I','II','III','IV'],SG=['seno y coseno positivos','seno positivo, coseno negativo','seno y coseno negativos','seno negativo, coseno positivo'];
  nt(q==null?`El punto está sobre un eje: (${num(Math.cos(t*D),0)}, ${num(Math.sin(t*D),0)}). ${t%180===90?'El coseno es 0, así que tan θ = sin θ / cos θ no existe.':'El seno es 0 y la tangente también.'}`
   :`El punto es (cos θ, sin θ) = (${num(Math.cos(t*D),3)}, ${num(Math.sin(t*D),3)}). Cuadrante ${QN[q]}: ${SG[q]}. Ángulo de referencia: ${ref(t)}°, así que los valores son los de ${ref(t)}° con esos signos. La tangente es el tramo morado sobre la recta x = 1${Math.abs(Math.tan(t*D))>1.6?' (ahora se sale del dibujo)':''}.`);fig.paint()}
 go()});

// ═════════════ ECONOMÍA ═════════════
const money=x=>(x<0?'−$':'$')+num(Math.abs(x),Math.abs(x)<100&&Math.abs(x)%1>.004?2:0);
const legend=(x,y,items,a='end')=>items.map((it,i)=>tx(x,y+i*17,it[0],it[1]+' halo',a)).join('');

// e2 · Elasticidad e ingreso
const labElast=lab('Elasticidad e ingreso total','Recorre una demanda recta y mira cómo cambia la elasticidad en cada punto y qué le hace al ingreso.',
['Una demanda en línea recta tiene la misma pendiente en todos sus puntos. ¿Tiene también la misma elasticidad?',['Sí: pendiente constante, elasticidad constante','No: es alta donde el precio es alto y baja donde es bajo','No: es alta donde se vende mucho'],1,
 'La elasticidad compara cambios porcentuales: ε = (ΔQ/ΔP)·(P/Q). La pendiente es fija, pero P/Q no. Arriba (P alto, Q chico) un peso de aumento es poco en porcentaje y espanta un porcentaje grande de ventas: demanda elástica. Abajo pasa lo contrario. En el punto medio |ε| = 1 y el ingreso es máximo.'],
(B,ctx)=>{const S={p:70},c=ctl(B);slider(c,'Precio',2,98,1,S.p,v=>'$'+v,v=>{S.p=v;go()});
 const fig=figure(B,ctx,'Demanda con el rectángulo de ingreso y, debajo, el ingreso total según la cantidad',w=>w<520?w*1.3:w*.5,(W,H)=>{const side=W>=520,P=S.p,Q=100-P;
  const F=side?frame(W,H,0,105,0,108,[38,22,W*.5+8,40]):frame(W,H,0,105,0,108,[38,22,12,H*.47+26]),G=side?frame(W,H,0,105,0,2700,[W*.5+48,22,12,40]):frame(W,H,0,105,0,2700,[46,H*.53+22,12,40]);
  let g=axes(F,{xl:'cantidad',yl:'precio ($)',xt:[0,50,100],yt:[0,50,100]})+rc(F.X(0),F.Y(P),F.X(Q)-F.X(0),F.Y(0)-F.Y(P),'a1')+ln(F.X(0),F.Y(100),F.X(50),F.Y(50),'s4 w3')+ln(F.X(50),F.Y(50),F.X(100),F.Y(0),'s3 w3')
   +ln(F.X(0),F.Y(100),F.X(50),F.Y(0),'sd dash thin')+ci(F.X(50),F.Y(50),4,'f0')+ci(F.X(Q),F.Y(P),6,'f1')+tx(F.X(27),F.Y(80),'elástica','t4 halo')+tx(F.X(78),F.Y(30),'inelástica','t3 halo')+tx(F.X(53),F.Y(53),'|ε| = 1','t0 halo')+tx(F.X(26),F.Y(4),'MR','halo');
  g+=axes(G,{xl:'cantidad',yl:'ingreso total ($)',xt:[0,50,100],yt:[0,1000,2000],grid:1})+pa(curve(q=>q*(100-q),G,0,100),'s1 w3')+ln(G.X(Q),G.t,G.X(Q),G.b,'sd dash thin')+ci(G.X(Q),G.Y(P*Q),6,'f1');return g},{max:560});
 const st=stats(B,['Precio','Cantidad','Elasticidad |ε|','Ingreso P × Q','Ingreso marginal','Subir el precio 1% cambia el ingreso en']),nt=note(B);
 function go(){const P=S.p,Q=100-P,e=P/Q;st('$'+P,String(Q),num(e,2),usd(P*Q),money(100-2*Q),num(1-e,2).replace(/^(?=\d)/,'+')+'%');st.mark(5,e<1?'ok':e>1?'no':'');
  nt(Math.abs(e-1)<.03?'Punto medio de la recta: |ε| = 1. Subir o bajar un poco el precio deja el ingreso igual. Aquí el ingreso es máximo y el ingreso marginal es 0.'
   :e>1?`Tramo elástico (|ε| = ${num(e,2)} &gt; 1): subir el precio 1% hace caer la cantidad ${num(e,2)}%. Pierdes más por ventas que lo que ganas por precio, y el ingreso baja. Para vender más dinero aquí hay que <b>bajar</b> el precio.`
   :`Tramo inelástico (|ε| = ${num(e,2)} &lt; 1): subir el precio 1% hace caer la cantidad solo ${num(e,2)}%. Ganas más por precio que lo que pierdes por ventas, y el ingreso sube. Ninguna empresa con poder de mercado se queda en este tramo: siempre le conviene subir el precio.`);fig.paint()}
 go()});

// e3 · Impuesto, incidencia y pérdida de eficiencia
const labTax=lab('Un impuesto en oferta y demanda','Sube el impuesto y cambia las pendientes: mira quién lo paga de verdad y cuánto valor se destruye.',
['Un impuesto de $10 por unidad causa cierta pérdida de eficiencia (deadweight loss). Si lo subes a $20, ¿qué pasa con esa pérdida?',['Se duplica','Sube menos del doble, porque se vende menos','Se cuadruplica'],2,
 'La pérdida es un triángulo: su altura es el impuesto y su base es la cantidad que se deja de vender, que también crece en proporción al impuesto. Doble altura y doble base: cuatro veces el área. Por eso muchos impuestos chicos destruyen menos que uno grande, y por eso la recaudación primero sube y después baja.'],
(B,ctx)=>{const A=100,C=10,S={t:10,b:1,d:1},c=ctl(B),tag=v=>num(v,1)+(v<=.6?' (elástica)':v>=1.8?' (inelástica)':'');
 slider(c,'Impuesto por unidad',0,60,1,S.t,v=>'$'+v,v=>{S.t=v;go()});slider(c,'Pendiente de la demanda',.3,3,.1,S.b,tag,v=>{S.b=v;go()});slider(c,'Pendiente de la oferta',.3,3,.1,S.d,tag,v=>{S.d=v;go()});
 const calc=()=>{const{t,b,d}=S,Q0=(A-C)/(b+d),P0=A-b*Q0,Q=Math.max(0,(A-C-t)/(b+d)),Pc=A-b*Q,Pp=C+d*Q;return{Q0,P0,Q,Pc,Pp,rev:t*Q,dwl:.5*t*(Q0-Q)}};
 const fig=figure(B,ctx,'Oferta y demanda con el impuesto: excedentes, recaudación y pérdida de eficiencia',.74,(W,H)=>{const F=frame(W,H,0,155,0,108,[38,22,12,40]),m=calc(),X=F.X,Y=F.Y;
  return axes(F,{xl:'cantidad',yl:'precio ($)',xt:[0,50,100,150],yt:[0,25,50,75,100]})+clip(F,pg([[X(0),Y(A)],[X(0),Y(m.Pc)],[X(m.Q),Y(m.Pc)]],'a1')+pg([[X(0),Y(C)],[X(0),Y(m.Pp)],[X(m.Q),Y(m.Pp)]],'a2')+rc(X(0),Y(m.Pc),X(m.Q)-X(0),Y(m.Pp)-Y(m.Pc),'a4')+pg([[X(m.Q),Y(m.Pc)],[X(m.Q),Y(m.Pp)],[X(m.Q0),Y(m.P0)]],'a5')
   +ln(X(0),Y(A),X(A/S.b),Y(0),'s1 w3')+ln(X(0),Y(C),X(160),Y(C+S.d*160),'s2 w3')+ln(X(m.Q),Y(0),X(m.Q),Y(m.Pc),'sd dash thin')+ln(X(m.Q0),Y(0),X(m.Q0),Y(m.P0),'sd dot thin')+ci(X(m.Q0),Y(m.P0),4,'f0')+ci(X(m.Q),Y(m.Pc),4.5,'f1')+ci(X(m.Q),Y(m.Pp),4.5,'f2'))+tx(X(A/S.b)-4,Y(0)-8,'D','t1 halo','end')+tx(F.r-4,clamp(Y(C+S.d*152)+18,F.t+14,F.b-6),'S','t2 halo','end')});
 key(B,[['Excedente del consumidor',1,1],['Recaudación',4,1],['Excedente del productor',2,1],['Pérdida de eficiencia',5,1]]);
 const st=stats(B,['Cantidad vendida','Paga el comprador','Recibe el vendedor','Recaudación','Pérdida de eficiencia','Parte del impuesto que carga el comprador']),nt=note(B);
 function go(){const m=calc(),sh=S.b/(S.b+S.d);st(num(m.Q,1)+' (antes '+num(m.Q0,1)+')',money(m.Pc),money(m.Pp),usd(m.rev),usd(m.dwl),pct(sh));
  nt(S.t===0?'Sin impuesto el mercado vende todas las unidades que valen más para el comprador de lo que le cuestan al vendedor. No hay pérdida. Sube el impuesto.'
   :`El comprador paga ${money(m.Pc-m.P0)} más que antes y el vendedor recibe ${money(m.P0-m.Pp)} menos; juntos suman los $${S.t} del impuesto. ${Math.abs(sh-.5)<.03?'Con pendientes iguales se lo reparten a medias.':sh>.5?'Carga más el comprador porque su curva es la más inclinada: es el lado menos sensible al precio y el que menos puede escapar.':'Carga más el vendedor porque su curva es la más inclinada: es el lado que menos puede ajustar la cantidad.'} Da igual a quién le cobre el gobierno. La pérdida es ½ · ${S.t} · ${num(m.Q0-m.Q,1)} = ${usd(m.dwl)}, y la recaudación es máxima con un impuesto de $45; pasado ese punto, cobrar más recauda menos.`);fig.paint()}
 go()});

// e4, e5 · Curvas de costo y la decisión de producir
const labCost=lab('Curvas de costo y cuánto producir','Una empresa que toma el precio como dado. Mueve el precio y el costo fijo y mira qué cambia y qué no.',
['Te suben el alquiler del local, un costo fijo. A corto plazo, mientras sigas abierto, ¿cambias cuántas unidades produces?',['Sí, más: para repartir el alquiler entre más unidades','No: el costo de producir una unidad más no cambió','Sí, menos: ahora ganas menos por unidad'],1,
 'La cantidad óptima sale de precio = costo marginal, y el costo marginal no incluye nada fijo. El alquiler baja la ganancia en la misma cantidad sin importar cuánto produzcas, así que la mejor cantidad es la misma. Lo que sí puede cambiar es la decisión de largo plazo: si la ganancia queda negativa, sales del mercado.'],
(B,ctx)=>{const S={F:200,P:36},c=ctl(B),MC=q=>30-6*q+.45*q*q,AVC=q=>30-3*q+.15*q*q,ATC=q=>AVC(q)+S.F/q;
 slider(c,'Precio de mercado',5,60,.5,S.P,v=>'$'+num(v,1),v=>{S.P=v;go()});slider(c,'Costo fijo',0,600,10,S.F,usd,v=>{S.F=v;go()});
 const calc=()=>{const qm=S.F>0?bisect(q=>.3*q*q-3*q-S.F/q,10,80):10,minATC=ATC(qm),open=S.P>=15,q=open?(6+Math.sqrt(36-1.8*(30-S.P)))/.9:0;return{qm,minATC,q,atc:q?ATC(q):NaN,profit:q?(S.P-ATC(q))*q:-S.F}};
 const fig=figure(B,ctx,'Costo marginal, costo medio total y costo variable medio, con la línea de precio',.72,(W,H)=>{const F=frame(W,H,0,27,0,72,[38,22,12,40]),m=calc(),X=F.X,Y=F.Y;
  let g=m.q?rc(X(0),Y(S.P),X(m.q)-X(0),Y(m.atc)-Y(S.P),m.profit>=0?'a2':'a5'):'';
  g+=pa(curve(AVC,F,.3,27),'s2')+pa(curve(ATC,F,.6,27,300),'s1 w3')+pa(curve(MC,F,0,27),'s4 w3')+ln(X(0),Y(S.P),X(27),Y(S.P),'s0 dash')+(m.q?ln(X(m.q),Y(0),X(m.q),Y(Math.max(S.P,m.atc)),'sd dash thin')+ci(X(m.q),Y(S.P),5,'f0')+ci(X(m.q),Y(m.atc),4,'f1'):'');
  return axes(F,{xl:'cantidad',yl:'$ por unidad',xt:[0,5,10,15,20,25],yt:[0,20,40,60]})+clip(F,g)+tx(X(.4),Y(S.P)-6,'precio','t0 halo')});
 key(B,[['Costo marginal (MC)',4],['Costo medio total (ATC)',1],['Costo variable medio (AVC)',2]]);
 const st=stats(B,['Produce','Costo medio ahí','Ganancia','Precio para no perder (mín. ATC)','Precio de cierre (mín. AVC)']),nt=note(B);
 function go(){const m=calc();st(m.q?num(m.q,1)+' unidades':'0: cierra',m.q?money(m.atc):'—',usd(m.profit),money(m.minATC),'$15');st.mark(2,m.profit>=0?'ok':'no');
  nt((!m.q?`El precio no alcanza ni para cubrir el costo variable medio mínimo ($15). Cada unidad que produzcas pierde más que quedarte cerrado: cierras y pierdes solo el costo fijo, ${usd(S.F)}.`
   :m.profit>=0?`Produces donde precio = costo marginal: ${num(m.q,1)} unidades. El precio está sobre el costo medio, así que ganas ${money(S.P-m.atc)} por unidad (rectángulo verde).`
   :`Produces ${num(m.q,1)} unidades y pierdes ${usd(-m.profit)}, pero cerrar sería peor: perderías los ${usd(S.F)} fijos completos. El precio cubre el costo variable y algo del fijo, así que sigues abierto a corto plazo.`)
   +' Ahora mueve solo el costo fijo: la curva azul sube o baja, la naranja no se mueve y la cantidad tampoco. Fíjate también que MC cruza a ATC y a AVC justo en sus mínimos.');fig.paint()}
 go()});

// e6 · Monopolio frente a competencia
const labMono=lab('Monopolio frente a competencia','La misma demanda y los mismos costos con dos reglas distintas: precio = costo marginal o ingreso marginal = costo marginal.',
['Un monopolista no tiene competidores y puede poner el precio que quiera. ¿Dónde le conviene ponerlo?',['Lo más alto posible','Donde el ingreso marginal iguala al costo marginal','Donde la demanda cruza al costo marginal'],1,
 'Con el precio más alto no vende nada. Lo que maximiza la ganancia es la cantidad donde una unidad más agrega al ingreso lo mismo que al costo (MR = MC); el precio se lee en la demanda. Como para vender más tiene que bajarle el precio a todos, MR queda debajo del precio: produce menos que un mercado competitivo y cobra más.'],
(B,ctx)=>{const A=100,S={b:1,c:20,d:0},c=ctl(B);
 slider(c,'Pendiente de la demanda',.5,2,.1,S.b,v=>num(v,1),v=>{S.b=v;go()});slider(c,'Costo marginal de la primera unidad',5,60,1,S.c,v=>'$'+v,v=>{S.c=v;go()});slider(c,'Cuánto sube el costo marginal por unidad',0,1,.05,S.d,v=>num(v,2),v=>{S.d=v;go()});
 const calc=()=>{const{b,c:k,d}=S,Qc=(A-k)/(b+d),Pc=A-b*Qc,Qm=(A-k)/(2*b+d),Pm=A-b*Qm,MCm=k+d*Qm;return{Qc,Pc,Qm,Pm,MCm,profit:Pm*Qm-(k*Qm+d*Qm*Qm/2),dwl:.5*(Pm-MCm)*(Qc-Qm),e:Pm/(b*Qm)}};
 const fig=figure(B,ctx,'Demanda, ingreso marginal y costo marginal: punto de monopolio y punto competitivo',.74,(W,H)=>{const F=frame(W,H,0,200,0,108,[38,22,12,40]),m=calc(),X=F.X,Y=F.Y,k=S.c;
  return axes(F,{xl:'cantidad',yl:'precio ($)',xt:[0,50,100,150,200],yt:[0,25,50,75,100]})+clip(F,pg([[X(0),Y(A)],[X(0),Y(m.Pm)],[X(m.Qm),Y(m.Pm)]],'a1')+pg([[X(0),Y(m.Pm)],[X(m.Qm),Y(m.Pm)],[X(m.Qm),Y(m.MCm)],[X(0),Y(k)]],'a2')+pg([[X(m.Qm),Y(m.Pm)],[X(m.Qm),Y(m.MCm)],[X(m.Qc),Y(m.Pc)]],'a5')
   +ln(X(0),Y(A),X(A/S.b),Y(0),'s1 w3')+ln(X(0),Y(A),X(A/(2*S.b)),Y(0),'s3')+ln(X(0),Y(k),X(200),Y(k+S.d*200),'s4 w3')+ln(X(m.Qm),Y(0),X(m.Qm),Y(m.Pm),'sd dash thin')+ln(X(0),Y(m.Pm),X(m.Qm),Y(m.Pm),'sd dash thin')+ci(X(m.Qm),Y(m.MCm),4,'f3')+ci(X(m.Qm),Y(m.Pm),5.5,'f0')+ci(X(m.Qc),Y(m.Pc),5.5,'f2'))
   +tx(X(m.Qm)+8,Y(m.Pm)-7,'monopolio','t0 halo')+tx(X(m.Qc)+8,Y(m.Pc)-7,'competencia','t2 halo')});
 key(B,[['Demanda',1],['Ingreso marginal (MR)',3],['Costo marginal (MC)',4],['Excedente del consumidor',1,1],['Ganancia',2,1],['Pérdida de eficiencia',5,1]]);
 const st=stats(B,['Monopolio','Competencia','Margen (P − MC)/P','Elasticidad en ese punto','Ganancia sobre costos variables','Pérdida de eficiencia']),nt=note(B);
 function go(){const m=calc();st('Q = '+num(m.Qm,1)+', P = '+money(m.Pm),'Q = '+num(m.Qc,1)+', P = '+money(m.Pc),pct((m.Pm-m.MCm)/m.Pm),num(m.e,2),usd(m.profit),usd(m.dwl));
  nt(`El monopolio vende ${num(m.Qm,1)} y no ${num(m.Qc,1)}: deja sin hacer ${num(m.Qc-m.Qm,1)} unidades que alguien valora por encima de lo que cuestan (triángulo rojo). El margen cumple (P − MC)/P = 1/|ε|: ${pct((m.Pm-m.MCm)/m.Pm)} = 1/${num(m.e,2)}. Sube la pendiente de la demanda (compradores con menos alternativas) y el margen crece. Y mira la elasticidad: nunca baja de 1, porque en el tramo inelástico el ingreso marginal es negativo.`);fig.paint()}
 go()});

// a2 · Modelo de Solow
const labSolow=lab('Solow: por qué ahorrar más no da crecimiento eterno','Cambia la tasa de ahorro y deja pasar los años. Mira hacia dónde va el capital y qué le pasa al crecimiento.',
['Un país sube su tasa de ahorro de 20% a 30% y la mantiene para siempre. ¿Qué pasa con el crecimiento de su producción por trabajador?',['Queda más alto para siempre','Sube un tiempo y después se apaga, en un nivel de ingreso más alto','No cambia: ahorrar solo quita consumo'],1,
 'Más ahorro es más inversión y el capital por trabajador crece. Pero cada máquina adicional rinde menos que la anterior, mientras que reponer y equipar cuesta lo mismo por unidad. Llega un punto donde toda la inversión se va en mantener lo que ya hay: un nuevo estado estacionario, más rico, con crecimiento por trabajador otra vez en cero. El crecimiento sostenido tiene que venir de la tecnología.'],
(B,ctx)=>{const a=1/3,S={s:20,n:1,d:5},f=k=>k**a,ks=()=>((S.s/100)/((S.n+S.d)/100))**(1/(1-a));let k=ks(),hist=[f(k)];const c=ctl(B);
 slider(c,'Tasa de ahorro s',5,60,1,S.s,v=>v+'%',v=>{S.s=v;pl.ready();go()});slider(c,'Crecimiento de la población n',0,4,.5,S.n,v=>num(v,1)+'%',v=>{S.n=v;pl.ready();go()});slider(c,'Depreciación δ',2,10,.5,S.d,v=>num(v,1)+'%',v=>{S.d=v;pl.ready();go()});
 const pl=player(B,ctx,{ms:120,stepLabel:'Pasa un año',resetLabel:'Empezar en el estado estacionario',cap:400,step(){k+=S.s/100*f(k)-(S.n+S.d)/100*k;hist.push(f(k));if(hist.length>400)hist.shift();return Math.abs(k-ks())>.002*ks()},paint:go,reset(){k=ks();hist=[f(k)]}});
 const T=two(B);
 const f1=figure(T,ctx,'Inversión por trabajador y la inversión necesaria para mantener el capital',.8,(W,H)=>{const xm=Math.max(4,1.7*ks(),1.25*k),F=frame(W,H,0,xm,0,f(xm)*1.1,[34,22,12,40]),X=F.X,Y=F.Y,s=S.s/100,br=(S.n+S.d)/100,K=ks(),inv=s*f(k),need=br*k;
  return axes(F,{xl:'capital por trabajador k',yl:'por trabajador',fx:v=>String(+v.toFixed(1))})+clip(F,pa(curve(f,F,0,xm),'sd')+pa(curve(x=>s*f(x),F,0,xm),'s1 w3')+ln(X(0),Y(0),X(xm),Y(br*xm),'s4 w3')+ln(X(K),Y(0),X(K),Y(s*f(K)),'sd dash thin')+ln(X(k),Y(inv),X(k),Y(need),(inv>=need?'s2':'s5')+' w4')+ci(X(k),Y(inv),5,'f0'))
   +tx(X(K),F.b-6,'k*','t0 halo','middle')},{max:340});
 const f2=figure(T,ctx,'Producción por trabajador a lo largo de los años',.8,(W,H)=>{const n=Math.max(40,hist.length),lo=Math.min(...hist,f(ks())),hi=Math.max(...hist,f(ks())),pad=Math.max(.05,(hi-lo)*.25),F=frame(W,H,0,n,lo-pad,hi+pad,[40,22,12,40]);
  return axes(F,{xl:'años',yl:'producción por trabajador',fy:v=>num(v,2),grid:1})+ln(F.l,F.Y(f(ks())),F.r,F.Y(f(ks())),'s2 dash')+pa(hist.map((y,i)=>(i?'L':'M')+r1(F.X(i))+' '+r1(F.Y(y))).join(''),'s1 w3')+ci(F.X(hist.length-1),F.Y(hist[hist.length-1]),4.5,'f0')+tx(F.r-4,F.Y(f(ks()))-6,'y* nuevo','t2 halo','end')},{max:340});
 key(B,[['Producción y = k^⅓','d'],['Inversión s·y',1],['Lo necesario para mantener k: (n + δ)·k',4],['Nuevo estado estacionario',2]]);
 const st=stats(B,['Capital por trabajador k','Producción y','Consumo c','Estado estacionario k*','Crecimiento de y este año','Años transcurridos']),nt=note(B);
 function go(){const s=S.s/100,br=(S.n+S.d)/100,K=ks(),gk=(s*f(k)-br*k)/k,gy=(1+gk)**a-1,off=(k-K)/K;st(num(k,2),num(f(k),3),num((1-s)*f(k),3),num(K,2),num(gy*100,2)+'%',String(hist.length-1));
  nt((Math.abs(off)<.004?`Estado estacionario: la inversión (${num(s*f(k),3)}) apenas alcanza para reponer lo que se gasta y equipar a los trabajadores nuevos (${num(br*k,3)}). El capital por trabajador ya no cambia y el crecimiento por trabajador es 0.`
   :off<0?`La inversión (${num(s*f(k),3)}) supera lo necesario para mantener el capital (${num(br*k,3)}): k sube. Pulsa «Pasa un año» o «Reproducir» y mira cómo el crecimiento, ${num(gy*100,2)}% ahora, se va apagando al acercarse a k*.`
   :`La inversión (${num(s*f(k),3)}) no alcanza para mantener el capital (${num(br*k,3)}): k cae hacia un estado estacionario más pobre.`)
   +` En el largo plazo el consumo es (1 − s)·y*: ${num((1-s)*f(K),3)} con este ahorro. El máximo posible se alcanza con s = 33% (la regla de oro, s = α); ${S.s>34?'por encima de eso ahorras tanto que consumes menos para siempre.':S.s<32?'por debajo, ahorrar más sí sube el consumo futuro.':'estás ahí.'}`);f1.paint();f2.paint()}
 go()});

// a3 · Demanda y oferta agregada
const labADAS=lab('AD-AS: del corto al largo plazo','Dale un empujón a la demanda o a los costos y deja pasar el tiempo. Mira qué queda cuando los salarios se ajustan.',
['Una economía está produciendo justo su potencial. El gobierno aumenta la demanda agregada y la mantiene. Cuando salarios y precios terminan de ajustarse, ¿qué queda?',['Más producción y precios más altos, para siempre','Solo precios más altos: la producción vuelve al potencial','Más producción sin cambio en los precios'],1,
 'A corto plazo los salarios están fijados y más demanda sí saca más producción. Pero producir sobre el potencial tensa el mercado laboral: los salarios suben, producir cuesta más y la oferta de corto plazo se corre hacia arriba hasta que la producción vuelve al potencial. Del estímulo queda un nivel de precios más alto. El potencial depende de trabajo, capital y tecnología, no de la demanda.'],
(B,ctx)=>{const S={A:0,C:0};let Pe=100,yr=0;const c=ctl(B),eq=()=>{const g=(100+S.A-Pe-S.C)/2;return{g,Y:100+g,P:100+S.A-g}};
 slider(c,'Empujón a la demanda (gasto, impuestos, tasas)',-20,20,1,S.A,v=>(v>0?'+':v<0?'−':'')+Math.abs(v),v=>{S.A=v;pl.ready();go()});slider(c,'Choque de costos (petróleo, insumos)',-20,20,1,S.C,v=>(v>0?'+':v<0?'−':'')+Math.abs(v),v=>{S.C=v;pl.ready();go()});
 const pl=player(B,ctx,{ms:500,stepLabel:'Pasa un año',resetLabel:'Reiniciar todo',cap:60,step(){const m=eq();Pe+=.6*m.g;yr++;return Math.abs(eq().g)>.08},paint:go,reset(){Pe=100;yr=0;S.A=0;S.C=0;c.querySelectorAll('input').forEach(i=>{i.value=0;i.dispatchEvent(new Event('input'))})}});
 const fig=figure(B,ctx,'Demanda agregada, oferta agregada de corto plazo y de largo plazo',.78,(W,H)=>{const F=frame(W,H,68,132,62,138,[38,22,12,40]),X=F.X,Y=F.Y,m=eq(),k=Pe+S.C;
  return axes(F,{xl:'producción real Y',yl:'nivel de precios P',xt:[80,100,120],yt:[80,100,120]})+clip(F,ln(X(68),Y(132),X(132),Y(68),'sd dash thin')+ln(X(68),Y(68),X(132),Y(132),'sd dash thin')+ln(X(100),F.t,X(100),F.b,'s2 w3')
   +ln(X(68),Y(132+S.A),X(132),Y(68+S.A),'s1 w3')+ln(X(68),Y(k-32),X(132),Y(k+32),'s4 w3')+ln(X(m.Y),Y(m.P),X(m.Y),F.b,'sd dot thin')+ln(F.l,Y(m.P),X(m.Y),Y(m.P),'sd dot thin')+`<circle class="s0 fk" cx="${r1(X(100))}" cy="${r1(Y(100+S.A))}" r="5"/>`+ci(X(m.Y),Y(m.P),6,'f0'))
   +tx(X(100)+5,F.t+13,'LRAS','t2 halo')+tx(F.r-4,Y(70+S.A)-8,'AD','t1 halo','end')+tx(F.r-4,clamp(Y(k+30)+18,F.t+30,F.b-4),'SRAS','t4 halo','end')});
 const st=stats(B,['Producción Y','Brecha frente al potencial','Nivel de precios P','Precios que esperaban los salarios','Años transcurridos']),nt=note(B);
 function go(){const m=eq();st(num(m.Y,1),(m.g>0?'+':'')+num(m.g,1)+'%',num(m.P,1),num(Pe,1),String(yr));st.mark(1,Math.abs(m.g)<.1?'':m.g>0?'ok':'no');
  nt(Math.abs(m.g)<.1?(S.A===0&&S.C===0&&yr===0?'Equilibrio de largo plazo: la economía produce su potencial (100) con precios en 100. Mueve un control para sacarla de ahí y después deja pasar los años. El círculo hueco marca dónde terminará.'
    :`Largo plazo: la producción está otra vez en el potencial. ${S.A>0?'Del empujón a la demanda solo quedó un nivel de precios más alto.':S.A<0?'La caída de la demanda terminó en precios más bajos, no en menos producción.':'El choque de costos se absorbió con salarios más bajos y los precios volvieron a su nivel.'} Los salarios ya incorporaron el nuevo nivel de precios.`)
   :m.g>0?`Auge: la economía produce ${num(m.g,1)}% sobre su potencial. Con poco desempleo los salarios suben, producir cuesta más y SRAS se corre hacia arriba. Pulsa «Pasa un año».`
   :m.P>100+S.A+.5&&S.C>0?`Estanflación: el choque de costos baja la producción ${num(-m.g,1)}% <b>y</b> sube los precios a la vez. Si el banco central empuja la demanda para recuperar producción, sube todavía más los precios; si la frena para bajar precios, hunde más la producción. Sin intervención, el desempleo presiona los salarios a la baja y SRAS vuelve lentamente.`
   :`Recesión: la economía produce ${num(-m.g,1)}% bajo su potencial. Con desempleo alto los salarios ceden poco a poco y SRAS baja. Es un ajuste lento y doloroso; por eso se usa política fiscal o monetaria para mover AD en vez de esperar.`);fig.paint()}
 go()});

// ═════════════ PROGRAMACIÓN Y ESTRUCTURAS DE DATOS ═════════════
const table=host=>{const t=el('table',{class:'lab-tbl'});host.append(el('div',{class:'lab-scroll'},t));return t};

// c7, k5 · Visualizador de ordenamiento
const SORTS=[
 ['Burbuja',function*(a,c){const n=a.length;for(let i=0;i<n-1;i++){let sw=false;for(let j=0;j<n-1-i;j++){c.cmp++;yield[j,j+1,0,n-i,n];if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];c.wr+=2;sw=true;yield[j,j+1,1,n-i,n]}}if(!sw)break}yield[-1,-1,0,0,n]},
  'Invariante: tras cada pasada, el mayor de los que quedaban llegó a su sitio definitivo (zona verde). Solo compara vecinos: unas n²/2 comparaciones, salvo que una pasada no cambie nada y corte antes.'],
 ['Selección',function*(a,c){const n=a.length;for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){c.cmp++;yield[m,j,0,0,i];if(a[j]<a[m])m=j}if(m!==i){[a[i],a[m]]=[a[m],a[i]];c.wr+=2;yield[i,m,1,0,i+1]}}yield[-1,-1,0,0,n]},
  'Invariante: la zona verde contiene los menores, ya en su orden definitivo. Hace exactamente n(n − 1)/2 comparaciones con cualquier entrada, pero como mucho n − 1 intercambios.'],
 ['Inserción',function*(a,c){const n=a.length;for(let i=1;i<n;i++){let j=i;while(j>0){c.cmp++;yield[j-1,j,0,0,i];if(a[j-1]<=a[j])break;[a[j-1],a[j]]=[a[j],a[j-1]];c.wr+=2;yield[j-1,j,1,0,i];j--}}yield[-1,-1,0,0,n]},
  'Invariante: la zona verde está ordenada entre sí (aún no es definitiva) y cada elemento nuevo retrocede hasta su lugar. Con una lista casi ordenada casi no trabaja: es el mejor para listas chicas o casi en orden.'],
 ['Merge sort',function*(a,c){const t=[];function*go(lo,hi){if(hi-lo<2)return;const mid=(lo+hi)>>1;yield*go(lo,mid);yield*go(mid,hi);for(let k=lo;k<hi;k++)t[k]=a[k];let i=lo,j=mid;for(let k=lo;k<hi;k++){let left;if(i<mid&&j<hi){c.cmp++;left=t[i]<=t[j]}else left=i<mid;a[k]=left?t[i++]:t[j++];c.wr++;yield[k,-1,1,lo,hi]}}yield*go(0,a.length);yield[-1,-1,0,0,a.length]},
  'Parte la lista a la mitad, ordena cada mitad y las mezcla (la zona verde es el tramo que se está mezclando). Siempre unas n·log₂n comparaciones, con cualquier entrada. El precio es memoria extra para mezclar.'],
 ['Quicksort',function*(a,c){function*go(lo,hi){if(lo>=hi)return;const p=a[hi];let i=lo;for(let j=lo;j<hi;j++){c.cmp++;yield[j,hi,0,lo,hi+1];if(a[j]<p){if(i!==j){[a[i],a[j]]=[a[j],a[i]];c.wr+=2;yield[i,j,1,lo,hi+1]}i++}}if(i!==hi){[a[i],a[hi]]=[a[hi],a[i]];c.wr+=2;yield[i,hi,1,lo,hi+1]}yield*go(lo,i-1);yield*go(i+1,hi)}yield*go(0,a.length-1);yield[-1,-1,0,0,a.length]},
  'Toma un pivote (aquí, el último del tramo), manda los menores a su izquierda y repite en cada lado. En promedio unas 1.4·n·log₂n comparaciones. Con este pivote, una lista ya ordenada o invertida es su peor caso: n²/2.']];
const sortInput=(n,kind,seed)=>{const r=rng(seed),a=Array.from({length:n},(_,i)=>i+1);if(kind===0)for(let i=n-1;i>0;i--){const j=r.int(0,i);[a[i],a[j]]=[a[j],a[i]]}else if(kind===1)for(let k=0;k<Math.max(1,n>>3);k++){const i=r.int(0,n-2);[a[i],a[i+1]]=[a[i+1],a[i]]}else a.reverse();return a};
const sortCount=(k,a0)=>{const a=a0.slice(),c={cmp:0,wr:0};for(const _ of SORTS[k][1](a,c));return c};
const sortLab=(algo0,ask)=>lab('Ordenar paso a paso','Cinco algoritmos sobre la misma lista. Cuenta comparaciones y mira qué zona ya está en orden.',ask,
(B,ctx)=>{const S={k:algo0,kind:0,n:24,seed:7};let a,c,gen,ev,a0;const cc=ctl(B);
 pick(cc,'Algoritmo',SORTS.map(s=>s[0]),S.k,i=>{S.k=i;reset();pl.ready();go()});seg(cc,'Lista inicial',['Al azar','Casi ordenada','Invertida'],0,i=>{S.kind=i;reset();pl.ready();go()});slider(cc,'Tamaño',8,64,4,S.n,v=>'n = '+v,v=>{S.n=v;reset();pl.ready();go()});
 function reset(){a0=sortInput(S.n,S.kind,S.seed);a=a0.slice();c={cmp:0,wr:0};gen=SORTS[S.k][1](a,c);ev=[-1,-1,0,0,0]}
 const pl=player(B,ctx,{ms:()=>S.n>40?12:S.n>20?35:110,cap:20000,step(){const r=gen.next();if(r.done)return false;ev=r.value;return ev[0]>=0||ev[4]<S.n||ev[3]>0},paint:go,reset});
 btn(pl.row,'Otra lista',()=>{S.seed++;reset();pl.ready();go()});
 const fig=figure(B,ctx,'Barras de la lista: en naranja las que se comparan, en rojo las que se movieron, en verde la zona en orden',.5,(W,H)=>{const n=a.length,bw=(W-12)/n,X=i=>6+i*bw;let g='';
  for(let i=0;i<n;i++){const h=(H-16)*a[i]/n,hot=i===ev[0]||i===ev[1];g+=rc(X(i)+(bw>4?.75:0),H-8-h,bw>4?bw-1.5:bw,h,hot?(ev[2]?'f5':'f4'):i>=ev[3]&&i<ev[4]?'f2':'f1')}return g},{min:150,max:300});
 const st=stats(B,['Comparaciones','Escrituras en la lista','Como referencia: n²/2','Como referencia: n·log₂n']),nt=note(B);
 const r2=row(B),tb=table(B);btn(r2,'Comparar los cinco con esta lista',()=>{tb.innerHTML='<tr><th>Algoritmo</th><th>Compara</th><th>Escribe</th></tr>'+SORTS.map((s,k)=>{const r=sortCount(k,a0);return`<tr><td>${s[0]}</td><td>${big(r.cmp)}</td><td>${big(r.wr)}</td></tr>`}).join('')});
 function go(){st(big(c.cmp),big(c.wr),big(S.n*S.n/2),big(S.n*Math.log2(S.n)));nt(SORTS[S.k][2]);tb.innerHTML='';fig.paint()}
 reset();go()});

// c7 · Búsqueda binaria
const labBinary=lab('Búsqueda binaria','Busca un número en una lista ordenada mirando siempre el del medio. Cada mirada descarta la mitad.',
['Una lista ordenada tiene 1,000,000 de nombres. ¿Cuántas comparaciones necesita la búsqueda binaria en el peor caso?',['500,000','1,000','20'],2,
 'Cada comparación deja la mitad: 1,000,000 → 500,000 → 250,000 → … → 1. Como 2²⁰ = 1,048,576, veinte divisiones bastan. Buscar uno por uno haría hasta un millón. Duplicar la lista solo agrega una comparación: eso significa O(log n). La condición es que la lista esté ordenada.'],
(B,ctx)=>{const r=rng(11),N=31,V=[];for(let i=0,x=1;i<N;i++){x+=r.int(1,5);V.push(x)}const S={t:V[22]};let lo,hi,mid,steps,found,last;const c=ctl(B);
 slider(c,'Número que buscas',1,V[N-1]+3,1,S.t,v=>v+(V.includes(v)?'':' (no está)'),v=>{S.t=v;reset();pl.ready();go()});
 function reset(){lo=0;hi=N-1;mid=-1;steps=0;found=false;last=''}
 const pl=player(B,ctx,{ms:800,step(){if(found||lo>hi)return false;mid=(lo+hi)>>1;steps++;const v=V[mid],was=hi-lo+1;if(v===S.t){found=true;last=`Miras el del medio: ${v}. Es el que buscabas, en la posición ${mid}.`;return false}
   if(v<S.t){lo=mid+1;last=`Miras el del medio: ${v}. Como ${S.t} &gt; ${v}, todo lo que está a su izquierda queda descartado sin mirarlo.`}else{hi=mid-1;last=`Miras el del medio: ${v}. Como ${S.t} &lt; ${v}, todo lo que está a su derecha queda descartado sin mirarlo.`}
   last+=` Quedaban ${was}; quedan ${Math.max(0,hi-lo+1)}.`;if(lo>hi)last+=` El rango quedó vacío: ${S.t} no está en la lista.`;return lo<=hi},paint:go,reset});
 const per=W=>Math.max(6,Math.min(N,Math.floor((W-8)/31)));
 const fig=figure(B,ctx,'La lista ordenada: el rango donde todavía puede estar, la casilla del medio y las descartadas',W=>Math.ceil(N/per(W))*42+10,(W,H)=>{const p=per(W),cw=(W-8)/p;let g='';
  V.forEach((v,i)=>{const x=4+(i%p)*cw,y=6+Math.floor(i/p)*42,live=i>=lo&&i<=hi,isMid=i===mid,cls=isMid?(found?'f2':'f4'):live?'a1':'fg';g+=rc(x+1.5,y,cw-3,34,cls,5)+(live&&!isMid?`<rect class="s1 thin" x="${r1(x+1.5)}" y="${y}" width="${r1(cw-3)}" height="34" rx="5"/>`:'')+tx(x+cw/2,y+22,v,isMid?'tk':live?'t0':'','middle')});return g},{min:52,max:400});
 const st=stats(B,['Buscas','Todavía puede estar en','Comparaciones','Uno por uno habrían sido','Máximo con 31 elementos']),nt=note(B);
 function go(){const idx=V.indexOf(S.t);st(String(S.t),found?'encontrado':Math.max(0,hi-lo+1)+' casillas',String(steps),String(idx>=0?idx+1:N),'5');
  nt(last||'Pulsa «Paso». La búsqueda mira la casilla del medio del rango vivo y compara. Con 31 elementos nunca necesita más de 5 miradas, porque 2⁵ = 32. Con 1,000 serían 10; con mil millones, 30.');fig.paint()}
 reset();go()});

// c6 · Árbol de recursión de Fibonacci
const labRecur=lab('El árbol de llamadas de fib(n)','Cada círculo es una llamada. Mira cuánto trabajo se repite y qué cambia cuando la función recuerda lo que ya calculó.',
['<code>fib(n)</code> devuelve <code>fib(n-1) + fib(n-2)</code>, con <code>fib(0) = 0</code> y <code>fib(1) = 1</code>. Sin guardar resultados, ¿cuántas llamadas hace en total <code>fib(30)</code>?',['Unas 60','Unas 900, más o menos 30²','Más de dos millones'],2,
 'Son 2,692,537. Cada llamada abre dos más, y el número de llamadas crece como 1.618ⁿ. Casi todo es trabajo repetido: fib(2) se calcula 514,229 veces. Con memoización cada valor se calcula una sola vez y fib(30) baja a 59 llamadas. Es el mismo algoritmo; lo que cambia es no repetir.'],
(B,ctx)=>{const S={n:5,memo:false};let root,calls,evs,t,leaves,depthMax;const c=ctl(B);
 slider(c,'n',1,8,1,S.n,v=>'fib('+v+')',v=>{S.n=v;build();pl.ready();go()});check(c,'Recordar resultados (memoización)',false,v=>{S.memo=v;build();pl.ready();go()});
 function build(){calls=0;evs=[];leaves=0;depthMax=0;const memo={};
  const mk=(n,d)=>{const nd={n,d,kids:[],id:calls++};depthMax=Math.max(depthMax,d);evs.push([0,nd]);nd.t0=evs.length;
   if(n<2)nd.v=n;else if(S.memo&&n in memo){nd.v=memo[n];nd.hit=1}else{nd.kids=[mk(n-1,d+1),mk(n-2,d+1)];nd.v=nd.kids[0].v+nd.kids[1].v;if(S.memo)memo[n]=nd.v}
   if(!nd.kids.length)nd.x=leaves++;else nd.x=(nd.kids[0].x+nd.kids[1].x)/2;evs.push([1,nd]);nd.t1=evs.length;return nd};root=mk(S.n,0);t=evs.length}
 const pl=player(B,ctx,{ms:320,cap:400,resetLabel:'Desde la primera llamada',step(){if(t>=evs.length)t=0;t++;return t<evs.length},paint:go,reset(){t=1}});
 const fig=figure(B,ctx,'Árbol de llamadas recursivas de fib',W=>(depthMax+1)*46+24,(W,H)=>{const sp=(W-24)/Math.max(1,leaves),R=clamp(sp/2-1,4.5,14),X=x=>12+sp*(x+.5),Y=d=>26+d*46,col=n=>'f'+(n%5+1);let e='',g='';
  const walk=nd=>{if(nd.t0>t)return;const act=nd.t1>t;for(const k of nd.kids)if(k.t0<=t){e+=ln(X(nd.x),Y(nd.d),X(k.x),Y(k.d),k.t1>t?'s0':'sd thin');walk(k)}
   g+=(nd.hit?rc(X(nd.x)-R,Y(nd.d)-R,2*R,2*R,col(nd.n),3):ci(X(nd.x),Y(nd.d),R,col(nd.n)))+(act?`<circle class="s0 w3" cx="${r1(X(nd.x))}" cy="${r1(Y(nd.d))}" r="${R+2.5}"/>`:'')+(R>=8.5?tx(X(nd.x),Y(nd.d)+4.5,nd.n,'tk','middle'):'')+(!act&&R>=7?tx(X(nd.x),Y(nd.d)+R+13,nd.v,'t0 halo','middle'):'')};walk(root);return e+g},{min:70,max:460});
 small(B,'Dentro de cada círculo: el argumento. Debajo: lo que devolvió. Borde blanco: llamadas que siguen abiertas en la pila. Cuadrado: respuesta que ya estaba guardada.');
 const st=stats(B,['Llamadas','Pila más profunda','Resultado','fib(30) haría']),nt=note(B);
 function go(){const done=evs.slice(0,t).filter(e=>e[0]===0).length,cnt={};evs.forEach(e=>{if(e[0]===0)cnt[e[1].n]=(cnt[e[1].n]||0)+1});
  st(done+' de '+calls,(depthMax+1)+' marcos',t>=evs.length?'fib('+S.n+') = '+root.v:'calculando…',S.memo?'59 llamadas':'2,692,537 llamadas');
  nt(S.memo?`Con memoria, cada valor se calcula una sola vez y las demás llamadas contestan al instante (cuadrados). Son 2n − 1 = ${calls} llamadas: crecimiento lineal en vez de exponencial. La pila sigue llegando a profundidad n.`
   :S.n<3?'Con n tan chico casi no hay repetición. Sube n y mira cómo se multiplica el árbol.':`Sin memoria, fib(${S.n}) hace ${calls} llamadas. El mismo subproblema aparece una y otra vez: fib(2) se calcula ${cnt[2]||0} veces y fib(1), ${cnt[1]||0}. Subir n en 1 multiplica el árbol por 1.618, más o menos. Activa la memoización y compara.`);fig.paint()}
 build();go()});

// k1, k2, k3 · Memoria paso a paso en C
const MEM={top:M=>M.fr.filter(f=>!f.dead).pop(),
 call(M,name){M.fr=M.fr.filter(f=>!f.dead);M.fr.push({name,vars:[]})},ret(M){MEM.top(M).dead=1},
 let(M,n,v,p){M.sp-=p?8:4;MEM.top(M).vars.push({n,a:M.sp,v,p:!!p})},arr(M,n,vals){M.sp-=4*vals.length;vals.forEach((v,i)=>MEM.top(M).vars.push({n:n+'['+i+']',a:M.sp+4*i,v}))},
 cell(M,a){for(const f of M.fr)for(const v of f.vars)if(v.a===a)return{...v,dead:f.dead,ref:v};for(const h of M.heap)if(h.a===a)return{...h,ref:h};return null},
 v(M,n){return MEM.top(M).vars.find(v=>v.n===n)},set(M,n,x){MEM.v(M,n).v=x},put(M,a,x){MEM.cell(M,a).ref.v=x},
 malloc(M){const a=M.hp;M.hp+=16;M.heap.push({a,v:'?',n:'bloque'});return a},free(M,a){MEM.cell(M,a).ref.dead=1}};
const hex=a=>'0x'+a.toString(16);
const PROG={
 valor:{n:'Paso por valor',code:['void swap(int a, int b) {','    int t = a;','    a = b;','    b = t;','}','int main(void) {','    int x = 3, y = 7;','    swap(x, y);','    printf("%d %d\\n", x, y);','}'],steps:[
  [6,M=>{MEM.call(M,'main');MEM.let(M,'x',3);MEM.let(M,'y',7)},'main obtiene su marco en la pila (stack frame) con espacio para x e y. Cada variable vive en una dirección.'],
  [7,M=>{MEM.call(M,'swap');MEM.let(M,'a',3);MEM.let(M,'b',7)},'Llamar a swap crea un marco nuevo. a y b son variables distintas, con direcciones propias, que reciben <b>copias</b> de los valores 3 y 7.'],
  [1,M=>MEM.let(M,'t',3),'t guarda el valor de a.'],[2,M=>MEM.set(M,'a',7),'a pasa a valer 7. Mira x: sigue en 3, porque a es otra casilla.'],[3,M=>MEM.set(M,'b',3),'b pasa a valer 3. Dentro de swap el intercambio funcionó.'],
  [4,M=>MEM.ret(M),'swap termina y su marco se libera, con a, b y t adentro. Nadie tocó el marco de main.'],[8,M=>{M.out='3 7'},'Imprime 3 7: x e y no cambiaron. En C todo argumento se pasa por valor; para modificar algo del que llama hay que pasarle su dirección.']]},
 puntero:{n:'Paso de direcciones',code:['void swap(int *a, int *b) {','    int t = *a;','    *a = *b;','    *b = t;','}','int main(void) {','    int x = 3, y = 7;','    swap(&x, &y);','    printf("%d %d\\n", x, y);','}'],steps:[
  [6,M=>{MEM.call(M,'main');MEM.let(M,'x',3);MEM.let(M,'y',7)},'main reserva x e y. Fíjate en sus direcciones: las vas a ver viajar.'],
  [7,M=>{const x=MEM.v(M,'x').a,y=MEM.v(M,'y').a;MEM.call(M,'swap');MEM.let(M,'a',x,1);MEM.let(M,'b',y,1)},'&x es «la dirección de x». a y b siguen siendo copias, pero lo copiado ahora son direcciones: a apunta a x y b apunta a y.'],
  [1,M=>MEM.let(M,'t',3),'*a significa «lo que hay en la dirección guardada en a». Ahí está x, que vale 3. t = 3.'],
  [2,M=>MEM.put(M,MEM.v(M,'a').v,7),'*a = *b escribe en la casilla a la que apunta a. Esa casilla es x, en el marco de main: x pasa a valer 7.'],
  [3,M=>MEM.put(M,MEM.v(M,'b').v,3),'*b = t escribe 3 en la casilla a la que apunta b, que es y.'],[4,M=>MEM.ret(M),'swap termina. Sus punteros desaparecen, pero lo que escribieron a través de ellos se queda.'],
  [8,M=>{M.out='7 3'},'Imprime 7 3. Un puntero es una variable cuyo valor es una dirección; con * llegas a lo que hay ahí. Por eso scanf necesita &n.']]},
 arreglo:{n:'Puntero y arreglo',code:['int main(void) {','    int v[3] = {10, 20, 30};','    int *p = v;','    p++;','    *p = 99;','    printf("%d %d\\n", v[1], *(p + 1));','}'],steps:[
  [1,M=>{MEM.call(M,'main');MEM.arr(M,'v',[10,20,30])},'Un arreglo son casillas contiguas. Como cada int ocupa 4 bytes, las direcciones van de 4 en 4.'],
  [2,M=>MEM.let(M,'p',MEM.v(M,'v[0]').a,1),'En casi cualquier expresión, el nombre v se convierte en la dirección de su primer elemento. p apunta a v[0].'],
  [3,M=>{MEM.v(M,'p').v+=4},'p++ no le suma 1 a la dirección: le suma sizeof(int) = 4 bytes, para caer justo en el siguiente int. Ahora p apunta a v[1].'],
  [4,M=>MEM.put(M,MEM.v(M,'p').v,99),'*p = 99 escribe donde apunta p: v[1] pasa de 20 a 99.'],
  [5,M=>{M.out='99 30'},'*(p + 1) es el int que sigue al que apunta p, o sea v[2] = 30. De hecho v[i] se define como *(v + i). C no revisa los límites: p + 5 también compila, y leerlo es comportamiento indefinido.']]},
 local:{n:'Dirección de una local',code:['int *crear(void) {','    int n = 5;','    return &n;','}','int main(void) {','    int *p = crear();','    printf("%d\\n", *p);','}'],steps:[
  [5,M=>{MEM.call(M,'main');MEM.let(M,'p','?',1)},'main reserva p, todavía sin valor, y llama a crear.'],[1,M=>{MEM.call(M,'crear');MEM.let(M,'n',5)},'crear obtiene su marco. n vive ahí, y solo mientras crear esté corriendo.'],
  [2,M=>{const a=MEM.v(M,'n').a;MEM.ret(M);MEM.set(M,'p',a)},'crear devuelve la dirección de n y termina. Su marco se libera, pero p se queda con esa dirección: apunta a memoria que ya no es de nadie (dangling pointer).'],
  [6,M=>{M.out='comportamiento indefinido'},'Leer *p es comportamiento indefinido. A veces imprime 5 porque nadie pisó esa memoria todavía; la siguiente llamada a cualquier función la reutiliza. Si un dato debe sobrevivir a la función, va en el heap con malloc o lo recibe quien llama.']]},
 heap:{n:'malloc y free',code:['int main(void) {','    int *p = malloc(sizeof(int));','    *p = 42;','    int *q = p;','    free(p);','    p = NULL;','    printf("%d\\n", *q);','}'],steps:[
  [1,M=>{MEM.call(M,'main');MEM.let(M,'p',MEM.malloc(M),1)},'malloc pide 4 bytes en el heap y devuelve su dirección. El puntero p vive en la pila; el bloque, en el heap. El contenido es basura hasta que escribas.'],
  [2,M=>MEM.put(M,MEM.v(M,'p').v,42),'*p = 42 escribe en el bloque del heap.'],[3,M=>MEM.let(M,'q',MEM.v(M,'p').v,1),'Copiar un puntero copia la dirección, no el bloque. Ahora hay dos flechas al mismo bloque.'],
  [4,M=>MEM.free(M,MEM.v(M,'p').v),'free devuelve el bloque al sistema. p y q conservan la dirección vieja: los dos quedan colgando.'],[5,M=>MEM.set(M,'p',0),'Poner p en NULL protege a p: usarlo ahora falla de inmediato y de forma visible. Pero q sigue apuntando a memoria liberada.'],
  [6,M=>{M.out='comportamiento indefinido'},'Leer *q después del free es un error de uso tras liberar (use after free). Puede imprimir 42, basura o tumbar el programa, y el compilador no avisa. Herramientas como valgrind o -fsanitize=address lo detectan.']]},
 fuga:{n:'Fuga de memoria',code:['int main(void) {','    int *p = malloc(sizeof(int));','    *p = 1;','    p = malloc(sizeof(int));','    *p = 2;','    free(p);','}'],steps:[
  [1,M=>{MEM.call(M,'main');MEM.let(M,'p',MEM.malloc(M),1)},'Primer bloque en el heap; p guarda su dirección.'],[2,M=>MEM.put(M,MEM.v(M,'p').v,1),'Se escribe 1 en el primer bloque.'],
  [3,M=>MEM.set(M,'p',MEM.malloc(M)),'p ahora apunta a un segundo bloque. Nadie guarda ya la dirección del primero: no se puede usar ni liberar. Eso es una fuga de memoria (memory leak).'],
  [4,M=>MEM.put(M,MEM.v(M,'p').v,2),'Se escribe 2 en el segundo bloque.'],[5,M=>MEM.free(M,MEM.v(M,'p').v),'Se libera el segundo bloque. El primero sigue ocupado hasta que el programa termine. La regla: un free por cada malloc, antes de perder la última copia del puntero.']]}};
const memLab=(t,d,ask,keys)=>lab(t,d,ask,(B,ctx)=>{const PR=keys.map(k=>PROG[k]);let pi=0,si=0,M;
 const run=()=>{M={fr:[],heap:[],out:'',sp:0x7ffc,hp:0x4a10};for(let i=0;i<=si;i++)PR[pi].steps[i][1](M)};
 if(PR.length>1)seg(ctl(B),'Programa',PR.map(p=>p.n),0,i=>{pi=i;si=0;go()});
 const pre=el('pre',{class:'lab-code','aria-label':'Código en C'});B.append(pre);
 const r=row(B),bPrev=btn(r,'Atrás',()=>{si--;go()}),bNext=btn(r,'Siguiente línea',()=>{si++;go()},'go');btn(r,'Reiniciar',()=>{si=0;go()});
 const rows=()=>{let n=0;for(const f of M.fr)n+=f.vars.length+1;return n+(M.heap.length?M.heap.length+1:0)};
 const fig=figure(B,ctx,'Memoria del programa: marcos de la pila, bloques del heap y flechas de los punteros',()=>rows()*32+16,(W,H)=>{const x0=8,wa=64,wn=Math.min(74,(W-wa-70)*.42),wv=Math.min(110,W-wa-wn-64),xe=x0+wa+wn+wv;let y=10,g='',arrows=[];const pos={};
  const cellRow=(v,dead,lost)=>{pos[v.a]=y+14;const isP=v.p&&typeof v.v==='number',txt=v.v==='?'?'basura':isP?(v.v?hex(v.v):'NULL'):String(v.v);
   g+=rc(x0+wa,y,wn+wv,28,dead?'fg':'a0',4)+`<rect class="${dead?'sd':lost?'s5':'s0'} thin" x="${x0+wa}" y="${y}" width="${r1(wn+wv)}" height="28" rx="4"/>`+ln(x0+wa+wn,y,x0+wa+wn,y+28,'sd thin')
    +tx(x0+wa-6,y+18,hex(v.a),'','end')+tx(x0+wa+7,y+18,v.n,dead?'':'t0')+tx(xe-7,y+18,dead?(v.dead?'liberado':txt):lost?txt+' sin dueño':txt,dead?'':lost?'t5':isP?'t4':'t0 b','end');
   if(isP&&v.v&&!dead)arrows.push([y+14,v.v]);y+=32};
  for(const f of M.fr){g+=tx(x0,y+20,f.dead?'marco de '+f.name+'() liberado':'marco de '+f.name+'()',f.dead?'t5':'t1 b');y+=32;for(const v of f.vars)cellRow(v,f.dead)}
  if(M.heap.length){g+=tx(x0,y+20,'heap','t3 b');y+=32;const held=new Set();for(const f of M.fr)if(!f.dead)for(const v of f.vars)if(v.p)held.add(v.v);for(const h of M.heap)cellRow(h,h.dead,!h.dead&&!held.has(h.a))}
  arrows.forEach(([y1,a],i)=>{const y2=pos[a];if(y2==null)return;const tg=MEM.cell(M,a),bad=tg&&tg.dead,k=Math.min(W-xe-8,22+12*i+Math.abs(y2-y1)*.12),c=bad?'s5':'s4';
   g+=`<path class="${c}" d="M${xe} ${y1}C${r1(xe+k)} ${y1} ${r1(xe+k)} ${y2} ${xe+7} ${y2}"/>`+pg([[xe+1,y2],[xe+9,y2-5],[xe+9,y2+5]],bad?'f5':'f4')});return g},{min:60,max:900});
 const out=small(B,''),nt=note(B);
 function go(){const P=PR[pi];si=clamp(si,0,P.steps.length-1);run();const cur=P.steps[si][0];pre.replaceChildren(...P.code.map((l,i)=>el('span',{class:i===cur?'on':'',text:l||' '})));
  bPrev.disabled=si===0;bNext.disabled=si===P.steps.length-1;out.innerHTML='Paso '+(si+1)+' de '+P.steps.length+'. Salida del programa: '+(M.out?'<b>'+M.out+'</b>':'todavía nada');nt(P.steps[si][2]);fig.paint()}
 go()});

// k4 · Lista enlazada
const labList=lab('Lista enlazada: mover punteros','Inserta, borra e invierte una lista. Cada operación cuenta cuántos punteros tuvo que seguir.',
['Tienes solo el puntero <code>head</code> de una lista enlazada con un millón de nodos. ¿Qué cuesta insertar un nodo al inicio y qué cuesta insertarlo al final?',['Las dos un paso: solo cambias un puntero','Inicio: un paso. Final: recorrer el millón','Las dos un millón: hay que correr los nodos'],1,
 'Al inicio enlazas el nodo nuevo con el primero y mueves head: O(1), no importa el largo. Para llegar al final hay que seguir next un millón de veces: O(n). Nada se «corre», a diferencia de un arreglo. Si además guardas un puntero al último (tail), insertar al final también es O(1); borrar el último no, porque necesitas el anterior.'],
(B,ctx)=>{let nodes={},head=null,order=[],seq=0,rev=null,cost=0,msg='',lastNew=null;const r=rng(5),MAX=8;
 const add=v=>{const id=++seq;nodes[id]={id,v,next:null,a:0x4a00+16*r.int(1,200)};return id},walk=()=>{const o=[];for(let p=head;p!=null;p=nodes[p].next)o.push(p);return o};
 [12,7,31].forEach(v=>{const id=add(v);if(head==null)head=id;else nodes[walk().pop()].next=id});order=walk();
 const r1_=row(B),fv=()=>r.int(1,99);
 const bs=[btn(r1_,'Insertar al inicio',()=>{const id=add(fv());nodes[id].next=head;head=id;cost=1;lastNew=id;msg=`Nodo nuevo → su next apunta al antiguo primero → head apunta al nuevo. <b>1 paso</b>, tenga la lista 3 nodos o un millón.`;order=walk();go()}),
  btn(r1_,'Insertar al final',()=>{const w=walk(),id=add(fv());if(w.length)nodes[w[w.length-1]].next=id;else head=id;cost=w.length;lastNew=id;msg=`Para llegar al último hubo que seguir next desde head: <b>${w.length} ${w.length===1?'paso':'pasos'}</b>. Con n nodos son n pasos: O(n).`;order=walk();go()}),
  btn(r1_,'Borrar el primero',()=>{if(head==null)return;const old=head;head=nodes[old].next;delete nodes[old];cost=1;lastNew=null;msg='head salta al segundo nodo y el primero se libera con free. <b>1 paso</b>. Si olvidas el free, es una fuga de memoria.';order=walk();go()}),
  btn(r1_,'Borrar el último',()=>{const w=walk();if(!w.length)return;const last=w.pop();if(w.length)nodes[w[w.length-1]].next=null;else head=null;delete nodes[last];cost=Math.max(1,w.length);lastNew=null;msg=`Hay que llegar al <b>penúltimo</b> para poner su next en NULL: ${Math.max(1,w.length)} ${w.length<2?'paso':'pasos'}. Los punteros solo van hacia adelante; ni un puntero tail te ahorra este recorrido.`;order=walk();go()})];
 const r2=row(B),bRev=btn(r2,'Invertir paso a paso',()=>{if(!rev){if(head==null)return;rev={prev:null,cur:head,n:0};order=walk();lastNew=null;msg='Tres punteros: <b>prev</b> (lo ya invertido, empieza en NULL), <b>cur</b> (el nodo que toca) y <b>next</b> (para no perder el resto). Pulsa otra vez para dar un paso.';return go()}
   const c=nodes[rev.cur],nx=c.next;c.next=rev.prev;rev.prev=rev.cur;rev.cur=nx;rev.n++;cost=rev.n;if(rev.cur==null){head=rev.prev;msg=`cur llegó a NULL: head = prev. Lista invertida en ${rev.n} pasos, una pasada y sin memoria extra. El dibujo no movió ningún nodo: solo cambiaron las flechas.`;rev=null}
   else msg=`Guardé next, giré la flecha de ${c.v} hacia prev y avancé los dos punteros. Lo que queda a la izquierda de cur ya apunta hacia atrás.`;go()},'go');
 B.append(el('pre',{class:'lab-code','aria-label':'Código para invertir la lista'},['while (cur != NULL) {','    next = cur->next;   // no perder el resto','    cur->next = prev;   // girar la flecha','    prev = cur;','    cur = next;','}','head = prev;'].map(l=>el('span',{text:l}))));
 const bw=52,gap=28,per=W=>Math.max(2,Math.floor((W-16+gap)/(bw+gap)));
 const fig=figure(B,ctx,'Nodos de la lista con sus punteros next',W=>Math.max(1,Math.ceil(order.length/per(W)))*86+12,(W,H)=>{const p=per(W),P=i=>[10+(i%p)*(bw+gap),30+Math.floor(i/p)*86];let g='';
  if(!order.length)return tx(W/2,H/2+4,'head = NULL (lista vacía)','t0','middle');
  order.forEach((id,i)=>{const nd=nodes[id],[x,y]=P(i),tags=[];if(id===head)tags.push('head');if(rev){if(id===rev.prev)tags.push('prev');if(id===rev.cur)tags.push('cur')}
   g+=rc(x,y,bw,30,id===lastNew?'a4':'a1',5)+`<rect class="${rev&&id===rev.cur?'s4':'s1'} thin" x="${x}" y="${y}" width="${bw}" height="30" rx="5"/>`+ln(x+34,y,x+34,y+30,'s1 thin')+tx(x+17,y+20,nd.v,'t0 b','middle')+ci(x+43,y+15,3,'f0')
    +tx(x+bw/2,y-7,tags.join(', '),tags.includes('cur')?'t4 b':'t2 b','middle')+tx(x+bw/2,y+46,hex(nd.a),'','middle');
   const j=order.indexOf(nd.next);if(nd.next==null)g+=tx(x+bw/2,y+62,'next: NULL','t5','middle');
   else if(j===i+1){const[x2,y2]=P(j);g+=y2===y?arrow(x+43,y+15,x2-2,y+15,'s0'):`<path class="s0" d="M${x+43} ${y+15}H${x+bw+10}V${y+58}H${x2-12}V${y2+15}H${x2-8}"/>`+arrow(x2-12,y2+15,x2-2,y2+15,'s0')}
   else if(j===i-1){const[x2,y2]=P(j);g+=y2===y?arrow(x+2,y+24,x2+bw+2,y+24,'s4'):`<path class="s4" d="M${x+2} ${y+24}H${x-12}V${y-22}H${x2+bw+12}V${y2+24}"/>`+arrow(x2+bw+12,y2+24,x2+bw+2,y2+24,'s4')}});
  if(rev&&rev.cur==null)g+='';return g},{min:60,max:520});
 const st=stats(B,['Nodos','Punteros seguidos en la última operación','head apunta a']),nt=note(B);
 function go(){const n=walk().length;bs[0].disabled=bs[1].disabled=n>=MAX||!!rev;bs[2].disabled=bs[3].disabled=!n||!!rev;bRev.disabled=!n;bRev.textContent=rev?'Siguiente paso de la inversión':'Invertir paso a paso';
  st(String(n),String(cost),head==null?'NULL':String(nodes[head].v));nt(msg||'Cada nodo guarda un valor y la dirección del siguiente. Los nodos están regados por el heap (mira las direcciones): el orden de la lista lo dan las flechas, no la posición en memoria. Por eso no existe lista[i] directo.');fig.paint()}
 go()});

// g1 · BST y AVL
const bstBuild=(keys,avl)=>{const log=[],h=n=>n?n.h:0,up=n=>{n.h=1+Math.max(h(n.l),h(n.r));return n},rotR=y=>{const x=y.l;y.l=x.r;x.r=y;up(y);return up(x)},rotL=x=>{const y=x.r;x.r=y.l;y.l=x;up(x);return up(y)};
 const ins=(n,k,lg)=>{if(!n)return{k,l:null,r:null,h:1};if(k<n.k)n.l=ins(n.l,k,lg);else if(k>n.k)n.r=ins(n.r,k,lg);else return n;up(n);if(!avl)return n;const b=h(n.l)-h(n.r);
  if(b>1){if(k>n.l.k){n.l=rotL(n.l);lg.push('Rotación doble en '+n.k+' (caso izquierda-derecha)')}else lg.push('Rotación a la derecha en '+n.k+' (caso izquierda-izquierda)');return rotR(n)}
  if(b<-1){if(k<n.r.k){n.r=rotR(n.r);lg.push('Rotación doble en '+n.k+' (caso derecha-izquierda)')}else lg.push('Rotación a la izquierda en '+n.k+' (caso derecha-derecha)');return rotL(n)}return n};
 let root=null,last=[];for(const k of keys){last=[];root=ins(root,k,last);log.push(...last)}return{root,last,rots:log.length,h:h(root)}};
const labTree=lab('Árbol de búsqueda: con y sin balanceo','Inserta claves y mira la forma del árbol. Después activa AVL y repite el mismo orden.',
['Insertas 1, 2, 3, 4, 5, 6, 7, en ese orden, en un árbol binario de búsqueda sin balanceo. ¿Qué forma queda?',['Un árbol perfecto de 3 niveles','Una cadena de 7 niveles','Depende de la suerte'],1,
 'Cada clave es mayor que todas las anteriores, así que siempre baja por la derecha: el árbol degenera en una lista y buscar cuesta O(n). La forma de un BST depende del orden de inserción. Un AVL lo evita rotando cuando un nodo queda con una rama 2 niveles más alta que la otra: con las mismas 7 claves deja el árbol perfecto de altura 3.'],
(B,ctx)=>{let keys=[50,30,70,20,40],avl=false,T,newest=null;const r=rng(3),c=ctl(B),MAX=15;
 const f=field(c,'Clave (1 a 99)',60,1,99),insert=k=>{if(keys.includes(k)||keys.length>=MAX)return;keys.push(k);newest=k;go()};f.inp.addEventListener('keydown',e=>{if(e.key==='Enter')insert(f.v)});
 check(c,'Balancear como AVL',false,v=>{avl=v;go()});const rw=row(B);
 btn(rw,'Insertar',()=>insert(f.v),'go');btn(rw,'Insertar una al azar',()=>{let k,t=0;do k=r.int(1,99);while(keys.includes(k)&&t++<200);insert(k)});btn(rw,'1 a 7 en orden',()=>{keys=[1,2,3,4,5,6,7];newest=7;go()});btn(rw,'Vaciar',()=>{keys=[];newest=null;go()});
 const fig=figure(B,ctx,'Árbol binario de búsqueda',()=>Math.max(1,T.h)*42+30,(W,H)=>{if(!T.root)return tx(W/2,H/2+4,'Árbol vacío','t0','middle');const pos=[];let i=0;const h=n=>n?n.h:0,walk=(n,d)=>{if(!n)return;walk(n.l,d+1);n.x=i++;n.d=d;pos.push(n);walk(n.r,d+1)};walk(T.root,0);
  const sp=(W-36)/Math.max(1,pos.length-1||1),X=n=>pos.length===1?W/2:18+n.x*sp,Y=n=>24+n.d*42,path=new Set();for(let n=T.root;n&&newest!=null;n=newest<n.k?n.l:n.r){path.add(n.k);if(n.k===newest)break}
  let e='',g='';for(const n of pos){for(const k of[n.l,n.r])if(k)e+=ln(X(n),Y(n),X(k),Y(k),path.has(n.k)&&path.has(k.k)?'s4':'sd');const b=h(n.l)-h(n.r);
   g+=ci(X(n),Y(n),13,n.k===newest?'f4':'f1')+tx(X(n),Y(n)+4.5,n.k,'tk','middle')+(avl||Math.abs(b)>1?tx(X(n)+14,Y(n)-9,(b>0?'+':b<0?'−':'')+Math.abs(b),Math.abs(b)>1?'t5 b halo':'halo'):'')}return e+g},{min:70,max:700});
 const st=stats(B,['Nodos','Altura','Altura mínima posible','Rotaciones hasta ahora','Última inserción']),nt=note(B);
 function go(){T=bstBuild(keys,avl);const n=keys.length,minH=n?Math.ceil(Math.log2(n+1)):0;st(String(n),String(T.h),String(minH),avl?String(T.rots):'no aplica',avl&&newest!=null?(T.last.join('. ')||'sin rotación'):newest!=null?'sin rotaciones':'—');st.mark(1,n>2&&T.h>=n?'no':n&&T.h===minH?'ok':'');
  nt(!n?'Inserta claves. Regla del BST: lo menor va a la izquierda y lo mayor a la derecha, en todos los niveles.'
   :avl?`AVL: tras insertar, sube desde el nodo nuevo revisando la diferencia de alturas entre ramas (el número junto a cada nodo). Si llega a ±2, una rotación simple o doble la corrige sin romper el orden. La altura nunca pasa de 1.44·log₂n, así que buscar, insertar y borrar son O(log n) garantizado.`
   :T.h>=n&&n>2?`Altura ${T.h} con ${n} nodos: cada clave tiene un solo hijo y el árbol es una lista. Buscar la más profunda cuesta ${T.h} comparaciones, igual que recorrer un arreglo. Activa AVL para ver las mismas claves balanceadas.`
   :`Buscar una clave cuesta, como mucho, tantas comparaciones como la altura: ${T.h}. El mínimo posible con ${n} nodos es ${minH}. Sin balanceo, la altura depende del orden en que llegaron las claves${n>=MAX?' (el árbol está lleno: vacíalo para seguir)':''}.`);fig.paint()}
 go()});

// g2 · Heap
const labHeap=lab('Heap: un árbol guardado en un arreglo','Inserta y saca el mínimo. Mira cómo el elemento sube o baja intercambiándose con un solo pariente por nivel.',
['Un min-heap tiene 1,000 elementos. Insertas uno más chico que todos los demás. ¿Cuántos intercambios hacen falta para dejarlo en su lugar?',['1,000: hay que reordenar todo','1: va directo a la raíz','9: uno por nivel'],2,
 'El nuevo entra en la última posición y sube intercambiándose con su padre mientras sea menor. El árbol es completo, así que con 1,001 elementos tiene 10 niveles: son 9 saltos hasta la raíz, ⌊log₂ 1001⌋. Sacar el mínimo cuesta lo mismo hacia abajo. Un heap no está ordenado del todo; solo garantiza que cada padre es menor o igual que sus hijos, y eso basta para tener el mínimo siempre a mano.'],
(B,ctx)=>{let a=[5,9,7,14,12,8,20],q=[],hot=[-1,-1],swaps=0,out=null,msg='',timer=0;const r=rng(9),MAX=15,c=ctl(B),f=field(c,'Valor (1 a 99)',3,1,99),rw=row(B);
 const stop=()=>{if(timer){clearInterval(timer);timer=0}};ctx.off(stop);
 const play=()=>{stop();const one=()=>{if(!q.length){hot=[-1,-1];stop();return go()}const[i,j]=q.shift();[a[i],a[j]]=[a[j],a[i]];hot=[j,i];swaps++;go()};if(still()){while(q.length)one();hot=[-1,-1];go()}else{go();timer=setInterval(one,550)}};
 const bIns=btn(rw,'Insertar',()=>{const v=f.v;a.push(v);swaps=0;q=[];const t=a.slice();let i=t.length-1;while(i>0){const p=(i-1)>>1;if(t[p]<=t[i])break;[t[p],t[i]]=[t[i],t[p]];q.push([i,p]);i=p}hot=[a.length-1,-1];
   msg=`${v} entra en la primera casilla libre (posición ${a.length-1}) y se compara con su padre, en ⌊(i − 1)/2⌋. ${q.length?'Es menor: sube.':'No es menor que su padre: se queda ahí, sin intercambios.'}`;f.set(r.int(1,99));play()},'go');
 const bPop=btn(rw,'Sacar el mínimo',()=>{if(!a.length)return;out=a[0];const last=a.pop();swaps=0;q=[];if(a.length){a[0]=last;const t=a.slice();let i=0;for(;;){let m=i;const l=2*i+1,rr=l+1;if(l<t.length&&t[l]<t[m])m=l;if(rr<t.length&&t[rr]<t[m])m=rr;if(m===i)break;[t[m],t[i]]=[t[i],t[m]];q.push([i,m]);i=m}hot=[0,-1]}
   msg=`Sale la raíz (${out}). El último elemento (${last}) ocupa su lugar y baja intercambiándose con el <b>menor</b> de sus hijos, en 2i + 1 y 2i + 2, hasta que ninguno sea menor que él.`;play()});
 btn(rw,'Llenar al azar',()=>{stop();q=[];a=[];for(let k=0;k<11;k++)a.push(r.int(1,99));for(let i=(a.length>>1)-1;i>=0;i--){let j=i;for(;;){let m=j;const l=2*j+1,rr=l+1;if(l<a.length&&a[l]<a[m])m=l;if(rr<a.length&&a[rr]<a[m])m=rr;if(m===j)break;[a[m],a[j]]=[a[j],a[m]];j=m}}hot=[-1,-1];swaps=0;msg='Heap nuevo construido de abajo hacia arriba (heapify): cuesta O(n), menos que insertar uno por uno.';go()});
 const per=W=>Math.floor((W-8)/28);
 const fig=figure(B,ctx,'El heap dibujado como árbol y, debajo, el arreglo que de verdad lo guarda',W=>4*46+24+Math.ceil(MAX/per(W))*50+8,(W,H)=>{let e='',g='';const P=i=>{const lv=Math.floor(Math.log2(i+1)),k=i-(2**lv-1),n=2**lv;return[W*(k+.5)/n,24+lv*46]};
  a.forEach((v,i)=>{const[x,y]=P(i);if(i){const[px,py]=P((i-1)>>1);e+=ln(x,y,px,py,'sd')}g+=ci(x,y,13,i===hot[0]?'f4':i===hot[1]?'f3':i===0?'f2':'f1')+tx(x,y+4.5,v,'tk','middle')});
  const p=per(W),cw=(W-8)/p,y0=4*46+22;for(let i=0;i<MAX;i++){const x=4+(i%p)*cw,y=y0+Math.floor(i/p)*50,on=i<a.length;g+=rc(x+1,y,cw-2,26,on?(i===hot[0]?'f4':i===hot[1]?'f3':'a1'):'fg',4)+(on?tx(x+cw/2,y+18,a[i],i===hot[0]||i===hot[1]?'tk':'t0','middle'):'')+tx(x+cw/2,y+41,i,'','middle')}return e+g},{min:200,max:420});
 const st=stats(B,['Elementos','Mínimo (la raíz)','Intercambios de esta operación','Máximo posible: niveles − 1','Último que salió']),nt=note(B);
 function go(){const busy=!!timer;bIns.disabled=busy||a.length>=MAX;bPop.disabled=busy||!a.length;st(String(a.length),a.length?String(a[0]):'—',String(swaps),a.length?String(Math.floor(Math.log2(a.length))):'—',out==null?'—':String(out));
  nt(msg||'El árbol de arriba no existe en memoria: es el arreglo de abajo leído con aritmética. Los hijos de la posición i están en 2i + 1 y 2i + 2; su padre, en ⌊(i − 1)/2⌋. Regla del min-heap: cada padre es menor o igual que sus hijos.');fig.paint()}
 go()});

// g3 · Tablas hash y colisiones
const labHash=lab('Tabla hash: colisiones y carga','Mete claves en una tabla y mira dónde caen. Cambia el tamaño, la estrategia y el tipo de claves.',
['Una tabla hash tiene 365 casillas y reparte las claves al azar, de forma perfecta. ¿Con cuántas claves ya es más probable que dos hayan chocado que ninguna?',['23','183, la mitad de las casillas','365, cuando se llena'],0,
 'Es la paradoja del cumpleaños. La clave número k esquiva a las anteriores con probabilidad (365 − k + 1)/365; multiplicando, con 23 claves la probabilidad de cero choques ya bajó a 49.3%. Lo que cuenta son los pares posibles: 23 claves forman 253. Por eso una tabla hash no puede suponer que no habrá colisiones: tiene que resolverlas.'],
(B,ctx)=>{const MS=[16,17,64,67,365],S={mi:0,mode:0,pat:0};let tab,n,col,r,last,worst,probes;const c=ctl(B);
 pick(c,'Casillas m',MS.map(m=>String(m)+([17,67].includes(m)?' (primo)':'')),0,i=>{S.mi=i;clear();go()});seg(c,'Si la casilla está ocupada',['Encadenar','Sondeo lineal'],0,i=>{S.mode=i;clear();go()});seg(c,'Claves',['Al azar','Múltiplos de 8'],0,i=>{S.pat=i;clear();go()});
 function clear(){const m=MS[S.mi];tab=Array.from({length:m},()=>S.mode?null:[]);n=0;col=0;r=rng(21+S.mi*7+S.pat);last=-1;worst=0;probes=0}
 const put=()=>{const m=MS[S.mi];if(S.mode&&n>=m)return false;const key=S.pat?8*r.int(1,9999):r.int(1,99999),h=key%m;if(S.mode){let i=h,d=0;while(tab[i]!=null){i=(i+1)%m;d++}tab[i]=d;if(d)col++;worst=Math.max(worst,d+1);probes+=d+1;last=i}
  else{if(tab[h].length)col++;tab[h].push(key);worst=Math.max(worst,tab[h].length);probes+=tab[h].length;last=h}n++;return true};
 const rw=row(B);btn(rw,'Insertar 1',()=>{put();go()},'go');btn(rw,'Insertar 10',()=>{for(let k=0;k<10;k++)put();go()});btn(rw,'Vaciar',()=>{clear();go()});
 const dims=W=>{const m=MS[S.mi],cols=m<=20?Math.ceil(m/2):m<=70?17:Math.min(27,Math.floor((W-8)/9)),s=Math.min(40,Math.floor((W-8)/cols));return{cols,s,rows:Math.ceil(m/cols)}};
 const fig=figure(B,ctx,'Casillas de la tabla coloreadas según cuántas claves cayeron o cuánto se desplazaron',W=>{const d=dims(W);return d.rows*d.s+10},(W,H)=>{const d=dims(W),m=MS[S.mi],x0=(W-d.cols*d.s)/2;let g='';
  for(let i=0;i<m;i++){const x=x0+(i%d.cols)*d.s,y=5+Math.floor(i/d.cols)*d.s,v=tab[i],k=S.mode?(v==null?-1:v):v.length-1,cls=k<0?'fg':k===0?'f1':k<=2?'f4':'f5';
   g+=rc(x+1,y+1,d.s-2,d.s-2,cls,d.s>14?4:1)+(i===last?`<rect class="s0" x="${r1(x+1)}" y="${y+1}" width="${d.s-2}" height="${d.s-2}" rx="${d.s>14?4:1}"/>`:'')+(d.s>=24&&k>=0?tx(x+d.s/2,y+d.s/2+5,S.mode?(k?'+'+k:'·'):v.length,'tk','middle'):'')}return g},{min:40,max:460});
 const kp=key(B,[]);const st=stats(B,['Claves n','Factor de carga n/m','Inserciones que chocaron','Peor búsqueda','Pasos promedio para encontrar una clave','Probabilidad teórica de cero choques']),nt=note(B);
 function go(){const m=MS[S.mi];let p=1;for(let i=0;i<n;i++)p*=Math.max(0,1-i/m);
  kp.replaceChildren(...(S.mode?[['Vacía','d',1],['En su casilla',1,1],['Desplazada 1 o 2',4,1],['Desplazada 3 o más',5,1]]:[['Vacía','d',1],['1 clave',1,1],['2 o 3 claves',4,1],['4 o más',5,1]]).map(it=>el('span',null,el('i',{class:'k'+it[1]+' sq'}),it[0])));
  st(String(n),num(n/m,2),String(col),worst+(S.mode?' sondeos':' en una cadena'),n?num(probes/n,2):'—',p<.0005?'menos de 0.1%':pct(p,1));
  const used=S.mode?0:tab.filter(b=>b.length).length;
  nt(!n?'La función hash aquí es clave mod m. Inserta claves y mira cuándo aparece el primer choque; casi siempre llega mucho antes de lo que uno espera.'
   :S.pat&&!S.mode&&(m===16||m===64)?`Todas las claves son múltiplos de 8 y m = ${m} también lo es: clave mod ${m} solo puede dar ${m/8} valores, así que ${n} claves se amontonan en ${used} casillas. Con m primo (17 o 67) el mismo patrón se reparte parejo. Por eso se eligen tamaños primos o funciones hash que mezclen todos los bits.`
   :S.mode?`Sondeo lineal: si la casilla está ocupada, prueba la siguiente. Los choques forman racimos, y un racimo largo atrapa cada vez más claves. Con carga ${num(n/m,2)} el promedio es ${num(probes/n,2)} pasos; pasando de 0.7 se dispara. Por eso las tablas se agrandan y se rehacen (rehash) antes de llenarse.`
   :`Encadenamiento: cada casilla guarda una lista con todas las claves que cayeron ahí. Buscar cuesta 1 + el largo de esa lista; con buena dispersión el promedio es 1 + α/2, con α = n/m = ${num(n/m,2)}. Mientras α no crezca, sigue siendo O(1) en promedio.`);fig.paint()}
 clear();go()});

// g4, g5, d6 · BFS, DFS y Dijkstra en una cuadrícula
const GW=15,GH=9,GS=[1,4],GG=[13,4];
const gridSearch=(cells,algo)=>{const id=(x,y)=>y*GW+x,s=id(...GS),goal=id(...GG),prev=new Int16Array(GW*GH).fill(-1),dist=new Float64Array(GW*GH).fill(Infinity),done=new Uint8Array(GW*GH),inF=new Uint8Array(GW*GH);let fr=[s],seen=0,fin=false,path=null;dist[s]=0;inF[s]=1;
 const nb=i=>{const x=i%GW,y=(i-x)/GW,o=[];if(y>0)o.push(i-GW);if(x<GW-1)o.push(i+1);if(y<GH-1)o.push(i+GW);if(x>0)o.push(i-1);return o.filter(j=>cells[j]!==1)},w=j=>cells[j]===2?5:1;
 const step=()=>{if(fin)return false;let u=-1;while(fr.length){if(algo===0)u=fr.shift();else if(algo===1)u=fr.pop();else{let b=0;for(let k=1;k<fr.length;k++)if(dist[fr[k]]<dist[fr[b]])b=k;u=fr.splice(b,1)[0]}if(!done[u])break;u=-1}
  if(u<0){fin=true;return false}done[u]=1;inF[u]=0;seen++;if(u===goal){fin=true;path=[];for(let p=goal;p>=0;p=prev[p])path.unshift(p);return false}
  const ns=nb(u);if(algo===1)ns.reverse();for(const v of ns){if(done[v])continue;if(algo===0){if(!inF[v]){inF[v]=1;prev[v]=u;dist[v]=dist[u]+w(v);fr.push(v)}}else if(algo===1){prev[v]=u;dist[v]=dist[u]+w(v);inF[v]=1;fr.push(v)}else if(dist[u]+w(v)<dist[v]){dist[v]=dist[u]+w(v);prev[v]=u;if(!inF[v]){inF[v]=1;fr.push(v)}}}
  if(!fr.some(i=>!done[i])){fin=true;return false}return true};
 return{step,done,inF,get seen(){return seen},get fin(){return fin},get path(){return path},cost:()=>path?path.slice(1).reduce((t,i)=>t+w(i),0):NaN,front:()=>fr.filter(i=>!done[i]).length}};
const gridMaps=[()=>{const c=new Uint8Array(GW*GH);for(let y=1;y<8;y++)if(y!==6)c[y*GW+7]=1;for(let x=3;x<6;x++)c[2*GW+x]=1;return c},()=>{const c=new Uint8Array(GW*GH);for(let y=1;y<8;y++)for(let x=6;x<9;x++)c[y*GW+x]=2;return c}];
const gridLab=(algo0,map0,ask)=>lab('Recorrer un mapa: BFS, DFS y Dijkstra','Pinta paredes y barro, elige un algoritmo y mira en qué orden explora y qué camino devuelve.',ask,
(B,ctx)=>{const AL=['BFS','DFS','Dijkstra'],S={algo:algo0,tool:0};let cells=gridMaps[map0](),G,cur=[3,4],seed=1,down=false,paintTo=0;const c=ctl(B);
 seg(c,'Algoritmo',AL,S.algo,i=>{S.algo=i;fresh()});seg(c,'Al tocar una casilla',['Pared','Barro (cuesta 5)','Borrar'],0,i=>{S.tool=i});
 const pl=player(B,ctx,{ms:45,cap:400,step:()=>G.step(),paint:go,reset(){G=gridSearch(cells,S.algo)}});
 btn(pl.row,'Laberinto al azar',()=>{const r=rng(seed++);cells=new Uint8Array(GW*GH);for(let i=0;i<GW*GH;i++){const q=r();cells[i]=q<.24?1:q<.36?2:0}cells[GS[1]*GW+GS[0]]=cells[GG[1]*GW+GG[0]]=0;fresh()});btn(pl.row,'Quitar todo',()=>{cells=new Uint8Array(GW*GH);fresh()});
 function fresh(){G=gridSearch(cells,S.algo);pl.ready();go()}
 const apply=(x,y,v)=>{const i=y*GW+x;if((x===GS[0]&&y===GS[1])||(x===GG[0]&&y===GG[1])||cells[i]===v)return;cells[i]=v;fresh()};
 const fig=figure(B,ctx,'Cuadrícula. Con el teclado: flechas para mover el cursor y Espacio para pintar con la herramienta elegida.',W=>GH*((W-6)/GW)+6,(W,H)=>{const s=(W-6)/GW,X=x=>3+x*s,Y=y=>3+y*s;let g='';
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x,t=cells[i];g+=rc(X(x)+.75,Y(y)+.75,s-1.5,s-1.5,t===1?'fd':G.done[i]?'a1':'fg',2)+(t===2?rc(X(x)+.75,Y(y)+.75,s-1.5,s-1.5,'a4',2)+(s>18?tx(X(x)+s/2,Y(y)+s/2+4.5,'5','t4','middle'):''):'')+(G.inF[i]&&!G.done[i]?`<rect class="s1 thin" x="${r1(X(x)+2)}" y="${r1(Y(y)+2)}" width="${r1(s-4)}" height="${r1(s-4)}" rx="2"/>`:'')}
  if(G.path)g+=pa(G.path.map((i,k)=>(k?'L':'M')+r1(X(i%GW)+s/2)+' '+r1(Y(Math.floor(i/GW))+s/2)).join(''),'s2 w4');
  for(const[p,l,cl]of[[GS,'A','f0'],[GG,'B','f2']])g+=ci(X(p[0])+s/2,Y(p[1])+s/2,Math.min(11,s/2-1.5),cl)+tx(X(p[0])+s/2,Y(p[1])+s/2+4.5,l,'tk','middle');
  if(document.activeElement===fig.svg)g+=`<rect class="s0 dash" x="${r1(X(cur[0])+1)}" y="${r1(Y(cur[1])+1)}" width="${r1(s-2)}" height="${r1(s-2)}" rx="3"/>`;return g},{min:100,max:460});
 const sv=fig.svg;sv.setAttribute('tabindex','0');sv.setAttribute('role','application');sv.style.touchAction='none';sv.style.cursor='crosshair';
 const hit=e=>{const p=fig.at(e),s=(fig.W-6)/GW;return[clamp(Math.floor((p[0]-3)/s),0,GW-1),clamp(Math.floor((p[1]-3)/s),0,GH-1)]};
 sv.addEventListener('pointerdown',e=>{const[x,y]=hit(e);down=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}cur=[x,y];paintTo=S.tool===2?0:cells[y*GW+x]===S.tool+1?0:S.tool+1;apply(x,y,paintTo);e.preventDefault()});
 sv.addEventListener('pointermove',e=>{if(!down)return;const[x,y]=hit(e);cur=[x,y];apply(x,y,paintTo)});const up=()=>{down=false};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
 sv.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){cur=[clamp(cur[0]+k[0],0,GW-1),clamp(cur[1]+k[1],0,GH-1)];e.preventDefault();fig.paint()}else if(e.key===' '||e.key==='Enter'){e.preventDefault();const i=cur[1]*GW+cur[0];apply(cur[0],cur[1],S.tool===2?0:cells[i]===S.tool+1?0:S.tool+1)}});
 sv.addEventListener('focus',()=>fig.paint());sv.addEventListener('blur',()=>fig.paint());
 key(B,[['Explorada',1,1],['En la frontera',1],['Pared','d',1],['Barro: entrar cuesta 5',4,1],['Camino encontrado',2]]);
 const st=stats(B,['Casillas exploradas','En la frontera','Pasos del camino','Costo del camino']),tb=table(B),nt=note(B);
 function go(){st(String(G.seen),String(G.front()),G.path?String(G.path.length-1):G.fin?'no hay':'buscando…',G.path?String(G.cost()):G.fin?'—':'buscando…');
  tb.innerHTML='<tr><th>En este mapa</th><th>Exploradas</th><th>Pasos</th><th>Costo</th></tr>'+AL.map((n,k)=>{const g=gridSearch(cells,k);let t=0;while(g.step()&&t++<999);return`<tr><td>${n}</td><td>${g.seen}</td><td>${g.path?g.path.length-1:'—'}</td><td>${g.path?g.cost():'—'}</td></tr>`}).join('');
  nt(['<b>BFS</b> usa una cola: explora todo lo que está a 1 paso, luego a 2, luego a 3. Por eso el primer camino que llega a B tiene el mínimo de pasos. Pero cuenta casillas, no costo: si hay barro, puede cruzarlo sin enterarse de que rodearlo salía más barato.',
   '<b>DFS</b> usa una pila: avanza por la primera dirección libre hasta el fondo y solo retrocede cuando se atasca. Encuentra un camino si existe, casi nunca el más corto. Sirve para saber si algo es alcanzable, detectar ciclos u ordenar dependencias, no para distancias.',
   '<b>Dijkstra</b> saca siempre la casilla más barata de alcanzar entre las pendientes (una cola de prioridad). Por eso su camino tiene el costo mínimo aunque dé más pasos. Sin barro, todos los pasos cuestan 1 y explora igual que BFS. Necesita pesos no negativos.'][S.algo]
   +(G.fin&&!G.path?' En este mapa B quedó encerrado: no hay camino.':''));fig.paint()}
 G=gridSearch(cells,S.algo);go()});

// ═════════════ PROBABILIDAD Y ESTADÍSTICA ═════════════
const lgamma=x=>{const g=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953];let y=x,t=x+5.5,s=1.000000000190015;t-=(x+.5)*Math.log(t);for(const c of g)s+=c/++y;return-t+Math.log(2.5066282746310005*s/x)};
const tpdf=(x,v)=>Math.exp(lgamma((v+1)/2)-lgamma(v/2))/Math.sqrt(v*Math.PI)*(1+x*x/v)**(-(v+1)/2);
const tcdf=(x,v)=>.5+Math.sign(x)*simpson(u=>tpdf(u,v),0,Math.abs(x),400);
const tmemo={},tinv=(p,v)=>tmemo[p+'|'+v]||(tmemo[p+'|'+v]=bisect(x=>tcdf(x,v)-p,0,200));
const ZQ={80:1.2816,90:1.6449,95:1.96,99:2.5758};

// s4 · Teorema del límite central
const labCLT=lab('Teorema del límite central','Saca muchas muestras de una población que no se parece en nada a una campana y mira qué forma toman sus promedios.',
['Una población está muy sesgada: casi todos los valores son chicos y unos pocos son enormes. Tomas muchas muestras de 30 datos y anotas el promedio de cada una. ¿Qué forma tiene el histograma de esos promedios?',['La misma forma sesgada de la población','Casi una campana centrada en la media de la población','Plana: cualquier promedio es igual de probable'],1,
 'Un promedio mezcla muchos datos independientes; los extremos de un lado se compensan con los del otro y lo que sobrevive es una campana alrededor de μ, con desviación σ/√n. Funciona para casi cualquier población con varianza finita, y por eso la normal aparece en intervalos de confianza y pruebas aunque los datos no sean normales. Con n = 1 no hay mezcla: verás la población tal cual.'],
(B,ctx)=>{const POP=[{n:'Uniforme',mu:.5,sd:1/Math.sqrt(12),lo:0,hi:1,draw:r=>r(),pdf:x=>x>=0&&x<=1?1:0},{n:'Sesgada',mu:1,sd:1,lo:0,hi:6,draw:r=>-Math.log(1-r()),pdf:x=>x>=0?Math.exp(-x):0},
  {n:'Dos jorobas',mu:0,sd:Math.sqrt(4.36),lo:-4.5,hi:4.5,draw:r=>(r()<.5?-2:2)+.6*r.normal(),pdf:x=>(Math.exp(-((x+2)**2)/.72)+Math.exp(-((x-2)**2)/.72))/(2*.6*Math.sqrt(TAU))}],NS=[1,2,5,10,30,100];
 const S={k:1,ni:4,fix:false};let r=rng(42),means=[],last=[];const c=ctl(B);
 seg(c,'Población',POP.map(p=>p.n),S.k,i=>{S.k=i;clear();go()});slider(c,'Tamaño de cada muestra',0,NS.length-1,1,S.ni,v=>'n = '+NS[v],v=>{S.ni=v;clear();go()});check(c,'Usar la misma escala que la población',false,v=>{S.fix=v;go()});
 const clear=()=>{means=[];last=[]},one=()=>{const p=POP[S.k],n=NS[S.ni];last=[];let s=0;for(let i=0;i<n;i++){const x=p.draw(r);last.push(x);s+=x}means.push(s/n);if(means.length>20000)means.shift()};
 const rw=row(B);btn(rw,'Sacar 1 muestra',()=>{one();go()},'go');btn(rw,'Sacar 500',()=>{for(let i=0;i<500;i++)one();go()});btn(rw,'Borrar',()=>{clear();go()});
 const fig=figure(B,ctx,'Arriba, la población y la última muestra. Abajo, el histograma de los promedios de todas las muestras',w=>clamp(w*.8,300,400),(W,H)=>{const p=POP[S.k],n=NS[S.ni],se=p.sd/Math.sqrt(n),P=frame(W,H,p.lo,p.hi,0,1,[12,20,12,H-96]);let top=0;for(let i=0;i<=120;i++)top=Math.max(top,p.pdf(p.lo+(p.hi-p.lo)*i/120));P.Y=lin(0,top*1.1,P.b,P.t);
  let g=pa(curve(p.pdf,P,p.lo,p.hi,240)+`L${r1(P.r)} ${P.b}L${P.l} ${P.b}Z`,'a0')+pa(curve(p.pdf,P,p.lo,p.hi,240),'sd')+ln(P.l,P.b,P.r,P.b,'ax')+tx(P.l,P.t-6,'Población: '+p.n.toLowerCase()+', μ = '+num(p.mu,2)+', σ = '+num(p.sd,2));
  for(const x of last.slice(0,100))if(x>=p.lo&&x<=p.hi)g+=ln(P.X(x),P.b-12,P.X(x),P.b,'s4 thin');if(last.length){const m=mean(last);g+=pg([[P.X(m),P.b-14],[P.X(m)-5,P.b-24],[P.X(m)+5,P.b-24]],'f4')}
  const a=S.fix?p.lo:Math.max(p.lo,p.mu-4.5*se),b=S.fix?p.hi:Math.min(p.hi,p.mu+4.5*se),NB=40,bw=(b-a)/NB,cnt=new Array(NB).fill(0);for(const m of means){const i=Math.floor((m-a)/bw);if(i>=0&&i<NB)cnt[i]++}
  const N=means.length,peak=N*bw/(se*Math.sqrt(TAU)),F=frame(W,H,a,b,0,Math.max(1,...cnt,n>1?peak:0)*1.12,[12,124,12,26]);
  g+=tx(F.l,F.t-7,'Promedios de '+big(N)+(N===1?' muestra':' muestras')+' de tamaño '+n)+axes(F,{yt:[],fx:v=>String(+v.toFixed(2)).replace('-','−')});cnt.forEach((v,i)=>{if(v)g+=rc(F.X(a+i*bw)+.5,F.Y(v),F.X(a+(i+1)*bw)-F.X(a+i*bw)-1,F.b-F.Y(v),'f1')});
  if(N>1)g+=clip(F,pa(curve(x=>N*bw*Math.exp(-((x-p.mu)**2)/(2*se*se))/(se*Math.sqrt(TAU)),F,a,b,200),'s2 w3'));g+=ln(F.X(p.mu),F.t,F.X(p.mu),F.b,'sd dash thin')+tx(F.X(p.mu)+4,F.t+12,'μ','t0 halo');return g},{min:300,max:400});
 key(B,[['Datos de la última muestra',4],['Promedios observados',1,1],['Normal que predice el teorema',2]]);
 const st=stats(B,['Muestras','Promedio de los promedios','Media de la población μ','Desviación de los promedios','Lo que predice σ/√n']),nt=note(B);
 function go(){const p=POP[S.k],n=NS[S.ni],se=p.sd/Math.sqrt(n),N=means.length;st(big(N),N?num(mean(means),3):'—',num(p.mu,3),N>1?num(sdev(means),3):'—',num(se,3));
  nt(!N?'Pulsa «Sacar 1 muestra» para ver de dónde sale cada promedio (rayas naranjas y su triángulo) y después «Sacar 500» para llenar el histograma.'
   :n===1?'Con n = 1 cada «promedio» es un solo dato, así que el histograma copia la forma de la población. Sube n.'
   :n<10?`Con n = ${n} ya se nota la mezcla: los promedios se juntan hacia μ y la forma original se suaviza, aunque todavía ${S.k===0?'se ve achatada':S.k===1?'queda cola a la derecha':'quedan jorobas'}.`
   :`Con n = ${n} los promedios siguen casi exactamente la normal verde, aunque la población no se le parece. Su desviación es σ/√n = ${num(p.sd,2)}/√${n} = ${num(se,3)}: para tener la mitad de error hacen falta cuatro veces más datos, no el doble.`);fig.paint()}
 go()});

// s1 · Bayes con 1,000 puntos
const labBayes=lab('Bayes con 1,000 personas','Un test médico aplicado a mil personas. Cuenta puntos en vez de usar la fórmula y mira de dónde salen los positivos.',
['Una enfermedad afecta a 2 de cada 100 personas. El test detecta al 90% de los enfermos y da positivo por error en 5% de los sanos. Te sale positivo. ¿Qué probabilidad tienes de estar enfermo?',['90%','Cerca de 85%','Cerca de 27%'],2,
 'De 1,000 personas, 20 están enfermas y 18 dan positivo. De las 980 sanas, 49 también dan positivo. Entre los 67 positivos solo 18 son reales: 18/67 = 27%. El 90% responde otra pregunta, P(positivo | enfermo). Cuando la condición es rara, los pocos errores sobre la multitud de sanos superan a los aciertos sobre los pocos enfermos.'],
(B,ctx)=>{const PV=[.1,.5,1,2,5,10,20,30,50],S={pi:3,se:90,fp:5,ord:0},c=ctl(B);
 slider(c,'Cuántos tienen la enfermedad',0,PV.length-1,1,S.pi,v=>PV[v]+'%',v=>{S.pi=v;go()});slider(c,'El test detecta a los enfermos',50,100,1,S.se,v=>v+'%',v=>{S.se=v;go()});slider(c,'Positivos falsos entre los sanos',0,30,1,S.fp,v=>v+'%',v=>{S.fp=v;go()});
 seg(c,'Ordenar los puntos',['Por salud','Por resultado'],0,i=>{S.ord=i;go()});
 const cnt=()=>{const sick=Math.round(10*PV[S.pi]),tp=Math.round(sick*S.se/100),fp=Math.round((1000-sick)*S.fp/100);return{sick,tp,fn:sick-tp,fp,tn:1000-sick-fp}};
 const fig=figure(B,ctx,'Mil puntos, uno por persona, coloreados según si está enferma y qué dijo el test',W=>{const cols=W>=520?50:40;return 1000/cols*((W-8)/cols)+8},(W,H)=>{const m=cnt(),cols=W>=520?50:40,s=(W-8)/cols,R=Math.max(1.6,s*.36);
  const seq=S.ord?[['tp',m.tp],['fp',m.fp],['fn',m.fn],['tn',m.tn]]:[['tp',m.tp],['fn',m.fn],['fp',m.fp],['tn',m.tn]],CL={tp:'f2',fp:'f4',tn:'fd faint',fn:'s2 thin'};let g='',i=0;
  for(const[k,n]of seq)for(let j=0;j<n;j++,i++)g+=ci(4+(i%cols+.5)*s,4+(Math.floor(i/cols)+.5)*s,k==='fn'?R-.5:R,CL[k]);return g},{min:80,max:520});
 const kp=key(B,[]),st=stats(B,['Enfermos de 1,000','Positivos en total','Positivos de verdad enfermos','P(enfermo | positivo)','P(sano | negativo)']),nt=note(B);
 function go(){const m=cnt(),p=PV[S.pi]/100,se=S.se/100,fp=S.fp/100,ppv=p*se/(p*se+(1-p)*fp),npv=(1-p)*(1-fp)/((1-p)*(1-fp)+p*(1-se)),pos=m.tp+m.fp;
  kp.replaceChildren(...[['Enfermo, test positivo: '+m.tp,2],['Enfermo, test negativo: '+m.fn,2,0,1],['Sano, test positivo: '+m.fp,4],['Sano, test negativo: '+m.tn,'d']].map(it=>el('span',null,el('i',{class:'k'+it[1]+' sq',style:it[3]?'background:none;box-shadow:inset 0 0 0 2px var(--mint);opacity:1':'opacity:1'}),it[0])));
  st(String(m.sick),String(pos),String(m.tp),isFinite(ppv)?pct(ppv,1):'—',pct(npv,1));
  nt(pos===0?'Con estos números nadie da positivo.':`De 1,000 personas, ${m.sick} ${m.sick===1?'está enferma':'están enfermas'} y el test detecta a ${m.tp}. De las ${1000-m.sick} sanas, ${m.fp} también dan positivo. Entre los ${pos} positivos, ${m.tp} son reales: ${m.tp}/${pos} = ${pct(m.tp/pos)}${Math.abs(m.tp/pos-ppv)>.012?` (los puntos están redondeados a personas enteras; la fórmula exacta da ${pct(ppv,1)})`:''}. `
   +(ppv<.5?'Un positivo aquí es más probable falso que verdadero: hay tantos sanos que su pequeño porcentaje de errores pesa más que los aciertos. Sube la prevalencia y mira cómo cambia el mismo test.':'Con una condición así de frecuente, o un test con tan pocos falsos positivos, un positivo sí es creíble. La probabilidad previa importa tanto como la calidad del test.'));fig.paint()}
 go()});

// s5 · Cobertura de los intervalos de confianza
const labCI=lab('Qué significa «95% de confianza»','Repite el experimento muchas veces: cada muestra da un intervalo distinto. Cuenta cuántos atrapan a la media verdadera.',
['Con tus datos calculas un intervalo de 95% de confianza para la media y te da [46, 54]. ¿Qué garantiza ese 95%?',['Que 95% de los datos están entre 46 y 54','Que el método atrapa a la media real en 95% de las muestras','Que la media real tiene 95% de probabilidad de estar entre 46 y 54'],1,
 'La media verdadera es un número fijo; lo que cambia de muestra en muestra es el intervalo. El 95% describe el procedimiento: si repitieras el estudio muchas veces, 95 de cada 100 intervalos contendrían a μ. El tuyo es uno de esos, y no sabes cuál. La tercera opción es la lectura intuitiva, pero en estadística clásica μ no es aleatoria. La primera confunde el intervalo de la media con el rango de los datos.'],
(B,ctx)=>{const MU=50,SD=10,NS=[5,10,20,40,100],LV=[80,90,95,99],S={ni:1,li:2,z:0};let r=rng(8),ints=[],tot=0,hit=0,wsum=0;const c=ctl(B);
 slider(c,'Tamaño de la muestra',0,NS.length-1,1,S.ni,v=>'n = '+NS[v],v=>{S.ni=v;clear();go()});seg(c,'Nivel de confianza',LV.map(l=>l+'%'),S.li,i=>{S.li=i;clear();go()});seg(c,'Valor crítico',['t de Student','z = normal'],0,i=>{S.z=i;clear();go()});
 const clear=()=>{ints=[];tot=hit=wsum=0},crit=()=>S.z?ZQ[LV[S.li]]:tinv(.5+LV[S.li]/200,NS[S.ni]-1);
 const draw1=k=>{const n=NS[S.ni],xs=[];for(let i=0;i<n;i++)xs.push(MU+SD*r.normal());const m=mean(xs),h=k*sdev(xs)/Math.sqrt(n),ok=m-h<=MU&&MU<=m+h;ints.push([m-h,m+h,ok]);if(ints.length>50)ints.shift();tot++;hit+=ok;wsum+=2*h};
 const rw=row(B);btn(rw,'Sacar 1 muestra',()=>{draw1(crit());go()},'go');btn(rw,'Sacar 100',()=>{const k=crit();for(let i=0;i<100;i++)draw1(k);go()});btn(rw,'Borrar',()=>{clear();go()});
 const fig=figure(B,ctx,'Los últimos 50 intervalos de confianza y la media verdadera',()=>50*6+52,(W,H)=>{const half=Math.max(6,6*SD/Math.sqrt(NS[S.ni])),F=frame(W,H,MU-half,MU+half,0,50,[10,22,10,26]);let g=axes(F,{yt:[],fx:v=>String(v)})+ln(F.X(MU),F.t-4,F.X(MU),F.b,'s2 w3')+tx(F.X(MU)+6,F.t-7,'μ = 50','t2');
  ints.forEach((it,i)=>{const y=F.t+8+i*6;g+=ln(clamp(F.X(it[0]),F.l,F.r),y,clamp(F.X(it[1]),F.l,F.r),y,it[2]?'s1':'s5 w3')});if(!ints.length)g+=tx(W/2,H/2,'Saca muestras','','middle');return g},{min:200,max:400});
 key(B,[['Media verdadera μ (en la vida real no la conoces)',2],['Intervalo que la atrapó',1],['Intervalo que falló',5]]);
 const st=stats(B,['Intervalos','Atraparon a μ','Cobertura observada','Cobertura real de este método','Valor crítico','Ancho promedio']),nt=note(B);
 function go(){const n=NS[S.ni],k=crit(),real=S.z?2*tcdf(k,n-1)-1:LV[S.li]/100;st(big(tot),big(hit),tot?pct(hit/tot,1):'—',pct(real,1),num(k,3),tot?num(wsum/tot,2):'—');st.mark(3,real<LV[S.li]/100-.004?'no':'ok');
  nt((S.z?`Estás usando z = ${num(k,3)} con la desviación <b>estimada</b> de una muestra de ${n}. Con n chico esa estimación baila y los intervalos salen angostos: prometes ${LV[S.li]}% y cumples ${pct(real,1)}. Por eso existe la t de Student; con n = 100 la diferencia casi desaparece.`
   :`Con t de Student el método cumple lo que promete para cualquier n (si los datos son normales). El valor crítico es ${num(k,3)}, mayor que el z = ${num(ZQ[LV[S.li]],3)}: es el precio de no conocer σ.`)
   +` Cada raya es un estudio completo. Las rojas no tienen nada de especial: son muestras que por azar salieron lejos. Más confianza o menos datos dan intervalos más anchos; el ancho baja como 1/√n.`);fig.paint()}
 go()});

// s6 · Regresión arrastrando puntos
const labReg=lab('Regresión: la recta que persigue a los puntos','Arrastra los puntos y mira cómo responde la recta de mínimos cuadrados. Algunos puntos mandan más que otros.',
['Tienes ocho puntos casi alineados. Tomas el del extremo derecho y lo subes mucho. ¿Qué hace la recta de mínimos cuadrados?',['Casi nada: es 1 punto contra 7','Sube pareja, sin cambiar de pendiente','Gira hacia él: cambia bastante la pendiente'],2,
 'Un punto lejos del centro en x tiene mucha palanca (leverage): la recta siempre pasa por el punto medio (x̄, ȳ) y pivota ahí, así que jalar un extremo la hace girar. El mismo movimiento en un punto del centro apenas la sube, sin girarla. Además se minimizan residuos al cuadrado, y un residuo grande pesa desproporcionadamente. Por eso se mira el gráfico antes de creerle a una pendiente.'],
(B,ctx)=>{const INIT=[[1,1.9],[2,1.8],[3,3.2],[4,3.1],[5,4.4],[6,4.2],[7,5.6],[9,6.3]];let pts=INIT.map(p=>p.slice()),hs=[],sq=false,FR=null;const r=rng(4),c=ctl(B);check(c,'Dibujar los cuadrados de los residuos',false,v=>{sq=v;go()});const rw=row(B);
 const bAdd=btn(rw,'Agregar un punto',()=>{pts.push([+(1+8*r()).toFixed(1),+(1+8*r()).toFixed(1)]);sync();go()}),bDel=btn(rw,'Quitar el último',()=>{pts.pop();sync();go()});btn(rw,'Volver al inicio',()=>{pts=INIT.map(p=>p.slice());sync();go()});
 const fit=()=>{const n=pts.length,mx=mean(pts.map(p=>p[0])),my=mean(pts.map(p=>p[1]));let sxx=0,sxy=0,syy=0;for(const[x,y]of pts){sxx+=(x-mx)**2;sxy+=(x-mx)*(y-my);syy+=(y-my)**2}const b=sxx>1e-9?sxy/sxx:0,a=my-b*mx;let sse=0;for(const[x,y]of pts)sse+=(y-a-b*x)**2;return{n,mx,my,sxx,b,a,sse,r:sxx>1e-9&&syy>1e-9?sxy/Math.sqrt(sxx*syy):NaN}};
 const fig=figure(B,ctx,'Nube de puntos con la recta de mínimos cuadrados y los residuos',.8,(W,H)=>{const F=frame(W,H,0,10,0,10,[28,12,12,24]),m=fit(),X=F.X,Y=F.Y;FR=F;let g='';
  for(const[x,y]of pts){const f=m.a+m.b*x,d=(y-f)*(m.b>=0?1:-1);if(sq){const e=Math.abs(Y(y)-Y(f));g+=rc(X(x),Math.min(Y(y),Y(f)),d>0?-e:e,e,'a4')}g+=ln(X(x),Y(y),X(x),Y(f),'s4')}
  g+=ln(X(0),Y(m.a),X(10),Y(m.a+10*m.b),'s1 w3')+`<circle class="s2" cx="${r1(X(m.mx))}" cy="${r1(Y(m.my))}" r="6"/>`;hs.forEach(h=>h.place());return axes(F,{xt:[0,2,4,6,8,10],yt:[0,2,4,6,8,10],grid:1})+clip(F,g)+tx(X(m.mx)+9,Y(m.my)+16,'(x̄, ȳ)','t2 halo')},{max:440});
 function sync(){hs.forEach(h=>h.remove());hs=pts.map((p,i)=>handle(fig,'Punto '+(i+1)+'. Flechas para moverlo.',{c:'f0',r:8,F:()=>FR,step:[.1,.1],get:()=>pts[i],set(x,y){pts[i]=[clamp(+x.toFixed(2),0,10),clamp(+y.toFixed(2),0,10)];go()}}))}
 key(B,[['Recta de mínimos cuadrados',1],['Residuos',4],['Punto medio, por donde siempre pasa',2]]);
 const st=stats(B,['Pendiente','Intercepto','Correlación r','R²','Suma de residuos al cuadrado']),nt=note(B);
 function go(){const m=fit();bAdd.disabled=pts.length>=14;bDel.disabled=pts.length<=3;st(num(m.b,3),num(m.a,3),num(m.r,3),isNaN(m.r)?'—':num(m.r*m.r,3),num(m.sse,2));
  let bi=0,bh=0;pts.forEach(([x],i)=>{const h=1/m.n+(m.sxx>1e-9?(x-m.mx)**2/m.sxx:0);if(h>bh){bh=h;bi=i}});
  nt(`ŷ = ${num(m.a,2)} ${m.b<0?'−':'+'} ${num(Math.abs(m.b),2)}·x. De todas las rectas posibles, esta hace mínima la suma de los cuadrados de las distancias verticales (${num(m.sse,2)}). El punto con más palanca ahora es el de x = ${num(pts[bi][0],1)}: su propio valor pesa ${pct(bh)} en la altura de la recta en ese x; un punto en el centro pesaría ${pct(1/m.n)}. R² = ${isNaN(m.r)?'—':num(m.r*m.r,2)} es la parte de la variación de y que la recta explica; que sea alto no prueba que x cause y.`);fig.paint()}
 sync();go()});

// ═════════════ QUANT, ÁLGEBRA LINEAL Y APRENDIZAJE AUTOMÁTICO ═════════════
const sup=n=>String(n).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);

// q3 · Kelly
const kellyG=(p,b,f)=>f>=1?-Infinity:p*Math.log(1+b*f)+(1-p)*Math.log(1-f);
const labKelly=lab('Kelly: cuánto apostar cuando tienes ventaja','La misma apuesta favorable, 200 veces, con distintas fracciones del capital. Mira qué fracción hace crecer más el dinero y cuál lo destruye.',
['Una moneda cae a tu favor 60% de las veces y paga 1 a 1. Puedes apostar 200 veces seguidas. ¿Qué fracción de tu capital apuestas en cada tirada para terminar con más dinero?',['60%, igual que la probabilidad de ganar','20%','Todo: la ventaja está de tu lado'],1,
 'Kelly: f* = p − q/b = 0.6 − 0.4/1 = 20%. Apostar todo maximiza el promedio aritmético, pero una sola pérdida te deja en cero y con 200 tiradas eso es seguro. Lo que importa cuando reinviertes es el crecimiento compuesto, o sea el promedio del logaritmo. Con 40% (el doble de Kelly) ese crecimiento ya es prácticamente cero, y con 60% pierdes casi siempre, aunque cada apuesta tenga valor esperado positivo.'],
(B,ctx)=>{const S={p:60,b:1,f:20},T=200,NP=40;let seed=1,U=[],fin=[],med=[],paths=[];const c=ctl(B);
 slider(c,'Probabilidad de ganar',50,90,1,S.p,v=>v+'%',v=>{S.p=v;go()});slider(c,'Pago por cada $1 apostado',.5,3,.1,S.b,v=>'$'+num(v,1),v=>{S.b=v;go()});slider(c,'Fracción del capital que apuestas',0,100,1,S.f,v=>v+'%',v=>{S.f=v;go()});
 const deal=()=>{const r=rng(seed);U=Array.from({length:NP},()=>Array.from({length:T},()=>r()))};btn(row(B),'Otra tanda de 40 jugadores',()=>{seed++;deal();go()});
 const sim=()=>{const p=S.p/100,f=S.f/100,up=Math.log10(1+S.b*f),dn=f>=1?-99:Math.log10(1-f);paths=U.map(u=>{const y=[0];let w=0;for(let t=0;t<T;t++){w=Math.max(-99,w+(u[t]<p?up:dn));y.push(w)}return y});
  med=[];for(let t=0;t<=T;t++){const col=paths.map(y=>y[t]).sort((a,b)=>a-b);med.push((col[NP/2-1]+col[NP/2])/2)}fin=paths.map(y=>y[T]).sort((a,b)=>a-b)};
 const TT=two(B);
 const f1=figure(TT,ctx,'Capital de 40 jugadores a lo largo de 200 apuestas, en escala logarítmica',.85,(W,H)=>{const lo=clamp(Math.min(-2,fin[2]-1),-9,-2),hi=Math.max(3,fin[NP-3]+1),F=frame(W,H,0,T,lo,hi,[46,22,12,40]);
  const line=y=>y.map((v,t)=>(t?'L':'M')+r1(F.X(t))+' '+r1(F.Y(Math.max(v,lo-1)))).join(''),g=kellyG(S.p/100,S.b,S.f/100)/Math.LN10;
  return axes(F,{xl:'apuestas',yl:'capital (inicial = 1)',fy:v=>v===0?'1':'10'+sup(v),yt:ticks(lo,hi,5).filter(v=>Number.isInteger(v)),grid:1})+clip(F,paths.map(y=>pa(line(y),'s1 thin faint')).join('')+ln(F.l,F.Y(0),F.r,F.Y(0),'sd dash thin')+(isFinite(g)?ln(F.X(0),F.Y(0),F.X(T),F.Y(clamp(g*T,lo-1,hi+1)),'s2 dash'):'')+pa(line(med),'s4 w3'))},{max:360});
 const f2=figure(TT,ctx,'Crecimiento esperado por apuesta según la fracción apostada',.85,(W,H)=>{const p=S.p/100,b=S.b,ks=Math.max(0,p-(1-p)/b),top=Math.max(.02,kellyG(p,b,ks))*1.25,F=frame(W,H,0,1,-top,top,[46,22,12,40]),f=S.f/100,g=kellyG(p,b,f);
  return axes(F,{xl:'fracción apostada',yl:'crecimiento por apuesta',fx:v=>Math.round(v*100)+'%',fy:v=>num(v*100,1)+'%',xt:[0,.25,.5,.75,1]})+clip(F,pa(curve(x=>kellyG(p,b,x),F,0,.999,300),'s2 w3')+ln(F.X(ks),F.t,F.X(ks),F.b,'sd dash thin')+ci(F.X(f),F.Y(clamp(g,-top*1.05,top)),6,'f4'))+tx(F.X(ks)+5,F.t+13,'Kelly','halo')},{max:360});
 key(B,[['Cada jugador',1],['Jugador mediano',4],['Tendencia teórica',2]]);
 const st=stats(B,['Fracción de Kelly f*','Crecimiento compuesto por apuesta','Capital mediano al final','Jugadores que terminan con menos de lo inicial','Ganancia promedio por apuesta (aritmética)']),nt=note(B);
 function go(){sim();const p=S.p/100,b=S.b,f=S.f/100,ks=p-(1-p)/b,g=kellyG(p,b,f),m=(fin[NP/2-1]+fin[NP/2])/2,lose=fin.filter(v=>v<0).length;
  st(ks>0?pct(ks,1):'0%: no hay ventaja',isFinite(g)?num((Math.exp(g)-1)*100,2)+'%':'−100%',m<-20?'0 (ruina)':m>6||m<-3?'× 10'+sup(Math.round(m)):'× '+num(10**m,m<0?3:m<1?2:0),lose+' de '+NP,num(f*(p*b-(1-p))*100,2)+'%');st.mark(1,g>1e-9?'ok':g<-1e-9?'no':'');
  nt(ks<=0?'Sin ventaja (p·b ≤ q) Kelly dice que no apuestes nada: cualquier fracción positiva tiene crecimiento negativo.'
   :f===0?'Sin apostar no pasa nada. Sube la fracción.'
   :f>=1?'Apostando todo, la primera pérdida te deja en cero y ya no hay con qué volver. La ganancia promedio por apuesta es la más alta de todas, pero ese promedio lo sostienen caminos que casi nunca ocurren.'
   :g<0?`Sobre-apuesta: cada apuesta tiene valor esperado positivo (+${num(f*(p*b-(1-p))*100,1)}% del capital en promedio) y aun así el capital típico se hunde. Las pérdidas pesan más que las ganancias porque se multiplican: perder 50% exige ganar 100% para volver. El crecimiento se hace cero cerca del doble de Kelly.`
   :f<ks*.85?`Por debajo de Kelly: creces más lento, con caminos mucho menos violentos. Medio Kelly da cerca de 75% del crecimiento con la mitad de los sustos; por eso en la práctica casi nadie apuesta Kelly completo, y menos cuando p es una estimación.`
   :f<=ks*1.15?`Cerca de Kelly (f* = p − q/b = ${pct(ks,1)}): el crecimiento compuesto es el máximo posible. Aun así, mira lo separados que quedan los 40 jugadores: Kelly es agresivo.`
   :'Pasaste de Kelly: más riesgo y menos crecimiento a la vez. A la derecha del máximo no hay ninguna razón para estar.');f1.paint();f2.paint()}
 deal();go()});

// q4 · Hacer mercado contra informados
const mmLike=(V,bid,ask,h,al,side)=>{const nz=(1-al)*Math.max(0,1-h/5);return side>0?al*(V>ask)+nz/2:side<0?al*(V<bid)+nz/2:al*(V>=bid&&V<=ask)+(1-al)-nz};
const mmPost=(post,bid,ask,h,al,side)=>{let s=0;const o=post.map((p,i)=>{const v=p*mmLike(90+i,bid,ask,h,al,side);s+=v;return v});return s>0?o.map(v=>v/s):post};
const mmMean=post=>post.reduce((s,p,i)=>s+p*(90+i),0);
const mmTrade=(V,bid,ask,h,al,r)=>{if(r()<al)return[V>ask?1:V<bid?-1:0,1];if(r()<Math.max(0,1-h/5))return[r()<.5?1:-1,0];return[0,0]};
const mmSim=(h,al,bayes,N,seed)=>{const r=rng(seed);let tot=0;for(let g=0;g<N;g++){const V=r.int(90,110);let post=new Array(21).fill(1/21),pnl=0;for(let t=0;t<20;t++){const mid=bayes?mmMean(post):100,bid=mid-h,ask=mid+h,[s]=mmTrade(V,bid,ask,h,al,r);if(s>0)pnl+=ask-V;else if(s<0)pnl+=V-bid;if(bayes)post=mmPost(post,bid,ask,h,al,s)}tot+=pnl}return tot/N};
const labMM=lab('Hacer mercado contra gente que sabe más','Tú pones precio de compra y de venta. Algunos operadores conocen el valor real y otros no. Sobrevive 20 rondas.',
['Cotizas compra a 99 y venta a 101 para algo que, según lo que sabes, vale 100 en promedio. Llega alguien y te compra a 101. ¿Qué haces con tus precios?',['Los dejas igual: acabas de ganar 1','Los subes: esa compra es una señal de que vale más','Bajas la venta para vender más'],1,
 'Quien conoce el valor real solo te compra cuando vale más que tu precio de venta. No sabes si este comprador era de esos, pero la compra hace más probable que el valor esté arriba: tu estimado tiene que subir, y tus dos precios con él. Si no los mueves, los informados te siguen comprando barato hasta el final. El spread existe para que lo que ganas con los desinformados pague lo que pierdes con los informados.'],
(B,ctx)=>{const S={al:30,mid:100,h:1,bayes:false};let r,V,post,hist,inv,cash,seed=4,over;const c=ctl(B);
 slider(c,'Operadores que conocen el valor real',0,80,5,S.al,v=>v+'%',v=>{S.al=v;fresh();go()});
 const sm=slider(c,'Tu precio medio',85,115,.5,S.mid,v=>num(v,1),v=>{S.mid=v;go()});slider(c,'Mitad del spread',.5,5,.5,S.h,v=>'± '+num(v,1),v=>{S.h=v;go()});check(c,'Mostrar lo que concluiría un bayesiano',false,v=>{S.bayes=v;go()});
 function fresh(){r=rng(seed*977+S.al);V=r.int(90,110);post=new Array(21).fill(1/21);hist=[];inv=0;cash=0;over=false}
 const rw=row(B),bGo=btn(rw,'Cotizar y ver quién llega',()=>{if(over)return;const bid=S.mid-S.h,ask=S.mid+S.h,[s,inf]=mmTrade(V,bid,ask,S.h,S.al/100,r);hist.push({bid,ask,s,inf});if(s>0){inv--;cash+=ask}else if(s<0){inv++;cash-=bid}post=mmPost(post,bid,ask,S.h,S.al/100,s);if(hist.length>=20)over=true;go()},'go');
 btn(rw,'Nueva partida',()=>{seed++;fresh();S.mid=100;sm.set(100);go()});const tbx=table(B);
 btn(rw,'Simular 2,000 partidas con este spread',()=>{const a=S.al/100;tbx.innerHTML='<tr><th>Estrategia (± '+num(S.h,1)+')</th><th>Resultado medio</th></tr><tr><td>Precio medio fijo en 100</td><td>'+num(mmSim(S.h,a,false,2000,5),1)+'</td></tr><tr><td>Precio medio que sigue las señales</td><td>'+num(mmSim(S.h,a,true,2000,5),1)+'</td></tr>'});
 const fig=figure(B,ctx,'Tus cotizaciones ronda por ronda y las operaciones que te hicieron',w=>clamp(w*.62,220,330)+(S.bayes?120:0),(W,H)=>{const H1=H-(S.bayes?120:0),all=hist.flatMap(h=>[h.bid,h.ask]).concat([S.mid-S.h,S.mid+S.h,88,112]),F=frame(W,H1,.3,21,Math.min(...all)-1,Math.max(...all)+1,[36,22,10,40]),X=F.X,Y=F.Y;
  let g=axes(F,{xl:'ronda',yl:'precio',xt:[1,5,10,15,20],grid:1});
  hist.forEach((h,i)=>{const x=X(i+1);g+=ln(x,Y(h.bid),x,Y(h.ask),'sd w3');if(h.s>0)g+=pg([[x,Y(h.ask)-11],[x-6,Y(h.ask)-1],[x+6,Y(h.ask)-1]],'f5');if(h.s<0)g+=pg([[x,Y(h.bid)+11],[x-6,Y(h.bid)+1],[x+6,Y(h.bid)+1]],'f2');if(over&&h.inf&&h.s)g+=`<circle class="s4 thin" cx="${r1(x)}" cy="${r1(h.s>0?Y(h.ask)-6:Y(h.bid)+6)}" r="10"/>`});
  if(!over){const x=X(hist.length+1);g+=ln(x,Y(S.mid-S.h),x,Y(S.mid+S.h),'s1 w4')+ci(x,Y(S.mid),3,'f0')}else g+=ln(F.l,Y(V),F.r,Y(V),'s4 dash')+tx(F.r-4,Y(V)-6,'valor real: '+V,'t4 halo','end');
  if(S.bayes){const G=frame(W,H,89.5,110.5,0,Math.max(.12,...post)*1.1,[36,H1+24,10,24]);g+=tx(G.l,G.t-8,'Probabilidad de cada valor posible')+axes(G,{xt:[90,95,100,105,110],yt:[]});post.forEach((p,i)=>{g+=rc(G.X(90+i-.4),G.Y(p),G.X(90+i+.4)-G.X(90+i-.4),G.b-G.Y(p),over&&90+i===V?'f4':'f3')})}return g},{min:220,max:460});
 key(B,[['Te compraron a tu precio de venta',5,1],['Te vendieron a tu precio de compra',2,1],['Tu próxima cotización',1],['Al final: operaciones de informados',4]]);
 const st=stats(B,['Ronda','Compras a / vendes a','Inventario','Caja','Resultado valorando a tu precio medio','Resultado real']),nt=note(B);
 function go(){const n=hist.length,last=hist[n-1],a=S.al/100;bGo.disabled=over;let pi=0,pn=0;for(const h of hist){const v=h.s>0?h.ask-V:h.s<0?V-h.bid:0;if(h.inf)pi+=v;else pn+=v}
  st(over?'20 de 20: terminó':(n+1)+' de 20',num(S.mid-S.h,1)+' / '+num(S.mid+S.h,1),(inv>0?'+':'')+inv,num(cash,1),num(cash+inv*S.mid,1),over?num(cash+inv*V,1):'se sabe al final');st.mark(5,over?(cash+inv*V>=0?'ok':'no'):'');
  const bm=mmMean(post);
  nt(over?`El valor real era ${V}. Con los desinformados ${pn>=0?'ganaste '+num(pn,1):'perdiste '+num(-pn,1)} y con los informados ${pi<0?'perdiste '+num(-pi,1):'quedaste en '+num(pi,1)}. Total: ${num(cash+inv*V,1)}. Con un informado nunca ganas: solo opera cuando tu precio está del lado equivocado del valor (selección adversa). Con un desinformado ganas el spread solo si tu precio medio está cerca del valor; si está lejos, también le regalas dinero a él. ${Math.abs(inv)>3?'Terminaste con inventario '+(inv>0?'+':'')+inv+': un solo lado te operó muchas veces y no moviste el precio lo suficiente. ':''}Prueba otra partida moviendo el precio medio después de cada operación.`
   :!n?`El activo vale un número entero entre 90 y 110; todos igual de probables. Un ${S.al}% de los que llegan conoce ese valor y solo opera si le conviene. El resto compra o vende por sus propias razones, pero cuanto más ancho tu spread, menos de ellos aceptan (con ± 5 no viene ninguno). Fija precio medio y spread, y pulsa el botón.`
   :(last.s>0?`Te compraron a ${num(last.ask,1)}. Quedaste con una unidad menos. `:last.s<0?`Te vendieron a ${num(last.bid,1)}. Quedaste con una unidad más. `:`Nadie operó. Eso también informa: un informado se abstiene cuando el valor está dentro de tu spread. `)
    +(S.bayes?`Un bayesiano, con todo lo visto, estima el valor en ${num(bm,1)}${Math.abs(bm-S.mid)>=1?` y tu precio medio está en ${num(S.mid,1)}: ${bm>S.mid?'estás vendiendo barato':'estás comprando caro'}.`:', cerca de tu precio medio.'}`
     :last.s?`¿Fue alguien que sabía, o un desinformado? No lo ves, pero ${last.s>0?'una compra':'una venta'} hace más probable que el valor esté ${last.s>0?'arriba':'abajo'}. ¿Mueves tu precio medio?`:''));fig.paint()}
 fresh();go()});

// q5 · Constructor de opciones
const bsCall=(S,K,s,T)=>{const v=s*Math.sqrt(T),d1=(Math.log(S/K)+v*v/2)/v;return S*Phi(d1)-K*Phi(d1-v)};
const OPT=[['Call comprada',[['C',1,'a']],'Pagas una prima por el derecho a comprar en el strike. Pérdida limitada a la prima; ganancia sin tope si sube.'],['Put comprada',[['P',1,'a']],'Pagas por el derecho a vender en el strike. Ganas si cae; lo más que pierdes es la prima.'],
 ['Call vendida',[['C',-1,'a']],'Cobras la prima y quedas obligado a vender en el strike. Ganancia limitada a la prima; pérdida sin tope si sube.'],['Covered call',[['S',1],['C',-1,'b']],'Tienes la acción y vendes una call encima. Cobras la prima a cambio de renunciar a las subidas sobre el strike. La caída sigue siendo toda tuya.'],
 ['Put protectora',[['S',1],['P',1,'a']],'Tienes la acción y compras una put: un seguro. Pierdes como mucho hasta el strike, más la prima. La forma es la de una call.'],['Straddle',[['C',1,'a'],['P',1,'a']],'Call y put con el mismo strike. No apuestas a la dirección sino al tamaño del movimiento: ganas si se mueve más de lo que costaron las dos primas.'],
 ['Bull call spread',[['C',1,'a'],['C',-1,'b']],'Compras una call y vendes otra más arriba para abaratarla. Ganancia y pérdida quedan limitadas.'],['Mariposa (butterfly)',[['C',1,'a'],['C',-2,'m'],['C',1,'b']],'Apuestas a que termina cerca del strike central. Cuesta poco y paga poco; es lo contrario de un straddle.'],
 ['Sintético: call menos put',[['C',1,'a'],['P',-1,'a']],'Comprar la call y vender la put del mismo strike da exactamente la recta de tener la acción. Eso es la paridad put-call: C − P = S − K (sin intereses).']];
const optCalc=(k,K1,K2,sig,T)=>{const S0=100,Ks={a:K1,b:Math.max(K2,K1+1),m:(K1+Math.max(K2,K1+1))/2},legs=OPT[k][1].map(([t,q,kk])=>{const K=Ks[kk],c=t==='S'?0:bsCall(S0,K,sig,T);return{t,q,K,prem:t==='C'?c:t==='P'?c-S0+K:0}});
 const pay=(l,x)=>l.t==='S'?x-S0:(l.t==='C'?Math.max(0,x-l.K):Math.max(0,l.K-x))-l.prem,f=x=>legs.reduce((s,l)=>s+l.q*pay(l,x),0),up=legs.reduce((s,l)=>s+(l.t==='P'?0:l.q),0);
 const ks=[0,...legs.filter(l=>l.t!=='S').map(l=>l.K)],vals=ks.map(f),be=[];for(let x=.25;x<=400;x+=.25){const a=f(x-.25),b=f(x);if((a<0&&b>=0)||(a>=0&&b<0))be.push(x-.25+.25*a/(a-b))}
 const mu=Math.log(S0)-sig*sig*T/2,sd=sig*Math.sqrt(T);let pw=0,ev=0;for(let i=0;i<4000;i++){const z=-6+12*(i+.5)/4000,x=Math.exp(mu+sd*z),w=Math.exp(-z*z/2)/Math.sqrt(TAU)*12/4000,v=f(x);ev+=w*v;if(v>0)pw+=w}
 return{legs,f,be,max:up>1e-9?Infinity:Math.max(...vals),min:up<-1e-9?-Infinity:Math.min(...vals),pw,ev,net:legs.reduce((s,l)=>s+l.q*l.prem,0)}};
const labOption=lab('Opciones: arma el gráfico de ganancias','Combina calls, puts y la acción. Mira la forma del resultado al vencimiento, dónde empatas y cuánto puedes perder.',
['Compras una call con strike 100 y pagas una prima de 5. Al vencimiento la acción está en 103. ¿Cómo te fue?',['Ganaste 3: terminó arriba del strike','Perdiste 2: ejerces y recuperas 3 de los 5','Perdiste los 5: la prima completa'],1,
 'Ejercer te deja comprar a 100 algo que vale 103: eso vale 3. Pero pagaste 5 por ese derecho, así que el resultado es 3 − 5 = −2. Que la opción termine «en el dinero» no significa que ganaste: el punto de equilibrio de una call comprada es strike + prima = 105. Debajo de 100 no ejerces y pierdes exactamente la prima, nunca más.'],
(B,ctx)=>{const S={k:0,K1:100,K2:110,sig:30,days:90,x:103,legs:false},c=ctl(B);let M;
 pick(c,'Estrategia',OPT.map(o=>o[0]),0,i=>{S.k=i;go()});slider(c,'Strike principal',80,120,1,S.K1,v=>String(v),v=>{S.K1=v;go()});slider(c,'Strike alto (si la estrategia usa dos)',85,135,1,S.K2,v=>String(v),v=>{S.K2=v;go()});
 slider(c,'Volatilidad anual',10,80,1,S.sig,v=>v+'%',v=>{S.sig=v;go()});slider(c,'Días al vencimiento',7,365,1,S.days,v=>v+' días',v=>{S.days=v;go()});slider(c,'Precio de la acción al vencimiento',50,150,1,S.x,v=>String(v),v=>{S.x=v;go()});check(c,'Ver cada pieza por separado',false,v=>{S.legs=v;go()});
 const fig=figure(B,ctx,'Ganancia o pérdida al vencimiento según el precio final de la acción',.68,(W,H)=>{let lo=0,hi=0;for(let x=50;x<=150;x+=1){const v=M.f(x);lo=Math.min(lo,v);hi=Math.max(hi,v)}const pad=Math.max(4,(hi-lo)*.12),F=frame(W,H,50,150,lo-pad,hi+pad,[40,22,12,40]),X=F.X,Y=F.Y;
  const pts=[];for(let x=50;x<=150;x+=.5)pts.push([x,M.f(x)]);const area=sgn=>'M'+X(50)+' '+r1(Y(0))+pts.map(([x,v])=>'L'+r1(X(x))+' '+r1(Y(sgn*v>0?v:0))).join('')+'L'+X(150)+' '+r1(Y(0))+'Z';
  let g=pa(area(1),'a2')+pa(area(-1),'a5');if(S.legs)M.legs.forEach((l,i)=>{g+=pa(curve(x=>l.q*(l.t==='S'?x-100:(l.t==='C'?Math.max(0,x-l.K):Math.max(0,l.K-x))-l.prem),F,50,150,200),'s'+[1,3,4][i%3]+' dash thin')});
  g+=ln(F.l,Y(0),F.r,Y(0),'ax')+ln(X(100),F.t,X(100),F.b,'sd dot thin')+pa(pts.map(([x,v],i)=>(i?'L':'M')+r1(X(x))+' '+r1(Y(v))).join(''),'s0 w3')+M.be.filter(b=>b>50&&b<150).map(b=>ci(X(b),Y(0),4.5,'f4')).join('')+ln(X(S.x),F.t,X(S.x),F.b,'sd dash thin')+ci(X(S.x),Y(M.f(S.x)),6,M.f(S.x)>=0?'f2':'f5');
  return axes(F,{xl:'precio de la acción al vencimiento',yl:'ganancia por acción',xt:[50,75,100,125,150],fy:v=>String(Math.round(v)).replace('-','−')})+clip(F,g)+tx(X(100)+4,F.t+13,'hoy: 100','halo')});
 const st=stats(B,['Primas','Ganancia máxima','Pérdida máxima','Empatas en','Resultado si termina en ese precio','Probabilidad de ganar según el modelo']),leg=small(B,''),nt=note(B);
 small(B,'<b>Supuestos.</b> La acción vale 100 hoy, sin intereses ni dividendos. Las primas salen de Black-Scholes con la volatilidad que elijas; el gráfico es el resultado al vencimiento, por acción. Con esas primas, la ganancia esperada de cualquier combinación bajo el propio modelo es cero: las estrategias cambian la forma del riesgo, no regalan valor.');
 function go(){M=optCalc(S.k,S.K1,S.K2,S.sig/100,S.days/365);const v=M.f(S.x),m=x=>isFinite(x)?num(x,2):'sin límite';
  st(Math.abs(M.net)<.005?'se compensan':M.net>0?'pagas '+num(M.net,2):'cobras '+num(-M.net,2),m(M.max),isFinite(M.min)?num(-M.min,2):'sin límite',M.be.length?M.be.map(b=>num(b,1)).join(' y '):'ningún precio',(v>=0?'+':'')+num(v,2),pct(M.pw));st.mark(4,v>=0?'ok':'no');st.mark(2,isFinite(M.min)?'':'no');
  leg.innerHTML=M.legs.map(l=>l.t==='S'?'Tienes la acción (comprada a 100)':`${l.q>0?'Compras':'Vendes'} ${Math.abs(l.q)>1?Math.abs(l.q)+' ':''}${l.t==='C'?'call':'put'}${Math.abs(l.q)>1?'s':''} strike ${num(l.K,l.K%1?1:0)}: prima ${num(l.prem,2)}`).join(' · ');
  nt(`<b>${OPT[S.k][0]}.</b> ${OPT[S.k][2]}${S.K2<=S.K1&&OPT[S.k][1].some(l=>l[2]==='b')?' (El strike alto debe quedar por encima del principal; lo ajusté a '+(S.K1+1)+'.)':''} Sube la volatilidad o los días y mira las primas: más incertidumbre encarece tanto calls como puts.`);fig.paint()}
 go()});

// l5 · Transformación lineal y vectores propios
const eig2=(a,b,c,d)=>{const tr=a+d,det=a*d-b*c,disc=tr*tr-4*det;if(disc<-1e-9)return{tr,det,cx:1,re:tr/2,im:Math.sqrt(-disc)/2,vals:[],vecs:[]};const s=Math.sqrt(Math.max(0,disc)),vals=[(tr+s)/2,(tr-s)/2];
 if(Math.abs(b)<1e-9&&Math.abs(c)<1e-9&&Math.abs(a-d)<1e-9)return{tr,det,vals,vecs:[],all:1};
 const vec=l=>{let v=Math.abs(b)>1e-9?[b,l-a]:Math.abs(c)>1e-9?[l-d,c]:Math.abs(l-a)<Math.abs(l-d)?[1,0]:[0,1];const n=Math.hypot(v[0],v[1]);return[v[0]/n,v[1]/n]};
 return{tr,det,vals,vecs:s<1e-9?[vec(vals[0])]:[vec(vals[0]),vec(vals[1])],rep:s<1e-9}};
const labLin=lab('Una matriz mueve el plano','Arrastra a dónde van los dos vectores base y mira qué le pasa a todo lo demás: áreas, direcciones y los vectores que no giran.',
['Una matriz gira todo el plano 90°. ¿Tiene algún vector propio real, es decir, algún vector que al transformarlo conserve su dirección?',['Sí, los que están sobre los ejes','No: todos los vectores cambian de dirección','Sí, cualquiera, porque una rotación no cambia longitudes'],1,
 'Un vector propio cumple Av = λv: la matriz solo lo estira o lo voltea, sin sacarlo de su recta. En una rotación de 90° todo vector termina perpendicular a donde empezó, así que ninguno lo cumple. El álgebra lo confirma: λ² + 1 = 0 no tiene raíces reales (son ±i). Conservar la longitud no es lo mismo que conservar la dirección.'],
(B,ctx)=>{const PRE=[['Simétrica',[2,1,1,2]],['Escala',[2,0,0,.5]],['Cizalla',[1,1,0,1]],['Rotación de 90°',[0,-1,1,0]],['Reflexión',[0,1,1,0]],['Proyección',[1,0,0,0]],['Identidad',[1,0,0,1]]];let A=PRE[0][1].slice(),th=30,FR=null;const c=ctl(B);
 pick(c,'Empezar desde',PRE.map(p=>p[0]),0,i=>{A=PRE[i][1].slice();go()});slider(c,'Dirección del vector de prueba v',0,360,1,th,v=>v+'°',v=>{th=v;go()});
 const fig=figure(B,ctx,'El plano transformado por la matriz: cuadrícula, cuadrado unitario, vectores base y direcciones propias',1,(W,H)=>{const m=3.5,F=frame(W,H,-m*W/H,m*W/H,-m,m,[4,4,4,4]),X=F.X,Y=F.Y,[a,b,cc,d]=A,T=(x,y)=>[X(a*x+b*y),Y(cc*x+d*y)],E=eig2(a,b,cc,d);FR=F;let g='';
  for(let k=-6;k<=6;k++)g+=ln(X(k),F.t,X(k),F.b,'gr')+ln(F.l,Y(k),F.r,Y(k),'gr');for(let k=-6;k<=6;k++){const p=T(k,-9),q=T(k,9),r=T(-9,k),s=T(9,k);g+=ln(p[0],p[1],q[0],q[1],'s1 thin faint')+ln(r[0],r[1],s[0],s[1],'s1 thin faint')}
  g+=pg([T(0,0),T(1,0),T(1,1),T(0,1)],E.det<0?'a5':'a1');E.vecs.forEach((v,i)=>{const sg=v[1]>1e-9?-2.6:2.6;g+=ln(X(-9*v[0]),Y(-9*v[1]),X(9*v[0]),Y(9*v[1]),'s2 dash')+tx(clamp(X(sg*v[0])+6,F.l+4,F.r-64),clamp(Y(sg*v[1])-6,F.t+14,F.b-6),'λ = '+num(E.vals[E.rep?0:i],2),'t2 halo')});
  const vx=Math.cos(th*Math.PI/180),vy=Math.sin(th*Math.PI/180),u=1.6;g+=arrow(X(0),Y(0),X(u*vx),Y(u*vy),'sd',8)+arrow(X(0),Y(0),...T(u*vx,u*vy),'s4 w3',9)+arrow(X(0),Y(0),...T(1,0),'s1',8)+arrow(X(0),Y(0),...T(0,1),'s3',8)+tx(X(u*vx)+5,Y(u*vy)-5,'v','halo');
  h1.place();h2.place();return clip(F,g)},{max:440});
 const snap=v=>clamp(Math.round(v*10)/10,-3,3);
 const h1=handle(fig,'Imagen del primer vector base (primera columna de la matriz). Flechas para moverla.',{c:'f1',F:()=>FR,get:()=>[A[0],A[2]],set(x,y){A[0]=snap(x);A[2]=snap(y);go()}}),h2=handle(fig,'Imagen del segundo vector base (segunda columna). Flechas para moverla.',{c:'f3',F:()=>FR,get:()=>[A[1],A[3]],set(x,y){A[1]=snap(x);A[3]=snap(y);go()}});
 key(B,[['A·e₁, primera columna (arrástrala)',1],['A·e₂, segunda columna (arrástrala)',3],['Vector de prueba v','d'],['A·v',4],['Direcciones propias',2]]);
 const st=stats(B,['Matriz A (filas)','Determinante = factor de área','Traza','Valores propios','Ángulo entre v y A·v']),nt=note(B);
 function go(){const[a,b,cc,d]=A,E=eig2(a,b,cc,d),vx=Math.cos(th*Math.PI/180),vy=Math.sin(th*Math.PI/180),wx=a*vx+b*vy,wy=cc*vx+d*vy,L=Math.hypot(wx,wy),ang=L>1e-9?Math.acos(clamp((vx*wx+vy*wy)/L,-1,1))*180/Math.PI:NaN,n=x=>num(x,Math.abs(x*10%10)>1e-6?1:0);
  st(`[${n(a)}  ${n(b)}] [${n(cc)}  ${n(d)}]`,num(E.det,2),num(E.tr,2),E.cx?`${num(E.re,2)} ± ${num(E.im,2)}i`:E.vals.map(v=>num(v,2)).join(' y '),isNaN(ang)?'A·v = 0':num(ang,0)+'°');const al=ang<2.5||ang>177.5;st.mark(4,al?'ok':'');
  nt((al&&!E.all?`<b>Alineados.</b> v quedó sobre su propia recta: es un vector propio y A lo multiplica por ${num((ang>90?-1:1)*L,2)}. `:'')
   +(E.cx?'Valores propios complejos: no hay ninguna recta que la transformación deje en su sitio. Todo vector gira. Mueve v y verás que el ángulo con A·v nunca llega a 0° ni a 180°.'
   :E.all?'Múltiplo de la identidad: todos los vectores son propios, con el mismo valor.'
   :Math.abs(E.det)<1e-9?'Determinante 0: la matriz aplasta todo el plano sobre una recta (o un punto). El área se pierde, un valor propio es 0 y no existe inversa: no se puede deshacer.'
   :E.rep?'Valor propio repetido con una sola dirección propia (como en una cizalla): no alcanza para formar una base, así que la matriz no se puede diagonalizar.'
   :`Sobre cada recta verde los vectores no giran: solo se multiplican por su λ. Lleva v hasta una de ellas y el ángulo baja a 0° (o 180° si λ es negativo). El producto de los valores propios es el determinante (${num(E.det,2)}) y su suma es la traza (${num(E.tr,2)}).`)
   +(E.det<-1e-9?' El determinante negativo indica que la orientación se invirtió (el cuadrado se pinta en rojo): el plano se volteó como una hoja.':''));fig.paint()}
 go()});

// x7 · Sobreajuste con polinomios
const lstsq=(A,y)=>{const m=A.length,n=A[0].length,R=A.map(r=>r.slice()),b=y.slice();for(let k=0;k<n;k++){let nr=0;for(let i=k;i<m;i++)nr+=R[i][k]*R[i][k];nr=Math.sqrt(nr);if(nr<1e-14)continue;const al=R[k][k]>0?-nr:nr,v=[];for(let i=k;i<m;i++)v.push(R[i][k]);v[0]-=al;let vn=0;for(const x of v)vn+=x*x;if(vn<1e-28)continue;
  for(let j=k;j<n;j++){let s=0;for(let i=k;i<m;i++)s+=v[i-k]*R[i][j];s*=2/vn;for(let i=k;i<m;i++)R[i][j]-=s*v[i-k]}let s=0;for(let i=k;i<m;i++)s+=v[i-k]*b[i];s*=2/vn;for(let i=k;i<m;i++)b[i]-=s*v[i-k]}
 const x=new Array(n).fill(0);for(let k=n-1;k>=0;k--){let s=b[k];for(let j=k+1;j<n;j++)s-=R[k][j]*x[j];x[k]=Math.abs(R[k][k])>1e-12?s/R[k][k]:0}return x};
const legRow=(x,d)=>{const t=2*x-1,p=[1,t];for(let k=2;k<=d;k++)p.push(((2*k-1)*t*p[k-1]-(k-1)*p[k-2])/k);return p.slice(0,d+1)};
const polyFit=(xs,ys,d,lam)=>{const A=xs.map(x=>legRow(x,d)),y=ys.slice();if(lam>0)for(let k=1;k<=d;k++){const r=new Array(d+1).fill(0);r[k]=Math.sqrt(lam);A.push(r);y.push(0)}const w=lstsq(A,y);return x=>legRow(x,d).reduce((s,p,i)=>s+p*w[i],0)};
const labOver=lab('Sobreajuste: cuando el modelo memoriza','Ajusta polinomios de grado cada vez mayor a 12 puntos con ruido y compara el error en esos puntos con el error en datos que el modelo no vio.',
['Ajustas un polinomio a 12 puntos con ruido. Al subir el grado, el error sobre esos 12 puntos baja hasta llegar a cero. ¿Qué pasa con el error sobre datos nuevos del mismo fenómeno?',['También baja: más grado siempre aproxima mejor','Baja al principio y después sube','No cambia: los datos nuevos no dependen del modelo'],1,
 'Con poco grado el modelo no puede seguir la forma real (subajuste) y falla en todos lados. Al subir el grado mejora en los dos conjuntos, hasta que empieza a perseguir el ruido de esos 12 puntos: el error de entrenamiento sigue bajando y el de datos nuevos se dispara. Un polinomio de grado 11 pasa exactamente por los 12 puntos y entre ellos hace cualquier cosa. El error de entrenamiento no mide lo que importa; por eso se separan datos de prueba.'],
(B,ctx)=>{const TRUE=x=>Math.sin(TAU*x),LAM=[0,1e-6,1e-5,1e-4,1e-3,1e-2,.1,1],S={d:3,sig:.25,li:0,test:false};let seed=2,xs,ys,tx_,ty,fits,errs;const c=ctl(B);
 slider(c,'Grado del polinomio',0,11,1,S.d,v=>String(v),v=>{S.d=v;go()});slider(c,'Ruido en los datos',.05,.6,.05,S.sig,v=>'σ = '+num(v,2),v=>{S.sig=v;data();go()});slider(c,'Regularización λ (ridge)',0,LAM.length-1,1,S.li,v=>LAM[v]?sci(LAM[v]):'0: apagada',v=>{S.li=v;fit();go()});check(c,'Mostrar los datos de prueba',false,v=>{S.test=v;go()});
 btn(row(B),'Sacar otros 12 puntos',()=>{seed++;data();go()});
 const rmse=(f,X,Y)=>Math.sqrt(X.reduce((s,x,i)=>s+(f(x)-Y[i])**2,0)/X.length);
 function data(){const r=rng(seed*31);xs=[];ys=[];for(let i=0;i<12;i++){const x=clamp((i+.5)/12+(r()-.5)*.05,0,1);xs.push(x);ys.push(TRUE(x)+S.sig*r.normal())}tx_=[];ty=[];for(let i=0;i<200;i++){const x=r();tx_.push(x);ty.push(TRUE(x)+S.sig*r.normal())}fit()}
 function fit(){fits=[];errs=[];for(let d=0;d<=11;d++){const f=polyFit(xs,ys,d,LAM[S.li]);fits.push(f);errs.push([rmse(f,xs,ys),rmse(f,tx_,ty)])}}
 const T2=two(B);
 const f1=figure(T2,ctx,'Los 12 puntos de entrenamiento, la curva verdadera y el polinomio ajustado',.8,(W,H)=>{const F=frame(W,H,0,1,-2.4,2.4,[30,12,10,24]),X=F.X,Y=F.Y;let g=pa(curve(TRUE,F,0,1),'sd dash');if(S.test)for(let i=0;i<200;i++)g+=ci(X(tx_[i]),Y(ty[i]),1.8,'f5 faint');
  g+=pa(curve(fits[S.d],F,0,1,400),'s4 w3');xs.forEach((x,i)=>{g+=ci(X(x),Y(ys[i]),4.5,'f1')});return axes(F,{xt:[0,.5,1],yt:[-2,-1,0,1,2]})+clip(F,g)},{max:340});
 const f2=figure(T2,ctx,'Error en entrenamiento y en datos nuevos según el grado',.8,(W,H)=>{const lg=v=>Math.log10(clamp(v,1e-3,1e3)),F=frame(W,H,0,11,-3.1,2.2,[42,22,12,40]),line=k=>errs.map((e,d)=>(d?'L':'M')+r1(F.X(d))+' '+r1(F.Y(lg(e[k])))).join('');
  return axes(F,{xl:'grado',yl:'error típico (escala log)',xt:[0,2,4,6,8,10],yt:[-3,-2,-1,0,1,2],fy:v=>v===0?'1':v>0?'1'+'0'.repeat(v):'0.'+'0'.repeat(-v-1)+'1',grid:1})+ln(F.X(S.d),F.t,F.X(S.d),F.b,'sd dash thin')+ln(F.l,F.Y(lg(S.sig)),F.r,F.Y(lg(S.sig)),'sd dot thin')+pa(line(0),'s1 w3')+pa(line(1),'s5 w3')+ci(F.X(S.d),F.Y(lg(errs[S.d][0])),5,'f1')+ci(F.X(S.d),F.Y(lg(errs[S.d][1])),5,'f5')+tx(F.r-4,F.Y(lg(S.sig))-5,'ruido','halo','end')},{max:340});
 key(B,[['Curva verdadera','d'],['Polinomio ajustado',4],['Error en los 12 puntos',1],['Error en 200 puntos nuevos',5]]);
 const st=stats(B,['Grado','Parámetros que ajusta','Error en entrenamiento','Error en datos nuevos','Grado que mejor generaliza']),nt=note(B);
 function go(){const e=errs[S.d];let best=0;errs.forEach((x,d)=>{if(x[1]<errs[best][1])best=d});st(String(S.d),String(S.d+1),e[0]<.0005?'0.000':num(e[0],3),e[1]>999?sci(e[1]):num(e[1],3),String(best));st.mark(3,S.d===best?'ok':e[1]>2*errs[best][1]?'no':'');
  nt((S.d<best&&e[1]>1.3*errs[best][1]?`Subajuste (underfitting): un polinomio de grado ${S.d} es demasiado rígido para una onda. Falla parecido en entrenamiento (${num(e[0],2)}) y en datos nuevos (${num(e[1],2)}): el problema es el modelo, no los datos. Eso es sesgo alto.`
   :S.d>best&&e[1]>1.3*errs[best][1]?`Sobreajuste (overfitting): en los 12 puntos el error es ${e[0]<.0005?'cero':num(e[0],3)} y en datos nuevos ${e[1]>999?sci(e[1]):num(e[1],2)}. La curva se retuerce para pasar por cada punto, ruido incluido, y entre ellos se dispara. Saca otros 12 puntos y mira cómo cambia entera: eso es varianza alta.`
   :`Buen equilibrio: el error en datos nuevos (${num(e[1],2)}) está cerca del ruido de los datos (${num(S.sig,2)}), que es el piso; ningún modelo puede bajar de ahí.`)
   +(LAM[S.li]?' Con regularización, el ajuste paga un costo por usar coeficientes grandes: un grado alto ya no puede retorcerse tanto. Súbela con grado 11 y mira el error de prueba.':' La línea roja tiene forma de U; la azul solo baja. Elegir el modelo mirando la azul siempre lleva al más complejo.'));f1.paint();f2.paint()}
 data();go()});

// ═════════════ MÁS LABORATORIOS ═════════════
// m10, n5 · Campo de pendientes y método de Euler (crecimiento logístico)
const eulerLab=ask=>lab('Crecimiento logístico: campo de pendientes y Euler','La ecuación solo dice hacia dónde ir en cada punto. Síguela con pasos de Euler y compárala con la solución exacta.',ask,
(B,ctx)=>{const K=100,S={r:.8,p0:10,h:1},c=ctl(B),ex=t=>K/(1+(K-S.p0)/S.p0*Math.exp(-S.r*t)),f=P=>S.r*P*(1-P/K);
 slider(c,'Tasa de crecimiento r',.2,2.4,.1,S.r,v=>num(v,1),v=>{S.r=v;go()});slider(c,'Población inicial',5,150,5,S.p0,v=>String(v),v=>{S.p0=v;go()});slider(c,'Tamaño del paso de Euler h',.1,2.5,.1,S.h,v=>'h = '+num(v,1),v=>{S.h=v;go()});
 const eul=()=>{const o=[[0,S.p0]];let P=S.p0,t=0;while(t<12-1e-9){const h=Math.min(S.h,12-t);P=clamp(P+h*f(P),-50,400);t+=h;o.push([t,P])}return o};
 const fig=figure(B,ctx,'Campo de pendientes de la ecuación logística, solución exacta y aproximación de Euler',.7,(W,H)=>{const F=frame(W,H,0,12,0,160,[38,22,12,40]),X=F.X,Y=F.Y;let g='';const nx=Math.round((F.r-F.l)/22),ny=Math.round((F.b-F.t)/20);
  for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const t=12*i/nx,P=160*j/ny,dx=X(1)-X(0),dy=(Y(1)-Y(0))*f(P),L=Math.hypot(dx,dy)/7;g+=ln(X(t)-dx/L,Y(P)-dy/L,X(t)+dx/L,Y(P)+dy/L,'sd thin')}
  const E=eul();g+=ln(F.l,Y(K),F.r,Y(K),'s1 dash thin')+pa(curve(ex,F,0,12),'s2 w3')+pa(E.map((p,i)=>(i?'L':'M')+r1(X(p[0]))+' '+r1(Y(p[1]))).join(''),'s4')+E.map(p=>ci(X(p[0]),Y(p[1]),3,'f4')).join('');
  return axes(F,{xl:'tiempo',yl:'población P',xt:[0,3,6,9,12],yt:[0,50,100,150]})+clip(F,g)+tx(F.r-4,Y(K)-6,'capacidad K = 100','t1 halo','end')});
 key(B,[['Pendiente que dicta la ecuación','d'],['Solución exacta',2],['Euler',4]]);
 const st=stats(B,['Pasos de Euler hasta t = 12','Mayor error de Euler en el camino','Ritmo de crecimiento al inicio, en P₀','Ritmo máximo, en P = 50','Punto de inflexión de la solución']),nt=note(B);
 function go(){const E=eul(),e=Math.max(...E.map(p=>Math.abs(p[1]-ex(p[0])))),ti=Math.log((K-S.p0)/S.p0)/S.r;st(String(E.length-1),num(e,2),num(f(S.p0),2),num(S.r*K/4,2),S.p0<K/2?'t = '+num(ti,2):'ninguno');st.mark(1,e<1?'ok':e>10?'no':'');
  nt((S.r*S.h>2?`Con r·h = ${num(S.r*S.h,2)} &gt; 2, Euler se pasa de largo en cada paso y rebota alrededor de K en vez de acercarse. La ecuación no hace eso: es un defecto del método con pasos grandes. Achica h.`
   :S.r*S.h>1?`Con r·h = ${num(S.r*S.h,2)} entre 1 y 2, Euler llega a K zigzagueando por encima y por debajo. Cada paso usa la pendiente del inicio del intervalo y la mantiene demasiado tiempo.`
   :`Euler avanza en línea recta con la pendiente del punto donde está: Pₙ₊₁ = Pₙ + h·f(Pₙ). Con h = ${num(S.h,1)} lo más que se aleja de la solución exacta es ${num(e,2)}; con la mitad de paso, más o menos la mitad de error.`)
   +` dP/dt = r·P·(1 − P/K) es una parábola en P: vale 0 en P = 0 y en P = K (equilibrios) y es máxima en K/2. ${S.p0>K?'Empezando sobre K la pendiente es negativa y la población baja hacia K.':S.p0>=K/2?'Empezando de K/2 para arriba ya no hay tramo acelerado: la población crece cada vez más lento hasta K, sin punto de inflexión.':'Por eso la curva tiene forma de S, con su punto de inflexión en P = 50.'}`);fig.paint()}
 go()});

// i4 · Cournot: mejores respuestas
const labCournot=lab('Cournot: dos empresas eligiendo cantidades','Cada empresa responde lo mejor que puede a la cantidad de la otra. Mira hacia dónde lleva ese ir y venir.',
['Dos empresas idénticas venden el mismo producto y eligen cuánto producir al mismo tiempo. Entre las dos, ¿cuánto producen comparado con un monopolio y con competencia perfecta?',['Lo mismo que un monopolio: se reparten esa cantidad','Más que un monopolio y menos que en competencia perfecta','Lo mismo que en competencia perfecta: basta un rival'],1,
 'Con demanda P = 100 − Q y costo 10 por unidad: un monopolio produce 45, la competencia perfecta 90 y el duopolio de Cournot 60 (30 cada una). A las dos les iría mejor produciendo 22.5, pero si la otra produce 22.5, mi mejor respuesta es 33.75: el acuerdo no se sostiene solo. El equilibrio de Nash es el punto donde ninguna quiere moverse.'],
(B,ctx)=>{const A=100,S={c1:10,c2:10};let q=[10,50],path=[[10,50]],turn=0,from=0;const c=ctl(B),br=(i,o)=>Math.max(0,(A-(i?S.c2:S.c1)-o)/2);
 slider(c,'Costo por unidad de la empresa 1',0,40,2,S.c1,v=>'$'+v,v=>{S.c1=v;pl.ready();go()});slider(c,'Costo por unidad de la empresa 2',0,40,2,S.c2,v=>'$'+v,v=>{S.c2=v;pl.ready();go()});
 const pl=player(B,ctx,{ms:650,cap:60,stepLabel:'Responde la siguiente empresa',resetLabel:'Otro punto de partida',step(){q[turn]=br(turn,q[1-turn]);turn=1-turn;path.push(q.slice());return Math.abs(q[0]-br(0,q[1]))+Math.abs(q[1]-br(1,q[0]))>.05},paint:go,reset(){q=[[10,50],[55,5],[45,45],[2,3]][++from%4].slice();path=[q.slice()];turn=0}});
 const fig=figure(B,ctx,'Funciones de mejor respuesta de las dos empresas y el camino de respuestas sucesivas',.85,(W,H)=>{const F=frame(W,H,0,100,0,100,[38,22,12,40]),X=F.X,Y=F.Y,n1=(A-2*S.c1+S.c2)/3,n2=(A-2*S.c2+S.c1)/3;
  let g=ln(X(br(0,0)),Y(0),X(0),Y(A-S.c1),'s1 w3')+ln(X(0),Y(br(1,0)),X(A-S.c2),Y(0),'s3 w3')+pa(path.map((p,i)=>(i?'L':'M')+r1(X(p[0]))+' '+r1(Y(p[1]))).join(''),'s4')+path.map(p=>ci(X(p[0]),Y(p[1]),2.5,'f4')).join('')+`<circle class="s2 w3" cx="${r1(X(n1))}" cy="${r1(Y(n2))}" r="8"/>`+ci(X(q[0]),Y(q[1]),5.5,'f0');
  return axes(F,{xl:'cantidad de la empresa 1',yl:'cantidad de la empresa 2',xt:[0,25,50,75,100],yt:[0,25,50,75,100],grid:1})+clip(F,g)});
 key(B,[['Mejor respuesta de la empresa 1',1],['Mejor respuesta de la empresa 2',3],['Camino de respuestas',4],['Equilibrio de Nash',2]]);
 const st=stats(B,['Cantidades ahora','Precio','Ganancia de la empresa 1','Ganancia de la empresa 2','Equilibrio de Nash','Si actuaran como un solo monopolio']),nt=note(B);
 function go(){const P=Math.max(0,A-q[0]-q[1]),n1=(A-2*S.c1+S.c2)/3,n2=(A-2*S.c2+S.c1)/3,cm=Math.min(S.c1,S.c2),qm=(A-cm)/2,at=Math.abs(q[0]-n1)+Math.abs(q[1]-n2)<.3;
  st(num(q[0],1)+' y '+num(q[1],1),money(P),usd((P-S.c1)*q[0]),usd((P-S.c2)*q[1]),num(n1,1)+' y '+num(n2,1),'total '+num(qm,1)+', precio '+money(A-qm));
  nt(at?`Equilibrio de Nash: cada empresa ya está dando su mejor respuesta a la otra, así que ninguna gana nada cambiando sola. Producen ${num(n1+n2,1)} entre las dos, más que un monopolio (${num(qm,1)}), y el precio queda más bajo. ${S.c1!==S.c2?'La de menor costo produce más y gana más.':'Coordinadas ganarían más, pero cada una tendría incentivo a hacer trampa.'}`
   :`Le toca a la empresa ${turn+1}. Dada la cantidad de la otra (${num(q[1-turn],1)}), su ganancia es máxima en q = (100 − c − q de la otra)/2 = ${num(br(turn,q[1-turn]),1)}: es el punto de su recta. Pulsa para que responda; las respuestas van en escalera hacia el cruce de las dos rectas.`);fig.paint()}
 go()});

// q1 · Monty Hall
const labMonty=lab('Monty Hall: cambiar o quedarse','Juega muchas veces el concurso de las puertas con las dos estrategias a la vez y cuenta quién gana más.',
['Tres puertas: detrás de una hay un auto y detrás de las otras, cabras. Eliges una. El presentador, que sabe dónde está el auto, abre otra puerta con una cabra y te ofrece cambiar. ¿Te conviene?',['Da igual: quedan dos puertas, 50 y 50','Sí: cambiar gana 2 de cada 3 veces','No: tu primera elección era tan buena como cualquiera'],1,
 'Tu primera puerta acierta 1 de cada 3 veces, y que el presentador abra una cabra no cambia eso: él siempre puede hacerlo. Las otras 2 de cada 3 veces el auto está en una de las dos que no elegiste, y el presentador te acaba de mostrar en cuál no. Cambiar gana exactamente cuando tu primera elección falló. Con 10 puertas se ve mejor: él abre 8 cabras y deja una sola cerrada.'],
(B,ctx)=>{const S={n:3};let r=rng(17),g=0,stay=0,last=null;const c=ctl(B);slider(c,'Número de puertas',3,10,1,S.n,v=>String(v),v=>{S.n=v;g=stay=0;last=null;go()});
 const one=()=>{const car=r.int(0,S.n-1),pick=r.int(0,S.n-1);let other=car;if(pick===car){do other=r.int(0,S.n-1);while(other===pick)}last={car,pick,other};g++;if(pick===car)stay++};
 const rw=row(B);btn(rw,'Jugar 1 vez',()=>{one();go()},'go');btn(rw,'Jugar 1,000',()=>{for(let i=0;i<1000;i++)one();go()});btn(rw,'Borrar',()=>{g=stay=0;last=null;go()});
 const fig=figure(B,ctx,'Las puertas de la última partida y el porcentaje de victorias de cada estrategia',w=>w<480?226:206,(W,H)=>{const n=S.n,dw=Math.min(54,(W-16)/n-6),x0=(W-n*(dw+6))/2;let s='';
  for(let i=0;i<n;i++){const x=x0+i*(dw+6)+3,open=last&&i!==last.pick&&i!==last.other,car=last&&i===last.car;s+=rc(x,14,dw,70,open?'fg':car?'a2':'a1',5)+`<rect class="${last&&i===last.pick?'s4 w3':'sd thin'}" x="${r1(x)}" y="14" width="${r1(dw)}" height="70" rx="5"/>`+(last?tx(x+dw/2,54,car?'auto':open?'cabra':dw>30?'cabra':'','t0'+(car?' b':''),'middle'):tx(x+dw/2,54,i+1,'t0','middle'))+(last&&i===last.pick?tx(x+dw/2,100,'tuya','t4','middle'):last&&i===last.other?tx(x+dw/2,100,'la otra','','middle'):'')}
  const F=lin(0,1,90,W-50),bar=(y,lbl,v,th,cl)=>tx(8,y+15,lbl,'t0')+rc(90,y,W-140,20,'fg',4)+(g?rc(90,y,F(v)-90,20,cl,4):'')+ln(F(th),y-3,F(th),y+23,'s0 dash thin')+tx(W-8,y+15,g?pct(v,1):'—','t0','end');
  return s+bar(H-76,'Quedarse',g?stay/g:0,1/n,'f4')+bar(H-38,'Cambiar',g?1-stay/g:0,(n-1)/n,'f2')},{min:200,max:240});
 small(B,'La raya punteada de cada barra marca la probabilidad teórica.');
 const st=stats(B,['Partidas','Gana quien se queda','Gana quien cambia','Teoría']),nt=note(B);
 function go(){const n=S.n;st(big(g),g?big(stay)+' ('+pct(stay/g,1)+')':'—',g?big(g-stay)+' ('+pct(1-stay/g,1)+')':'—','1/'+n+' y '+(n-1)+'/'+n);
  nt(!last?`Con ${n} puertas: eliges una, el presentador abre ${n-2===1?'otra que tiene cabra':'otras '+(n-2)+' con cabras'} y deja cerrada una sola. Juega.`
   :`Última partida: elegiste la puerta ${last.pick+1} y el auto estaba en la ${last.car+1}. ${last.pick===last.car?'Acertaste de entrada: quedarse gana, cambiar pierde.':'Fallaste de entrada, así que la única otra puerta cerrada tenía el auto: cambiar gana.'} Cambiar gana siempre que la primera elección falla, y eso pasa ${n-1} de cada ${n} veces.`);fig.paint()}
 go()});

// g0 · Crecimiento de funciones
const labGrowth=lab('Cuánto tarda de verdad cada orden de crecimiento','Elige el tamaño de la entrada y mira cuántas operaciones hace cada clase de algoritmo, y cuánto tiempo sería en una máquina real.',
['Un algoritmo Θ(n²) tarda 1 segundo con n = 10,000. ¿Cuánto tarda, más o menos, con n = 1,000,000?',['100 segundos','Unos 17 minutos','Casi 3 horas'],2,
 'La entrada creció 100 veces y el trabajo crece con el cuadrado: 100² = 10,000 veces más, o sea 10,000 segundos, unas 2.8 horas. Con un algoritmo Θ(n log n) el mismo salto costaría unas 150 veces más, no 10,000. Para entradas grandes, la clase de crecimiento importa más que la velocidad de la máquina.'],
(B,ctx)=>{const S={e:3},c=ctl(B),FN=[['log₂ n',n=>Math.log2(n),2],['n',n=>n,1],['n · log₂ n',n=>n*Math.log2(n),3],['n²',n=>n*n,4],['2ⁿ',n=>n>1000?Infinity:2**n,5]];
 slider(c,'Tamaño de la entrada',0,6,.25,S.e,v=>'n = '+big(Math.round(10**v)),v=>{S.e=v;go()});
 const time=ops=>{const s=ops/1e9;return!isFinite(s)||s>4.3e17?'más que la edad del universo':s<1e-6?num(s*1e9,0)+' ns':s<1e-3?num(s*1e6,1)+' μs':s<1?num(s*1e3,1)+' ms':s<120?num(s,1)+' s':s<7200?num(s/60,1)+' min':s<172800?num(s/3600,1)+' h':s<6.3e7?num(s/86400,1)+' días':big(s/3.156e7)+' años'};
 const fig=figure(B,ctx,'Operaciones según el tamaño de la entrada, las dos escalas logarítmicas',w=>clamp(w*.8,230,400),(W,H)=>{const F=frame(W,H,0,6,0,19.5,[44,26,16,40]),n=Math.round(10**S.e);let g='';
  for(const[nm,f,cl]of FN)g+=pa(curve(x=>{const v=f(10**x);return v>0?Math.min(30,Math.log10(v)):0},F,0,6,300),'s'+cl+' w3');g+=ln(F.X(S.e),F.t,F.X(S.e),F.b,'sd dash thin')+ln(F.l,F.Y(9),F.r,F.Y(9),'sd dot thin');
  return axes(F,{xl:'n',yl:'operaciones',fx:v=>v===0?'1':'10'+sup(v),fy:v=>v===0?'1':'10'+sup(v),xt:W<480?[0,2,4,6]:[0,1,2,3,4,5,6],yt:[0,3,6,9,12,15,18],grid:1})+clip(F,g)+tx(F.r-4,F.Y(9)-5,'1 segundo','halo','end')});
 key(B,FN.map(f=>[f[0],f[2]]));const tb=table(B),nt=note(B);
 function go(){const n=Math.round(10**S.e);tb.innerHTML='<tr><th>Orden</th><th>Operaciones</th><th>A 10⁹ por segundo</th></tr>'+FN.map(([nm,f])=>{const v=f(n);return`<tr><td>${nm}</td><td>${!isFinite(v)||v>1e15?(isFinite(v)?sci(v):'más de 10³⁰⁰'):big(Math.round(v))}</td><td>${time(v)}</td></tr>`}).join('');
  nt(`Con n = ${big(n)}: ${n<=20?'todo termina al instante; con entradas chicas el orden de crecimiento casi no se nota y pesan las constantes.':n<=1000?'los polinomios siguen siendo instantáneos, pero 2ⁿ ya dejó de ser calculable. Un algoritmo exponencial solo sirve para entradas diminutas.':'la diferencia entre n·log n y n² es la diferencia entre esperar un momento y esperar minutos u horas. Ahí es donde elegir bien la estructura de datos decide si el programa sirve.'} La línea punteada marca lo que una máquina hace en un segundo.`);fig.paint()}
 go()});

// i0 · Restricción presupuestaria y utilidad
const labBudget=lab('La mejor canasta: presupuesto y curvas de indiferencia','Muévete por tu restricción presupuestaria y compara lo que estás dispuesto a ceder con lo que el mercado te cobra.',
['Estás gastando todo tu ingreso. En tu canasta actual darías 3 unidades de y por una unidad más de x. En el mercado, una x cuesta lo mismo que 1 unidad de y. ¿Qué te conviene?',['Comprar más x y menos y','Comprar más y y menos x','Nada: ya gastas todo, estás en el óptimo'],0,
 'Tu tasa marginal de sustitución (3) es mayor que el precio relativo (1): valoras una x en 3 de y y el mercado te la da por 1. Cada intercambio de ese tipo te deja mejor. Al tener más x y menos y, lo que darías por otra x va bajando, hasta igualar el precio relativo. Gastar todo el ingreso es necesario para el óptimo, pero no suficiente: además MRS = pₓ/p_y.'],
(B,ctx)=>{const S={px:2,py:4,m:120,a:.5,sh:20,best:false},c=ctl(B),U=(x,y)=>x**S.a*y**(1-S.a);
 slider(c,'Precio de x',1,10,.5,S.px,v=>'$'+num(v,1),v=>{S.px=v;go()});slider(c,'Precio de y',1,10,.5,S.py,v=>'$'+num(v,1),v=>{S.py=v;go()});slider(c,'Ingreso',40,200,10,S.m,usd,v=>{S.m=v;go()});
 slider(c,'Cuánto te importa x frente a y (α)',.1,.9,.05,S.a,v=>num(v,2),v=>{S.a=v;go()});slider(c,'Parte del ingreso que gastas en x',2,98,1,S.sh,v=>v+'%',v=>{S.sh=v;go()});check(c,'Mostrar la canasta óptima',false,v=>{S.best=v;go()});
 const fig=figure(B,ctx,'Restricción presupuestaria, tu canasta y la curva de indiferencia que pasa por ella',.8,(W,H)=>{const xm=Math.max(30,S.m/S.px*1.1),ym=Math.max(30,S.m/S.py*1.1),F=frame(W,H,0,xm,0,ym,[38,22,12,40]),X=F.X,Y=F.Y,x=S.sh/100*S.m/S.px,y=(1-S.sh/100)*S.m/S.py,u=U(x,y),ic=k=>q=>(k/q**S.a)**(1/(1-S.a)),xs=S.a*S.m/S.px,ys=(1-S.a)*S.m/S.py;
  let g=pg([[X(0),Y(0)],[X(S.m/S.px),Y(0)],[X(0),Y(S.m/S.py)]],'a0')+ln(X(0),Y(S.m/S.py),X(S.m/S.px),Y(0),'s1 w3')+pa(curve(ic(u),F,xm/400,xm,400),'s4 w3');if(S.best)g+=pa(curve(ic(U(xs,ys)),F,xm/400,xm,400),'s2 dash')+ci(X(xs),Y(ys),5,'f2');
  return axes(F,{xl:'cantidad de x',yl:'cantidad de y',grid:1})+clip(F,g+ci(X(x),Y(y),6,'f0'))});
 key(B,[['Lo que puedes pagar',1],['Curva de indiferencia de tu canasta',4],['La más alta que alcanzas',2]]);
 const st=stats(B,['Tu canasta (x, y)','Utilidad','Lo que darías de y por una x más (MRS)','Lo que cuesta una x, en unidades de y','Utilidad máxima posible']),nt=note(B);
 function go(){const x=S.sh/100*S.m/S.px,y=(1-S.sh/100)*S.m/S.py,mrs=S.a/(1-S.a)*y/x,pr=S.px/S.py,xs=S.a*S.m/S.px,ys=(1-S.a)*S.m/S.py;st('('+num(x,1)+', '+num(y,1)+')',num(U(x,y),2),num(mrs,2),num(pr,2),num(U(xs,ys),2));
  nt(Math.abs(mrs-pr)<.04*pr?`MRS = precio relativo: la curva de indiferencia toca la recta sin cruzarla. Es la mejor canasta que puedes pagar. Con estas preferencias siempre gastas la fracción α = ${pct(S.a)} del ingreso en x, sin importar los precios.`
   :mrs>pr?`Darías ${num(mrs,2)} de y por una x más y el mercado te cobra solo ${num(pr,2)}. Te conviene comprar más x: sube la parte del ingreso que va a x y mira cómo sube la utilidad. La curva naranja cruza la recta, así que hay canastas mejores que todavía puedes pagar.`
   :`Solo darías ${num(mrs,2)} de y por una x más, pero cuesta ${num(pr,2)}. Tienes demasiada x: vende algo de x y compra y. La curva naranja cruza la recta, así que hay canastas mejores que todavía puedes pagar.`);fig.paint()}
 go()});

// ═════════════ Registro por módulo ═════════════
const REG={
 m0:[labInvest],m1:[labLimit],m3:[labSecant],m5:[labLadder],m7:[labBox],m8:[labNewton],
 b2:[labCircle],
 n0:[riemannLab(0,['Aproximas el área bajo x² en [0, 2] con rectángulos que toman la altura en el borde izquierdo. Si usas el doble de rectángulos, ¿qué le pasa al error?',['Baja más o menos a la mitad','Baja a la cuarta parte','Casi no cambia hasta que n es enorme'],0,
  'Con alturas por la izquierda o la derecha el error es proporcional a 1/n: el doble de piezas, la mitad del error. Con punto medio o trapecios es proporcional a 1/n², y ahí sí baja a la cuarta parte. Compruébalo cambiando la regla.'])],
 n3:[riemannLab(3,['La regla del trapecio con 10 piezas tiene cierto error. Pasas a 100 piezas. ¿Cuánto se achica el error?',['Unas 10 veces','Unas 100 veces','Unas 1,000 veces'],1,
  'El error del trapecio es proporcional a 1/n². Multiplicar n por 10 divide el error entre 100. Con rectángulos por la izquierda solo lo dividirías entre 10. Simpson, que usa parábolas, va como 1/n⁴.'])],
 n7:[labTaylor],
 e2:[labElast],e3:[labTax],e4:[labCost],e5:[labCost],e6:[labMono],a2:[labSolow],a3:[labADAS],
 c6:[labRecur],
 c7:[sortLab(0,['Duplicas el tamaño de una lista desordenada. ¿Qué pasa con las comparaciones que hacen burbuja y merge sort?',['Las dos se duplican','Burbuja se cuadruplica; merge sort crece poco más del doble','Burbuja se duplica; merge sort casi no cambia'],1,
  'Burbuja compara casi todos los pares: n(n − 1)/2, así que el doble de elementos es cuatro veces el trabajo. Merge sort hace unas n·log₂n: el doble de elementos es el doble de trabajo más un nivel extra de mezcla. Con n = 1,000,000 la diferencia es entre 500 mil millones y 20 millones de comparaciones.']),labBinary],
 k1:[memLab('La pila: cada llamada tiene su marco','Avanza línea por línea y mira qué variables existen, dónde viven y cuándo dejan de existir.',['<code>swap(x, y)</code> recibe dos <code>int</code> y los intercambia adentro. En <code>main</code>, x = 3 e y = 7. Después de la llamada, ¿qué valen?',['x = 7, y = 3','x = 3, y = 7','Depende del compilador'],1,
  'C pasa los argumentos por valor: la función recibe copias en su propio marco de pila. swap intercambia sus copias y, al terminar, ese marco desaparece. x e y nunca se enteraron. Para cambiarlas hay que pasar sus direcciones.'],['valor','local'])],
 k2:[memLab('Punteros: seguir la flecha','Un puntero guarda una dirección. Avanza línea por línea y mira a qué casilla apunta cada uno y qué se escribe a través de él.',['<code>p</code> es un <code>int *</code> que apunta al primer elemento de un arreglo, en la dirección 0x7ff0. Ejecutas <code>p++</code>. ¿Qué dirección guarda ahora?',['0x7ff1','0x7ff4','0x7ff8'],1,
  'La aritmética de punteros cuenta en elementos, no en bytes. p++ avanza sizeof(int) = 4 bytes para caer en el siguiente int: 0x7ff4. Con un double * avanzaría 8. Por eso *(p + i) y p[i] son lo mismo.'],['puntero','arreglo'])],
 k3:[memLab('malloc, free y los punteros que quedan colgando','El heap no se limpia solo. Avanza línea por línea y mira qué bloque tiene dueño, cuál quedó huérfano y qué puntero apunta a memoria liberada.',['Haces <code>q = p;</code> después <code>free(p);</code> y por último <code>p = NULL;</code>. ¿Es seguro leer <code>*q</code>?',['Sí: q tiene su propia copia del dato','No: q apunta a memoria que ya se liberó','Sí, mientras nadie vuelva a llamar a malloc'],1,
  'q = p copia la dirección, no el bloque. Los dos apuntaban al mismo lugar, y free lo devolvió. Poner p en NULL no cambia a q. Leer *q es comportamiento indefinido: puede parecer que funciona y fallar otro día.'],['heap','fuga'])],
 k4:[labList],
 k5:[sortLab(2,['Le das a ordenamiento por inserción una lista de 1,000 elementos que ya está casi ordenada. ¿Cuánto trabaja?',['Lo de siempre: unas 250,000 comparaciones','Poco más de 1,000 comparaciones','Unas 10,000, que es n·log₂n'],1,
  'Cada elemento retrocede solo hasta encontrar uno que no sea mayor. Si ya está casi en su sitio, eso pasa en una o dos comparaciones. El total es n − 1 más el número de pares fuera de orden (inversiones). Por eso las librerías usan inserción para tramos chicos o casi ordenados. Pruébalo con «Casi ordenada» e «Invertida».'])],
 g1:[labTree],g2:[labHeap],g3:[labHash],
 s1:[labBayes],s4:[labCLT],s5:[labCI],s6:[labReg],
 q1:[labMonty],q3:[labKelly],q4:[labMM],q5:[labOption],l5:[labLin],x7:[labOver],
 g0:[labGrowth],i0:[labBudget],i4:[labCournot],
 m10:[eulerLab(['Una población sigue dP/dt = r·P·(1 − P/K), con capacidad K = 100. ¿Con qué tamaño de población se suman más individuos por unidad de tiempo?',['Cerca de 0, cuando casi no hay competencia','En P = 50, la mitad de la capacidad','Justo antes de llegar a 100'],1,
  'r·P·(1 − P/K) es una parábola en P que vale 0 en P = 0 y en P = K, y tiene su máximo justo en el medio, K/2. Cerca de 0 cada individuo se reproduce al mayor ritmo, pero hay muy pocos; cerca de K hay muchos, pero casi no queda espacio. El producto de las dos cosas es máximo en 50. Ahí la curva de P contra t cambia de concavidad.'])],
 n5:[eulerLab(['Aproximas la solución de dP/dt = 0.8·P·(1 − P/100) con el método de Euler y paso h = 0.2. Repites con h = 0.1. ¿Qué le pasa al error?',['Baja más o menos a la mitad','Baja a la cuarta parte','Nada: Euler es exacto en ecuaciones separables'],0,
  'Euler es un método de primer orden: el error acumulado es proporcional a h, así que la mitad de paso da la mitad de error (y el doble de trabajo). La solución exacta contra la que se compara sale de separar variables y usar fracciones parciales: P(t) = K / (1 + A·e^(−rt)), con A = (K − P₀)/P₀.'])],
 g4:[gridLab(0,0,['En una cuadrícula donde todos los pasos cuestan lo mismo, ¿cuál garantiza el camino con menos pasos de A a B?',['DFS','BFS','Los dos: si llegan, el camino es el mismo'],1,
  'BFS avanza por capas de distancia 1, 2, 3… desde A, así que la primera vez que toca B lo hace por un camino de largo mínimo. DFS se va hasta el fondo por una dirección y devuelve el primer camino que encuentra, que puede dar una vuelta enorme. Compara las dos filas de la tabla.'])],
 g5:[gridLab(2,1,['Ahora hay barro: entrar a esas casillas cuesta 5 en vez de 1. ¿BFS sigue devolviendo el camino más barato?',['Sí: menos casillas siempre es menos costo','No: BFS minimiza casillas, no costo','Sí, siempre que el barro no toque la salida'],1,
  'BFS trata todos los pasos como iguales y cruza el barro en línea recta. Dijkstra lleva la cuenta del costo acumulado y expande siempre lo más barato primero: rodea el barro cuando el rodeo cuesta menos. Con pesos, el camino con menos aristas y el camino más barato dejan de ser el mismo.'])],
 d6:[gridLab(0,0,['Una cuadrícula es un grafo: cada casilla libre es un vértice y cada par de vecinas, una arista. BFS sale de A y llega a B. ¿Qué sabes de ese primer camino?',['Nada especial: es uno cualquiera','Que usa el mínimo número de aristas','Que es el más barato aunque las aristas tengan pesos'],1,
  'BFS visita los vértices en orden de distancia: primero los que están a 1 arista, después a 2, y así. Cuando alcanza B, ningún camino más corto pudo habérsele escapado. Eso vale para aristas sin peso. El árbol que forman las aristas por las que llegó a cada vértice es un árbol de expansión del grafo.'])]
};
return REG;
})();
