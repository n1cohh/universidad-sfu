// Dibuja las ilustraciones de un área. Uso: node tools/hoja.js <area> salida.png
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),r=path.join(__dirname,'..','src','cerebro');const [a,out]=process.argv.slice(2);
const NOTAS=[];new Function('NOTAS','R',fs.readFileSync(path.join(r,'notas',a+'.js'),'utf8'))(NOTAS,(s,...v)=>String.raw(s,...v).replace(/\\([`$])/g,"$1"));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1400,height:900}});
await p.setContent(`<body style="margin:0;background:linear-gradient(130deg,#12204a,#3b1d5c 45%,#0e3b45);font:600 13px system-ui;color:#fff">${fs.readFileSync(path.join(r,'defs.html'),'utf8')}<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:14px">${NOTAS.map(n=>`<div style="background:#0b102455;border:1px solid #ffffff40;border-radius:22px;padding:8px"><div>${n.id}</div>${n.svg}</div>`).join('')}</div>`);
await p.screenshot({path:out,fullPage:true});await b.close()})();
