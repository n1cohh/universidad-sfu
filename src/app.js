// Universidad SFU: la app. El contenido vive en data.js, data2.js, plus/, gym2.js y labs.js.
(()=>{'use strict';
// ---------- generadores: preguntas infinitas ----------
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function opts(ans,bad,f=x=>x){const s=[f(ans)];for(const b of bad){const t=f(b);if(!s.includes(t))s.push(t)}let k=1;while(s.length<4){const t=f(typeof ans==='number'?+(ans+k).toFixed(4):ans+k);if(!s.includes(t))s.push(t);k++}return s.slice(0,4)}
const T=x=>'\\('+x+'\\)',sg=n=>n<0?'- '+-n:'+ '+n;
const GEN={
m0:[()=>{const a=ri(2,5),b=ri(1,3),k=ri(1,4),n=a**k;return[`Solve ${T(`\\log_{${a}}(x-${b})=${k}`)}.`,opts(n+b,[n-b,n,a*k+b],x=>T('x='+x)),`${T(`x-${b}=${a}^{${k}}=${n}`)}.`]}],
m1:[()=>{const a=ri(2,9);let b=ri(-6,6);if(b===-a||b===0)b=a+1;const m=b===a?a+2:b;return[`${T(`\\displaystyle\\lim_{x\\to ${a}}\\frac{x^2 ${sg(-(a+m))}x ${sg(a*m)}}{x-${a}}=`).replace(/([+-]) 1x/,'$1 x')}`,opts(a-m,[0,a+m,m-a],x=>T(x)),`El numerador es ${T(`(x-${a})(x ${sg(-m)})`)}; cancela y sustituye.`]},
 ()=>{let a=ri(2,9),b=ri(2,9);if(a===b)b++;return[`${T(`\\displaystyle\\lim_{x\\to0}\\frac{\\sin ${a}x}{\\sin ${b}x}=`)}`,[T(`\\frac{${a}}{${b}}`),T(`\\frac{${b}}{${a}}`),'1','0'],`Multiplica y divide para formar ${T('\\frac{\\sin u}{u}')} arriba y abajo.`]}],
m2:[()=>{let a=ri(2,9),b=ri(2,9);if(a===b)b++;const c=ri(1,9);return[`${T(`\\displaystyle\\lim_{x\\to\\infty}\\frac{${a}x^3+${c}x}{${b}x^3-1}=`)}`,[T(`\\frac{${a}}{${b}}`),'0',T('\\infty'),T(`-${c}`)],'Mismo grado: cociente de los coeficientes principales.']}],
m3:[()=>{const a=ri(2,5),b=ri(2,9),x=ri(1,3),r=3*a*x*x-b;return[`If ${T(`f(x)=${a}x^3-${b}x`)}, find ${T(`f'(${x})`)}.`,opts(r,[a*x**3-b*x,3*a*x*x,a*x*x-b],v=>T(v)),`${T(`f'(x)=${3*a}x^2-${b}`)}.`]},
 ()=>{const a=ri(1,4),c=ri(1,6),m=2*a,b=c-a*a;return[`Tangent line to ${T(`y=x^2+${c}`)} at ${T(`x=${a}`)}:`,[T(`y=${m}x ${sg(b)}`),T(`y=${m}x+${a*a+c}`),T(`y=${a}x ${sg(b)}`),T(`y=${m}x ${sg(-b-1)}`)].filter((v,i,s)=>s.indexOf(v)===i).concat([T(`y=${m+1}x ${sg(b)}`)]).slice(0,4),`Pendiente ${m}, pasa por ${T(`(${a},${a*a+c})`)}.`]}],
m4:[()=>{const a=ri(2,5),b=ri(1,6),n=ri(3,6);return[`${T(`\\frac{d}{dx}(${a}x+${b})^{${n}}=`)}`,[T(`${a*n}(${a}x+${b})^{${n-1}}`),T(`${n}(${a}x+${b})^{${n-1}}`),T(`${a*n}(${a}x+${b})^{${n}}`),T(`${n}(${a})^{${n-1}}`)],'Cadena: baja el exponente y multiplica por la derivada de adentro.']},
 ()=>{const a=ri(2,8);return[`${T(`\\frac{d}{dx}e^{${a}x}\\text{ at }x=0`)} equals`,opts(a,[1,0,a*a],v=>T(v)),`${T(`${a}e^{${a}x}`)} en 0.`]}],
m5:[()=>{const s=ri(3,12),v=ri(2,5);return[`A cube's edge grows at ${v} cm/s. How fast is its volume growing when the edge is ${s} cm?`,opts(3*s*s*v,[s*s*v,3*s*v,s**3*v],x=>x+' cm³/s'),`${T("V'=3s^2s'")}.`]}],
m6:[()=>{const a=ri(1,4),b=a+2*ri(1,3),m=(a+b)/2*3;return[`${T(`f(x)=x^3 ${sg(-m)}x^2 ${sg(3*a*b)}x`)} has a local maximum at`,[T(`x=${a}`),T(`x=${b}`),T('x=0'),T(`x=${-a}`)],`${T(`f'(x)=3(x-${a})(x-${b})`)} pasa de + a − en ${a}.`]}],
m7:[()=>{const p=4*ri(5,30);return[`A rectangle has perimeter ${p} m. Its maximum area is`,opts(p*p/16,[p*p/8,p*p/4,p*2],x=>x+' m²'),`Es un cuadrado de lado ${p/4}.`]},
 ()=>{const c=2*ri(1,8),a=c+2*ri(3,15);return[`Profit is ${T(`\\pi(q)=${a-c}q-q^2`)}. The maximum profit is`,opts(((a-c)/2)**2,[(a-c)/2,(a-c)**2,(a-c)**2/2],x=>T(x)),`${T(`q=${(a-c)/2}`)} y sustituye.`]}],
m8:[()=>{const n=ri(3,9),d=ri(1,3);return[`Use linear approximation at ${T('a='+n*n)} to estimate ${T(`\\sqrt{${n*n+d}}`)}.`,opts(+(n+d/(2*n)).toFixed(4),[+(n+d/n).toFixed(4),+(n+d/(4*n)).toFixed(4),n+d],x=>String(x)),`${T(`${n}+\\frac{${d}}{${2*n}}`)}.`]}],
m9:[()=>{const t=ri(1,4),a=ri(2,5);return[`For ${T(`x=t^2,\\ y=${a}t^4`)}, find ${T('\\frac{dy}{dx}')} at ${T('t='+t)}.`,opts(2*a*t*t,[4*a*t**3,a*t*t,2*t],v=>T(v)),`${T(`\\frac{${4*a}t^3}{2t}=${2*a}t^2`)}.`]}],
m10:[()=>{const h=ri(2,12),n=ri(2,5),A=2**n*ri(2,9);return[`A ${A} g sample has a half-life of ${h} days. How much is left after ${h*n} days?`,opts(A/2**n,[A/n,A/2,A/2**(n-1)].map(x=>+x.toFixed(2)),x=>x+' g'),`${n} mitades: ${A} ÷ ${2**n}.`]}],
c0:[()=>{const a=ri(20,99),b=ri(3,9);return[`<code>${a} // ${b} + ${a} % ${b}</code> evaluates to`,opts(Math.floor(a/b)+a%b,[Math.floor(a/b),a%b,+(a/b).toFixed(2)],String),`${a} = ${b}·${Math.floor(a/b)} + ${a%b}.`]}],
c1:[()=>{const x=ri(1,30);const r=x%15===0?'FizzBuzz':x%3===0?'Fizz':x%5===0?'Buzz':String(x);const o=[r,...['Fizz','Buzz','FizzBuzz',String(x)].filter(v=>v!==r)];return['What prints?'+code(`x = ${x}\nif x % 15 == 0: print("FizzBuzz")\nelif x % 3 == 0: print("Fizz")\nelif x % 5 == 0: print("Buzz")\nelse: print(x)`),o,'La primera condición verdadera gana.']}],
c2:[()=>{const a=ri(0,4),b=ri(9,20),s=ri(2,4);let t=0,n=0;for(let i=a;i<b;i+=s){t+=i;n++}let t2=0;for(let i=a;i<=b;i+=s)t2+=i;return[`<code>sum(range(${a}, ${b}, ${s}))</code> equals`,opts(t,[t2,n,t+s],String),`${n} valores, sin incluir ${b}.`]}],
c3:[()=>{const a=ri(2,6),b=ri(1,9),x=ri(1,5);return['What prints?'+code(`def f(x):\n    return ${a} * x + ${b}\nprint(f(f(${x})))`),opts(a*(a*x+b)+b,[a*x+b,a*a*x+b,2*(a*x+b)],String),`f(${x}) = ${a*x+b}, y otra vez.`]}],
c4:[()=>{const w=pick(['economics','computer','calculus','burnaby','algorithm']),a=ri(0,2),b=ri(a+2,6);return[`<code>"${w}"[${a}:${b}]</code> is`,opts(w.slice(a,b),[w.slice(a,b+1),w.slice(a+1,b+1),w.slice(a+1,b)],s=>'"'+s+'"'),`Posiciones ${a} a ${b-1}.`]}],
c6:[()=>{const n=ri(3,9);let r=0;for(let i=n;i>0;i-=2)r+=i;return[`What is <code>g(${n})</code>?`+code('def g(n):\n    if n <= 0: return 0\n    return n + g(n - 2)'),opts(r,[n*(n+1)/2,r-n,r+n],String),'Suma de 2 en 2 hasta llegar a 0.']}],
c7:[()=>{const k=ri(6,20);return[`Binary search on ${(2**k-1).toLocaleString('en')} sorted items checks at most how many elements?`,opts(k,[2**(k-1),k*2,k-2],x=>x.toLocaleString('en')),`2^${k} − 1 elementos: ${k} pasos.`]}],
e0:[()=>{const a=ri(2,6),b=ri(2,6)*a;return[`In one hour you can write ${a} pages or solve ${b} problems. The opportunity cost of 1 page is`,opts(b/a,[+(a/b).toFixed(2),b,a].map(Number),x=>x+' problems'),`${b} ÷ ${a}.`]}],
e1:[()=>{const b=ri(1,4),d=ri(1,4),P=ri(5,20),Q=d*P,a=Q+b*P;return[`${T(`Q_d=${a}-${b===1?"":b}P,\\ Q_s=${d===1?"":d}P`)}. Find the equilibrium.`,[`P = ${P}, Q = ${Q}`,`P = ${P+2}, Q = ${d*(P+2)}`,`P = ${P}, Q = ${Q+b*2}`,`P = ${Q+1}, Q = ${P}`],`${a} = ${b+d}P.`]}],
e2:[()=>{const p=pick([5,10,20]),e=pick([.5,2,3,1.5,.25]);return[`Price rises ${p}% and quantity demanded falls ${p*e}%. Elasticity (absolute value) and effect on revenue:`,[`${e}, revenue ${e<1?'rises':'falls'}`,`${e}, revenue ${e<1?'falls':'rises'}`,`${+(1/e).toFixed(2)}, revenue ${e<1?'rises':'falls'}`,`${+(1/e).toFixed(2)}, revenue ${e<1?'falls':'rises'}`],`${p*e} ÷ ${p}. ${e<1?'Inelástica: P gana.':'Elástica: Q gana.'}`]}],
e3:[()=>{const a=2*ri(6,20),q=2*ri(2,a/2-1);return[`Demand is ${T(`P=${a}-Q`)} and the price is ${a-q}. Consumer surplus is`,opts(q*q/2,[q*q,q*(a-q),q],String),`Triángulo de base ${q} y altura ${q}.`]}],
e4:[()=>{const f=ri(5,20)*10,q=10,v=ri(2,15)*10;return[`Fixed cost ${f}, total variable cost ${v}, output ${q}. ATC and AVC are`,[`${(f+v)/q} and ${v/q}`,`${v/q} and ${(f+v)/q}`,`${f/q} and ${v/q}`,`${(f+v)/q} and ${f/q}`].filter((x,i,s)=>s.indexOf(x)===i).concat([`${(f+v)/q+3} and ${v/q}`,`${(f+v)/q} and ${v/q+7}`]).slice(0,4),'ATC = (FC + VC) ÷ Q; AVC = VC ÷ Q.']}],
e5:[()=>{const m=ri(1,4),c=ri(1,9),q=ri(3,12),p=2*m*q+c;return[`A competitive firm has ${T(`MC=${2*m}Q+${c}`)} and faces P = ${p}. It produces`,opts(q,[q*2,p,q+c],x=>'Q = '+x),`${2*m}Q + ${c} = ${p}.`]}],
e6:[()=>{const c=ri(1,10),q=ri(3,15),a=c+2*q;return[`Monopoly: ${T(`P=${a}-Q`)}, MC = ${c}. Price and quantity are`,[`P = ${a-q}, Q = ${q}`,`P = ${c}, Q = ${a-c}`,`P = ${c}, Q = ${q}`,`P = ${a-q}, Q = ${2*q}`],`MR = ${a} − 2Q = ${c}, luego P en la demanda.`]}],
e8:[()=>{const e=2*ri(2,8),q=ri(8,20),a=2*q+e;return[`Demand ${T(`P=${a}-Q`)}, private ${T('MC=Q')}, external damage ${e} per unit. The efficient quantity is`,opts(q,[a/2,q-e/2,q+e],String),`${a} − Q = Q + ${e}.`]}],
e9:[()=>{const mp=ri(3,12),p=ri(2,15),w=mp*p+pick([-7,-4,5,9]);return[`One more worker adds ${mp} units sold at $${p} each. The wage is $${w}. The firm should`,mp*p>w?['hire: MRP exceeds the wage','not hire: MRP is below the wage','hire only if fixed costs are zero','raise the wage to MRP']:['not hire: MRP is below the wage','hire: MRP exceeds the wage','hire only if fixed costs are zero','raise the wage to MRP'],`MRP = ${mp*p}.`]}]};

Object.assign(GEN,{
b0:[()=>{let a=ri(1,8),b=ri(1,8);if(a===b)b++;return[`Factor ${T(`x^2 ${sg(b-a)}x ${sg(-a*b)}`).replace(/([+-]) 1x/,'$1 x')}.`,[T(`(x-${a})(x+${b})`),T(`(x+${a})(x-${b})`),T(`(x-${a})(x-${b})`),T(`(x+${a})(x+${b})`)],`Multiplican ${-a*b} y suman ${b-a}.`]}],
b1:[()=>{const a=ri(2,5),b=ri(1,6),x=ri(1,4);return[`${T(`f(x)=${a}x+${b},\\ g(x)=x^2`)}. ${T(`g(f(${x}))=`)}`,opts((a*x+b)**2,[a*x*x+b,(a*x)**2+b,a*x+b],String),`Primero f: ${a*x+b}. Luego al cuadrado.`]}],
n1:[()=>{const a=ri(1,3),n=ri(2,4),k=ri(1,4)*(n+1);return[`${T(`\\displaystyle\\int_0^{${a}}${k}x^{${n}}\\,dx=`)}`,opts(k/(n+1)*a**(n+1),[k*a**(n+1),k*n*a**(n-1),k/(n+1)*a**n],String),`${T(`${k/(n+1)}x^{${n+1}}`)} entre 0 y ${a}.`]}],
n2:[()=>{const a=ri(2,6);return[`${T(`\\int xe^{${a}x}dx=`)}`,[T(`\\frac{x}{${a}}e^{${a}x}-\\frac{1}{${a*a}}e^{${a}x}+C`),T(`\\frac{x}{${a}}e^{${a}x}+C`),T(`\\frac{x^2}{2}e^{${a}x}+C`),T(`${a}xe^{${a}x}-e^{${a}x}+C`)],'Por partes, con u = x.']}],
n6:[()=>{const q=ri(3,7),p=ri(1,q-1),a=(q-p)*ri(1,5);return[`${T(`\\displaystyle\\sum_{n=0}^{\\infty}${a}\\left(\\tfrac{${p}}{${q}}\\right)^n=`)}`,opts(a*q/(q-p),[a*p/(q-p),a*q,a+q].map(x=>+x.toFixed(3)),String),`${T(`\\frac{a}{1-r}`)}, con a = ${a}.`]}],
d3:[()=>{const n=ri(10,60);return[`${T(`1+2+\\dots+${n}=`)}`,opts(n*(n+1)/2,[n*(n-1)/2,n*n/2,n*(n+1)],String),`${n}·${n+1}/2.`]}],
d4:[()=>{const n=ri(6,12),k=ri(2,3),P=k===2?n*(n-1):n*(n-1)*(n-2),C=P/(k===2?2:6);return[`Ways to choose a committee of ${k} from ${n} people:`,opts(C,[P,n**k,n*k],String),`No importa el orden: ${P}/${k===2?2:6}.`]}],
d5:[()=>{const g=ri(2,12);let x=ri(3,9),y=ri(3,9);const f=(a,b)=>b?f(b,a%b):a;while(f(x,y)!==1)y++;return[`${T(`\\gcd(${g*x},${g*y})=`)}`,opts(g,[1,g*2,g+1],String),`${g*x} = ${g}·${x}, ${g*y} = ${g}·${y}.`]},()=>{const m=ri(5,11),a=ri(20,99);return[`${T(`-${a}\\bmod ${m}=`)}`,opts(((-a%m)+m)%m,[a%m,m,(a+1)%m].filter(x=>x!==((-a%m)+m)%m),String),'El residuo va de 0 a m − 1.']}],
d6:[()=>{const n=ri(5,14);return[`How many edges does the complete graph ${T(`K_{${n}}`)} have?`,opts(n*(n-1)/2,[n*(n-1),n-1,n*(n+1)/2],String),`${n}·${n-1}/2.`]}],
k3:[()=>{const n=ri(3,20);return[`<code>int</code> takes 4 bytes. <code>malloc(${n} * sizeof(int))</code> reserves`,opts(4*n,[n,8*n,4*n+1],x=>x+' bytes'),`${n} × 4.`]}],
a0:[()=>{const r=ri(4,12)*100,d=pick([105,110,120,125,150]);return[`Real GDP is ${r} and the deflator is ${d}. Nominal GDP is`,opts(r*d/100,[+(r/d*100).toFixed(1),r+d,r],String),`${r} × ${d/100}.`]}],
a1:[()=>{const p=pick([80,120,150,200,250]),k=ri(2,12);return[`CPI rises from ${p} to ${+(p*(1+k/100)).toFixed(2)}. Inflation is`,opts(k,[+(p*k/100).toFixed(2),k+100,+(k/2).toFixed(1)],x=>x+'%'),`Cambio entre ${p}.`]}],
a5:[()=>{const m=pick([.5,.6,.75,.8,.9]),g=ri(2,12)*10,k=Math.round(1/(1-m)*100)/100;return[`MPC = ${m}. Government spending rises by ${g}. GDP rises by up to`,opts(+(g*k).toFixed(1),[+(g*k*m).toFixed(1),+(g*m).toFixed(1),g],String),`Multiplicador ${k}.`]}],
g2:[()=>{const i=ri(3,40);return[`In a 0-based binary heap, the parent of index ${i} is at index`,opts(Math.floor((i-1)/2),[Math.floor((i-1)/2)+1,2*i+1,i-1],String),`(${i} − 1) // 2.`]}],
g3:[()=>{const m=pick([7,11,13]),k=ri(20,199);return[`h(k) = k mod ${m}. Key ${k} goes to slot`,opts(k%m,[(k+1)%m,(k+2)%m,(k+3)%m],String),`${k} = ${m}·${Math.floor(k/m)} + ${k%m}.`]}],
s1:[()=>{const p=pick([1,2,5,10]),s=pick([80,90,100]),f=pick([5,10,20]),A=p*s,B=(100-p)*f,r=x=>Math.round(x)+'%',o=[r(A/(A+B)*100),r(s),r(100-f),r(p),r(A/(A+B)*100+13),r(A/(A+B)*100+29)];return[`Prevalence ${p}%, sensitivity ${s}%, false-positive rate ${f}%. P(sick | positive) is about`,[...new Set(o)].slice(0,4),`De 10,000: ${A} positivos reales y ${B} falsos.`]}],
s3:[()=>{const n=pick([25,64,100,400]),u=ri(4,9)*10,s=Math.sqrt(n)*ri(1,3)/ (n===400?2:1);return[`X is normal with mean ${u} and standard deviation ${s}. The z-score of ${u+2*s} is`,opts(2,[1,2*s,+(2/s).toFixed(2)],String),`${2*s}/${s}.`]}],
s4:[()=>{const r=pick([4,5,6,10]),k=ri(2,6);return[`σ = ${r*k}, n = ${r*r}. Standard error of the mean:`,opts(k,[r*k,+(k/r).toFixed(2),k*r*r],String),`${r*k}/${r}.`]}],
i0:[()=>{const a=ri(1,3),b=ri(1,3),px=ri(2,6),M=px*(a+b)*ri(3,10);return[`${T(`U=x${a>1?`^{${a}}`:''}y${b>1?`^{${b}}`:''}`)}, income ${M}, ${T(`P_x=${px}`)}. Optimal x:`,opts(a*M/((a+b)*px),[M/px,a*M/(a+b),+(b*M/((a+b)*px)+(a===b?1:0)).toFixed(2)],String),`Gastas ${a}/${a+b} del ingreso en x.`]}],
i4:[()=>{const x=ri(2,7),y=x+2*ri(1,3),m=(x+y)/2;return[`${T('u=\\sqrt W')}, 50–50 between ${x*x} and ${y*y}. Certainty equivalent:`,opts(m*m,[(x*x+y*y)/2,m,m*m+2],String),`E[u] = ${m}; al cuadrado.`]}],
i5:[()=>{const c=ri(1,20),q=ri(5,40),a=c+3*q;return[`Cournot duopoly: ${T(`P=${a}-Q`)}, marginal cost ${c}. Each firm produces`,opts(q,[3*q/2,3*q,q/2],String),`(${a} − ${c})/3.`]}],
q0:[()=>{const m=ri(3,9)*10,d=ri(1,6);return[`${m-d} × ${m+d} =`,opts(m*m-d*d,[m*m+d*d,m*m,m*m-d*d+10],String),`${m}² − ${d}².`]},()=>{const a=ri(11,99);return[`${a} × 25 =`,opts(a*25,[a*25+25,a*20,a*25-50],String),`${a} ÷ 4 × 100.`]}],
q2:[()=>{const w=ri(3,12),p=ri(2,6),e=+(w/p-1).toFixed(2);return[`You pay $1 to play (not returned). With probability 1/${p} you receive $${w}. Expected profit:`,opts(e,[+(w/p).toFixed(2),+(-e-.5).toFixed(2),+(w-1).toFixed(2)],x=>(x<0?'−$':'$')+Math.abs(x).toFixed(2)),`${w}/${p} − 1.`]}],
q3:[()=>{const b=ri(1,4),p=pick([.4,.5,.6,.7]),f=Math.round((p-(1-p)/b)*1000)/10;return[`P(win) = ${p}, pays ${b} to 1. Kelly fraction:`,opts(Math.max(f,0),[p*100,Math.max(f,0)/2+3,Math.max(f,0)+10],x=>+x.toFixed(1)+'%'),f>0?`${p} − ${+(1-p).toFixed(1)}/${b}.`:'Sin ventaja no se apuesta.']}],
q5:[()=>{const k=ri(4,20)*10,c=ri(2,9),d=ri(1,20);return[`Call with K = ${k} bought for $${c}. The stock ends at ${k+d}. Profit:`,opts(d-c,[d,d+c,-c===d-c?0:-c],x=>(x<0?'−$':'$')+Math.abs(x)),`${d} − ${c}.`]}]});
// ---------- contenido opcional ----------
const LAB=typeof LABS!=='undefined'&&LABS?LABS:{},SQL=typeof SQLGYM!=='undefined'&&Array.isArray(SQLGYM)?SQLGYM:[],
 PRO=typeof PROJECTS!=='undefined'&&Array.isArray(PROJECTS)?PROJECTS:[],MOCK=typeof MOCKS!=='undefined'&&Array.isArray(MOCKS)?MOCKS:[];
// ---------- fechas: todo en número de día, para que el plan sea exacto ----------
const pad=n=>String(n).padStart(2,'0');
const dstr=n=>{const t=new Date(n*864e5);return t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1)+'-'+pad(t.getUTCDate())};
const dnum=s=>{const a=String(s).split('-').map(Number);return Math.round(Date.UTC(a[0],a[1]-1,a[2])/864e5)};
const okDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&dstr(dnum(s))===s;
const TD=()=>{const t=new Date();return Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5)};
const day=(d=0)=>dstr(TD()+d),wday=n=>(((n+4)%7)+7)%7;
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
 DIA=['dom','lun','mar','mié','jue','vie','sáb'],DIAL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const fdate=(n,long)=>{const t=new Date(n*864e5),y=t.getUTCFullYear()!==new Date().getFullYear()?(long?' de ':' ')+t.getUTCFullYear():'';return long?t.getUTCDate()+' de '+MESL[t.getUTCMonth()]+y:t.getUTCDate()+' '+MES[t.getUTCMonth()]+y};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=(n,one,many)=>n+' '+(n===1?one:many);
// ---------- módulos ----------
const KEY='uni-sfu-1',$=i=>document.getElementById(i),view=$('view');
const RAR=['Común','Raro','Épico','Legendario'],ALL=COURSES.flatMap(c=>c.mods.map((m,i)=>({...m,c,i,id:c.id+i,ch:m.c}))),BY={};
ALL.forEach(m=>BY[m.id]=m);
const mod=id=>BY[id],modsOf=c=>ALL.filter(m=>m.c===c),P=id=>PLUS[id]||null,arr=(o,k)=>o&&Array.isArray(o[k])?o[k]:[];
const GYMBY={};GYM.forEach(g=>GYMBY[g[0]]=g);
// ---------- estado ----------
const DEF=()=>({xp:0,best:{},err:[],days:[],exams:[],code:{},done:{},n:0,ok:0,tab:'Summer 2027',chk:{},today:{},drill:0,run:null,
 qs:{},ma:{},act:{},fc:{},fcn:{},fr:{},mp:{},notes:{},plan:{},diag:null,fs:0,dr:{},gt:'',att:{},gp:{},ib:{d:true,r:[]}});
const PSTART='2027-01-04';
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
// Acepta cualquier respaldo, viejo o nuevo: lo que falte toma su valor inicial.
function norm(d){const o=DEF(),b=DEF();if(isO(d))for(const k in d)o[k]=d[k];
 for(const k in b){const w=b[k];if(Array.isArray(w)){if(!Array.isArray(o[k]))o[k]=w}else if(isO(w)){if(!isO(o[k]))o[k]=w}else if(typeof w==='number'){if(typeof o[k]!=='number'||!isFinite(o[k]))o[k]=w}}
 if(!GROUPS.includes(o.tab))o.tab=GROUPS[1];if(!isO(o.diag)||!isO(o.diag.per))o.diag=null;if(!isO(o.run)||!Array.isArray(o.run.qs)||!o.run.qs.length)o.run=null;
 o.err=o.err.filter(e=>isO(e)&&typeof e.q==='string'&&Array.isArray(e.o)&&mod(e.m));o.days=o.days.filter(okDate);o.exams=o.exams.filter(x=>isO(x)&&typeof x.p==='number');
 const p=o.plan;if(!okDate(p.s))p.s=day(-((wday(TD())+6)%7));if(!okDate(p.t))p.t='2027-05-10';if(p.v!==3&&(!p.h||+p.h===11))p.h=17;p.h=Math.min(60,Math.max(2,Math.round(+p.h)||17));if(p.x!=='min')p.x='full';p.off=[-1,0,1,2,3,4,5,6].includes(p.off)?p.off:0;
 if(p.v!==3){p.v=3;p.f=null;if(TD()<=dnum(PSTART)||dnum(p.s)<dnum(PSTART))p.s=PSTART} // el plan ahora sigue el programa de 18 semanas: la fecha de referencia vuelve a empezar
 if(![0,1,2].includes(o.fs))o.fs=0;if(typeof o.gt!=='string')o.gt='';
 const old=TD()-150;for(const k in o.act)if(!okDate(k)||dnum(k)<old)delete o.act[k];
 return o}
let store=null,canSave=true;try{store=window.localStorage;store.getItem(KEY)}catch(e){store=null;canSave=false}
let S;{let raw=null;try{raw=JSON.parse(store.getItem(KEY)||'null')}catch(e){}S=norm(raw)}
const save=()=>{if(!store)return;try{store.setItem(KEY,JSON.stringify(S));canSave=true}catch(e){canSave=false}};
const passed=id=>(S.best[id]||0)>=80;
const streak=()=>{let n=0,d=S.days.includes(day())?0:-1;while(S.days.includes(day(d))){n++;d--}return n};
const touch=(n=1)=>{const d=day();if(!S.days.includes(d))S.days.push(d);S.act[d]=(S.act[d]||0)+n};
const errDue=()=>S.err.filter(e=>e.due<=day());
function pay(){$('xp').textContent=S.xp.toLocaleString('es');$('fire').textContent=streak();$('lvl').textContent='Nivel '+(1+Math.floor(S.xp/300));const q=cardQueue(),n=errDue().length+q.due.length+q.fresh.length;$('due').textContent=n||'';$('due').setAttribute('aria-label',n?n+' para repasar hoy':'')}
// Cada respuesta cuenta para la racha, la actividad, el acierto del módulo y el historial de la pregunta.
function mark(ok,q){S.n++;if(ok){S.ok++;S.xp+=10}touch();
 if(q&&q.m){const a=S.ma[q.m]||(S.ma[q.m]=[0,0]);a[1]++;if(ok)a[0]++;
  if(q.k){const s=S.qs[q.k]||(S.qs[q.k]=[0,0,1,0]);s[0]++;if(!ok)s[1]++;s[2]=ok?1:0;s[3]=TD()}}
 save();pay()}
const tex=el=>{if(window.renderMathInElement)try{renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}};
// ---------- banco de preguntas ----------
const qpool=m=>m.Q||(m.Q=m.q.concat(arr(P(m.id),'q')));
const mk=(q,m,k)=>({q:q[0],o:shuf(q[1].map((t,i)=>({t:String(t),ok:i===0}))),e:q[2],m,k});
// Peso: lo nunca visto y lo fallado salen más; lo que acabas de ver hoy, menos.
const wt=k=>{const s=S.qs[k],t=TD();if(!s)return 3;const w=1+3*s[1]/Math.max(1,s[0])+(s[2]?0:3);return s[3]===t?w*.2:w*Math.min(1.6,1+(t-s[3])/40)};
const wpick=(items,n)=>items.map(x=>[Math.pow(Math.random(),1/x.w),x]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(0,n)).map(x=>x[1]);
const genOne=(id,seen)=>{const G=GEN[id];for(let t=0;t<40;t++){const gi=ri(0,G.length-1);let q;try{q=mk(G[gi](),id,id+'.g'+gi)}catch(e){continue}if(!seen.has(q.q)&&new Set(q.o.map(o=>o.t)).size===q.o.length){seen.add(q.q);return q}}return null};
// n preguntas repartidas parejo entre los módulos; g es la parte que viene de generadores.
function draw(ids,n,g=.3){ids=ids.filter(id=>mod(id));const k=ids.length;if(!k)return[];
 const order=shuf(ids),out=[],seen=new Set(),spare=[];
 order.forEach((id,i)=>{const want=Math.floor(n/k)+(i<n%k?1:0),st=qpool(mod(id)).map((q,j)=>({q,id,k:id+'.'+j,w:wt(id+'.'+j)}));
  if(!want){spare.push(...st);return}
  const G=GEN[id];let ng=G?Math.round(want*g):0;if(G&&st.length<want-ng)ng=want-st.length;
  const got=wpick(st,want-ng);got.forEach(x=>out.push(mk(x.q,id,x.k)));st.forEach(x=>{if(!got.includes(x))spare.push(x)});
  for(let j=0;j<ng;j++){const q=genOne(id,seen);if(q)out.push(q)}});
 if(out.length<n)wpick(spare,n-out.length).forEach(x=>out.push(mk(x.q,x.id,x.k)));
 for(let t=0;out.length<n&&t<n*3;t++){const id=pick(order);if(GEN[id]){const q=genOne(id,seen);if(q)out.push(q)}}
 return shuf(out)}
const avail=ids=>ids.reduce((s,id)=>s+qpool(mod(id)).length+(GEN[id]?4:0),0);
function miss(q){if(!q||q.fr||S.err.some(e=>e.q===q.q))return;S.err.push({q:q.q,o:q.o,e:q.e,m:q.m,k:q.k,lv:0,due:day(3)});save()}
// ---------- tarjetas: repaso espaciado (SM-2 con cuatro notas) ----------
// Estado de una tarjeta: [día en que toca, intervalo en días, facilidad x100, repasos seguidos, olvidos]
const NEWMAX=15,GRADE=['Otra vez','Difícil','Bien','Fácil'];
function srs(c,g){let[,iv,e,r,l]=c||[0,0,250,0,0];const t=TD();
 if(g===0)return[t,0,Math.max(130,e-20),0,l+1];
 if(g===1){iv=r?Math.max(iv+1,Math.round(iv*1.2)):1;e=Math.max(130,e-15)}
 else if(g===2)iv=r===0?1:r===1?3:Math.max(iv+1,Math.round(iv*e/100));
 else{iv=r===0?4:r===1?7:Math.max(iv+2,Math.round(iv*e/100*1.3));e=Math.min(320,e+15)}
 return[t+iv,iv,e,r+1,l]}
const ivl=n=>n<=0?'hoy':n===1?'mañana':n<30?n+' días':n<365?pl(Math.round(n/30),'mes','meses'):(n/365).toFixed(1).replace('.',',')+' años';
const cardsOf=id=>{const m=mod(id);return m.C||(m.C=arr(P(id),'cards').map((c,j)=>({id:id+'.c'+j,f:c[0],b:c[1],m:id})))};
const started=id=>mp(id)[1]>0||S.best[id]!=null||cardsOf(id).some(c=>S.fc[c.id]);
const newToday=()=>S.fcn.d===day()?S.fcn.n||0:0;
function cardQueue(only){const t=TD(),due=[],fresh=[];
 for(const m of ALL){if(only?m.id!==only:!started(m.id))continue;for(const c of cardsOf(m.id)){const s=S.fc[c.id];if(!s)fresh.push(c);else if(s[0]<=t)due.push(c)}}
 due.sort((a,b)=>S.fc[a.id][0]-S.fc[b.id][0]);const left=only?fresh.length:Math.max(0,NEWMAX-newToday());
 return{due,fresh:fresh.slice(0,left),more:Math.max(0,fresh.length-left)}}
// ---------- pasos de un módulo ----------
const notasDe=id=>{const n=typeof CEREBRO==='object'&&CEREBRO[id];return n?`<section class="card"><h2>En tu segundo cerebro</h2><ul class="links">${n.map(([h,t])=>`<li><a href="cerebro/#${h}">${t}</a></li>`).join('')}</ul></section>`:''};
const STEPS=[['lec','Lección'],['ex','Ejemplos'],['lab','Laboratorio'],['vid','Videos y lecturas'],['mist','Errores comunes'],['fr','Problemas'],['cards','Tarjetas'],['reto','Reto'],['test','Test']],TEST=8;
function stepsOf(m){if(m.S)return m.S;const p=P(m.id),n=k=>arr(p,k).length,L=arr(LAB,m.id).length;
 const min=[p&&p.d?35:15,10+8*n('ex'),L*10+(m.p?20:0),20,8,12*n('fr'),6,12,12],has=[1,1,L||m.p,m.v.length+m.l.length+m.b.length,n('mist'),n('fr'),n('cards'),m.ch,1];
 return m.S=STEPS.map(([k,t],b)=>({k,t,b,min:min[b]})).filter(s=>has[s.b])}
const mp=id=>S.mp[id]||[0,0];
const isDone=(m,b,mask=mp(m.id)[1])=>b===TEST?passed(m.id):!!(mask>>b&1);
const fast=id=>{const d=S.diag&&S.diag.per[id];return!!d&&d[1]>0&&d[0]===d[1]};
// Pasos que faltan, con sus minutos. Si el diagnóstico salió perfecto en este módulo, va más corto.
const left=(m,mask)=>passed(m.id)?[]:stepsOf(m).filter(s=>!isDone(m,s.b,mask)).map(s=>({b:s.b,t:s.t,min:Math.max(5,Math.round(s.min*(fast(m.id)?.75:1)/5)*5)}));
// ---------- exámenes ----------
const T1=()=>COURSES.filter(c=>c.term===GROUPS[1]),PRE=()=>COURSES.filter(c=>c.term===GROUPS[0]);
function spec(id){const ids=c=>modsOf(c).map(m=>m.id);
 if(id==='diag'){const cs=[...PRE(),...T1()],n=cs.reduce((s,c)=>s+Math.min(ids(c).length,c.term===GROUPS[0]?4:c.id==='m'?8:6),0);
  return{id,t:'Diagnóstico',d:`${n} preguntas de las bases y del primer término. Hazlo antes de estudiar: no cuenta para nada y ordena tu plan.`,min:Math.round(n*1.5),r:1,
   build:()=>cs.flatMap(c=>{const a=ids(c),k=Math.min(a.length,c.term===GROUPS[0]?4:c.id==='m'?8:6);return shuf(a).slice(0,k).sort().flatMap(x=>draw([x],1,0))})}}
 if(id==='boss'){const cs=T1();return{id,t:'Final OAT',d:`45 preguntas, ${cs.map(c=>c.code).join(', ')} mezclados.`,min:120,r:3,build:()=>shuf(cs.flatMap(c=>draw(ids(c),15,.3)))}}
 const c=COURSES.find(x=>x.id===id[0]),kind=id.slice(1);if(!c||!/^(mid|fin)$/.test(kind))return null;
 const a=ids(c),half=a.slice(0,Math.ceil(a.length/2));
 if(kind==='mid'){const n=Math.min(20,avail(half));return{id,c,t:'Midterm: '+c.code,d:`${n} preguntas de los primeros ${half.length} módulos.`,min:Math.round(n*2.5/5)*5,r:2,build:()=>draw(half,n,.3)}}
 const n=Math.min(30,avail(a)),fm=a.filter(x=>arr(P(x),'fr').length),nb=Math.min(3,fm.length);
 return{id,c,t:'Final: '+c.code,d:`Parte A: ${n} preguntas de todo el curso.${nb?` Parte B: ${pl(nb,'problema','problemas')} de desarrollo que calificas tú al entregar.`:''}`,min:Math.round((n*2.5+nb*12)/5)*5,r:3,
  build:()=>draw(a,n,.3).concat(shuf(fm).slice(0,nb).map(x=>{const f=P(x).fr,j=ri(0,f.length-1);return{fr:1,q:f[j][0],pts:f[j][1],e:f[j][2],m:x,j}}))}}
const tried=id=>S.exams.some(x=>x.id===id);
// ---------- plan de estudio ----------
// Etapas en orden. Dentro de cada etapa, cada curso es una pista; las Bases van delante de MATH 151.
// Macro va antes que Micro, pero se apoya en sus dos primeros módulos: el plan los pone delante y no los repite en Fall.
const PREV=['e0','e1'],stMods=c=>modsOf(c).filter(m=>!PREV.includes(m.id)),trMods=t=>[...(t.x||[]),...t.cs.flatMap(stMods)];
const STG=(()=>{const out=[];GROUPS.slice(1).forEach(g=>{const cs=COURSES.filter(c=>c.term===g);if(cs.length)out.push(cs.map(c=>({c,cs:[c]})))});
 const pre=PRE();if(pre.length){if(!out.length)out.push([]);const t=out[0].find(t=>t.c.id==='m');if(t)t.cs=[...pre,t.c];else out[0].unshift(...pre.map(c=>({c,cs:[c]})))}
 const mac=out[0]&&out[0].find(t=>t.c.id==='a');if(mac)mac.x=PREV.map(mod).filter(Boolean);return out})();
const r5=x=>Math.round(x/5)*5;
// Simula el plan día por día desde hoy (o desde mañana, si virt trae lo que ya está agendado para hoy).
// Es determinista: con el mismo progreso y los mismos ajustes sale siempre igual.
// Orden de trabajo: las 18 semanas del programa (etapa 0) y después los términos siguientes.
const PH=[...PSEM.map((_,i)=>[0,i]),...STG.slice(1).map((_,i)=>[i+1])];
function sim(virt,h,free){const cfg=S.plan,H=h||cfg.h,t0=Math.max(TD()+(virt?1:0),dnum(cfg.s)),C=Math.max(20,r5(H*60/(cfg.off<0?7:6))),R0=Math.min(20,r5(C*.25)),W=C-R0,maxB=W>=150?4:2;
 const mask=id=>mp(id)[1]|(virt&&virt.mask[id]||0),did=id=>tried(id)||!!(virt&&virt.ex[id]);
 const seen=new Set();let gate=0;
 const build=pi=>{const[st0,wk]=PH[pi];gate=wk==null||free?0:wGate(wk);const ts=(wk!=null?wTracks(wk,mask,did,seen):STG[st0].map(t=>{const units=[];(t.x||[]).forEach(m=>{const st=left(m,mask(m.id));if(st.length)units.push({k:'m',m,st})});t.cs.forEach(c=>{const ms=stMods(c),hf=Math.ceil(ms.length/2);ms.forEach((m,j)=>{const st=seen.has(m.id)?[]:left(m,mask(m.id));if(st.length)units.push({k:'m',m,st});
    if(j===hf-1&&ms.length>1&&!did(c.id+'mid')&&ms.slice(hf).some(x=>!passed(x.id)))units.push({k:'x',id:c.id+'mid',c});if(j===ms.length-1&&!did(c.id+'fin'))units.push({k:'x',id:c.id+'fin',c})})});return{c:t.c,units}})).map(({c,units},i)=>{
   units.forEach(u=>{if(u.k==='x'){const s=spec(u.id);u.t=s.t;u.min=s.min}else if(u.k==='m')seen.add(u.m.id)});return{i,c,units,cr:0,rem:units.reduce((s,u)=>s+(u.k!=='m'?u.min:u.st.reduce((a,x)=>a+x.min,0)),0)}});
  const tot=ts.reduce((s,t)=>s+t.rem,0)||1;ts.forEach(t=>t.sh=t.rem/tot);return ts};
 const days=[],fin=[],finC={};let si=-1,ts=[],d=t0,last=t0-1,mins=0,debt=0;
 const live=()=>ts.filter(t=>t.units.length);
 const advance=()=>{while(!live().length){if(PH[si])fin[PH[si][0]]=last;if(++si>=PH.length)return false;ts=build(si)}return true};
 while(days.length<2500&&advance()){
  if(wday(d)===cfg.off){days.push({d,off:true,tasks:[]});d++;continue}
  if(d<gate){days.push({d,tasks:[]});debt=0;d++;continue} // la semana siguiente del programa empieza en su fecha
  const tasks=[],skip=new Set();let cap=W-debt,n=0;ts.forEach(t=>{if(t.units.length)t.cr+=t.sh*W});
  while(cap>=15&&n<maxB){
   if(!live().length){if(!advance()||d<gate)break;ts.forEach(t=>t.cr=t.sh*cap);skip.clear()}
   const cand=live().filter(t=>!skip.has(t));if(!cand.length)break;
   cand.sort((a,b)=>b.cr-a.cr||a.i-b.i);const t=cand[0],u=t.units[0],lv=live().length;
   let want=n===maxB-1||lv===1?cap:Math.min(cap,Math.max(25,r5(Math.max(t.cr,W/Math.min(lv,maxB)))));if(cap-want<20)want=cap;
   if(u.k!=='m'){if(n>0&&cap<u.min*.6){skip.add(t);continue}t.units.shift();tasks.push({k:u.k,id:u.id,t:u.t,min:u.min});cap-=u.min;t.cr-=u.min;mins+=u.min;if(u.k==='x'&&u.id.endsWith('fin'))finC[u.c.id]=d}
   else{let got=0,bits=0;const names=[];while(u.st.length&&(got===0||got+u.st[0].min<=want*1.15)){const s=u.st.shift();got+=s.min;bits|=1<<s.b;names.push(s.t)}
    if(!u.st.length)t.units.shift();tasks.push({k:'m',id:u.m.id,bits,min:got,t:u.m.c.code+': '+u.m.t,sub:names.join(', ')});cap-=got;t.cr-=got;mins+=got}
   last=d;skip.add(t);n++;if(live().every(x=>skip.has(x)))skip.clear()}
  debt=Math.min(W*.5,Math.max(0,-cap));days.push({d,tasks});d++}
 for(let i=0;i<STG.length;i++)if(fin[i]==null)fin[i]=last;
 return{days,fin,finC,C,R0,W,t0,mins}}
const tkey=t=>t.k==='m'?'m:'+t.id+':'+t.bits:t.k+':'+(t.id||'');
// Lo de hoy se fija la primera vez que abres la app en el día, para que la lista no cambie mientras estudias.
function today(){const d=day(),sig=JSON.stringify(S.plan);
 if(S.today.d!==d||S.today.sig!==sig||!Array.isArray(S.today.t)){const e=sim().days[0],is=!!e&&e.d===TD();
  S.today={d,sig,x:S.today.d===d&&Array.isArray(S.today.x)?S.today.x:[],t:is?e.tasks:[],off:is&&!!e.off,pre:TD()<dnum(S.plan.s),rev:S.today.d===d&&!!S.today.rev,calc:S.today.d===d&&!!S.today.calc};save()}
 return S.today}
const tdone=t=>S.today.x.includes(tkey(t))||(t.k==='m'?!!mod(t.id)&&(passed(t.id)||stepsOf(mod(t.id)).filter(s=>t.bits>>s.b&1).every(s=>isDone(mod(t.id),s.b))):t.k==='w'?!!S.chk[t.id]||wAll(+t.id.match(/\d+/)[0]-1).some(u=>u.id===t.id&&uDone(u)):t.k==='x'&&tried(t.id));
const virtOf=ts=>{const v={mask:{},ex:{}};ts.forEach(t=>{if(t.k==='m')v.mask[t.id]=(v.mask[t.id]||0)|t.bits;else if(t.k==='x'||t.k==='w')v.ex[t.id]=1});return v};
// Semana: hoy (fijo) más los días que siguen, suponiendo que hoy cumples.
function ahead(){const T=today(),p=sim(T.pre?null:virtOf(T.t));if(!T.pre)p.days.unshift({d:TD(),tasks:T.t,off:T.off,now:true});return p}
// Horas por semana que hacen falta para terminar la primera etapa antes de que empiece el término.
function need(){const t=dnum(S.plan.t);if(t<=TD())return null;let lo=2,hi=60;if((sim(null,hi).fin[0]||1e9)>=t)return 61;while(lo<hi){const m=lo+hi>>1;(sim(null,m).fin[0]||1e9)<t?hi=m:lo=m+1}return lo}
// ---------- piezas de interfaz ----------
// Videos: incrustados donde el navegador lo permite; si no, enlaces.
const canEmbed=/^https?:$/.test(location.protocol)&&!/claude|anthropic/.test(location.hostname)&&(()=>{try{return window.top===window.self}catch(e){return false}})();
const vid=([id,t])=>canEmbed?`<figure class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(t)}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption>${t} <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Abrir en YouTube</a></figcaption></figure>`
:`<a class="vcard" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><i></i><span>${t}<small>Ver en YouTube</small></span></a>`;
const plist=u=>(u.match(/youtube\.com\/playlist\?list=([\w-]+)/)||[])[1];
const plv=([t,u])=>`<figure class="vid"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${plist(u)}" title="${esc(t)}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption>${t} (lista completa) <a href="${u}" target="_blank" rel="noopener">Abrir en YouTube</a></figcaption></figure>`;
const ext=([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`;
const bar=(p,cls='')=>`<div class="bar ${cls}"><b style="width:${Math.max(0,Math.min(100,p))}%"></b></div>`;
const slot=m=>{const st=stepsOf(m),nd=st.filter(s=>isDone(m,s.b)).length;return`<a class="slot r${m.r} ${passed(m.id)?'won':''}" href="#${m.id}"><em>${RAR[m.r]}</em><strong>${m.g}</strong><span>${m.t}</span><small>${S.best[m.id]!=null?'Mejor nota: '+S.best[m.id]+'%':nd?nd+' de '+st.length+' pasos':m.w}</small></a>`};
const tabs=()=>`<div class="tabs" role="group" aria-label="Etapa">${GROUPS.filter(g=>COURSES.some(c=>c.term===g)).map(g=>`<button data-tab="${g}" aria-pressed="${S.tab===g}">${g}</button>`).join('')}</div>`;
const inTab=()=>COURSES.filter(c=>c.term===S.tab);
const LV=['Fácil','Medio','Difícil'];
let EX=null,tick=null,bye=[],stepBye=[];
const flush=a=>a.splice(0).forEach(f=>{try{f()}catch(e){}});
const say=(id,t)=>{const e=$(id);if(e)e.textContent=t};
// Muestra una solución de a un paso por vez. Si el texto no viene en bloques, sale entero.
const BLOCK=/^(P|OL|UL|PRE|TABLE|DIV|H3|H4|svg|BLOCKQUOTE)$/;
function stepper(box,html,next,all){const tmp=document.createElement('div');tmp.innerHTML=html;let parts=[],host=box;
 // cada bloque es un paso; una fórmula suelta va con el párrafo que la presenta
 for(const n of[...tmp.childNodes]){if(n.nodeType!==1&&!n.textContent.trim())continue;if(n.nodeType===1&&BLOCK.test(n.nodeName)||!parts.length){const g=document.createElement('div');g.append(n);parts.push(g)}else parts[parts.length-1].append(n)}
 if(parts.length===1&&parts[0].children.length===1&&/^(OL|UL)$/.test(parts[0].firstChild.nodeName)){const l=parts[0].firstChild;host=l.cloneNode(false);box.append(host);parts=[...l.children]}
 const label=()=>{if(!parts.length){next.hidden=true;all.hidden=true}else next.textContent=`Siguiente paso (${parts.length===1?'falta 1':'faltan '+parts.length})`};
 const put=()=>{const n=parts.shift();if(!n)return;host.append(n);tex(n);box.hidden=false;label()};
 if(parts.length<=1){next.textContent='Ver la solución';all.hidden=true}
 next.onclick=put;all.onclick=()=>{while(parts.length)put()}}
// ---------- página de un módulo: una ruta de pasos ----------
function modView(m){const st=stepsOf(m),cur=mp(m.id)[0],s=st.find(x=>x.b===cur)||st[0],nd=st.filter(x=>isDone(m,x.b)).length;
 return`<a class="back" href="#cursos" data-go="${m.c.term}">${m.c.code}: todos los módulos</a>
 <header class="mh r${m.r}"><strong>${m.g}</strong><div><em>${RAR[m.r]}</em><h1>${m.t}</h1><p>${m.c.code} · ${m.w}<span id="mbest">${S.best[m.id]!=null?' · Mejor nota: '+S.best[m.id]+'%':''}</span></p></div><div class="mprog"><span id="mpt">${nd} de ${st.length} pasos</span><div id="mpb">${bar(nd/st.length*100,'ok')}</div></div></header>
 <div class="steps" role="tablist" aria-label="Pasos del módulo">${st.map((x,i)=>`<button role="tab" id="t-${x.k}" data-b="${x.b}" aria-selected="${x===s}" aria-controls="panel" tabindex="${x===s?0:-1}" class="${isDone(m,x.b)?'done':''}"><i aria-hidden="true">${i+1}</i><span>${x.t}</span><span class="sr">${isDone(m,x.b)?', hecho':''}</span></button>`).join('')}</div>
 <div id="panel" role="tabpanel" tabindex="-1"></div>
 <section class="card"><details class="more" ${S.notes[m.id]?'open':''}><summary>Mis notas de este módulo</summary><label class="sr" for="nt">Notas de ${esc(m.t)}</label><textarea id="nt" rows="5" placeholder="Dudas, trucos, errores tuyos. Se guardan solas.">${esc(S.notes[m.id]||'')}</textarea><small id="nts" role="status"></small></details></section>`}
const SV={
lec(m){const p=P(m.id);return`<div class="cols"><section class="card"><h2>La idea en corto</h2>${m.s}</section><section class="card keys"><h2>Apréndete esto</h2><ul>${m.k.map(x=>`<li>${x}</li>`).join('')}</ul></section></div>${p&&p.d?`<section class="card prose"><h2>A fondo</h2>${p.d}</section>`:''}`},
ex(m){const e=arr(P(m.id),'ex');return`<section class="card"><span class="tag">Ejemplo corto</span><div class="prob">${m.x}</div></section>${e.length?`<p class="dim">En los que siguen, intenta el problema en papel antes de abrir la solución. Ábrela de a un paso y compara con lo tuyo.</p>`:''}`+e.map((x,j)=>`<section class="card"><span class="tag">${j===0?'Fácil':j===e.length-1&&e.length>2?'Difícil':'Tipo examen'}</span><h2>${x[0]}</h2><div class="prob">${x[1]}</div><div class="sol" id="xs${j}" aria-live="polite" hidden></div><div class="acts"><button class="btn go" id="xn${j}">Ver el primer paso</button><button class="btn" id="xa${j}">Ver toda la solución</button></div></section>`).join('')},
lab(m){return arr(LAB,m.id).map((l,j)=>`<section class="card"><h2>${l.t||'Laboratorio'}</h2><div id="lab${j}"></div></section>`).join('')+(m.p?ide(m.id,'Programa',m.p[1]):'')},
vid(m){const emb=canEmbed?m.l.filter(x=>plist(x[1])):[],rest=m.l.filter(x=>!emb.includes(x));
 return`${m.v.length||emb.length?`<section class="card"><h2>Mira</h2><p class="dim">Con papel al lado. Pausa antes de cada resultado e intenta llegar tú.</p><div class="vids">${m.v.map(vid).join('')}${emb.map(plv).join('')}</div>${rest.length?`<ul class="links">${rest.map(ext).join('')}</ul>`:''}</section>`:''}${m.b.length?`<section class="card"><h2>Lee</h2><ul class="links">${m.b.map(ext).join('')}</ul></section>`:''}${notasDe(m.id)}`},
mist(m){return`<p class="dim">Los errores que más puntos cuestan en este tema. Léelos ahora y otra vez antes del examen.</p>`+arr(P(m.id),'mist').map(x=>`<section class="card mist"><div class="bad"><b class="lab">El error</b>${x[0]}</div><div class="fix"><b class="lab">Por qué y qué hacer</b>${x[1]}</div></section>`).join('')},
fr(m){const f=arr(P(m.id),'fr'),tot=f.reduce((s,x)=>s+x[1],0);
 return`<p class="dim">Como la parte escrita de un examen. Resuelve en papel, con todos los pasos y sin mirar. Después abre la solución y ponte la nota con el reparto de puntos.</p><p id="frt" role="status">${frTotal(m)}</p>`+f.map((x,j)=>{const g=S.fr[m.id+'.'+j];return`<section class="card"><header><h2>Problema ${j+1}</h2><b id="fg${j}">${g?g[0]+' de '+x[1]+' puntos':pl(x[1],'punto','puntos')}</b></header><div class="prob">${x[0]}</div><div class="sol" id="fs${j}" hidden></div><div class="acts"><button class="btn go" id="fv${j}">Ya lo resolví: ver la solución</button></div><div id="fp${j}" hidden><p id="fl${j}">¿Cuántos puntos te pones?</p>${ptsRow(x[1],g?g[0]:null,'data-fr="'+j+'"')}</div></section>`}).join('')},
cards(m){return`<div id="cbox"></div>`},
reto(m){return`<section class="card"><h2>Reto</h2><div class="prob">${m.ch[0]}</div><p class="dim">Dale 15 minutos de verdad antes de mirar. Lo que aprendes está en el intento.</p><details class="more"><summary>Ver la solución</summary><div class="sol">${m.ch[1]}</div></details></section>`},
test(m){const Q=qpool(m),seen=Q.filter((_,j)=>S.qs[m.id+'.'+j]).length,a=S.ma[m.id],n=Math.min(10,Q.length+(GEN[m.id]?4:0));
 return`<section class="card"><h2>Test del módulo</h2><p>${n} preguntas en inglés, elegidas de un banco de ${Q.length}${GEN[m.id]?' y de variantes con números nuevos':''}. Salen primero las que fallaste y las que no has visto. Apruebas con 80%.</p><div class="stats"><div class="stat"><b>${S.best[m.id]!=null?S.best[m.id]+'%':'Sin nota'}</b><span>Mejor nota</span></div><div class="stat"><b>${seen} de ${Q.length}</b><span>Preguntas del banco vistas</span></div>${a?`<div class="stat"><b>${Math.round(a[0]/a[1]*100)}%</b><span>Aciertos en este módulo</span></div>`:''}</div><div class="acts"><button class="btn go" id="quiz">${S.best[m.id]!=null?'Repetir el test':'Hacer el test'}</button></div></section>`}};
const frTotal=m=>{const f=arr(P(m.id),'fr'),g=f.map((_,j)=>S.fr[m.id+'.'+j]).filter(Boolean),tot=f.reduce((s,x)=>s+x[1],0);return g.length?`Llevas ${g.reduce((s,x)=>s+x[0],0)} de ${tot} puntos, con ${g.length} de ${pl(f.length,'problema calificado','problemas calificados')}.`:`${pl(f.length,'problema','problemas')}, ${tot} puntos en total.`};
// Botones para ponerse nota: de 0 al máximo, o por cuartos si el problema vale mucho.
const ptsRow=(max,sel,attr)=>{const v=max<=12?Array.from({length:max+1},(_,i)=>i):[0,.25,.5,.75,1].map(f=>Math.round(max*f));return`<div class="pts" role="group" aria-label="Puntos, de 0 a ${max}">${v.map(n=>`<button ${attr} data-p="${n}" aria-pressed="${sel===n}">${n}</button>`).join('')}</div>`};
const SW={
ex(m){arr(P(m.id),'ex').forEach((x,j)=>stepper($('xs'+j),x[2],$('xn'+j),$('xa'+j)))},
lab(m){arr(LAB,m.id).forEach((l,j)=>{const el=$('lab'+j);try{const off=l.mount(el);if(typeof off==='function')stepBye.push(off)}catch(e){el.innerHTML='<p class="dim">Este laboratorio no pudo cargar en este navegador.</p>'}});if(m.p)wire(m.id,m.p[2],m.p[3])},
fr(m){arr(P(m.id),'fr').forEach((x,j)=>{$('fv'+j).onclick=()=>{const s=$('fs'+j);s.innerHTML=x[2];tex(s);s.hidden=false;$('fp'+j).hidden=false;$('fv'+j).hidden=true;s.tabIndex=-1;s.focus({preventScroll:true})}});
 $('panel').querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>{const j=+b.dataset.fr,x=P(m.id).fr[j],p=+b.dataset.p,first=!S.fr[m.id+'.'+j];S.fr[m.id+'.'+j]=[p,TD()];if(first){S.xp+=15;touch(3)}save();pay();
  b.parentNode.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b));say('fg'+j,p+' de '+x[1]+' puntos');say('frt',frTotal(m));say('fl'+j,p>=x[1]*.8?'Guardado. Bien resuelto.':'Guardado. Vuelve a intentarlo en unos días sin mirar la solución.')})},
cards(m){const box=$('cbox'),home=()=>{const all=cardsOf(m.id),q=cardQueue(m.id),n=q.due.length+q.fresh.length,learned=all.filter(c=>S.fc[c.id]).length,nxt=Math.min(...all.map(c=>S.fc[c.id]?S.fc[c.id][0]:1e9));
  box.innerHTML=`<section class="card"><h2>Tarjetas de memoria</h2><p>${all.length} tarjetas con lo que tienes que poder decir sin pensar. Lee el frente, responde en voz alta y recién entonces voltea. La nota que te pones decide cuándo vuelve cada una.</p><div class="stats"><div class="stat"><b>${q.fresh.length}</b><span>Nuevas</span></div><div class="stat"><b>${q.due.length}</b><span>Para repasar hoy</span></div><div class="stat"><b>${learned}</b><span>Ya vistas</span></div></div><div class="acts">${n?`<button class="btn go" id="cgo">Estudiar ${pl(n,'tarjeta','tarjetas')}</button>`:`<button class="btn" id="call">Repasarlas todas otra vez</button>`}</div>${n?'':`<p class="dim">Al día. ${nxt<1e9?'La próxima vuelve '+(nxt-TD()<=1?'mañana':'el '+fdate(nxt))+'.':''} Después aparecen en Repaso junto con las de los otros módulos.</p>`}</section>`;
  if($('cgo'))$('cgo').onclick=()=>cardSession(box,[...q.due,...q.fresh],home);if($('call'))$('call').onclick=()=>cardSession(box,all,home)};home()},
test(m){$('quiz').onclick=()=>quiz(m)}};
function showStep(m,b,focus){flush(stepBye);const st=stepsOf(m),i=Math.max(0,st.findIndex(x=>x.b===b)),s=st[i],prev=st[i-1],next=st[i+1],panel=$('panel');
 if(!S.mp[m.id]||S.mp[m.id][0]!==s.b){S.mp[m.id]=[s.b,mp(m.id)[1]];save()}
 view.querySelectorAll('.steps [role=tab]').forEach(t=>{const on=+t.dataset.b===s.b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on&&t.scrollIntoView)t.scrollIntoView({block:'nearest',inline:'nearest'})});
 panel.setAttribute('aria-labelledby','t-'+s.k);
 panel.innerHTML=SV[s.k](m)+`<div class="acts end">${prev?`<button class="btn" id="sp">Anterior: ${prev.t}</button>`:''}${next?`<button class="btn go" id="sn">${isDone(m,s.b)?'Siguiente':'Listo. Siguiente'}: ${next.t}</button>`:''}</div>`;
 tex(panel);if(SW[s.k])SW[s.k](m);
 if($('sp'))$('sp').onclick=()=>showStep(m,prev.b,true);
 if($('sn'))$('sn').onclick=()=>{stepDone(m,s.b);showStep(m,next.b,true)};
 if(focus){const top=view.querySelector('.steps');if(top&&top.getBoundingClientRect().top<0)top.scrollIntoView();panel.focus({preventScroll:true})}}
function stepDone(m,b){if(b===TEST)return;const a=mp(m.id);if(!(a[1]>>b&1)){S.mp[m.id]=[a[0],a[1]|1<<b];S.xp+=5;touch();save();pay()}modHead(m)}
function modHead(m){const st=stepsOf(m),nd=st.filter(x=>isDone(m,x.b)).length;say('mpt',nd+' de '+st.length+' pasos');if($('mpb'))$('mpb').innerHTML=bar(nd/st.length*100,'ok');
 view.querySelectorAll('.steps [role=tab]').forEach(t=>{const d=isDone(m,+t.dataset.b);t.classList.toggle('done',d);t.querySelector('.sr').textContent=d?', hecho':''})}
function modWire(m){const tl=view.querySelector('.steps'),tb=[...tl.querySelectorAll('[role=tab]')];
 tb.forEach(t=>t.onclick=()=>showStep(m,+t.dataset.b));
 tl.onkeydown=e=>{const i=tb.indexOf(document.activeElement);if(i<0)return;const j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?tb.length-1:-9;if(j===-9)return;e.preventDefault();const t=tb[(j+tb.length)%tb.length];showStep(m,+t.dataset.b);t.focus()};

 let nt=null;const ta=$('nt');ta.oninput=()=>{clearTimeout(nt);nt=setTimeout(()=>{if(ta.value.trim())S.notes[m.id]=ta.value;else delete S.notes[m.id];save();say('nts',canSave?'Guardado.':'Este navegador no deja guardar.')},500)};
 bye.push(()=>{clearTimeout(nt);if(ta.value.trim())S.notes[m.id]=ta.value;else delete S.notes[m.id];save()});
 showStep(m,mp(m.id)[0])}
// ---------- sesión de tarjetas ----------
function cardSession(el,list,done){const q=[...list];let n=0;
 const show=()=>{const c=q[0];if(!c){el.innerHTML=`<div class="fc"><div class="empty"><b>Sesión terminada</b><p>${pl(n,'tarjeta repasada','tarjetas repasadas')}. Cada una vuelve cuando estás por olvidarla.</p><div class="acts"><button class="btn go" id="cend">Listo</button></div></div></div>`;$('cend').onclick=done;$('cend').focus();return}
  const s=S.fc[c.id],m=mod(c.m);
  el.innerHTML=`<div class="fc"><p class="dim" role="status">${q.length===1?'Última tarjeta':'Quedan '+q.length}</p><div class="fcard"><span class="tag">${m.c.code} · ${m.t}</span><div>${c.f}</div><div id="fbk" hidden><hr><div class="back1">${c.b}</div></div></div><div class="acts" id="fa"><button class="btn go" id="flip">Mostrar la respuesta</button></div><div id="fg" hidden><p class="dim" id="fq">¿Qué tan bien la sabías?</p><div class="grades" role="group" aria-labelledby="fq">${GRADE.map((t,g)=>`<button class="g${g}" data-g="${g}"><span><kbd aria-hidden="true">${g+1}</kbd> ${t}</span><small><span class="sr">vuelve </span>${g?'en '+ivl(srs(s,g)[1]).replace('mañana','1 día'):'hoy mismo'}</small></button>`).join('')}</div></div></div>`;tex(el);
  $('flip').onclick=()=>{$('fbk').hidden=false;$('fa').hidden=true;$('fg').hidden=false;el.querySelector('[data-g="2"]').focus()};$('flip').focus({preventScroll:true});
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g;if(!s)S.fcn={d:day(),n:newToday()+1};S.fc[c.id]=srs(s,g);touch();if(g)S.xp+=2;q.shift();if(g===0)q.push(c);else n++;save();pay();show()})};show()}
// ---------- práctica y tests ----------
function practice(qs,title,done){let i=0,ok=0;const step=()=>{const q=qs[i];if(!q)return done(ok,qs.length);
 view.innerHTML=`<div class="quiz"><header><h1>${title}</h1><b>${i+1} / ${qs.length}</b></header>${bar(i/qs.length*100)}<div class="q">${q.q}</div><div class="opts" role="group" aria-label="Opciones">${q.o.map((o,j)=>`<button data-j="${j}"><kbd aria-hidden="true">${j+1}</kbd><span>${o.t}</span></button>`).join('')}</div><div id="fb" role="status"></div></div>`;tex(view);scrollTo(0,0);view.focus({preventScroll:true});
 const bs=[...view.querySelectorAll('.opts button')];bs.forEach((b,j)=>b.onclick=()=>{const good=q.o[j].ok;if(good)ok++;else miss(q);mark(good,q);if(q.cb)q.cb(good);
  bs.forEach((x,k)=>{x.disabled=true;if(q.o[k].ok){x.className='yes';x.insertAdjacentHTML('beforeend','<span class="sr">, correcta</span>')}else if(k===j){x.className='no';x.insertAdjacentHTML('beforeend','<span class="sr">, tu respuesta</span>')}});
  $('fb').innerHTML=`<p><b>${good?'Correcto.':'No es esa.'}</b> ${q.e}</p>${good||qs.every(x=>x.m===q.m)?'':`<p class="dim">Tema: <a href="#${q.m}">${mod(q.m).t}</a></p>`}<button class="btn go" id="nx">${i+1<qs.length?'Siguiente':'Ver resultado'}</button>`;tex($('fb'));$('nx').onclick=()=>{i++;step()};$('nx').focus()})};step()}
function result(t,p,ok,n,extra='',msg){view.innerHTML=`<div class="res"><h1>${t}</h1><b id="rp" class="${p>=80?'yes':'no'}">${p}%</b><p id="rm">${ok} de ${n} correctas. ${msg||(p>=90?'Nivel de A+. Pasa al siguiente.':p>=80?'Aprobado. Repasa lo que fallaste y sigue.':p>=60?'Cerca. Vuelve a los ejemplos y repite el test: saldrán otras preguntas.':'Todavía no. Rehaz la lección con papel y lápiz antes de repetir.')}</p>${extra}</div>`;tex(view);scrollTo(0,0);view.focus({preventScroll:true})}
function quiz(m){const qs=draw([m.id],10,.3);
 practice(qs,m.t,(ok,n)=>{const p=Math.round(ok/n*100),first=!passed(m.id);S.best[m.id]=Math.max(p,S.best[m.id]||0);if(first&&p>=80)S.xp+=50*(m.r+1);if(p<80&&S.mp[m.id])S.mp[m.id][0]=1;save();pay();const nx=ALL[ALL.indexOf(m)+1];
  result(m.t,p,ok,n,`<div class="acts"><button class="btn ${p>=80?'':'go'}" id="again">Repetir el test</button>${nx&&nx.c===m.c?`<a class="btn ${p>=80?'go':''}" href="#${nx.id}">Siguiente módulo</a>`:''}<a class="btn" href="#${m.id}">Volver al módulo</a></div>`);$('again').onclick=()=>quiz(m)})}
function mix(id){const c=COURSES.find(x=>x.id===id);practice(draw(modsOf(c).map(m=>m.id),10,.4),c.code,(ok,n)=>{result(c.code,Math.round(ok/n*100),ok,n,'<div class="acts"><button class="btn go" id="again">Otras 10</button><a class="btn" href="#practica">Práctica</a></div>','Las que fallaste quedaron en tu cuaderno de errores.');$('again').onclick=()=>mix(id)})}
// Cuaderno de errores: lo fallado vuelve a los 3 días y a los 10. Dos aciertos seguidos lo sacan.
function review(list){practice(list.map(e=>({...e,o:shuf(e.o),cb:g=>{const x=S.err.find(y=>y.q===e.q);if(!x)return;if(g){x.lv++;x.due=day(10);if(x.lv>1)S.err=S.err.filter(y=>y!==x)}else{x.lv=0;x.due=day(3)}save();pay()}})),'Repaso de errores',(ok,n)=>result('Repaso terminado',Math.round(ok/n*100),ok,n,'<div class="acts"><a class="btn go" href="#repaso">Volver a Repaso</a><a class="btn" href="#inicio">Inicio</a></div>','Lo que acertaste vuelve en 10 días; lo que no, en 3.'))}
// ---------- examen ----------
let LASTREV='';
function startExam(id){const sp=spec(id);if(!sp)return;const qs=sp.build();if(!qs.length)return;S.run={id,t:sp.t,end:Date.now()+sp.min*6e4,qs,a:{},i:0};save();exam()}
function exam(){const X=S.run;if(!X)return go();clearInterval(tick);const nm=X.qs.filter(q=>!q.fr).length,lab=k=>X.qs[k].fr?'B'+(k-nm+1):String(k+1);
 const show=()=>{const q=X.qs[X.i]||X.qs[X.i=0],left=X.qs.filter((q,k)=>!q.fr&&X.a[k]==null).length;
  view.innerHTML=`<div class="quiz"><header><h1>${X.t}</h1><b id="clk" role="timer" aria-label="Tiempo restante"></b></header><nav class="pal" aria-label="Preguntas">${X.qs.map((y,k)=>`<button data-k="${k}" class="${k===X.i?'cur':''} ${X.a[k]!=null?'ans':''} ${y.fr?'pb':''}" aria-label="${y.fr?'Parte B, problema '+(k-nm+1):'Pregunta '+(k+1)+(X.a[k]!=null?', respondida':'')}"${k===X.i?' aria-current="true"':''}>${lab(k)}</button>`).join('')}</nav>
  ${q.fr?`<p class="tag" style="margin-top:24px">Parte B · problema de desarrollo · ${q.pts} puntos</p><div class="prob" style="margin:12px 0 24px">${q.q}</div><p class="note">Resuélvelo en papel, con todos los pasos. Al entregar verás la solución y te pondrás la nota.</p>`:`<div class="q">${q.q}</div><div class="opts" role="group" aria-label="Opciones">${q.o.map((o,j)=>`<button data-j="${j}" class="${X.a[X.i]===j?'sel':''}" aria-pressed="${X.a[X.i]===j}"><kbd aria-hidden="true">${j+1}</kbd><span>${o.t}</span></button>`).join('')}</div>`}
  <div class="acts"><button class="btn" id="pv" ${X.i?'':'disabled'}>Anterior</button><button class="btn" id="nx" ${X.i<X.qs.length-1?'':'disabled'}>Siguiente</button><button class="btn go" id="sub">Entregar</button></div><p id="ask" role="status"></p></div>`;tex(view);clk();
  view.querySelectorAll('.pal button').forEach(b=>b.onclick=()=>{X.i=+b.dataset.k;save();show()});view.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{X.a[X.i]=+b.dataset.j;if(X.i<X.qs.length-1)X.i++;save();show()});
  $('pv').onclick=()=>{X.i--;show()};$('nx').onclick=()=>{X.i++;show()};let sure=!left;$('sub').onclick=()=>{if(sure)return end();sure=true;$('ask').textContent=`Te ${left===1?'falta 1 pregunta':'faltan '+left+' preguntas'}. Toca Entregar otra vez para terminar así.`}};
 const clk=()=>{const s=Math.max(0,Math.round((X.end-Date.now())/1000)),e=$('clk');if(e){e.textContent=Math.floor(s/60)+':'+pad(s%60);e.className=s<300?'no':''}if(!s)end()};
 const end=()=>{if(S.run!==X)return;clearInterval(tick);S.run=null;let ok=0;const per={},mc=[],B=[];
  X.qs.forEach((q,k)=>{if(q.fr)return B.push(q);const g=X.a[k]!=null&&!!q.o[X.a[k]]&&q.o[X.a[k]].ok;mc.push([q,k,g]);(per[q.m]=per[q.m]||[0,0])[1]++;if(g){ok++;per[q.m][0]++}else miss(q);if(X.a[k]!=null)mark(g,q)});
  const p=Math.round(ok/Math.max(1,mc.length)*100),E={id:X.id,t:X.t,p,d:day(),a:p};S.exams.push(E);if(S.exams.length>300)S.exams.splice(0,S.exams.length-300);if(p>=80)S.xp+=200;touch(0);
  const rev=`<h2>Revisión</h2>${mc.map(([q,k,g])=>`<details class="rev"><summary><b class="${g?'yes':'no'}">${g?'Bien':'Mal'}</b> Pregunta ${k+1} <span class="dim">· ${mod(q.m)?mod(q.m).t:''}</span></summary><div class="q">${q.q}</div><p>Tu respuesta: ${X.a[k]!=null&&q.o[X.a[k]]?q.o[X.a[k]].t:'en blanco'}</p><p>Correcta: ${q.o.find(o=>o.ok).t}</p><p>${q.e}</p></details>`).join('')}`;
  if(X.id==='diag'){S.diag={d:day(),p,ok,n:mc.length,per};S.today={};save();pay();LASTREV=rev;if(location.hash==='#diagnostico')go();else location.hash='diagnostico';return}
  save();pay();const weak=Object.entries(per).filter(([,v])=>v[0]<v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,5),tot=B.reduce((s,q)=>s+q.pts,0),got={};
  result(X.t,p,ok,mc.length,`${B.length?`<h2>Parte B: califica tus problemas</h2><p class="dim">Compara tu hoja con la solución y su reparto de puntos. Con la Parte B, la nota final es 70% Parte A y 30% Parte B.</p>${B.map((q,j)=>`<section class="card"><header><h2>Problema B${j+1}</h2><b id="bg${j}">${q.pts} puntos</b></header><div class="prob">${q.q}</div><details class="more"><summary>Ver la solución</summary><div class="sol">${q.e}</div></details><p>¿Cuántos puntos te pones?</p>${ptsRow(q.pts,null,'data-b="'+j+'"')}</section>`).join('')}`:''}
  ${weak.length?`<h2>Estudia esto primero</h2><ul class="log">${weak.map(([m,v])=>`<li><a href="#${m}">${mod(m).t}</a><small>${mod(m).c.code}</small><b>${v[0]}/${v[1]}</b></li>`).join('')}</ul>`:''}${rev}<div class="acts"><a class="btn go" href="#examenes">Volver a exámenes</a></div>`,B.length?'Esta es la nota de la Parte A.':'');
  view.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const j=+b.dataset.b,q=B[j],v=+b.dataset.p;got[j]=v;S.fr[q.m+'.'+q.j]=[v,TD()];b.parentNode.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b));say('bg'+j,v+' de '+q.pts+' puntos');
   if(Object.keys(got).length===B.length){E.b=Math.round(Object.values(got).reduce((s,x)=>s+x,0)/tot*100);E.p=Math.round(.7*E.a+.3*E.b);const r=$('rp');r.textContent=E.p+'%';r.className=E.p>=80?'yes':'no';say('rm',`Nota final. Parte A: ${E.a}%. Parte B: ${E.b}%.`)}save()})};
 show();tick=setInterval(clk,1000)}
// ---------- Python ----------
// El código del estudiante corre en un Worker para poder cortarlo si entra en un bucle infinito.
// Si la página no permite Workers, corre en la página como antes (sin botón de detener).
const PYURL='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const pyRun=async(P,d)=>{let log='';const o={batched:s=>{if(log.length<2e4)log+=s+'\n'}};P.setStdout(o);P.setStderr(o);
 if(d.pkgs)for(const k of d.pkgs)await P.loadPackage(k);
 const ns=P.globals.get('dict')(),res=[];let err='';
 try{P.runPython(d.code,{globals:ns});for(const t of d.tests){try{P.runPython(t,{globals:ns});res.push([t,1,''])}catch(e){res.push([t,0,String(e.message).trim().split('\n').pop()])}}}
 catch(e){err=String(e.message).trim().split('\n').slice(-4).join('\n')}
 ns.destroy();return{log,res,err}};
const WSRC='let boot=null;const run='+pyRun.toString()+';onmessage=e=>{const d=e.data;boot=boot||new Promise((ok,no)=>{try{importScripts(d.url+"pyodide.js");loadPyodide({indexURL:d.url}).then(ok,no)}catch(x){no(x)}});boot.then(P=>{postMessage({t:"ready"});return run(P,d)}).then(r=>postMessage({t:"done",r}),x=>postMessage({t:"fail",m:String(x&&x.message||x)}))}';
let pyW=null,pyMain=null,pyMode='',pyBusy=null;
function loadPy(){return pyMain=pyMain||new Promise((ok,no)=>{const s=document.createElement('script');s.src=PYURL+'pyodide.js';s.onload=()=>loadPyodide({indexURL:PYURL}).then(ok,no);s.onerror=()=>no(new Error('red'));document.head.append(s)}).catch(e=>{pyMain=null;throw new Error('red')})}
function pyJob(d,st){d.url=PYURL;
 const viaMain=()=>{st('Cargando Python. La primera vez descarga unos 10 MB...');return loadPy().then(P=>pyRun(P,d))};
 if(pyMode==='m'||typeof Worker==='undefined'||typeof Blob==='undefined')return viaMain();
 return new Promise((ok,no)=>{let w=pyW;const fall=()=>{try{w.terminate()}catch(e){}pyW=null;pyBusy=null;pyMode='m';viaMain().then(ok,no)};
  try{if(!w)w=pyW=new Worker(URL.createObjectURL(new Blob([WSRC],{type:'text/javascript'})))}catch(e){pyMode='m';return viaMain().then(ok,no)}
  pyBusy={stop(){w.terminate();if(pyW===w)pyW=null;no(new Error('stop'))}};
  w.onmessage=e=>{const m=e.data;if(m.t==='ready'){w.ready=true;st('Corriendo...')}else if(m.t==='done')ok(m.r);else if(!w.ready)fall();else no(new Error(m.m))};
  w.onerror=e=>{if(e.preventDefault)e.preventDefault();if(!w.ready)fall();else{w.terminate();if(pyW===w)pyW=null;no(new Error('worker'))}};
  st(w.ready?'Corriendo...':'Cargando Python. La primera vez descarga unos 10 MB...');w.postMessage(d)}).finally(()=>{pyBusy=null})}
const ide=(id,t,p,o={})=>`<section class="card"><h2>${t}</h2><div class="prob">${p}</div><label for="py" style="display:block;margin:18px 0 8px;font-weight:600">${o.label||'Tu código'}</label><textarea class="mono" id="py" rows="${o.rows||12}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><div class="acts"><button class="btn go" id="run">${o.run||'Correr pruebas'}</button><button class="btn stop" id="stop" hidden>Detener</button><button class="btn" id="rst">Reiniciar</button></div><pre id="out" role="status" aria-live="polite">${S.done[id]?o.done||'Ya resolviste este reto. Puedes mejorarlo y volver a correrlo.':o.idle||'Escribe tu solución y corre las pruebas.'}</pre><p class="dim">Lo que escribes se guarda solo. Tab escribe cuatro espacios; para salir del cuadro con el teclado, pulsa Esc y luego Tab.</p></section>`;
// Corre un trabajo mostrando el estado, con botón para detener.
async function job(d,o){const b=$('run'),sp=$('stop');b.disabled=true;let slow=0;
 try{const pr=pyJob(d,s=>{o.textContent=s});if(pyBusy){sp.hidden=false;sp.onclick=()=>pyBusy&&pyBusy.stop();slow=setTimeout(()=>{if(pyBusy)o.textContent='Sigue corriendo. Si es un bucle infinito, toca Detener.'},8000)}return await pr}
 catch(e){o.textContent=e.message==='stop'?'Detenido. Si era un bucle, revisa qué cambia en cada vuelta para que la condición llegue a ser falsa.':e.message==='red'?'No se pudo cargar Python en esta página. Revisa tu conexión o copia el código a tu editor.'+(d.tests&&d.tests.length?'\nPruebas para pegar al final:\n\n'+d.tests.join('\n'):''):'Python no pudo terminar: '+e.message;return null}
 finally{clearTimeout(slow);if($('run')===b)b.disabled=false;if($('stop')===sp)sp.hidden=true}}
async function runPy(id,tests){const o=$('out'),r=await job({code:$('py').value,tests:tests.split('\n').filter(t=>t.trim())},o);if(!r||$('out')!==o)return;
 let log=r.log;if(r.err)log+=r.err+'\n\nEl código no llegó a las pruebas. Lee la última línea del error: dice qué pasó y en qué línea.';
 else{// Las líneas que no son assert solo preparan datos: cuentan si fallan, no como prueba.
  const isT=x=>/^\s*assert\b/.test(x[0]),T=r.res.filter(isT),bad=r.res.filter(x=>!x[1]).length,good=T.filter(x=>x[1]).length,short=t=>{t=t.trim().replace(/^assert /,'');return t.length>120?t.slice(0,117)+'...':t};
  r.res.forEach(x=>{if(!isT(x)&&x[1])return;log+=(x[1]?'Pasa   ':'Falla  ')+short(x[0])+'\n'+(x[1]||!x[2]||x[2]==='AssertionError'?'':'       '+x[2]+'\n')});
  log+=`\n${good} de ${T.length} pruebas.`;if(!bad){S.att[id]=0;if(!S.done[id]){S.done[id]=1;S.xp+=60;log+=' Resuelto: +60 XP.'}mark(true)}else{S.att[id]=(S.att[id]||0)+1;save()}}
 o.textContent=log}
function wire(id,start,tests,run){const t=$('py');t.value=S.code[id]!=null?S.code[id]:start;let tm=0;const keep=()=>{S.code[id]=t.value;clearTimeout(tm);tm=setTimeout(save,400)};t.oninput=keep;bye.push(()=>{clearTimeout(tm);save()});
 let esc_=false;t.onkeydown=e=>{if(e.key==='Escape'){esc_=true;return}if(e.key==='Tab'&&!e.shiftKey&&!esc_){e.preventDefault();t.setRangeText('    ',t.selectionStart,t.selectionEnd,'end');keep()}esc_=false;if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('run').click()}};
 $('run').onclick=run||(()=>runPy(id,tests));$('rst').onclick=()=>{t.value=start;keep();t.focus()}}
// ---------- gimnasio de código ----------
const TOPIC={arreglos:'Arreglos y strings',pilas:'Pilas y colas',listas:'Listas enlazadas',arboles:'Árboles',grafos:'Grafos',heaps:'Heaps',busqueda:'Búsqueda',dp:'Programación dinámica',voraz:'Voraz',backtracking:'Backtracking',bits:'Bits',quant:'Quant',datos:'Datos'};
const gtopic=g=>g[7]&&TOPIC[g[7]]?g[7]:'';
function gymList(){const ts=[...new Set(GYM.map(gtopic))].filter(Boolean),f=ts.includes(S.gt)?S.gt:'',L=GYM.filter(g=>!f||gtopic(g)===f),solved=GYM.filter(g=>S.done[g[0]]).length;
 return`<a class="back" href="#practica">Toda la práctica</a><h1>Gimnasio de código</h1><p class="lead">${solved} de ${GYM.length} resueltos. Son los patrones que se repiten en entrevistas. Se corrigen aquí mismo con pruebas.</p>${bar(solved/GYM.length*100,'ok')}
 ${ts.length?`<div class="tabs" role="group" aria-label="Tema" style="margin-top:24px"><button data-gt="" aria-pressed="${!f}">Todos</button>${ts.map(t=>`<button data-gt="${t}" aria-pressed="${f===t}">${TOPIC[t]}</button>`).join('')}</div>`:''}
 ${[0,1,2].map(l=>{const G=L.filter(g=>g[1]===l);return G.length?`<h2>${LV[l]} <span class="dim">${G.filter(g=>S.done[g[0]]).length}/${G.length}</span></h2><ul class="log">${G.map(g=>`<li><a href="#${g[0]}">${g[2]}</a><small>${gtopic(g)?TOPIC[gtopic(g)]:'Clásico'}</small><b class="${S.done[g[0]]?'yes':''}">${S.done[g[0]]?'Resuelto':'Pendiente'}</b></li>`).join('')}</ul>`:''}).join('')}`}
function gymView(g){const L=[0,1,2].flatMap(l=>GYM.filter(x=>x[1]===l)),nx=L[L.indexOf(g)+1];return`<a class="back" href="#gimnasio">Gimnasio de código</a><h1>${g[2]}</h1><p class="lead">${LV[g[1]]}${gtopic(g)?' · '+TOPIC[gtopic(g)]:''}</p>${ide(g[0],'Problema',g[3])}<section class="card"><details class="more"><summary>Ver una pista (intenta 15 minutos antes)</summary><div>${g[6]}</div></details></section>${nx?`<div class="acts"><a class="btn" href="#${nx[0]}">Siguiente: ${nx[2]}</a></div>`:''}`}
// ---------- SQL ----------
const SQLPY=`import sqlite3, json
def _n(v):
    if isinstance(v, float):
        v = round(v, 6)
        return int(v) if v == int(v) else v
    return v
def _rows(schema, q):
    con = sqlite3.connect(':memory:')
    con.executescript(schema)
    cur = con.execute(q)
    r = cur.fetchall()
    cols = [d[0] for d in cur.description] if cur.description else []
    con.close()
    return cols, [tuple(_n(v) for v in x) for x in r]
def _check(schema, q, sol, order):
    try:
        cols, a = _rows(schema, q)
    except Exception as e:
        return {'err': str(e)}
    _, b = _rows(schema, sol)
    sa, sb = sorted(a, key=repr), sorted(b, key=repr)
    ok = (a == b) if order else (sa == sb)
    why = ''
    if not ok:
        if a and b and len(a[0]) != len(b[0]): why = 'cols'
        elif len(a) != len(b): why = 'rows'
        elif sa == sb: why = 'order'
        else: why = 'vals'
    show = [[v if isinstance(v, (int, float, str)) or v is None else str(v) for v in x] for x in a[:25]]
    return {'ok': ok, 'why': why, 'cols': cols, 'rows': show, 'n': len(a), 'want': len(b), 'wc': len(b[0]) if b else 0}
`;
const SQLBY={};SQL.forEach(x=>SQLBY[x.id]=x);
function sqlList(){const solved=SQL.filter(x=>S.done[x.id]).length;return`<a class="back" href="#practica">Toda la práctica</a><h1>SQL</h1><p class="lead">${solved} de ${SQL.length} resueltos. Escribes la consulta, corre contra una base pequeña y se compara con el resultado correcto.</p>${bar(solved/Math.max(1,SQL.length)*100,'ok')}${[0,1,2].map(l=>{const G=SQL.filter(g=>g.lvl===l);return G.length?`<h2>${LV[l]} <span class="dim">${G.filter(g=>S.done[g.id]).length}/${G.length}</span></h2><ul class="log two">${G.map(g=>`<li><a href="#${g.id}">${g.t}</a><b class="${S.done[g.id]?'yes':''}">${S.done[g.id]?'Resuelto':'Pendiente'}</b></li>`).join('')}</ul>`:''}).join('')}`}
function sqlView(x){const nx=SQL[SQL.indexOf(x)+1];return`<a class="back" href="#sql">Todos los problemas de SQL</a><h1>${x.t}</h1><p class="lead">${LV[x.lvl]||''}</p><section class="card"><h2>Las tablas</h2>${code(x.schema)}</section>${ide(x.id,'Consulta',x.p,{run:'Correr consulta',label:'Tu consulta',rows:7,idle:'Escribe un SELECT y córrelo.',done:'Ya resolviste este problema.'})}<div id="sqt" class="card" hidden></div><section class="card"><details class="more"><summary>Ver una pista</summary><div>${x.h||''}</div></details><details class="more"><summary>Ver una solución (después de intentarlo)</summary>${code(x.sol)}</details></section>${nx?`<div class="acts"><a class="btn" href="#${nx.id}">Siguiente: ${nx.t}</a></div>`:''}`}
async function runSql(x){const o=$('out'),q=$('py').value.trim().replace(/;\s*$/,'');if(!q){o.textContent='Escribe una consulta primero.';return}
 const r=await job({code:SQLPY+`print('@@'+json.dumps(_check(${JSON.stringify(x.schema)}, ${JSON.stringify(q)}, ${JSON.stringify(x.sol)}, ${x.order?'True':'False'})))`,tests:[],pkgs:['sqlite3']},o);if(!r||$('out')!==o)return;
 const line=(r.log.split('\n').find(l=>l.startsWith('@@'))||'').slice(2);let v=null;try{v=JSON.parse(line)}catch(e){}
 if(!v){o.textContent='No se pudo correr la consulta.\n'+(r.err||r.log);return}
 if(v.err){o.textContent='SQLite no entendió la consulta:\n'+v.err;$('sqt').hidden=true;return}
 const T=$('sqt');T.hidden=false;T.innerHTML=`<h2>Tu resultado</h2><table><thead><tr>${v.cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r=>`<tr>${r.map(c=>`<td>${c===null?'<span class="dim">NULL</span>':esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="dim">${pl(v.n,'fila','filas')}${v.n>25?'; se muestran 25':''}.</p>`;
 if(v.ok){let s='Correcto.';if(!S.done[x.id]){S.done[x.id]=1;S.xp+=40;s+=' Resuelto: +40 XP.'}mark(true);o.textContent=s}
 else o.textContent='Todavía no. '+({cols:`Se esperaban ${pl(v.wc,'columna','columnas')} y devolviste ${v.cols.length}.`,rows:`Se esperaban ${pl(v.want,'fila','filas')} y devolviste ${v.n}.`,order:'Las filas son las correctas, pero el orden no.',vals:'El número de filas y columnas coincide, pero algún valor es distinto.'}[v.why]||'')}
// ---------- proyectos ----------
const PROBY={};PRO.forEach(x=>PROBY[x.id]=x);
const proDone=p=>arr(p,'steps').filter((_,j)=>S.chk[p.id+'-'+j]).length;
function proList(){return`<a class="back" href="#practica">Toda la práctica</a><h1>Proyectos</h1><p class="lead">Un proyecto terminado y publicado pesa más en un CV que diez cursos. Elige uno, avanza un paso por sesión y marca lo hecho.</p><div class="grid">${PRO.map(p=>{const n=arr(p,'steps').length,d=proDone(p);return`<a class="slot r${Math.min(3,(p.lvl||0)+1)}" href="#${p.id}"><em>${LV[p.lvl]||''} · ${p.hours} h</em><strong class="sm">${p.t}</strong><span>${arr(p,'skills').join(' · ')}</span><small>${d} de ${n} pasos</small>${bar(n?d/n*100:0,'ok')}</a>`}).join('')}</div>`}
function proView(p){const chk=(k,t)=>`<li><label><input type="checkbox" data-chk="${p.id}-${k}" ${S.chk[p.id+'-'+k]?'checked':''}><span>${t}</span></label></li>`;
 return`<a class="back" href="#proyectos">Todos los proyectos</a><h1>${p.t}</h1><p class="lead">${LV[p.lvl]||''} · unas ${p.hours} horas</p><section class="card"><h2>Por qué este proyecto</h2>${p.why||''}<div class="chips">${arr(p,'skills').map(s=>`<span>${s}</span>`).join('')}</div></section>
 <section class="course"><header><h2>Pasos</h2><b>${proDone(p)}/${arr(p,'steps').length}</b></header><ul class="log chk">${arr(p,'steps').map((s,j)=>chk(j,`<b>${s[0]}</b><div>${s[1]||''}</div>`)).join('')}</ul></section>
 <section class="course"><header><h2>Está terminado cuando</h2><b>${arr(p,'deliver').filter((_,j)=>S.chk[p.id+'-d'+j]).length}/${arr(p,'deliver').length}</b></header><ul class="log chk">${arr(p,'deliver').map((s,j)=>chk('d'+j,s)).join('')}</ul></section>
 ${p.cv?`<section class="card"><h2>Cómo va en tu CV</h2><p class="dim">Llena los espacios con tus números reales. Si no los mediste, mídelos: sin números la línea no dice nada.</p><pre style="white-space:pre-wrap">${esc(p.cv)}</pre></section>`:''}`}
// ---------- entrevistas simuladas ----------
const MOCKBY={};MOCK.forEach(x=>MOCKBY[x.id]=x);
const KIND={quant:'Quant',prob:'Probabilidad',mm:'Market making',code:'Código',sql:'SQL',stats:'Estadística',econ:'Economía',case:'Caso',beh:'Conductual'};
function mockList(){return`<a class="back" href="#practica">Toda la práctica</a><h1>Entrevistas simuladas</h1><p class="lead">Responde en voz alta, con reloj, como si hubiera alguien enfrente. Abre la respuesta fuerte solo después de contestar.</p><div class="grid">${MOCK.map(k=>`<a class="slot r2 ${S.done[k.id]?'won':''}" href="#${k.id}"><em>${KIND[k.kind]||''} · ${k.min} min</em><strong class="sm">${k.t}</strong><span>${pl(arr(k,'qs').length,'pregunta','preguntas')}</span></a>`).join('')}</div>`}
function mockView(k){return`<a class="back" href="#entrevistas">Todas las entrevistas</a><div class="quiz"><header><h1>${k.t}</h1><b id="clk" role="timer" aria-label="Tiempo">0:00</b></header><div id="mk"><div class="empty"><p>${pl(arr(k,'qs').length,'pregunta','preguntas')}, unos ${k.min} minutos. Las preguntas están en inglés. Habla en voz alta: explicar tu razonamiento es parte de la nota.</p><div class="acts"><button class="btn go" id="mgo">Empezar</button></div></div></div></div>`}
function mockWire(k){const Q=arr(k,'qs');let i=0,t0=0;$('mgo').onclick=()=>{t0=Date.now();clearInterval(tick);tick=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000);say('clk',Math.floor(s/60)+':'+pad(s%60))},500);show()};
 const show=()=>{const q=Q[i],box=$('mk');if(!q){clearInterval(tick);if(!S.done[k.id]){S.done[k.id]=1;S.xp+=40}touch(3);save();pay();box.innerHTML=`<div class="empty"><b>Entrevista terminada</b><p>Anota qué pregunta te costó más y vuelve a ella en unos días, sin mirar.</p><div class="acts"><a class="btn go" href="#entrevistas">Otra entrevista</a></div></div>`;return}
  box.innerHTML=`<p class="dim" role="status">Pregunta ${i+1} de ${Q.length}</p><div class="q">${q[0]}</div><div class="acts"><button class="btn go" id="mv">Ya respondí: ver una respuesta fuerte</button></div><div id="ma" hidden><section class="card"><h2>Qué tiene una respuesta fuerte</h2>${q[1]||''}</section>${q[2]?`<section class="card"><h2>Pregunta de seguimiento</h2><div class="prob">${q[2]}</div><p class="dim">Respóndela también en voz alta antes de seguir.</p></section>`:''}<div class="acts"><button class="btn go" id="mn">${i+1<Q.length?'Siguiente pregunta':'Terminar'}</button></div></div>`;tex(box);
  $('mv').onclick=()=>{$('ma').hidden=false;$('mv').hidden=true;$('mn').focus({preventScroll:true})};$('mn').onclick=()=>{i++;show();scrollTo(0,0)}}}
// ---------- cálculo mental ----------
const dec=(x,n=3)=>+x.toFixed(n),fmt=x=>String(x).replace('-','−');
const DRILL={
1:()=>{const k=ri(0,3),a=ri(2,100),b=ri(2,100),x=ri(2,12);return k===0?[`${a} + ${b}`,a+b]:k===1?[`${a+b} − ${a}`,b]:k===2?[`${x} × ${a}`,x*a]:[`${x*a} ÷ ${x}`,a]},
2:()=>{const k=ri(0,6);if(k===0){const a=ri(100,999),b=ri(100,999);return[`${a} + ${b}`,a+b]}if(k===1){const a=ri(200,999),b=ri(100,a-1);return[`${a} − ${b}`,a-b]}
 if(k===2){const a=ri(13,99),b=ri(3,9);return[`${a} × ${b}`,a*b]}if(k===3){const a=ri(11,25),b=ri(11,25);return[`${a} × ${b}`,a*b]}if(k===4){const x=ri(3,19),a=ri(11,60);return[`${x*a} ÷ ${x}`,a]}
 if(k===5){const p=pick([5,10,15,20,25,50,75]),n=ri(2,40)*20;return[`${p}% de ${n}`,p*n/100]}const a=ri(11,99),b=ri(11,99);return[`${a/10} + ${b/10}`,dec((a+b)/10)]},
3:()=>{const k=ri(0,7);if(k===0){const[f,m]=pick([[.25,4],[.5,2],[.75,4],[.125,8],[1.5,2],[2.5,2],[.2,5],[.4,5]]),n=ri(2,24)*m;return[`${f} × ${n}`,dec(f*n)]}
 if(k===1){const a=ri(2,19),b=ri(2,9);return[`${a/10} × ${b/10}`,dec(a*b/100)]}if(k===2){const d=pick([.5,.25,.2,.75,.4,.8,.9,.6]),r=ri(2,20),n=dec(d*r*(d===.75?4:1));return[`${n} ÷ ${d}`,dec(n/d)]}
 if(k===3){const a=ri(13,35);return[`${a}²`,a*a]}if(k===4){const d=pick([3,4,5,6,8]),n=ri(1,d-1),m=ri(2,15)*d;return[`${n}/${d} de ${m}`,n*m/d]}
 if(k===5){const a=ri(12,29),b=ri(3,9),c=ri(11,Math.min(99,a*b-1));return[`${a} × ${b} − ${c}`,a*b-c]}if(k===6){const n=ri(2,30)*20,p=pick([5,10,15,20,25]),up=ri(0,1);return[`${n} ${up?'más':'menos'} ${p}%`,dec(n*(1+(up?p:-p)/100))]}
 const[n,d]=pick([[1,8],[3,8],[5,8],[7,8],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,16],[3,16],[1,20],[7,20]]);return[`${n}/${d} en decimal`,n/d]}};
const drillQ=l=>DRILL[l](),same=(a,b)=>Math.abs(a-b)<1e-9;
const numIn=v=>{v=v.trim().replace(',','.').replace('−','-');return v===''||!/^-?\d*\.?\d+$/.test(v)?NaN:+v};
function drillHome(){const rec=(v,t)=>`<small>${v?'Tu récord: '+v:t}</small>`,e=S.dr.e;
 return`<a class="back" href="#practica">Toda la práctica</a><h1>Cálculo mental</h1><p class="lead">Como las pruebas de las firmas de trading. Sin papel y sin calculadora. Pocos minutos cada día valen más que una hora el domingo.</p>
 <h2>2 minutos</h2><p class="dim">Escribe la respuesta y avanza sola cuando es correcta. Cuenta cuántas alcanzas.</p><div class="grid fit">${[[1,'Nivel 1','Sumas, restas y tablas hasta 12.','Sin récord todavía. 40 es muy bueno.'],[2,'Nivel 2','Tres cifras, dos cifras por dos cifras, porcentajes y decimales.','Sin récord todavía.'],[3,'Nivel 3','Decimales, fracciones, cuadrados y operaciones en cadena.','Sin récord todavía.']].map(([l,t,d,z])=>`<div class="slot r${l}"><em>2 minutos</em><strong class="sm">${t}</strong><span>${d}</span>${rec(l===1?S.drill:S.dr[l],z)}<button class="btn go" data-dr="${l}">Empezar<span class="sr"> ${t}</span></button></div>`).join('')}</div>
 <h2>80 en 8</h2><p class="dim">80 preguntas en 8 minutos, de los tres niveles. Aquí escribes y confirmas con Enter. Cada acierto suma 1 y cada error resta 1, así que conviene saltar antes que adivinar.</p><div class="grid fit"><div class="slot r3"><em>8 minutos</em><strong class="sm">80 en 8</strong><span>Puntaje: aciertos menos errores.</span>${rec(e,'Sin récord todavía.')}<button class="btn go" data-dr="80">Empezar<span class="sr"> 80 en 8</span></button></div></div>`}
function drill(l){const long=l===80,secs=long?480:120,name=long?'80 en 8':'Nivel '+l;let ok=0,bad=0,skip=0,n=0,ans,end=Date.now()+secs*1e3,over=false;
 view.innerHTML=`<div class="quiz"><header><h1>Cálculo mental: ${name}</h1><b id="clk" role="timer" aria-label="Tiempo restante">${Math.floor(secs/60)}:00</b></header><p class="q big" id="dq" aria-live="polite"></p><label for="da">Respuesta${long?' (Enter para confirmar)':''}</label><input id="da" inputmode="${l===1?'numeric':'decimal'}" autocomplete="off" enterkeyhint="${long?'done':'next'}"><div class="acts"><button class="btn" id="sk">Saltar</button><button class="btn" id="dend">Terminar</button></div><p role="status" id="dst">${long?'Pregunta 1 de 80':'Correctas: 0'}</p></div>`;scrollTo(0,0);
 const A=$('da'),nx=()=>{if(long&&n>=80)return fin();const q=drillQ(long?pick([1,2,2,3,3]):l);ans=q[1];$('dq').textContent=q[0];A.value='';A.focus();say('dst',long?`Pregunta ${n+1} de 80 · puntaje ${ok-bad}`:'Correctas: '+ok)};
 const fin=()=>{if(over)return;over=true;clearInterval(tick);const score=long?ok-bad:ok,key=long?'e':l,old=l===1?S.drill:S.dr[key]||0,best=score>old;if(best){if(l===1)S.drill=score;else S.dr[key]=score}S.xp+=Math.max(0,score);if(ok)touch(Math.ceil(ok/4));if(S.today.d===day())S.today.calc=true;save();pay();
  view.innerHTML=`<div class="res"><h1>Cálculo mental: ${name}</h1><b>${fmt(score)}</b><p>${long?`${pl(ok,'acierto','aciertos')}, ${pl(bad,'error','errores')}, ${pl(skip,'salto','saltos')}. `:''}${best?'Nuevo récord. ':'Tu récord es '+old+'. '}${long?(bad>ok/5?'Muchos errores: baja un poco la velocidad y salta las que no veas claras.':'Buen control. Ahora busca velocidad.'):l===1?(ok>=40?'Nivel de entrevista. Sube al nivel 2.':ok>=25?'Vas bien. Un poco cada día y llegas a 40.':'Normal al empezar. Repite mañana.'):(ok>=25?'Muy bien para este nivel.':'Este nivel pide trucos: redondea, parte los números y corrige al final.')}</p><div class="acts"><button class="btn go" id="again">Otra vez</button><a class="btn" href="#calculo">Cambiar de modo</a></div></div>`;$('again').onclick=()=>drill(l);$('again').focus()};
 A.oninput=()=>{if(!long&&same(numIn(A.value),ans)){ok++;n++;nx()}};A.onkeydown=e=>{if(e.key!=='Enter'||!long)return;const v=numIn(A.value);if(isNaN(v))return;same(v,ans)?ok++:bad++;n++;nx()};
 $('sk').onclick=()=>{skip++;n++;nx()};$('dend').onclick=fin;nx();
 tick=setInterval(()=>{const s=Math.max(0,Math.round((end-Date.now())/1000));say('clk',Math.floor(s/60)+':'+pad(s%60));if(!s)fin()},250)}
// ---------- vistas ----------
const nextMods=()=>{for(let i=0;i<PSEM.length;i++){const a=wMods(i).filter(m=>!passed(m.id));if(a.length)return a}for(const st of STG.slice(1)){const n=st.flatMap(t=>[...(t.x&&t.x.some(m=>!passed(m.id))?[t.x]:t.cs.map(stMods))]).map(ms=>ms.find(m=>!passed(m.id))).filter(Boolean);if(n.length)return n}return[]};
const workOf=si=>si===0?PSEM.reduce((s,_,i)=>s+wLeft(i),0):STG[si]?STG[si].flatMap(trMods).reduce((a,m)=>a+left(m,mp(m.id)[1]).reduce((x,y)=>x+y.min,0),0)+STG[si].flatMap(t=>t.cs).reduce((s,c)=>s+['mid','fin'].reduce((a,k)=>a+(tried(c.id+k)||(k==='mid'&&modsOf(c).length<2)?0:spec(c.id+k).min),0),0):0;
const termOf=id=>{const s=spec(id);return s&&s.c?s.c.term:GROUPS[1]};
const hrs=m=>m<90?m+' min':(Math.round(m/6)/10).toLocaleString('es')+' h';
// Tareas de hoy: repaso (si hay), lo que toca del plan, código y cálculo mental.
function todayItems(){const T=today(),q=cardQueue(),nC=q.due.length+q.fresh.length,nE=errDue().length,it=[];
 if(!S.diag&&!S.exams.length&&!ALL.some(m=>passed(m.id)))it.push({key:'diag',href:'#diagnostico',t:'Diagnóstico',sub:'Para saber por dónde empezar. No cuenta para nada.',min:spec('diag').min,done:false});
 if(nC+nE>0&&!T.rev){T.rev=true;save()}
 if(nC+nE>0||T.rev)it.push({key:'rev',href:'#repaso',t:nC+nE?`Repaso: ${[nC?pl(nC,'tarjeta','tarjetas'):'',nE?pl(nE,'error','errores'):''].filter(Boolean).join(' y ')}`:'Repaso al día',sub:'',min:Math.max(5,r5(nC*.5+nE*1.5)),done:nC+nE===0});
 T.t.forEach(t=>it.push({key:tkey(t),href:t.k==='m'?'#'+t.id:t.k==='w'?wHref(t.id):'#examenes',go:t.k==='x'?termOf(t.id):'',bits:t.bits,id:t.id,t:t.t,sub:t.sub||(t.k==='w'?'':'Con reloj y sin apuntes.'),min:t.min,done:tdone(t),k:t.k}));
 const g=GYM.find(x=>!S.done[x[0]]);if(g&&passed('c3')&&TD()%2===0&&!T.off)it.push({key:'g:'+g[0],href:'#'+g[0],t:'Código: '+g[2],sub:LV[g[1]],min:15,done:false});
 it.push({key:'calc',href:'#calculo',t:'Cálculo mental',sub:'',min:5,done:!!T.calc});
 it.forEach(x=>{if(T.x.includes(x.key))x.done=true});return it}
const weekHTML=days=>`<div class="wk">${days.map(e=>`<article class="${e.d===TD()?'now':''}"><h3>${e.d===TD()?'Hoy':DIAL[wday(e.d)][0].toUpperCase()+DIAL[wday(e.d)].slice(1)}<span>${fdate(e.d)}</span></h3>${e.off?'<p class="off">Día libre</p>':e.tasks.length?`<ul>${e.tasks.map(t=>{const i=t.t.indexOf(': ');return t.k==='m'?`<li><b>${t.t.slice(0,i)}</b><a href="#${t.id}" data-m="${t.id}" data-bits="${t.bits}">${t.t.slice(i+2)}</a><small>${t.sub} · ${t.min} min</small></li>`:t.k==='w'?`<li><b>${t.t.slice(0,i)}</b><a href="${wHref(t.id)}">${t.t.slice(i+2)}</a><small>${t.min} min</small></li>`:`<li><b>Examen con reloj</b><a href="#examenes" data-go="${termOf(t.id)}">${t.t}</a><small>${t.min} min</small></li>`}).join('')}</ul>`:'<p class="off">Solo repaso</p>'}</article>`).join('')}</div>`;
let PW=0,SQ='',TIP=null;
const V={
inicio(){const w=ALL.filter(m=>passed(m.id)).length,T=today(),it=todayItems(),todo=it.find(x=>!x.done&&x.key!=='calc'),next=nextMods(),A=ahead(),all=it.every(x=>x.done);
 return`<section class="hero"><div><h1>Llega a SFU sabiendo lo que otros van a aprender</h1><p>${COURSES.length} cursos y ${ALL.length} módulos, desde precálculo hasta entrevistas de quant. Cada módulo es una ruta: lección, ejemplos, problemas, tarjetas y test. Lo apruebas con 80% o más.</p><div class="acts"><a class="btn go" href="${todo?todo.href:next[0]?'#'+next[0].id:'#examenes'}"${todo&&todo.bits?` data-m="${todo.id}" data-bits="${todo.bits}"`:''}>${S.n||Object.keys(S.mp).length?'Seguir con lo de hoy':'Empezar'}</a><a class="btn" href="${S.diag?'#plan':'#diagnostico'}">${S.diag?'Ver mi plan':'Hacer el diagnóstico'}</a></div></div><div class="score"><b>${w}<small> de ${ALL.length}</small></b><span>módulos aprobados</span>${bar(w/ALL.length*100)}<span>${S.n?Math.round(S.ok/S.n*100)+'% de aciertos en '+pl(S.n,'pregunta','preguntas'):'Aún sin preguntas respondidas'}</span></div></section>
 <h2>Hoy <span class="dim">${DIAL[wday(TD())]} ${fdate(TD(),1)}</span></h2>${T.pre?`<p class="note">Tu plan empieza el <b>${fdate(dnum(S.plan.s),1)}</b>. Si quieres adelantar, abre cualquier módulo. <a href="#plan">Cambiar la fecha</a></p>`:T.off?`<p class="note">Hoy es tu día libre. Si te sobran diez minutos, haz solo el repaso.</p>`:''}
 <ul class="log today">${it.map(x=>`<li class="${x.done?'done':''}"><label><input type="checkbox" data-today="${x.key}" ${x.done?'checked':''}><span class="sr">Hecho: ${esc(x.t)}</span></label><span><a href="${x.href}"${x.bits?` data-m="${x.id}" data-bits="${x.bits}"`:''}${x.go?` data-go="${x.go}"`:''}>${x.t}</a>${x.sub?`<small>${x.sub}</small>`:''}</span><b>${x.min} min</b></li>`).join('')}</ul>
 ${all&&!T.pre?`<div class="note"><b>Listo por hoy.</b> Mañana sigue el plan. Si te quedan ganas: <button class="btn" id="more" style="margin-left:8px">Adelantar lo de mañana</button></div>`:''}
 ${(i=>{const w=PSEM[i];return`<h2>Tu semana del programa</h2><ol class="pw"><li class="now"><a href="#semana-${i+1}"><i aria-hidden="true">${i+1}</i><span><b>Semana ${i+1}: ${w.t}</b><small>${w.q}</small></span><em>${wPct(i)?wPct(i)+'%':wRange(i)}</em></a></li></ol><div class="acts"><a class="btn" href="#programa">Ver las 18 semanas</a></div>`})(wNow())}
 <h2>Los próximos 7 días</h2>${weekHTML(A.days.slice(0,7))}<div class="acts"><a class="btn" href="#plan">Ver el plan completo</a></div>
 <h2>Tu siguiente módulo en cada curso</h2><div class="grid fit">${next.map(slot).join('')}</div>${typeof CEREBRO==='object'?`<h2>Segundo cerebro</h2><a class="note" href="cerebro/"><b>Abrir tus notas.</b> Los mejores recursos de cada tema, explicados con dibujos y conectados entre sí, más tu diario y tus apuntes.</a>`:''}`},
cursos(){return`<h1>Cursos</h1><p class="lead">Los temas del primer término salen de las descripciones oficiales de SFU; los siguientes, de descripciones y temarios de SFU, algunos de años anteriores. Tu profesor puede cambiar cosas.</p><a class="note" href="#ciclo"><b>Tu primer ciclo.</b> Horario publicado, un choque que debes evitar y cuántos créditos te da el IB.</a>${tabs()}`+inTab().map(c=>{const ms=modsOf(c),w=ms.filter(m=>passed(m.id)).length;return`<section class="course"><header><h2>${c.code} <span>${c.name}</span></h2><b>${w}/${ms.length}</b></header>${bar(w/ms.length*100)}${c.l?`<p>${c.l.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(', ')}</p>`:''}<div class="grid">${ms.map(slot).join('')}</div></section>`}).join('')},
plan(){const A=ahead(),p=S.plan,t=dnum(p.t),f0=A.fin[0],w0=workOf(0),started0=TD()>=dnum(p.s),late=t>TD()&&f0>=t,nd=late?need():0,wk=A.days.slice(PW*7,PW*7+7),maxW=Math.max(0,Math.ceil(A.days.length/7)-1);
 if(p.f==null){p.f=f0;save()}const drift=f0-p.f,done0=w0===0;
 return`<h1>Plan día por día</h1><p class="lead">Reparte el <a href="#programa">programa de 18 semanas</a> según tus horas y se recalcula solo con lo que vas completando.</p>
 <section class="card"><h2>Tus datos</h2><div class="form"><div class="field"><label for="ps">Empiezo el</label><input type="date" id="ps" value="${p.s}"></div><div class="field"><label for="pt">El término empieza el</label><input type="date" id="pt" value="${p.t}" aria-describedby="pth"><small id="pth">Las clases empiezan el 10 de mayo de 2027, según el calendario académico de SFU.</small></div><div class="field"><label for="ph">Horas por semana</label><input type="number" id="ph" min="2" max="60" step="1" inputmode="numeric" value="${p.h}"></div><div class="field"><label for="po">Día libre</label><select id="po"><option value="-1"${p.off<0?' selected':''}>Ninguno</option>${DIAL.map((d,i)=>`<option value="${i}"${p.off===i?' selected':''}>${d[0].toUpperCase()+d.slice(1)}</option>`).join('')}</select></div></div><p id="pmsg" role="status" class="dim"></p></section>
 <div class="stats"><div class="stat"><b>${done0?'Listo':hrs(w0)}</b><span>Falta del programa de 18 semanas</span></div><div class="stat"><b>${hrs(A.C)}</b><span>Por día de estudio, con ${A.R0} min de repaso</span></div><div class="stat"><b>${done0?'Listo':fdate(f0)}</b><span>Terminas el programa</span></div><div class="stat"><b>${t>TD()?t-TD():0}</b><span>Días hasta el inicio del término</span></div></div>
 ${done0?`<p class="note"><b>Primer término visto.</b> El plan sigue con los cursos de los términos siguientes.</p>`:t<=TD()?`<p class="note">El término ya empezó. El plan sigue el orden de tus cursos: úsalo para ver cada tema aquí antes de la clase.</p>`:late?`<div class="note warn"><b>Con ${p.h} h por semana no llegas.</b> Terminarías el ${fdate(f0,1)}, ${pl(f0-t+1,'día','días')} después de que empiece el término. ${nd<=60?`Para llegar necesitas unas <b>${nd} h por semana</b>.<div class="acts" style="margin:12px 0 0"><button class="btn" id="puse" data-h="${nd}">Usar ${nd} h por semana</button>${S.plan.x==='min'?'':'<a class="btn" href="#programa">Cambiar a la versión esencial</a>'}</div>`:'Ni con 60 h por semana alcanza: mueve la fecha o empieza por MATH 150, que es el curso que más pesa.'}</div>`:`<p class="note"><b>Vas a tiempo.</b> Terminas ${pl(t-f0-1,'día','días')} antes del inicio del término. Cada semana del programa empieza en su fecha; si terminas antes, el resto es para repasar o descansar.</p>`}
 ${started0&&Math.abs(drift)>2&&!done0?`<p class="note ${drift>0?'warn':''}"><b>${drift>0?'Te atrasaste':'Vas adelantado'} ${pl(Math.abs(drift),'día','días')}</b> respecto al plan que tenías cuando guardaste estos datos. ${drift>0?'El plan ya está recalculado con lo que falta: no intentes recuperar todo en un día.':'Puedes mantener el ritmo o bajar un poco las horas.'}</p>`:''}
 <h2 id="pwh">Semana ${wk.length?`del ${fdate(wk[0].d)} al ${fdate(wk[wk.length-1].d)}`:''}</h2><div class="acts"><button class="btn" id="pwp" ${PW?'':'disabled'}>Semana anterior</button><button class="btn" id="pwn" ${PW<maxW?'':'disabled'}>Semana siguiente</button></div>${wk.length?weekHTML(wk):'<div class="empty"><b>Nada pendiente</b><p>Completaste todo lo que hay en el plan.</p></div>'}
 <h2>Fechas clave</h2><ul class="log two">${STG.map((st,i)=>workOf(i)?`<li><span>${i===0?'Programa de 18 semanas completo':st[0].c.term+': '+st.map(x=>x.c.code).join(', ')}</span><b>${fdate(A.fin[i])}</b></li>`:'').join('')}${STG[0].flatMap(x=>x.cs).filter(c=>A.finC[c.id]).map(c=>`<li><span>Final de práctica: ${c.code}</span><b>${fdate(A.finC[c.id])}</b></li>`).join('')}<li><span>Inicio del término</span><b>${fdate(t)}</b></li></ul>
 <section class="card" style="margin-top:28px"><details class="more"><summary>Cómo se arma el plan</summary><p>Cada módulo tiene un tiempo estimado según lo que trae: lección, ejemplos, problemas de desarrollo, tarjetas, reto y test. Los pasos que ya marcaste como hechos no se vuelven a contar, y un módulo aprobado sale del plan.</p><p>El plan sigue el <a href="#programa">programa de 18 semanas</a>: módulos, guía, exámenes, proyecto y texto de cada semana. Cada día de estudio reserva ${A.R0} minutos para repaso y reparte el resto entre matemáticas, código y economía. Una semana no empieza antes de su fecha; si te atrasas, todo se corre.</p><p>${S.diag?`Tu diagnóstico acortó ${pl(ALL.filter(m=>fast(m.id)&&!passed(m.id)).length,'módulo','módulos')} en los que acertaste todo.`:'Si haces el diagnóstico, los módulos en los que aciertes todo se acortan.'} Los tiempos son estimaciones: si un tema te cuesta más, el plan se corre solo al día siguiente.</p></details></section>`},
repaso(){const q=cardQueue(),nC=q.due.length+q.fresh.length,nE=errDue().length,learned=Object.keys(S.fc).length;
 return`<h1>Repaso</h1><p class="lead">Lo que ya estudiaste vuelve justo antes de que lo olvides. Diez minutos diarios aquí rinden más que una hora de releer apuntes.</p><div class="grid fit"><a class="slot r1" href="#tarjetas"><em>${nC?'Para hoy':'Al día'}</em><strong class="sm">Tarjetas</strong><span>${nC?pl(nC,'tarjeta','tarjetas')+` (${q.fresh.length} ${q.fresh.length===1?'nueva':'nuevas'})`:'Nada pendiente'}</span><small>${pl(learned,'tarjeta en repaso','tarjetas en repaso')}</small></a><a class="slot r3" href="#errores"><em>${nE?'Para hoy':'Al día'}</em><strong class="sm">Cuaderno de errores</strong><span>${nE?pl(nE,'pregunta','preguntas'):'Nada pendiente'}</span><small>${pl(S.err.length,'pregunta guardada','preguntas guardadas')}</small></a></div>
 <h2>Cómo funciona</h2><section class="card"><ul class="links"><li><b>Tarjetas.</b> Entran las de cada módulo que empiezas, hasta ${NEWMAX} nuevas por día. Tú te pones la nota: si la sabías bien, vuelve en días; si no, vuelve hoy. Cada acierto alarga el intervalo.</li><li><b>Errores.</b> Cada pregunta que fallas en un test o examen queda guardada. Vuelve a los 3 días y otra vez a los 10; con dos aciertos seguidos sale del cuaderno.</li><li><b>El orden.</b> Primero el repaso, después lo nuevo. Así lo nuevo se apoya en algo que todavía recuerdas.</li></ul></section>`},
tarjetas(){return`<a class="back" href="#repaso">Repaso</a><h1>Tarjetas</h1><div id="cbox"></div>`},
errores(){const d=errDue();return`<a class="back" href="#repaso">Repaso</a><h1>Cuaderno de errores</h1><p class="lead">Lo que fallas vuelve a los 3 días y otra vez a los 10. Si aciertas las dos, sale del cuaderno.</p>${S.err.length?`<div class="acts"><button class="btn go" id="rep" ${d.length?'':'disabled'}>Repasar ${d.length===1?'el de hoy':'los '+d.length+' de hoy'}</button><button class="btn" id="repall">Repasar todos (${S.err.length})</button></div><ul class="log">${S.err.map(e=>`<li><span>${e.q}</span><small>${mod(e.m).t}</small><b>${e.due<=day()?'hoy':fdate(dnum(e.due))}</b></li>`).join('')}</ul>`:'<div class="empty"><b>Todavía vacío</b><p>Cada pregunta que falles en un test o examen aparece aquí sola.</p><a class="btn go" href="#cursos">Ir a estudiar</a></div>'}`},
practica(){const gs=GYM.filter(g=>S.done[g[0]]).length;return`<h1>Práctica</h1><p class="lead">Sin límite de intentos. Aquí se gana la velocidad.</p><div class="grid fit"><a class="slot r2" href="#calculo"><em>2 u 8 minutos</em><strong class="sm">Cálculo mental</strong><span>Tres niveles y el modo 80 en 8, como las pruebas de las firmas de trading.</span><small>${S.drill?'Tu récord en nivel 1: '+S.drill:'Sin récord todavía. 40 es muy bueno.'}</small></a><a class="slot r1" href="#gimnasio"><em>Python</em><strong class="sm">Gimnasio de código</strong><span>Los patrones que se repiten en entrevistas, corregidos aquí mismo.</span><small>${gs} de ${GYM.length} resueltos</small></a>${SQL.length?`<a class="slot r1" href="#sql"><em>Datos</em><strong class="sm">SQL</strong><span>Consultas contra tablas pequeñas, de SELECT a funciones de ventana.</span><small>${SQL.filter(x=>S.done[x.id]).length} de ${SQL.length} resueltos</small></a>`:''}${PRO.length?`<a class="slot r3" href="#proyectos"><em>Portafolio</em><strong class="sm">Proyectos</strong><span>Trabajos completos, paso a paso, que terminan en una línea de CV.</span><small>${PRO.filter(p=>proDone(p)).length} de ${PRO.length} empezados</small></a>`:''}${MOCK.length?`<a class="slot r2" href="#entrevistas"><em>En voz alta</em><strong class="sm">Entrevistas simuladas</strong><span>Preguntas como las de una entrevista, con reloj, respuesta fuerte y seguimiento.</span><small>${MOCK.filter(k=>S.done[k.id]).length} de ${MOCK.length} hechas</small></a>`:''}<a class="slot" href="#formulas"><em>Repaso</em><strong class="sm">Fórmulas</strong><span>Lo que tienes que saber de memoria, por curso.</span></a></div>
 <h2>Preguntas mezcladas</h2><p class="dim">Diez preguntas de todo un curso, repartidas entre sus módulos. Salen más las que fallaste.</p>${tabs()}<div class="acts">${inTab().map(c=>`<button class="btn" data-mix="${c.id}">10 de ${c.code}</button>`).join('')}</div>`},
formulas(){return`<a class="back" href="#practica">Toda la práctica</a><h1>Fórmulas</h1><p class="lead">Tapa la pantalla, escríbelas en papel y compara.</p>${tabs()}`+inTab().map(c=>`<h2>${c.code}</h2><div class="next">${modsOf(c).map(m=>`<article><h3><a href="#${m.id}">${m.t}</a></h3><ul class="links">${m.k.map(k=>`<li>${k}</li>`).join('')}</ul></article>`).join('')}</div>`).join('')},
ruta(){return`<a class="back" href="#programa">Programa</a><h1>Tu ruta</h1><p class="lead">Lo que las notas no cubren. Marca lo que ya hiciste.</p>`+ROUTE.map(([t,g,x],i)=>{const n=x.filter((_,j)=>S.chk[i+'-'+j]).length;return`<section class="course"><header><h2>${t}</h2><b>${n}/${x.length}</b></header><p class="dim">${g}</p><ul class="log chk">${x.map((y,j)=>`<li><label><input type="checkbox" data-chk="${i}-${j}" ${S.chk[i+'-'+j]?'checked':''}><span>${y}</span></label></li>`).join('')}</ul></section>`}).join('')},
examenes(){const first=S.tab===GROUPS[1]||S.tab===GROUPS[0],E=[...(first?['diag']:[]),...inTab().flatMap(c=>[...(modsOf(c).length>1?[c.id+'mid']:[]),c.id+'fin']),...(S.tab===GROUPS[1]?['boss']:[])].map(spec).filter(Boolean);
 return`<h1>Exámenes</h1><p class="lead">Con reloj y sin ver respuestas hasta entregar. Cada intento sale distinto y reparte las preguntas entre todos los módulos. Están en inglés, como en SFU. En Big O, elige siempre la cota más ajustada.</p>${tabs()}${S.run?`<button class="note" id="resume"><b>Tienes un examen a medias: ${esc(S.run.t)}.</b> Toca para continuar; el reloj sigue corriendo.</button>`:''}<div class="grid">${E.map(x=>{const b=Math.max(-1,...S.exams.filter(y=>y.id===x.id).map(y=>y.p));return`<div class="slot r${x.r}"><em>${RAR[x.r]}</em><strong class="sm">${x.t}</strong><span>${x.d}</span><small>${x.min} minutos${b>=0?' · Mejor: '+b+'%':''}</small><button class="btn go" data-ex="${x.id}">Empezar<span class="sr"> ${x.t}</span></button></div>`}).join('')}</div>${S.diag?`<div class="acts"><a class="btn" href="#diagnostico">Ver el resultado de mi diagnóstico</a></div>`:''}${S.exams.length?`<h2>Tus intentos</h2><ul class="log">${S.exams.slice(-12).reverse().map(x=>`<li><span>${esc(x.t)}</span><small>${okDate(x.d)?fdate(dnum(x.d)):''}</small><b>${x.p}%</b></li>`).join('')}</ul>`:''}`},
diagnostico(){const D=S.diag,sp=spec('diag');if(!D)return`<a class="back" href="#examenes">Exámenes</a><h1>Diagnóstico</h1><p class="lead">${sp.d}</p><section class="card"><h2>Cómo hacerlo</h2><ul class="links"><li>Sin apuntes y sin buscar nada: lo que importa es ver qué sabes hoy.</li><li>Si no sabes una, déjala en blanco. Adivinar esconde justo lo que el plan necesita ver.</li><li>Son ${sp.min} minutos. Al entregar verás tus puntos débiles por módulo y el plan se ajusta solo.</li></ul><div class="acts"><button class="btn go" data-ex="diag">Empezar el diagnóstico</button></div></section>`;
 const per=Object.entries(D.per).filter(([id])=>mod(id)),cs=COURSES.filter(c=>per.some(([id])=>mod(id).c===c)),weak=per.filter(([,v])=>v[0]<v[1]).map(([id])=>mod(id)).sort((a,b)=>ALL.indexOf(a)-ALL.indexOf(b)),strong=per.filter(([,v])=>v[0]===v[1]).map(([id])=>mod(id)).sort((a,b)=>ALL.indexOf(a)-ALL.indexOf(b));
 return`<a class="back" href="#examenes">Exámenes</a><h1>Resultado del diagnóstico</h1><p class="lead">Hecho el ${fdate(dnum(D.d),1)}. ${D.ok} de ${D.n} correctas. Esto no es una nota: es el mapa de por dónde empezar.</p>
 <section class="card"><h2>Por curso</h2><ul class="rows">${cs.map(c=>{const v=per.filter(([id])=>mod(id).c===c).reduce((s,[,x])=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<li><span>${c.code} <span class="dim">${c.name}</span></span>${bar(v[0]/v[1]*100)}<b>${v[0]} de ${v[1]}</b></li>`}).join('')}</ul></section>
 <h2>Puntos débiles</h2>${weak.length?`<p class="dim">En orden de estudio. Empieza por el primero: los de más abajo se apoyan en los de arriba.</p><ul class="log">${weak.map(m=>`<li><a href="#${m.id}">${m.t}</a><small>${m.c.code}</small><b class="no">${D.per[m.id][0]}/${D.per[m.id][1]}</b></li>`).join('')}</ul>`:'<div class="empty"><b>Ninguno en lo que se preguntó</b><p>Acertaste todo. Ve directo a los tests de cada módulo y a los exámenes con reloj.</p></div>'}
 ${strong.length?`<h2>Lo que ya traes</h2><p class="dim">Aquí acertaste. En el plan estos módulos van más cortos: lee la lección rápido y ve a los problemas y al test.</p><ul class="log">${strong.map(m=>`<li><a href="#${m.id}">${m.t}</a><small>${m.c.code}</small><b class="yes">${D.per[m.id][0]}/${D.per[m.id][1]}</b></li>`).join('')}</ul>`:''}
 <h2>Qué cambia en tu plan</h2><section class="card"><p>${strong.length?`${pl(strong.length,'módulo queda','módulos quedan')} con menos tiempo asignado. `:''}${weak.length?`${pl(weak.length,'módulo conserva','módulos conservan')} su tiempo completo. `:''}Los módulos que el diagnóstico no tocó no cambian: una pregunta por tema no alcanza para saltarse nada.</p><p>Con ${S.plan.h} h por semana, terminas bases y primer término el <b>${fdate(sim().fin[0],1)}</b>.</p><div class="acts"><a class="btn go" href="#plan">Ver mi plan</a><button class="btn" data-ex="diag">Repetir el diagnóstico</button></div></section>${LASTREV}`},
ciclo(){const I=S.ib,rows=ibRows(I.r),opt=(v,t,s)=>`<option value="${v}"${v==s?' selected':''}>${t}</option>`,sch=[['MATH 150','4','Lunes, miércoles y viernes, 1:30 a 2:20 pm','Más un seminario de 1 h, los martes por la mañana en las secciones con hora publicada'],['CMPT 120','3','Lunes, miércoles y viernes, 10:30 a 11:20 am',''],['ECON 103','4','Miércoles, 9:30 am a 12:20 pm','Más tutoría, miércoles por la tarde o jueves por la mañana'],['ECON 105','4','Martes, 10:30 a 11:20 am, y jueves, 9:30 a 11:20 am','Más tutoría']];
 return`<a class="back" href="#cursos">Cursos</a><h1>Tu primer ciclo</h1><p class="lead">Summer 2027 en SFU, del 10 de mayo al 9 de agosto. Horarios leídos en sfu.ca el 28 de diciembre de 2026; pueden cambiar antes de que te matricules.</p>
 <section class="card ciclo"><h2>Horario publicado</h2><ul class="log">${sch.map(x=>`<li><span><b>${x[0]}</b><small>${x[2]}${x[3]?'. '+x[3]:''}</small></span><b>${x[1]} créditos</b></li>`).join('')}</ul></section>
 <div class="note warn"><b>CMPT 120 y ECON 103 chocan los miércoles de 10:30 a 11:20.</b> Cada uno tiene una sola clase publicada, así que hoy no se pueden llevar juntos.</div>
 <section class="card"><h2>Lo que recomiendo</h2><p><b>MATH 150, CMPT 120 y ECON 105.</b> Son 11 créditos y las clases no se cruzan. ECON 103 pasa a Fall: ECON 201 pide los dos, y el orden entre ellos no importa para llegar.</p><p>Tu plan de estudio ya sigue este orden. Antes de Macro pone los dos primeros módulos de Micro (costo de oportunidad, oferta y demanda), porque Macro se apoya en ellos. Si abren otra sección de ECON 103, puedes cambiar de idea sin perder nada.</p></section>
 <section class="card"><h2>MATH 150, no MATH 151</h2><p>MATH 151 no aparece en verano. MATH 150 cubre los mismos temas con más repaso de funciones, y las dos sirven para entrar a MATH 152. Solo puedes contar una.</p><ul><li>La primera semana hay un <b>test diagnóstico</b>.</li><li>En Summer 2026: final 40%, parciales 15% y 20%, quizzes 10%, tareas en línea 10%, seminario 5%.</li><li>Pide Pre-Calculus 12 o equivalente con B+ o más.</li></ul><p><a href="https://www.sfu.ca/students/calendar/2027/spring/courses/math/150.html" target="_blank" rel="noopener">Descripción oficial</a>, <a href="https://www.sfu.ca/outlines.html?2026/summer/math/150/d100" target="_blank" rel="noopener">temario de Summer 2026</a>, <a href="https://www.sfu.ca/outlines.html?2027/summer/math/150/d100" target="_blank" rel="noopener">sección de Summer 2027</a></p></section>
 <h2>Tus créditos del IB</h2><section class="card ciclo"><p>Escribe tus materias y notas. Se guardan solo en este navegador.</p><label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" id="ibd"${I.d!==false?' checked':''}>Tengo el diploma completo</label>
 <div id="ibf">${rows.map((r,i)=>`<fieldset class="ibr"><legend class="sr">Materia ${i+1}</legend><div class="field"><label for="ibk${i}">Materia ${i+1}</label><select id="ibk${i}" data-ib="${i},0">${Object.keys(IBT).map(k=>opt(k,IBT[k][0],r[0])).join('')}</select></div><div class="field"><label for="ibl${i}">Nivel</label><select id="ibl${i}" data-ib="${i},1"${IBT[r[0]][4]?' disabled':''}>${opt('HL','HL',r[1])}${opt('SL','SL',r[1])}</select></div><div class="field"><label for="ibg${i}">Nota</label><select id="ibg${i}" data-ib="${i},2">${[7,6,5,4,3,2,1].map(g=>opt(g,g,r[2])).join('')}</select></div><button class="btn" data-ibx="${i}" aria-label="Quitar ${IBT[r[0]][0]}">Quitar</button></fieldset>`).join('')}</div>${rows.length<10?'<button class="btn" id="iba">Agregar materia</button>':''}<div id="ibo" aria-live="polite"></div></section>
 <p class="dim">Reglas y tabla: <a href="${SFU_IB}" target="_blank" rel="noopener">página de IB de SFU</a>. La evaluación oficial la hace SFU con tus notas.</p>`},
datos(){const w=ALL.filter(m=>passed(m.id)).length,t=TD(),mon=t-((wday(t)+6)%7)-77,cells=[],wks=[];let act=0,tot=0;
 for(let d=mon;d<mon+84;d++){const n=S.act[dstr(d)]||0,on=n>0||S.days.includes(dstr(d));if(d<=t&&on){act++;tot+=n}cells.push(`<i class="${d>t?'fut':'l'+(n>=50?4:n>=25?3:n>=10?2:on?1:0)}${d===t?' tod':''}" title="${fdate(d)}: ${on?pl(n,'respuesta','respuestas'):'sin actividad'}"></i>`);
  if((d-mon)%7===0)wks.push([d,0,0]);if(d<=t&&on){wks[wks.length-1][1]++;wks[wks.length-1][2]+=n}}
 const mods=Object.entries(S.ma).filter(([id,v])=>mod(id)&&v[1]>0).map(([id,v])=>[mod(id),v[0],v[1],v[0]/v[1]]).sort((a,b)=>a[3]-b[3]||b[2]-a[2]),row=([m,a,b,r])=>`<li><span><a href="#${m.id}">${m.t}</a> <span class="dim">${m.c.code}</span></span>${bar(r*100)}<b>${a}/${b} · ${Math.round(r*100)}%</b></li>`;
 const X=S.exams.slice(-20),cw=720,ch=250,L=44,Rm=16,Tm=14,Bm=30,xs=i=>X.length===1?(L+cw-Rm)/2:L+i*(cw-L-Rm)/(X.length-1),ys=v=>Tm+(100-v)*(ch-Tm-Bm)/100,mat=Object.values(S.fc).filter(c=>c[1]>=21).length;
 return`<h1>Tu progreso</h1><p class="lead">Todo se guarda solo en este navegador.</p>${canSave?'':`<p class="note warn"><b>Este navegador no está guardando.</b> Antes de cerrar la página, copia tu código de respaldo más abajo.</p>`}
 <div class="stats"><div class="stat"><b>${w} de ${ALL.length}</b><span>Módulos aprobados</span></div><div class="stat"><b>${S.n?Math.round(S.ok/S.n*100)+'%':'Sin datos'}</b><span>Aciertos en ${pl(S.n,'pregunta','preguntas')}</span></div><div class="stat"><b>${streak()}</b><span>${streak()===1?'Día seguido':'Días seguidos'}</span></div><div class="stat"><b>${Object.keys(S.fc).length}</b><span>Tarjetas en repaso, ${mat} ya firmes</span></div></div>
 <h2>Dominio por curso</h2><p class="dim">Módulos aprobados y promedio de tu mejor nota en cada test.</p><ul class="rows">${COURSES.map(c=>{const ms=modsOf(c),k=ms.filter(m=>passed(m.id)).length,avg=Math.round(ms.reduce((s,m)=>s+(S.best[m.id]||0),0)/ms.length);return`<li><span>${c.code} <span class="dim">${c.name}</span></span>${bar(avg,avg>=80?'ok':'')}<b>${k}/${ms.length} · ${avg}%</b></li>`}).join('')}</ul>
 <h2>Aciertos por módulo</h2>${mods.length?`<p class="dim">De menor a mayor: lo de arriba es lo que más conviene repasar.</p><ul class="rows">${mods.slice(0,8).map(row).join('')}</ul>${mods.length>8?`<details class="more"><summary>Ver los ${mods.length} módulos</summary><ul class="rows">${mods.slice(8).map(row).join('')}</ul></details>`:''}`:'<p class="dim">Aparece cuando respondas tus primeras preguntas.</p>'}
 <h2>Actividad: últimas 12 semanas</h2><p>${act?`Estudiaste ${pl(act,'día','días')} de los últimos 84, con ${pl(tot,'respuesta','respuestas')} en total.`:'Todavía sin actividad registrada.'}</p><div class="heat" role="img" aria-label="Calendario de actividad de 12 semanas. ${act?`${act} días con estudio y ${tot} respuestas.`:'Sin actividad.'} El detalle por semana está en la tabla que sigue.">${cells.join('')}</div><div class="legend"><span>Menos</span><i></i><i style="background:#0b3566"></i><i style="background:#0a55ad"></i><i style="background:#2b8cff"></i><i style="background:#9dd0ff"></i><span>Más</span></div>
 <details class="more"><summary>Ver la actividad como tabla</summary><div class="card"><table><thead><tr><th scope="col">Semana del</th><th scope="col">Días con estudio</th><th scope="col">Respuestas</th></tr></thead><tbody>${wks.map(([d,a,n])=>`<tr><td>${fdate(d)}</td><td>${a}</td><td>${n}</td></tr>`).join('')}</tbody></table></div></details>
 <h2>Exámenes</h2>${X.length?`<p class="dim">Tus últimos ${pl(X.length,'intento','intentos')}, del más viejo al más nuevo. La línea punteada marca 80%.</p><svg class="chart" viewBox="0 0 ${cw} ${ch}" role="img" aria-label="Notas de tus últimos ${X.length} exámenes. La más reciente: ${X[X.length-1].p}%. La mejor: ${Math.max(...X.map(x=>x.p))}%. El detalle está en la lista que sigue.">${[0,50,100].map(v=>`<line x1="${L}" x2="${cw-Rm}" y1="${ys(v)}" y2="${ys(v)}" stroke="#ffffff1f"/><text x="${L-8}" y="${ys(v)+4}" text-anchor="end">${v}%</text>`).join('')}<line x1="${L}" x2="${cw-Rm}" y1="${ys(80)}" y2="${ys(80)}" stroke="#a2e8a6" stroke-dasharray="5 5" stroke-opacity=".8"/><text x="${L-8}" y="${ys(80)+4}" text-anchor="end">80%</text>${X.length>1?`<polyline fill="none" stroke="#6db5ff" stroke-width="2" stroke-linejoin="round" points="${X.map((x,i)=>xs(i)+','+ys(x.p)).join(' ')}"/>`:''}${X.map((x,i)=>`<g class="dot" tabindex="0" data-tip="${esc(x.t)}: ${x.p}%${okDate(x.d)?' · '+fdate(dnum(x.d)):''}"><circle cx="${xs(i)}" cy="${ys(x.p)}" r="14" fill="transparent" stroke="none"/><circle cx="${xs(i)}" cy="${ys(x.p)}" r="5.5" fill="#6db5ff" stroke="#0b0b0b" stroke-width="2"/></g>`).join('')}<text x="${xs(X.length-1)}" y="${Math.max(12,ys(X[X.length-1].p)-12)}" text-anchor="${X.length>1?'end':'middle'}" style="fill:#fff;font-weight:600">${X[X.length-1].p}%</text></svg>
 <details class="more"><summary>Ver los intentos como lista</summary><ul class="log">${X.slice().reverse().map(x=>`<li><span>${esc(x.t)}</span><small>${okDate(x.d)?fdate(dnum(x.d)):''}${x.b!=null?` · A ${x.a}%, B ${x.b}%`:''}</small><b>${x.p}%</b></li>`).join('')}</ul></details>`:'<p class="dim">Aparece cuando entregues tu primer examen.</p>'}
 <h2>Cálculo mental</h2><div class="stats"><div class="stat"><b>${S.drill||'Sin récord'}</b><span>Nivel 1, 2 minutos</span></div><div class="stat"><b>${S.dr[2]||'Sin récord'}</b><span>Nivel 2, 2 minutos</span></div><div class="stat"><b>${S.dr[3]||'Sin récord'}</b><span>Nivel 3, 2 minutos</span></div><div class="stat"><b>${S.dr.e!=null?fmt(S.dr.e):'Sin récord'}</b><span>80 en 8, aciertos menos errores</span></div></div>
 <h2>Lectura</h2><p class="dim" id="fsl">Tamaño del texto</p><div class="tabs seg" role="group" aria-labelledby="fsl">${['Normal','Grande','Muy grande'].map((t,i)=>`<button data-fs="${i}" aria-pressed="${S.fs===i}">${t}</button>`).join('')}</div>
 <h2>Respaldo</h2><p class="dim">Para pasar tu progreso a otro aparato o guardarlo por seguridad: copia el código y pégalo en tus notas o en un archivo de texto. En el otro aparato, pégalo aquí o carga el archivo.</p><label for="bk">Código de respaldo</label><textarea class="mono" id="bk" rows="5" spellcheck="false" autocomplete="off"></textarea><div class="acts"><button class="btn go" id="cp">Copiar mi código</button><button class="btn" id="ld">Cargar el código pegado</button><button class="btn" id="bfb">Cargar desde un archivo</button><input hidden type="file" id="bf" accept=".txt,.json,text/plain,application/json" aria-label="Archivo de respaldo"></div><p id="msg" role="status"></p>`},
buscar(){return`<h1 style="margin-bottom:18px">Buscar</h1><label class="sr" for="sq">Buscar en todo el contenido</label><input type="search" id="sq" placeholder="Un tema, una fórmula, una palabra en inglés..." autocomplete="off" value="${esc(SQ)}" aria-describedby="sn"><p class="dim" id="sn" role="status" style="margin:12px 0 20px">Busca en módulos, fórmulas, lecciones, tarjetas, ejemplos y problemas.</p><ul class="sres" id="sr"></ul>`}};
Object.assign(V,{calculo:drillHome,gimnasio:gymList,programa:progView});
if(SQL.length)V.sql=sqlList;if(PRO.length)V.proyectos=proList;if(MOCK.length)V.entrevistas=mockList;
// ---------- búsqueda ----------
// El índice se arma la primera vez que buscas, no al abrir la página.
let IDX=null;
const plain=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\\[()[\]]/g,' ').replace(/\s+/g,' ').trim();
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function index(){if(IDX)return IDX;const A=[],add=(ty,sub,w,href,b,h,more)=>{const hp=fold(plain(h));A.push({ty,sub,w,href,b,h,more,hp,x:more?hp+' '+fold(plain(more)):hp})};
 for(const m of ALL){const p=P(m.id),sub=m.c.code+' · '+m.t;
  add('Módulo',m.c.code+' · '+m.c.name,6,m.id,null,`<b>${m.t}</b>`,m.s);
  m.k.forEach(k=>add('Fórmula',sub,4,m.id,0,k));
  if(p&&p.d)p.d.split(/<h3[^>]*>/).forEach((sec,i)=>{const j=sec.indexOf('</h3>');if(i&&j>0)add('Lección',sub,3,m.id,0,`<b>${sec.slice(0,j)}</b>`,sec.slice(j+5));else if(sec.trim())add('Lección',sub,2,m.id,0,`<b>${m.t}</b>`,sec)});
  add('Ejemplo',sub,2,m.id,1,m.x);arr(p,'ex').forEach(e=>add('Ejemplo',sub,3,m.id,1,`<b>${e[0]}</b><div>${e[1]}</div>`,e[2]));
  arr(p,'mist').forEach(e=>add('Error común',sub,3,m.id,4,e[0],e[1]));
  arr(p,'fr').forEach(e=>add('Problema',sub,2,m.id,5,e[0]));
  arr(p,'cards').forEach(e=>add('Tarjeta',sub,3,m.id,6,e[0],e[1]));
  if(m.ch)add('Reto',sub,2,m.id,7,m.ch[0]);
  qpool(m).forEach(q=>add('Pregunta de test',sub,1,m.id,TEST,q[0]))}
 PSEM.forEach((w,i)=>{const sub='Programa · Semana '+(i+1),h='semana-'+(i+1);add('Semana',sub,4,h,null,`<b>${w.t}</b><div>${w.why}</div>`,w.goals.join(' '));['g','g2'].forEach(k=>(w[k]||[]).forEach(x=>add('Guía',sub,2,h+'.guia',null,x[1])));add('Proyecto',sub,3,h+'.proyecto',null,`<b>${w.p.t}</b><div>${w.p.d}</div>`)});
 GYM.forEach(g=>add('Código',LV[g[1]],3,g[0],null,`<b>${g[2]}</b><div>${g[3]}</div>`));
 SQL.forEach(g=>add('SQL',LV[g.lvl]||'',3,g.id,null,`<b>${g.t}</b><div>${g.p}</div>`));
 PRO.forEach(g=>add('Proyecto',g.hours+' h',3,g.id,null,`<b>${g.t}</b>`,(g.why||'')+' '+arr(g,'skills').join(' ')));
 MOCK.forEach(g=>add('Entrevista',KIND[g.kind]||'',3,g.id,null,`<b>${g.t}</b>`,arr(g,'qs').map(q=>q[0]).join(' ')));
 [['plan','Plan de estudio','horas semana fechas calendario'],['calculo','Cálculo mental','80 en 8 trading mental math'],['tarjetas','Tarjetas','flashcards repaso espaciado memoria'],['errores','Cuaderno de errores',''],['examenes','Exámenes','midterm final diagnóstico'],['formulas','Fórmulas','formulario'],['datos','Progreso','respaldo código exportar importar tamaño texto'],['ruta','Tu ruta','co-op pasantías cv']].forEach(([h,t,x])=>{if(V[h])add('Sección','',5,h,null,`<b>${t}</b>`,x)});
 return IDX=A}
function search(q){const ts=fold(q).split(/\s+/).filter(Boolean);if(ts.join('').length<2)return null;const out=[];
 for(const e of index()){if(!ts.every(t=>e.x.includes(t)))continue;let s=e.w*10-e.x.length/400;for(const t of ts){if(e.hp.includes(t))s+=8;if(e.hp.startsWith(t)||e.hp.includes(' '+t))s+=4}out.push([s,e])}
 return{n:out.length,top:out.sort((a,b)=>b[0]-a[0]).slice(0,40).map(x=>x[1]),ts}}
// Para los fragmentos: LaTeX legible como texto corrido.
const detex=s=>s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2').replace(/\\cdot/g,'·').replace(/\\times/g,'×').replace(/\\l[et]\b/g,'≤').replace(/\\g[et]\b/g,'≥').replace(/\\ne\b/g,'≠').replace(/\\to\b/g,'→').replace(/\\infty/g,'∞').replace(/\\pi\b/g,'π').replace(/\\(left|right|bigg?|Bigg?|displaystyle|quad|qquad|text|mathrm|operatorname|[,;!])/g,'').replace(/\\([a-zA-Z]+)/g,'$1').replace(/[{}]/g,'').replace(/\s+/g,' ');
function snippet(e,ts){if(!e.more)return'';const t=ts.find(t=>!e.hp.includes(t))||'',pm=detex(plain(e.more));if(!t)return'';const i=fold(pm).indexOf(t);if(i<0)return'';
 const a=Math.max(0,i-70),b=Math.min(pm.length,i+t.length+110);return`<small>${a?'…':''}${esc(pm.slice(a,i))}<mark>${esc(pm.slice(i,i+t.length))}</mark>${esc(pm.slice(i+t.length,b))}${b<pm.length?'…':''}</small>`}
// ---------- lo que cada vista conecta ----------
const hideTip=()=>{if(TIP){TIP.remove();TIP=null}};
function showTip(el){hideTip();TIP=document.createElement('div');TIP.id='tip';TIP.setAttribute('aria-hidden','true');TIP.textContent=el.dataset.tip;document.body.append(TIP);const r=el.getBoundingClientRect(),w=TIP.offsetWidth;
 TIP.style.left=Math.max(8,Math.min(document.documentElement.clientWidth-w-8,r.left+r.width/2-w/2))+scrollX+'px';TIP.style.top=r.top+scrollY-TIP.offsetHeight-4+'px'}
const applyFs=()=>{document.documentElement.style.fontSize=['100%','112.5%','125%'][S.fs]||'100%';$('aa').setAttribute('aria-label','Tamaño del texto: '+['normal','grande','muy grande'][S.fs]+'. Cambiar')};
const b64=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=8192)o+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(o)};
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s+/g,'')),c=>c.charCodeAt(0)));
// Carga un respaldo: el código en base64 o el JSON directo. Sirve cualquier versión anterior.
function restore(text){text=String(text||'').trim();let d;try{d=JSON.parse(text[0]==='{'?text:unb64(text))}catch(e){return false}if(!isO(d)||typeof d.xp!=='number'||!Array.isArray(d.err))return false;S=norm(d);save();applyFs();return true}
const W={
inicio(){view.querySelectorAll('[data-today]').forEach(b=>b.onchange=()=>{const T=today(),k=b.dataset.today;T.x=T.x.filter(x=>x!==k);if(k.startsWith('w:'))S.chk[k.slice(2)]=b.checked;if(b.checked)T.x.push(k);else if(k==='calc')T.calc=false;save();go(true);const n=view.querySelector(`[data-today="${k}"]`);if(n)n.focus({preventScroll:true})});
 if($('more'))$('more').onclick=()=>{const T=today(),nx=sim(virtOf(T.t),0,true).days.find(d=>!d.off&&d.tasks.length);if(nx){T.t.push(...nx.tasks);save()}go(true)}},
plan(){const set=(id,f)=>{$(id).onchange=()=>{const v=$(id).value,p=S.plan,old=JSON.stringify(p);if(!f(v,p)){say('pmsg','Ese valor no sirve; revisa la fecha o el número.');return}if(JSON.stringify(p)===old)return;p.f=null;PW=0;S.today.sig='';save();go(true);say('pmsg','Plan recalculado.');const n=$(id);if(n)n.focus({preventScroll:true})}};
 set('ps',(v,p)=>okDate(v)&&(p.s=v,true));set('pt',(v,p)=>okDate(v)&&(p.t=v,true));set('ph',(v,p)=>+v>=2&&+v<=60&&(p.h=Math.round(+v),true));set('po',(v,p)=>(p.off=+v,true));
 if($('puse'))$('puse').onclick=()=>{S.plan.h=+$('puse').dataset.h;S.plan.f=null;S.today.sig='';save();go(true);say('pmsg','Listo: '+S.plan.h+' h por semana.')};
 const mv=d=>()=>{PW+=d;go(true);const h=$('pwh');if(h)h.scrollIntoView({block:'nearest'});const b=$(d>0?'pwn':'pwp');(b&&!b.disabled?b:$(d>0?'pwp':'pwn')).focus({preventScroll:true})};$('pwp').onclick=mv(-1);$('pwn').onclick=mv(1)},
tarjetas(){const box=$('cbox'),home=()=>{const q=cardQueue(),n=q.due.length+q.fresh.length,ks=Object.keys(S.fc),mat=ks.filter(k=>S.fc[k][1]>=21).length,nxt=Math.min(...ks.map(k=>S.fc[k][0]).filter(d=>d>TD()),1e9),any=ALL.some(m=>started(m.id)&&cardsOf(m.id).length);
  box.innerHTML=`<p class="lead">Lee el frente, responde en voz alta y recién entonces voltea. La nota que te pones decide cuándo vuelve cada tarjeta.</p><div class="stats"><div class="stat"><b>${q.due.length}</b><span>Para repasar hoy</span></div><div class="stat"><b>${q.fresh.length}</b><span>Nuevas hoy${q.more?`, ${q.more} en espera`:''}</span></div><div class="stat"><b>${ks.length}</b><span>En repaso</span></div><div class="stat"><b>${mat}</b><span>Firmes: vuelven en 3 semanas o más</span></div></div>
  ${n?`<div class="acts"><button class="btn go" id="cgo">Estudiar ${pl(n,'tarjeta','tarjetas')}</button></div>`:`<div class="empty"><b>${any?'Al día':'Todavía no hay tarjetas'}</b><p>${any?(nxt<1e9?`La próxima vuelve ${nxt-TD()===1?'mañana':'el '+fdate(nxt)}. `:'')+(q.more?'Mañana entran más tarjetas nuevas.':'Cuando empieces otro módulo, sus tarjetas entran aquí.'):'Las tarjetas de un módulo entran aquí cuando completas su primer paso.'}</p><div class="acts">${q.more?`<button class="btn" id="cmore">Adelantar ${Math.min(NEWMAX,q.more)} nuevas</button>`:''}<a class="btn ${any?'':'go'}" href="#cursos">Ir a los cursos</a></div></div>`}`;
  if($('cgo'))$('cgo').onclick=()=>cardSession(box,[...q.due,...q.fresh],home);if($('cmore'))$('cmore').onclick=()=>{S.fcn={d:day(),n:Math.max(0,newToday()-NEWMAX)};save();home()}};home()},
errores(){if($('rep'))$('rep').onclick=()=>review(errDue());if($('repall'))$('repall').onclick=()=>review([...S.err])},
practica(){view.querySelectorAll('[data-mix]').forEach(b=>b.onclick=()=>mix(b.dataset.mix))},
examenes(){if($('resume'))$('resume').onclick=exam},
calculo(){view.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>drill(+b.dataset.dr))},
ciclo(){const I=S.ib;I.r=ibRows(I.r);const out=()=>{const d=I.d!==false,r=ibCalc(I.r,d),o=$('ibo');if(!I.r.length){o.innerHTML='';return}const tot=d?30:r.sum;
  o.innerHTML=`<div class="stats" style="margin-top:20px"><div class="stat"><b>${tot}</b><span>${d?'Créditos que SFU da por el diploma completo, un año':'Créditos según la tabla de SFU'}</span></div><div class="stat"><b>${Math.max(0,120-tot)}</b><span>Te faltarían de los 120 de la carrera</span></div>${r.mate?`<div class="stat"><b>${r.mate}%</b><span>Tu nota de mate en la escala de BC</span></div>`:''}</div>${bar(tot/120*100)}
  <h3>Materia por materia</h3><ul class="log">${r.L.map(x=>`<li><span>${x.n}${x.l?` ${x.l}, ${x.g}`:''}<small>${x.t}</small></span><b>${x.u}</b></li>`).join('')}</ul>${d?`<p class="dim">La tabla suma ${r.sum}; SFU anuncia 30 por el diploma. El número final aparece cuando evalúan tus notas.</p>`:''}
  ${r.skip.length?`<p class="note"><b>No te matricules en ${r.skip.join(', ')}.</b> Ya tendrías ese crédito y repetirlo no suma.</p>`:''}${r.mate?`<p class="note${r.mate>=86?'':' warn'}">${r.skip.includes('MATH 152')?'Con 6 o más en Math AA HL ya tendrías Cálculo I y II: entra directo al siguiente.':r.mate>=86?'Con 86% o más llegas a la A de BC, por encima del B+ que pide MATH 150. Tu nota de SL no reemplaza cálculo: eso exige HL con 6 o más.':'Con ese porcentaje puede que no llegues al B+ que pide MATH 150. Pregunta a math_advice@sfu.ca.'}</p>`:''}`};
 const re=id=>{save();go(true);const n=$(id);if(n)n.focus({preventScroll:true})};$('ibd').onchange=e=>{I.d=e.target.checked;save();out()};
 view.querySelectorAll('[data-ib]').forEach(s=>s.onchange=()=>{const[i,j]=s.dataset.ib.split(',').map(Number);I.r[i][j]=j===2?+s.value:s.value;if(j===0){I.r=ibRows(I.r);re(s.id)}else{save();out()}});
 view.querySelectorAll('[data-ibx]').forEach(b=>b.onclick=()=>{I.r.splice(+b.dataset.ibx,1);re('iba')});
 if($('iba'))$('iba').onclick=()=>{const k=Object.keys(IBT).find(k=>!I.r.some(r=>r[0]===k))||'en';I.r.push([k,IBT[k][4]?'SL':'HL',5]);re('ibk'+(I.r.length-1))};out()},
gimnasio(){view.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>{S.gt=b.dataset.gt;save();go(true);const n=view.querySelector(`[data-gt="${S.gt}"]`);if(n)n.focus({preventScroll:true})})},
datos(){const B=$('bk'),M=$('msg');view.querySelectorAll('.dot').forEach(d=>{d.setAttribute('role','img');d.setAttribute('aria-label',d.dataset.tip);d.onmouseenter=d.onfocus=()=>showTip(d);d.onmouseleave=d.onblur=hideTip});
 view.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{S.fs=+b.dataset.fs;save();applyFs();view.querySelectorAll('[data-fs]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('cp').onclick=async()=>{B.value=b64(JSON.stringify(S));B.select();try{await navigator.clipboard.writeText(B.value);M.textContent='Copiado. Pégalo en tus notas o en un archivo de texto.'}catch(e){M.textContent='Selecciona el código y cópialo con Ctrl+C.'}};
 const load=t=>{const ok=restore(t);if(ok){go(true);pay()}say('msg',ok?'Progreso cargado.':'Ese código no es válido. Cópialo completo desde el otro aparato.')};
 $('ld').onclick=()=>load(B.value);$('bfb').onclick=()=>$('bf').click();$('bf').onchange=()=>{const f=$('bf').files[0];if(!f)return;const r=new FileReader();r.onload=()=>load(r.result);r.onerror=()=>say('msg','No se pudo leer ese archivo.');r.readAsText(f)}},
buscar(){const I=$('sq'),L=$('sr');let tm=0;const run=()=>{SQ=I.value;const r=search(SQ);if(!r){L.innerHTML='';say('sn',SQ.trim()?'Escribe al menos dos letras.':'Busca en módulos, fórmulas, lecciones, tarjetas, ejemplos y problemas.');return}
  say('sn',r.n?(r.n>40?`${r.n} resultados. Se muestran los 40 mejores.`:pl(r.n,'resultado','resultados')+'.'):'Sin resultados. Prueba con otra palabra, o en inglés.');
  L.innerHTML=r.top.map(e=>`<li><a href="#${e.href}"${e.b!=null?` data-m="${e.href}" data-b="${e.b}"`:''}><span class="tag">${e.ty}${e.sub?' · '+e.sub:''}</span><div class="tx">${e.h}</div>${snippet(e,r.ts)}</a></li>`).join('');tex(L)};
 I.oninput=()=>{clearTimeout(tm);tm=setTimeout(run,140)};I.onkeydown=e=>{if(e.key==='Escape'&&I.value){e.preventDefault();I.value='';run()}else if(e.key==='ArrowDown'){const a=L.querySelector('a');if(a){e.preventDefault();a.focus()}}};bye.push(()=>clearTimeout(tm));if(SQ)run();I.focus({preventScroll:true});I.select()}};
/*PROGRAMA*/
W.programa=progWire;
// ---------- rutas ----------
const TITLE={inicio:'Inicio',cursos:'Cursos',plan:'Plan',repaso:'Repaso',tarjetas:'Tarjetas',errores:'Cuaderno de errores',practica:'Práctica',formulas:'Fórmulas',ruta:'Ruta',programa:'Programa de enero a mayo',examenes:'Exámenes',diagnostico:'Diagnóstico',datos:'Progreso',buscar:'Buscar',calculo:'Cálculo mental',gimnasio:'Gimnasio de código',sql:'SQL',proyectos:'Proyectos',entrevistas:'Entrevistas simuladas',ciclo:'Tu primer ciclo'};
const NAVOF={ciclo:'cursos',ruta:'programa',formulas:'practica',calculo:'practica',gimnasio:'practica',sql:'practica',proyectos:'practica',entrevistas:'practica',tarjetas:'repaso',errores:'repaso',diagnostico:'examenes'};
function go(keep){clearInterval(tick);flush(stepBye);flush(bye);hideTip();let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
 const il=ibLink(h);if(il){if(il.r.length){S.ib=il;save()}h='ciclo';try{history.replaceState(null,'','#ciclo')}catch(e){}}
 const m=mod(h),gy=GYMBY[h],sq=SQLBY[h],pr=PROBY[h],mo=MOCKBY[h],wk=weekOf(h),k=wk?'programa':V[h]?h:'inicio',y=scrollY;
 view.innerHTML=wk?weekView(...wk):m?modView(m):gy?gymView(gy):sq?sqlView(sq):pr?proView(pr):mo?mockView(mo):V[k]();tex(view);scrollTo(0,keep===true?y:0);
 const nav=m?'cursos':gy||sq||pr||mo?'practica':NAVOF[k]||k;document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(wk?'Semana '+(wk[0]+1)+': '+PSEM[wk[0]].t:m?m.t:gy?gy[2]:sq?sq.t:pr?pr.t:mo?mo.t:TITLE[k])+' · Universidad SFU';pay();
 if(wk)weekWire(...wk);else if(m)modWire(m);else if(gy)wire(gy[0],gy[4],gy[5]);else if(sq)wire(sq.id,'',null,()=>runSql(sq));else if(mo)mockWire(mo);else if(W[k])W[k]();
 view.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{const g=b.dataset.tab;S.tab=g;save();go(true);const n=view.querySelector(`[data-tab="${g}"]`);if(n)n.focus({preventScroll:true})});
 view.querySelectorAll('[data-chk]').forEach(b=>b.onchange=()=>{S.chk[b.dataset.chk]=b.checked;save();const s=b.closest('section');s.querySelector('header b').textContent=s.querySelectorAll(':checked').length+'/'+s.querySelectorAll('[data-chk]').length});
 view.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>startExam(b.dataset.ex))}
addEventListener('hashchange',()=>{go();if(!view.contains(document.activeElement))view.focus({preventScroll:true})});
addEventListener('click',e=>{const l=e.target.closest&&e.target.closest('a[href^="#"]');if(!l)return;
 if(l.dataset.m&&mod(l.dataset.m)){const m=mod(l.dataset.m),st=stepsOf(m),s=l.dataset.b!=null?st.find(x=>x.b===+l.dataset.b):st.find(x=>+l.dataset.bits>>x.b&1&&!isDone(m,x.b));if(s){S.mp[m.id]=[s.b,mp(m.id)[1]];save()}}
 if(l.dataset.go&&GROUPS.includes(l.dataset.go)){S.tab=l.dataset.go;save()}
 if(l.classList.contains('skip')){e.preventDefault();view.focus();return}
 if(l.hash===location.hash){e.preventDefault();go()}});
addEventListener('keydown',e=>{const t=e.target,typing=/TEXTAREA|INPUT|SELECT/.test(t.tagName)||t.isContentEditable;if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'&&!typing){e.preventDefault();if(location.hash==='#buscar'){const i=$('sq');if(i){i.focus();i.select()}}else location.hash='buscar';return}
 if(typing||!/^[1-4]$/.test(e.key))return;const b=view.querySelector(`.opts button[data-j="${+e.key-1}"]`)||view.querySelector(`#fg:not([hidden]) [data-g="${+e.key-1}"]`);if(b&&!b.disabled)b.click()});
$('aa').onclick=()=>{S.fs=(S.fs+1)%3;save();applyFs();view.querySelectorAll('[data-fs]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.fs===S.fs))};
addEventListener('pagehide',save);
applyFs();go();addEventListener('load',()=>tex(view));
})();
