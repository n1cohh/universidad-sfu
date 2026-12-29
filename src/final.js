// Se ejecuta después de todo el contenido y antes de la app.
const GROUPS=['Antes de entrar','Summer 2027','Fall 2027','Spring 2028','Más adelante','Cracked'];
COURSES.forEach(c=>c.mods.forEach(m=>{if(!m.w)m.w=c.term==='Antes de entrar'?'Primeras dos semanas':c.term==='Cracked'?'Todo el año':c.id==='a'?'Antes de mayo':c.term}));
COURSES.sort((a,b)=>GROUPS.indexOf(a.term)-GROUPS.indexOf(b.term));
