# Contrato de notas del segundo cerebro

Un "Obsidian" de una sola página, con estética de cristal transparente. Lo lee una persona que entra a SFU (Economics, con la mira en quant, datos y tech), sabe algo de Python y hace juegos en Roblox. Repositorio público: nada de datos personales (nombre, edad, metas de dinero, país).

## Archivo por área: `src/cerebro/notas/<area>.js`

```js
NOTAS.push({
 id:'zetamac',            // único, minúsculas y guiones
 t:R`Zetamac`,            // título corto
 tipo:'recurso',          // mapa | recurso | concepto | metodo | comunidad | plan
 area:'quant',
 tags:['calculo-mental','gratis'],     // 1 a 4
 r:R`Una frase: qué es y para qué sirve.`,
 url:'https://...',       // solo recurso y comunidad: enlace principal
 precio:'Gratis',         // Gratis | Gratis con opción de pago | De pago
 nivel:'Desde cero',      // Desde cero | Intermedio | Avanzado
 mods:['q0'],             // módulos relacionados de la app (0 a 4)
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="...">...</svg>`,
 md:R`texto en Markdown con enlaces [[id]] o [[id|texto]]`,
 fuentes:[['Título de la página','https://...','Qué afirma, en una frase']]
});
```

`R` ya existe (String.raw). El primer objeto de cada archivo es el mapa del área (`tipo:'mapa'`), con el id fijo de abajo: orden recomendado, qué hacer primero, qué ignorar, y enlaces a todas las notas del área.

Ids de mapas: `mapa-mate`, `mapa-codigo`, `mapa-economia`, `mapa-quant`, `mapa-datos`, `mapa-sfu`, `mapa-aprender`, `mapa-dinero`. Puedes enlazar a cualquiera. Para enlazar una nota de otra área mira qué ids existen ya en los otros archivos.

## Texto

- Español simple, de tú, directo. Entre 120 y 350 palabras por nota (el mapa puede llegar a 500). Términos técnicos en inglés entre paréntesis la primera vez.
- Markdown permitido: `##`, `###`, listas, `- [ ]` tareas, **negrita**, *cursiva*, `código`, bloques ```, tablas, `> cita`, enlaces `[texto](url)`, `[[wikilinks]]`, y avisos `> [!tip] Título` (tip, ojo, idea, pasos). Fórmulas con `\( \)`. Nada de HTML.
- Una nota de recurso dice: para qué sirve, para quién no, cómo usarlo exactamente (qué capítulos o partes, en qué orden, cuánto rato), qué opina la gente que lo usó, y con qué se combina. Toma postura.
- Mínimo 3 wikilinks por nota. Las ideas se conectan entre áreas.
- Sin emoji, sin frases motivacionales, sin relleno, sin "no es X, es Y".

## Honestidad

- Todo enlace tiene que haber salido en una búsqueda o haberse abierto en esta sesión. No escribas URLs de memoria.
- No inventes opiniones, votos, citas, números de miembros, precios ni fechas. Si algo cambia con el tiempo, di de qué fecha es el dato.
- "En Reddit dicen" solo si la fuente es un hilo que de verdad leíste. Reddit bloquea a los buscadores: no uses espejos ni proxies para saltarte eso. Si otra página resume lo que se dice en Reddit, nombra esa página.
- Los chats de Discord no se pueden leer. De un servidor puedes decir qué es, quién lo lleva y dónde está el enlace oficial.
- Inversión: información general, no consejo personalizado. Nada de inmigración ni admisión.

## Ilustraciones

Cada nota lleva una ilustración propia que explica su idea central (un mecanismo, un gráfico, un recorrido), no un icono decorativo. Estilo cristal: formas translúcidas superpuestas, borde blanco fino, luz arriba.

- `viewBox="0 0 320 200"`, sin width ni height, fondo transparente (se ve sobre un cristal oscuro y colorido).
- Rellenos: `url(#g-azul)`, `url(#g-menta)`, `url(#g-lila)`, `url(#g-ambar)`, `url(#g-rosa)`, `url(#g-cristal)`. Están definidos en la página, no los declares. Bordes: `stroke="#fff"` con `stroke-opacity` de .25 a .9. Líneas de datos: `#8ec5ff`, `#a8f0c0`, `#d3b5ff`, `#ffd08a`, `#ff9fb8`.
- Texto: `fill="#fff"`, 12 o más, pocas palabras, sin salirse ni encimarse. Si hay datos o curvas, que sean matemáticamente correctos.
- Entre 6 y 30 elementos. Animación opcional y sutil con la clase `flota` (sube y baja) o `late` (pulso) en un `<g>`.
- Sin script, style, image, foreignObject ni ids propios.

## Revisar

`node tools/notas.js <area>` valida. `node tools/hoja.js <area> salida.png` dibuja todas las ilustraciones del área en una imagen: mírala con Read y corrige lo feo, lo encimado y lo que no se entienda.

Para escribir un acento grave (`) dentro de `R`...`` pon \` ; la app quita la barra. Igual con \$.
