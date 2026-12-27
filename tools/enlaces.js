// Genera src/cerebro/enlaces.js: qué notas del segundo cerebro van con cada módulo
const fs=require('fs'),path=require('path'),d=path.join(__dirname,'..','src','cerebro'),NOTAS=[],o={};
for(const f of fs.readdirSync(path.join(d,'notas')).filter(f=>f.endsWith('.js')).sort())new Function('NOTAS','R',fs.readFileSync(path.join(d,'notas',f),'utf8'))(NOTAS,(s,...v)=>String.raw(s,...v).replace(/\\([`$])/g,'$1'));
const orden={recurso:0,metodo:1,concepto:2};
NOTAS.filter(n=>n.tipo in orden).sort((a,b)=>orden[a.tipo]-orden[b.tipo]||(a.mods||[]).length-(b.mods||[]).length).forEach(n=>(n.mods||[]).forEach(m=>{(o[m]=o[m]||[]).length<5&&o[m].push([n.id,n.t.replace(/&/g,'&amp;').replace(/</g,'&lt;')])}));
fs.writeFileSync(path.join(d,'enlaces.js'),'// Generado por tools/enlaces.js\nconst CEREBRO='+JSON.stringify(o)+';\n');
