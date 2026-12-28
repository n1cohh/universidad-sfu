// Primer ciclo y créditos del IB. Fuentes: páginas de sfu.ca leídas el 28 de diciembre de 2026.
const SFU_IB='https://www.sfu.ca/students/admission/admission-requirements/international-baccalaureate.html';
// materia: [nombre, unidades en HL, equivalencia en HL, cursos que ya no llevarías, solo SL]
const IBT={en:['English A',6,'ENGL 111 (3) y ENGL 1XX (3), o WL 102 (3) y WL 1XX (3)',['ENGL 111 (o WL 102)']],la:['Lengua A que no es inglés',6,'LANG 1XX (6), o WL 1XX (3) y LANG 1XX (3)',[]],lb:['Lengua B que no es inglés',6,'LANG 1XX (6); italiano y mandarín tienen curso propio',[]],ab:['Lengua ab initio',0,'',[],1],
hi:['Historia',6,'HIST 225 (3) y HIST 1XX (3)',['HIST 225']],ec:['Economía',8,'ECON 103 (4) y ECON 105 (4)',['ECON 103','ECON 105']],ge:['Geografía',6,'GEOG 100 (3) y GEOG 111 (3)',['GEOG 100','GEOG 111']],ps:['Psicología',6,'PSYC 100 (3) y PSYC 102 (3)',['PSYC 100','PSYC 102']],ph:['Filosofía',6,'PHIL 1XX (6)',[]],gp:['Política global',6,'POL 1XX (6)',[]],bm:['Business and management',3,'BUS 1XX (3)',[]],
fi:['Física',6,'PHYS 101 (3) y PHYS 102 (3)',['PHYS 101','PHYS 102']],qu:['Química',6,'CHEM 121 (4) y CHEM 122 (2)',['CHEM 121','CHEM 122']],bi:['Biología',8,'BISC 101 (4) y BISC 102 (4)',['BISC 101','BISC 102']],cs:['Computer science',6,'CMPT 120 (3) y CMPT 1XX (3)',['CMPT 120']],
ma:['Math: Analysis and Approaches',6,'MATH 1XX (6)',[]],mi:['Math: Applications and Interpretation',6,'MATH 1XX (6)',[]],ar:['Artes visuales',6,'CA 1XX (6)',[]]};
const IBPCT={SL:{7:96,6:90,5:86,4:76,3:70},HL:{7:98,6:96,5:90,4:86,3:76}};
const ibRows=a=>(Array.isArray(a)?a:[]).filter(r=>Array.isArray(r)&&Object.hasOwn(IBT,r[0])&&(r[1]==='HL'||r[1]==='SL')&&r[2]>=1&&r[2]<=7).slice(0,10).map(r=>[r[0],IBT[r[0]][4]?'SL':r[1],Math.round(r[2])]);
function ibCalc(rows,dip){let sum=0;const skip=[],L=ibRows(rows).map(([k,l,g])=>{const T=IBT[k],min=dip?4:5;let u=0,t='';
  if(l==='SL'){if(!dip)t='Sin diploma completo, SL no da créditos';else if(g<4)t='Hace falta 4 o más';else{u=3;t=k==='ab'?'Por confirmar: SFU acredita las materias SL transferibles y no nombra ab initio':'Créditos generales de primer año (1XX)'}}
  else if(g<min)t=`Hace falta ${min} o más`;else{u=T[1];t=T[2];let s=T[3];if(k==='ma'&&g>=6){t='MATH 151 (3) y MATH 152 (3)';s=['MATH 150 o 151','MATH 152']}if(k==='mi'&&g>=6){t='MATH 157 (3) y STAT 205 (3)';s=['MATH 157','STAT 205']}skip.push(...s)}
  sum+=u;return{k,l,g,u,t,n:T[0]}});if(dip){sum+=6;L.push({k:'tok',n:'Theory of Knowledge',l:'',g:'',u:6,t:'PHIL 1XX (6), solo con el diploma completo'})}
 const a=ibRows(rows).find(r=>r[0]==='ma'||(r[0]==='mi'&&r[1]==='HL'));return{L,sum,skip,mate:a?(a[0]==='ma'&&a[1]==='HL'?{7:100,6:98,5:96,4:90,3:86}[a[2]]:IBPCT[a[1]][a[2]])||0:null}}
// Enlace para cargar tus materias sin escribirlas: #ciclo&ib=enH6.maS5&d=1
function ibLink(h){const m=/^ciclo&ib=([a-zA-Z0-9.]*)(?:&d=([01]))?$/.exec(h);if(!m)return null;return{d:m[2]!=='0',r:ibRows(m[1].split('.').map(x=>{const q=/^([a-z]{2})([HS])([1-7])$/.exec(x);return q?[q[1],q[2]==='H'?'HL':'SL',+q[3]]:null}))}}
