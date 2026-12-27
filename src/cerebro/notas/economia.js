// Notas de economía. R = String.raw
NOTAS.push({
 id:'mapa-economia',t:R`Mapa de economía`,tipo:'mapa',area:'economia',tags:["ruta","micro","macro","econometria"],
 r:R`En qué orden estudiar economía, con qué material gratuito y qué dejar para después.`,
 mods:["e0","a0","i0","x0"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ruta de estudio: micro, macro, micro intermedia, teoría de juegos y econometría con datos"><path d="M52 140C80 100 90 74 118 72S150 140 178 142S208 68 232 66S258 116 276 140" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".16"/><path d="M52 140C80 100 90 74 118 72S150 140 178 142S208 68 232 66S258 116 276 140" fill="none" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 6"/><circle cx="52" cy="140" r="27" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.7"/><ellipse cx="46" cy="125.15" rx="12.15" ry="4" fill="#fff" fill-opacity=".45"/><text x="52" y="145" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Micro</text><circle cx="118" cy="72" r="27" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.7"/><ellipse cx="112" cy="57.15" rx="12.15" ry="4" fill="#fff" fill-opacity=".45"/><text x="118" y="77" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Macro</text><circle cx="178" cy="142" r="30" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.7"/><ellipse cx="172" cy="125.5" rx="13.5" ry="4" fill="#fff" fill-opacity=".45"/><text x="178" y="147" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Micro II</text><circle cx="232" cy="66" r="27" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.7"/><ellipse cx="226" cy="51.15" rx="12.15" ry="4" fill="#fff" fill-opacity=".45"/><text x="232" y="71" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Juegos</text><g class="late"><circle cx="276" cy="140" r="30" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.7"/><ellipse cx="270" cy="123.5" rx="13.5" ry="4" fill="#fff" fill-opacity=".45"/><text x="276" y="145" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Datos</text></g><text x="52" y="186" font-size="12" text-anchor="middle" fill="#fff">dibujar</text><text x="118" y="33" font-size="12" text-anchor="middle" fill="#fff">leer el mundo</text><text x="178" y="190" font-size="12" text-anchor="middle" fill="#fff">resolver</text><text x="232" y="28" font-size="12" text-anchor="middle" fill="#fff">anticipar</text><text x="276" y="188" font-size="12" text-anchor="middle" fill="#fff">medir</text></svg>`,
 md:R`La economía de la carrera se apoya en tres destrezas: **dibujar un modelo**, **resolverlo con cálculo** y **medir un efecto con datos**. Cada etapa de abajo entrena una. Si te interesan quant, datos o tech, la tercera es la que más vas a usar, y las otras dos son las que te dicen qué medir.

## El orden

> [!pasos] De cero a econometría
> 1. **Micro introductoria.** Lee [[core-econ]], mira los videos de [[mru-economia]] cuando algo no entre y practica cada gráfico con [[dibujar-economia]].
> 2. **Macro introductoria.** Sigue con CORE y conéctala con lo que pasa cada mes usando [[leer-banco-central]] y [[datos-economicos]].
> 3. **Micro intermedia.** Aquí entra el cálculo: [[econgraphs]] para ver, [[mit-micro]] para sufrir con problemas de examen.
> 4. **Teoría de juegos.** [[teoria-juegos-yale]] se puede empezar justo después de la micro introductoria.
> 5. **Econometría.** Primero la idea de [[sesgo-omitido]], luego [[the-effect]] completo.

## Lo que la hace tuya

- [[economia-virtual]]: dinero, inflación y precios dentro de un juego que tú controlas.
- [[plataformas-dos-lados]]: por qué una tienda de juegos cobra a un lado y regala al otro.
- [[escribir-economia]]: respuestas y ensayos que se entienden a la primera.
- [[radar-economico]]: qué leer y escuchar sin que te coma la semana.
- [[comunidad-economia]]: dónde preguntar y una competencia que vale la pena.

## Si solo haces una cosa hoy

Abre [[core-econ]] en la unidad 3 y dibuja a mano el primer gráfico de elección con restricción. Si te sale sin mirar, sigue a la unidad 4. Después abre [[plan-economia]], que reparte todo en doce semanas.

## Qué ignorar por ahora

- Comprar un manual caro antes de que el profesor diga cuál usa. Hay equivalentes gratis para casi todo.
- Discusiones de escuelas económicas en internet. Primero domina el modelo estándar; después sabrás qué se le critica.
- Econometría de doctorado. El manual de Bruce Hansen, por ejemplo, está pensado para un curso de PhD.
- Juntar veinte newsletters. Con dos basta.

## Conexiones

El cálculo sale de [[mapa-mate]], el código de [[mapa-codigo]], la parte de regresión sigue en [[mapa-datos]] y el salto a mercados en [[mapa-quant]]. Requisitos y cursos concretos, en [[mapa-sfu]].

> [!ojo] De dónde sale esto
> Revisado en diciembre de 2026 con buscador. Leí extractos de las páginas, no los libros enteros, y los hilos de Reddit no se pudieron abrir. Cuando una opinión es mía, lo digo.`,
 fuentes:[
  ["Econometrics, Bruce E. Hansen (página del autor)","https://users.ssc.wisc.edu/~behansen/econometrics/","Es el segundo volumen de una secuencia de nivel de doctorado."],
  ["ECON 333, calendario de SFU","https://www.sfu.ca/students/calendar/courses/econ/333.html","Introduction to Econometrics pide una introductoria de economía, un curso de estadística y uno de cálculo."]]
});
NOTAS.push({
 id:'core-econ',t:R`CORE Econ: The Economy 2.0`,tipo:'recurso',area:'economia',tags:["libro","gratis","micro","macro"],
 r:R`El manual abierto que enseña economía partiendo de problemas reales; el mejor primer libro gratis.`,
 url:'https://books.core-econ.org/',precio:'Gratis',nivel:'Desde cero',
 mods:["e0","e7","e8","a2"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Frontera factible entre tiempo libre y consumo, tangente a la curva de indiferencia más alta que se alcanza"><path d="M48 41L50.7 41.7L53.3 42.4L56 43.1L58.7 43.8L61.3 44.5L64 45.2L66.7 46L69.3 46.7L72 47.4L74.7 48.1L77.3 48.9L80 49.6L82.7 50.4L85.3 51.1L88 51.9L90.7 52.7L93.3 53.4L96 54.2L98.7 55L101.3 55.8L104 56.6L106.7 57.3L109.3 58.1L112 59L114.7 59.8L117.3 60.6L120 61.4L122.7 62.3L125.3 63.1L128 63.9L130.7 64.8L133.3 65.7L136 66.5L138.7 67.4L141.3 68.3L144 69.2L146.7 70.1L149.3 71L152 71.9L154.7 72.8L157.3 73.8L160 74.7L162.7 75.7L165.3 76.6L168 77.6L170.7 78.6L173.3 79.6L176 80.6L178.7 81.6L181.3 82.7L184 83.7L186.7 84.8L189.3 85.9L192 86.9L194.7 88L197.3 89.2L200 90.3L202.7 91.5L205.3 92.6L208 93.8L210.7 95L213.3 96.3L216 97.5L218.7 98.8L221.3 100.1L224 101.5L226.7 102.8L229.3 104.2L232 105.6L234.7 107.1L237.3 108.6L240 110.1L242.7 111.7L245.3 113.3L248 115L250.7 116.7L253.3 118.5L256 120.4L258.7 122.3L261.3 124.3L264 126.5L266.7 128.7L269.3 131.1L272 133.7L274.7 136.5L277.3 139.6L280 143.2L282.7 147.4L285.3 152.8L288 166L48 166Z" fill="url(#g-azul)" stroke="none"/><path d="M48 41L50.7 41.7L53.3 42.4L56 43.1L58.7 43.8L61.3 44.5L64 45.2L66.7 46L69.3 46.7L72 47.4L74.7 48.1L77.3 48.9L80 49.6L82.7 50.4L85.3 51.1L88 51.9L90.7 52.7L93.3 53.4L96 54.2L98.7 55L101.3 55.8L104 56.6L106.7 57.3L109.3 58.1L112 59L114.7 59.8L117.3 60.6L120 61.4L122.7 62.3L125.3 63.1L128 63.9L130.7 64.8L133.3 65.7L136 66.5L138.7 67.4L141.3 68.3L144 69.2L146.7 70.1L149.3 71L152 71.9L154.7 72.8L157.3 73.8L160 74.7L162.7 75.7L165.3 76.6L168 77.6L170.7 78.6L173.3 79.6L176 80.6L178.7 81.6L181.3 82.7L184 83.7L186.7 84.8L189.3 85.9L192 86.9L194.7 88L197.3 89.2L200 90.3L202.7 91.5L205.3 92.6L208 93.8L210.7 95L213.3 96.3L216 97.5L218.7 98.8L221.3 100.1L224 101.5L226.7 102.8L229.3 104.2L232 105.6L234.7 107.1L237.3 108.6L240 110.1L242.7 111.7L245.3 113.3L248 115L250.7 116.7L253.3 118.5L256 120.4L258.7 122.3L261.3 124.3L264 126.5L266.7 128.7L269.3 131.1L272 133.7L274.7 136.5L277.3 139.6L280 143.2L282.7 147.4L285.3 152.8L288 166" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M48 22L48 166L304 166" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M99 56.9L105.5 65.3L112.1 72.3L118.6 78.2L125.1 83.2L131.7 87.6L138.2 91.4L144.8 94.8L151.3 97.8L157.8 100.6L164.4 103.1L170.9 105.3L177.4 107.4L184 109.3L190.5 111L197 112.6L203.6 114.1L210.1 115.5L216.6 116.8L223.2 118.1L229.7 119.2L236.3 120.3L242.8 121.4L249.3 122.3L255.9 123.2L262.4 124.1L268.9 124.9L275.5 125.7L282 126.5" fill="none" stroke="#d3b5ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".6"/><path d="M123 43.6L128.8 49.5L134.6 54.8L140.4 59.5L146.1 63.7L151.9 67.6L157.7 71L163.5 74.2L169.3 77.2L175.1 79.9L180.9 82.4L186.6 84.8L192.4 86.9L198.2 89L204 90.9L209.8 92.7L215.6 94.4L221.4 96L227.1 97.5L232.9 99L238.7 100.3L244.5 101.6L250.3 102.8L256.1 104L261.9 105.1L267.6 106.2L273.4 107.2L279.2 108.2L285 109.2" fill="none" stroke="#ffd08a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M185.1 166V84.2H48" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4" stroke-opacity=".6"/><g class="late"><circle cx="185.1" cy="84.2" r="6" fill="#fff"/></g><text x="199.1" y="70.2" font-size="12" text-anchor="start" fill="#fff" font-weight="700">elección óptima</text><text x="108" y="140" font-size="12" text-anchor="middle" fill="#fff">lo que puedes</text><text x="176" y="186" font-size="12" text-anchor="middle" fill="#fff">tiempo libre</text><g transform="translate(34 94) rotate(-90)"><text x="0" y="0" font-size="12" text-anchor="middle" fill="#fff">consumo</text></g></svg>`,
 md:R`Un libro web, abierto, con un tomo de micro y otro de macro. Empieza con preguntas (por qué unos países son ricos, cuántas horas trabajar) y construye el modelo para responderlas. Es mi primera elección como libro base.

## Cómo usarlo

> [!pasos] Micro, unas 4 horas por unidad
> 1. **Unidad 3**: elegir con una restricción. El dibujo de esta nota.
> 2. **Unidad 4**: interacciones estratégicas y equilibrio de Nash.
> 3. **Unidad 8**: oferta y demanda.
> 4. **Unidad 7**: empresas con poder de mercado y excedentes.
> 5. **Unidad 10**: externalidades, bienes públicos, información asimétrica.

Deja 1, 2, 5, 6 y 9 para la segunda vuelta. En macro ve directo a la **unidad 4** (inflación y desempleo) y a la **5** (política económica), y léelas junto con [[leer-banco-central]].

Lee una sección, cierra la página y rehaz el gráfico en papel ([[recuperacion-activa]]). Si no puedes nombrar los ejes, no pasaste.

## Qué se sabe de sus resultados

- Un estudio australiano comparó alumnos de CORE con alumnos de una adaptación de Mankiw en la misma universidad y semestre. Los de CORE sacaron en sus materias posteriores un promedio **0.26 desviaciones estándar** más alto.
- La crítica más seria es de Jo Michell: a quien estudia sin tutor el texto se le puede hacer difícil.
- Otros docentes también advierten que cuesta en grupos grandes de primer curso.

## Para quién no

Si tu curso sigue el orden clásico (costos, competencia, monopolio), CORE te va a parecer desordenado. Usa los módulos de la app como columna y CORE para entender el porqué. Si te trabas, baja a [[mru-economia]] un rato. Para más cálculo pasa a [[econgraphs]], con [[derivada-recta]] a mano.`,
 fuentes:[
  ["CORE Econ, catálogo de libros","https://books.core-econ.org/","The Economy 2.0 es un manual de acceso abierto para un primer curso de economía."],
  ["TE2.0 Micro guide","https://www.core-econ.org/te2-0-micro-guide/","Describe las unidades del tomo de micro y cómo recorrerlas."],
  ["Testing a new approach to teaching introductory economics (Cardak, O'Keefe, Tong y Walker, 2025)","https://ideas.repec.org/a/wly/soecon/v92y2025i2p606-627.html","Los alumnos de CORE promediaron 0.26 desviaciones estándar más en materias posteriores."],
  ["Reseña de Jo Michell","https://uwe-repository.worktribe.com/output/10980806","Sostiene que sin tutoría sustancial el texto resulta difícil."]]
});
NOTAS.push({
 id:'mru-economia',t:R`Marginal Revolution University`,tipo:'recurso',area:'economia',tags:["video","gratis","micro","macro"],
 r:R`Videos cortos con preguntas de práctica para destrabar cualquier tema de introducción.`,
 url:'https://mru.org/principles-economics-microeconomics',precio:'Gratis',nivel:'Desde cero',
 mods:["e1","e2","e3","a4"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ciclo de estudio: mirar un video, dibujar de memoria, responder y volver a lo que falló"><rect x="18" y="48" width="84" height="78" rx="12" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><path d="M50 72L76 87L50 102Z" fill="#fff" fill-opacity=".9"/><g class="flota"><rect x="118" y="48" width="84" height="78" rx="12" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><path d="M134 60L134 112L190 112" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M140 66L184 106" fill="none" stroke="#ffd08a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><path d="M140 106L184 66" fill="none" stroke="#a8f0c0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><circle cx="162" cy="86" r="4" fill="#fff"/></g><rect x="218" y="48" width="84" height="78" rx="12" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><circle cx="236" cy="66" r="5.5" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M250 66H286" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><circle cx="236" cy="87" r="5.5" fill="#fff" stroke="#fff" stroke-width="1.6"/><path d="M250 87H280" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><circle cx="236" cy="108" r="5.5" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M250 108H274" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M104 87L116 87M109.9 83.6L116 87L109.9 90.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M204 87L216 87M209.9 83.6L216 87L209.9 90.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="60" y="38" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">1 video</text><text x="160" y="38" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">2 dibuja</text><text x="260" y="38" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">3 responde</text><path d="M260 134C256 170 168 166 164 138" fill="none" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M157 145L164 136L170 145" fill="none" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="212" y="184" font-size="12" text-anchor="middle" fill="#ffd08a">¿fallaste? otra vez</text></svg>`,
 md:R`Cursos en video de Tyler Cowen y Alex Tabarrok, de George Mason University. El de micro suma unas 95 lecciones, con cuestionarios y ejercicios interactivos de mover curvas. El de macro va en la misma línea.

## Para qué sirve de verdad

Como **desatascador**. Un tema que en el libro ocupa diez páginas aquí cabe en un video corto, y casi cada lección de oferta, demanda y elasticidad tiene su página de preguntas. Verlo de corrido como una serie da sensación de aprender y poco más: hace falta [[recuperacion-activa]].

> [!pasos] Ciclo de 25 minutos
> 1. Mira un solo video, sin tomar notas.
> 2. Dibuja de memoria el gráfico que salió. Usa la lista de [[dibujar-economia]].
> 3. Haz las preguntas de práctica de esa lección.
> 4. Si fallas una, escribe por qué elegiste la mala. Eso es lo que repasas mañana, en tu [[cuaderno-errores]].

Orden que te sugiero: oferta y demanda, elasticidad, impuestos y subsidios, controles de precio, externalidades, competencia y monopolio.

## El tesoro menos conocido

**Mastering Econometrics**, con Joshua Angrist (premio Nobel de 2021), explica en videos los cinco métodos para hallar causas: experimento aleatorio, regresión, variables instrumentales, regresión discontinua y diferencias en diferencias. Tiene preguntas de práctica para sesgo de selección y experimentos. Úsalo como puerta de entrada a [[the-effect]] y a [[sesgo-omitido]].

## Para quién no

Se queda en introducción. En micro intermedia necesitas derivadas y problemas largos: cambia a [[mit-micro]] y [[econgraphs]]. Además, los dos autores tienen una mirada favorable a los mercados que se nota en los ejemplos; [[core-econ]] hace buen contrapeso porque pone más atención en poder, instituciones y desigualdad. Esa comparación es opinión mía.`,
 fuentes:[
  ["Principles of Economics: Microeconomics, MRU","https://mru.org/principles-economics-microeconomics","Curso gratuito de Cowen y Tabarrok."],
  ["Principles of Microeconomics, catálogo de MRU","https://learn.mru.org/courses/principles-of-microeconomics","Recuento de lecciones, cuestionarios e interactivos."],
  ["Mastering Econometrics, MRU","https://mru.org/mastering-econometrics","Angrist enseña los cinco métodos centrales de inferencia causal."],
  ["Selection Bias Practice Questions, MRU","https://mru.org/practice-questions/selection-bias-practice-questions","Preguntas de opción múltiple sobre sesgo de selección y variable omitida."]]
});
NOTAS.push({
 id:'mit-micro',t:R`MIT 14.01: micro con exámenes resueltos`,tipo:'recurso',area:'economia',tags:["problemas","gratis","micro","examenes"],
 r:R`Clases, tareas y exámenes con solución para comprobar si de verdad sabes micro.`,
 url:'https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/',precio:'Gratis',nivel:'Intermedio',
 mods:["e4","e5","e6","i0"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Primero un intento de 25 minutos con reloj y solo después se abre la hoja de solución"><rect x="20" y="30" width="104" height="136" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><text x="72" y="50" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Problema</text><path d="M34 64H108M34 76H96" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".6"/><path d="M40 148V92M40 148H106" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M46 100L98 142" fill="none" stroke="#8ec5ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><path d="M46 140Q80 134 98 98" fill="none" stroke="#ffd08a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><rect x="196" y="30" width="104" height="136" rx="12" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="248" y="50" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Solución</text><path d="M210 66H286M210 80H274M210 94H282M210 108H262" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".35"/><rect x="190" y="60" width="116" height="112" rx="12" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".7"/><path d="M238 122V112A10 10 0 0 1 258 112V122" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><rect x="232" y="121" width="32" height="24" rx="5" fill="#fff" fill-opacity=".85"/><g class="late"><circle cx="160" cy="92" r="27" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.7"/><path d="M160 76V92" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M160 92L171 99" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></g><text x="160" y="138" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">25 min</text><path d="M144 152L178 152M171.9 148.6L178 152L171.9 155.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="72" y="186" font-size="12" text-anchor="middle" fill="#fff">primero tú</text><text x="248" y="190" font-size="12" text-anchor="middle" fill="#fff">después</text></svg>`,
 md:R`El curso de micro del MIT abierto al público. La versión de 2011 (**14.01SC**) está armada para estudiar solo: videos de Jonathan Gruber, nueve tareas con respuestas, videos donde resuelven problemas, dos parciales y un final con solución. Hay otra edición de 2023 con notas, tareas y exámenes con solución.

Se llama *Principles*, y aun así usa algo de cálculo. Queda a mitad de camino entre la micro introductoria y la intermedia, justo donde muchos se caen.

## Cómo usarlo

> [!pasos] Una tarea vale más que cinco clases
> 1. Intenta la tarea **antes** de ver la clase, con reloj: 25 minutos por problema.
> 2. Marca con color dónde te quedaste. Ve solo ese pedazo de video.
> 3. Termina el problema. Recién entonces abre la solución.
> 4. Dos días después rehaz en blanco los que fallaste.

Reserva los exámenes de 2011 para el final del trimestre y hazlos cronometrados. Con los de 2023 tienes una segunda ronda.

Qué priorizar: teoría del consumidor, costos, competencia, monopolio y oligopolio. Deja las clases de temas aplicados para cuando tengas aire.

> [!ojo] La trampa
> Leer la solución y decir "sí, obvio" no cuenta. Si no puedes escribirla en una hoja vacía, sigue pendiente.

## Con qué se combina

Un usuario de Hacker News lo resume bien en un hilo sobre aprender micro: escoge un manual estándar como el de Varian y trabájalo de tapa a tapa; tener cálculo ayuda. Este curso te da algo parecido gratis, y [[econgraphs]] pone el dibujo. Los métodos de repaso están en [[mapa-aprender]] y el cálculo que te falta en [[clp-calculus]].`,
 fuentes:[
  ["14.01SC Principles of Microeconomics, MIT OpenCourseWare","https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/pages/syllabus/syllabus/","Nueve tareas, dos parciales y un final, con videos de Gruber."],
  ["14.01, edición de otoño de 2023: exámenes","https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/lists/exams","Reúne exámenes con soluciones de la edición más nueva."],
  ["Ask HN: What's a practical way to learn microeconomics?","https://news.ycombinator.com/item?id=12464937","Comentarios que recomiendan trabajar el manual de Varian de principio a fin y tener base de cálculo."]]
});
NOTAS.push({
 id:'econgraphs',t:R`EconGraphs: micro que se mueve`,tipo:'recurso',area:'economia',tags:["interactivo","gratis","micro-intermedia"],
 r:R`Libro y gráficos interactivos de micro intermedia hechos por un profesor de Stanford.`,
 url:'https://www.econgraphs.org/',precio:'Gratis',nivel:'Intermedio',
 mods:["i0","i1","i2","i4"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Al duplicarse el precio del bien 1 la recta gira hacia adentro: x1 baja de 60 a 30 y x2 sigue en 60"><path d="M40 32L250 158L40 158Z" fill="url(#g-azul)" fill-opacity=".45"/><path d="M40 32L145 158L40 158Z" fill="url(#g-rosa)" fill-opacity=".7"/><path d="M40 24L40 158L268 158" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M40 32L250 158" fill="none" stroke="#8ec5ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M40 32L145 158" fill="none" stroke="#ff9fb8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M92.5 32L98.4 44.7L104.3 55L110.1 63.7L116 71L121.9 77.2L127.8 82.6L133.6 87.3L139.5 91.5L145.4 95.2L151.3 98.5L157.1 101.5L163 104.2L168.9 106.7L174.8 108.9L180.6 111L186.5 112.8L192.4 114.6L198.3 116.2L204.1 117.7L210 119.1L215.9 120.4L221.8 121.6L227.6 122.7L233.5 123.8L239.4 124.8L245.3 125.8L251.1 126.7L257 127.5" fill="none" stroke="#8ec5ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M66.3 32L73.1 58L79.9 75.1L86.7 87.2L93.5 96.2L100.3 103.2L107.1 108.7L113.9 113.3L120.8 117L127.6 120.2L134.4 123L141.2 125.3L148 127.4L154.8 129.2L161.6 130.8L168.4 132.2L175.3 133.5L182.1 134.7L188.9 135.8L195.7 136.8L202.5 137.6L209.3 138.5L216.1 139.2L222.9 139.9L229.8 140.6L236.6 141.2L243.4 141.7L250.2 142.3L257 142.8" fill="none" stroke="#ff9fb8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M40 95H145" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4" stroke-opacity=".6"/><circle cx="145" cy="95" r="5.5" fill="#fff"/><circle cx="92.5" cy="95" r="5.5" fill="#fff"/><path d="M138 94L101.3 94M107.4 97.4L101.3 94L107.4 90.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="155" y="89" font-size="12" text-anchor="start" fill="#fff">antes: 60</text><text x="90.5" y="113" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">30</text><text x="274" y="162" font-size="12" text-anchor="start" fill="#fff">x₁</text><text x="28" y="30" font-size="12" text-anchor="middle" fill="#fff">x₂</text><path d="M96 182H224" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".35"/><g class="late"><circle cx="200" cy="182" r="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.7"/></g><text x="78" y="186" font-size="12" text-anchor="middle" fill="#fff">p₁</text><text x="248" y="186" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">× 2</text></svg>`,
 md:R`Chris Makler da micro intermedia en Stanford y publica aquí las clases (Econ 50 y 51), un libro en construcción y muchos gráficos que puedes arrastrar. Es lo que más ayuda a entender qué hace cada letra de una función de utilidad.

## Cómo usarlo

> [!pasos] Predecir, mover, explicar
> 1. Abre un gráfico, por ejemplo el de presupuesto y curvas de indiferencia.
> 2. **Antes de tocarlo**, escribe qué va a pasar si sube el precio del bien 1.
> 3. Mueve el control.
> 4. Si fallaste, explica la diferencia con palabras: ¿efecto sustitución, efecto ingreso o los dos?

Orden dentro del libro: restricción de presupuesto, preferencias y utilidad, optimización con Lagrange, soluciones de esquina, sustitución e ingreso, minimización de costos. Salta los apéndices en la primera pasada.

## Lo que muestra el dibujo

Con \(u=\sqrt{x_1x_2}\) y \(m\) de ingreso, el óptimo gasta la mitad en cada bien: \(x_1^*=m/2p_1\). Si \(p_1\) se duplica, la recta gira hacia adentro, \(x_1\) cae a la mitad y \(x_2\) queda igual. Comprueba eso en la página y luego cambia la función: ahí se aprende.

## Límites

- El propio autor lo trata como trabajo en curso, así que hay partes finas y otras a medias.
- No sustituye a los problemas. Haz los de [[mit-micro]] el mismo día.
- Supone que derivas sin esfuerzo. Si no, primero [[mapa-mate]].

Como repuesto con más ejercicio hay un texto abierto de Patrick Emerson, *Intermediate Microeconomics*, en la biblioteca Open Textbook. Los dibujos de examen, con la lista de [[dibujar-economia]].

> [!idea] Para quien programa
> El motor de los gráficos se llama KGJS y es abierto. Copiar uno de estos gráficos en Python es un gran proyecto de fin de semana: ver [[proyectos-propios]].`,
 fuentes:[
  ["The Lagrange Method of Finding an Optimal Bundle, EconGraphs","https://www.econgraphs.org/explanations/consumer/optimization/lagrange","Explica con gráficos las condiciones de primer orden del consumidor."],
  ["Budget Constraints, Stanford Econ 50","https://www.econgraphs.org/courses/stanford/f25/econ50/lecture5","Clase con gráficos interactivos sobre la recta de presupuesto."],
  ["KGJS","https://cmakler.github.io/kgjs/","El motor en JavaScript que dibuja los gráficos del proyecto."],
  ["Intermediate Microeconomics, Open Textbook Library","https://open.umn.edu/opentextbooks/textbooks/intermediate-microeconomics","Texto abierto que cubre la teoría típica del curso intermedio."]]
});
NOTAS.push({
 id:'dibujar-economia',t:R`Dibujar y responder como economista`,tipo:'metodo',area:'economia',tags:["examenes","graficos","tecnica"],
 r:R`Un guion de cinco pasos para contestar cualquier pregunta de oferta y demanda sin perder puntos tontos.`,
 mods:["e1","e2","e3","a3"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Los cinco pasos sobre un gráfico: ejes, equilibrio, curva que se mueve, curva nueva y equilibrio nuevo"><rect x="44" y="20" width="218" height="150" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.25"/><path d="M44 18L44 170L262 170" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M53.3 39.8L226.9 157.4" fill="none" stroke="#8ec5ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M96.7 27.2L245.5 128" fill="none" stroke="#8ec5ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 4"/><path d="M50.2 155.3L239.3 27.2" fill="none" stroke="#ffd08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M44 96.5H137V170" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4" stroke-opacity=".6"/><path d="M44 75.5H168V170" fill="none" stroke="#a8f0c0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><circle cx="137" cy="96.5" r="4.5" fill="#fff"/><g class="late"><circle cx="168" cy="75.5" r="6" fill="#a8f0c0"/></g><path d="M186.6 124.8L219.2 114.3M212.3 113L219.2 114.3L214.3 119.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /><text x="34" y="100.5" font-size="12" text-anchor="middle" fill="#fff">P₁</text><text x="34" y="79.5" font-size="12" text-anchor="middle" fill="#a8f0c0">P₂</text><text x="137" y="186" font-size="12" text-anchor="middle" fill="#fff">Q₁</text><text x="168" y="186" font-size="12" text-anchor="middle" fill="#a8f0c0">Q₂</text><text x="245.3" y="31.2" font-size="12" text-anchor="start" fill="#fff" font-weight="700">S</text><text x="232.9" y="155.3" font-size="12" text-anchor="start" fill="#fff">D₁</text><text x="251.5" y="132" font-size="12" text-anchor="start" fill="#fff">D₂</text><circle cx="58" cy="32" r="9" fill="#fff" fill-opacity=".92"/><text x="58" y="36.3" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">1</text><circle cx="137" cy="79.5" r="9" fill="#fff" fill-opacity=".92"/><text x="137" y="83.8" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">2</text><circle cx="194.3" cy="100.7" r="9" fill="#fff" fill-opacity=".92"/><text x="194.3" y="105" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">3</text><circle cx="116.9" cy="27.2" r="9" fill="#fff" fill-opacity=".92"/><text x="116.9" y="31.5" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">4</text><circle cx="168" cy="58.5" r="9" fill="#fff" fill-opacity=".92"/><text x="168" y="62.8" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">5</text><text x="290" y="186" font-size="12" text-anchor="middle" fill="#fff">cantidad</text><text x="26" y="14" font-size="12" text-anchor="start" fill="#fff">precio</text></svg>`,
 md:R`La pregunta típica dice: "pasa X, ¿qué ocurre con el precio y la cantidad?". Se contesta siempre igual, y el dibujo hace la mitad del trabajo.

## El guion

> [!pasos] Cinco pasos, siempre en este orden
> 1. **Ejes con nombre y unidades.** Precio de qué, cantidad de qué, por cuándo.
> 2. **Curvas y equilibrio inicial**, con \(P_1\) y \(Q_1\) marcados sobre los ejes.
> 3. **¿Qué curva se mueve?** Una sola, salvo que haya dos noticias. Pregunta: ¿cambia lo que quieren los compradores o lo que cuesta producir?
> 4. **Flecha y curva nueva.** Nunca la sueltes sin etiqueta.
> 5. **Equilibrio nuevo** y una frase con el mecanismo.

La frase modelo: "Sube el precio del café; el té es sustituto, así que su demanda se desplaza a la derecha. Al precio viejo falta té, el precio sube, los productores ofrecen más, y el mercado para en \(P_2\) y \(Q_2\) mayores".

## Los errores que más se repiten

| Error | Cómo cazarlo |
|---|---|
| Mover la curva cuando cambia su propio precio | El precio del eje mueve el punto; lo demás mueve la curva |
| Decir "demanda" por "cantidad demandada" | Curva entera contra un punto |
| Mover dos curvas por una noticia | La otra curva se recorre, queda quieta |
| Texto que contradice el dibujo | Lee tu frase señalando el gráfico |
| Precio máximo por encima del equilibrio | No aprieta: no cambia nada |

## Cómo se entrena

Diez minutos diarios, mejor con temas mezclados ([[practica-intercalada]]). Toma un titular de [[radar-economico]], haz el dibujo y la frase, y compáralo con un ejemplo de [[mru-economia]]. En macro el guion es idéntico con AD, SRAS y LRAS; practícalo con [[leer-banco-central]].

Al redactar algo más largo, pasa a [[escribir-economia]]. Para repartir el tiempo en el parcial, [[tecnica-examen]].

> [!tip] Dos noticias a la vez
> Si se mueven las dos curvas, una de las dos respuestas (P o Q) queda ambigua sin números. Dilo: esa ambigüedad suele ser el punto.`,
 fuentes:[
  ["IB Economics demand and supply: common mistakes (RevisionDojo)","https://www.revisiondojo.com/blog/ib-economics-demand-supply-common-mistakes","Lista errores como confundir desplazamiento con movimiento y mover la curva equivocada."],
  ["AP Microeconomics FRQ 1 tips (Fiveable)","https://library.fiveable.me/ap-micro/exam-skills/frq-1-tips-from-students/study-guide/BIDrgv5gfBZB8lvN","Un gráfico mal hecho arrastra errores a los incisos que siguen."],
  ["Answering 4-Mark Questions (Save My Exams)","https://www.savemyexams.com/dp/economics/ib/22/sl/revision-notes/5-exam-technique/5-3-structuring-your-responses/answering-4-mark-questions","La explicación debe referirse de forma explícita al diagrama."]]
});
NOTAS.push({
 id:'leer-banco-central',t:R`Leer al Bank of Canada`,tipo:'metodo',area:'economia',tags:["macro","tasas","inflacion","canada"],
 r:R`Cómo convertir cada anuncio de tasa en un ejercicio completo de macro introductoria.`,
 mods:["a1","a3","a4","x6"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Esquema: la tasa sube hoy y la inflación vuelve al rango de 1 a 3 por ciento entre 18 y 24 meses después"><rect x="48" y="20" width="252" height="42" rx="8" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.4"/><path d="M48 52H73.2V32H300" fill="none" stroke="#d3b5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="170" y="50" font-size="12" text-anchor="middle" fill="#fff">la tasa sube hoy</text><rect x="48" y="115" width="252" height="34" rx="6" fill="url(#g-menta)" fill-opacity=".55" stroke="#fff" stroke-opacity=".4"/><path d="M48 132H300" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4" stroke-opacity=".6"/><rect x="199.20000000000002" y="72" width="50.4" height="94" rx="6" fill="#fff" fill-opacity=".16"/><path d="M48 72L48 166L304 166" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><path d="M48 102L57 102.3L66 102.6L75 103.2L84 103.9L93 105L102 106.4L111 108.2L120 110.5L129 113.1L138 115.9L147 118.8L156 121.6L165 124L174 126.1L183 127.7L192 128.9L201 129.8L210 130.5L219 131L228 131.3L237 131.5L246 131.7L255 131.8L264 131.8L273 131.9L282 131.9L291 131.9L300 132" fill="none" stroke="#ffd08a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" /><g class="late"><circle cx="224.4" cy="131.2" r="5.5" fill="#fff"/></g><text x="56" y="92" font-size="12" text-anchor="start" fill="#ffd08a">inflación</text><text x="34" y="119" font-size="12" text-anchor="middle" fill="#fff">3%</text><text x="34" y="136" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">2%</text><text x="34" y="153" font-size="12" text-anchor="middle" fill="#fff">1%</text><text x="224.4" y="186" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">18 a 24 meses</text><text x="48" y="186" font-size="12" text-anchor="middle" fill="#fff">hoy</text></svg>`,
 md:R`Ocho veces al año el Bank of Canada decide su tasa y explica por qué. Es el mejor laboratorio de macro que hay: gratis, corto y con la respuesta publicada.

## El mecanismo

El objetivo es una inflación de **2%**, punto medio de un rango de 1% a 3%. Si la demanda empuja más de lo que la economía produce, sube la tasa; el crédito se encarece, el dólar canadiense reacciona, el gasto se enfría y la inflación baja. El propio banco avisa que el efecto completo tarda entre **18 y 24 meses**, por eso decide mirando la inflación futura.

## El ejercicio

> [!pasos] Una hora por anuncio
> 1. El día antes, escribe tu predicción (sube, baja, igual) y una razón con AD y SRAS.
> 2. Lee el comunicado. Subraya **un** dato de demanda, **uno** de oferta y **uno** de expectativas.
> 3. Dibuja el choque con el guion de [[dibujar-economia]].
> 4. Dos semanas después sale el resumen de deliberaciones: compara tu razón con la de ellos.

Cuatro anuncios al año traen el **Monetary Policy Report**. Lee el resumen y los recuadros; el resto, si te pica la curiosidad.

## Un ejemplo con fecha

El 9 de diciembre de 2026 subió la tasa 25 puntos base, a **2.75%**. Su informe de octubre esperaba una inflación cercana a 3% durante buena parte de 2027. La tasa real aproximada queda en \(2.75-3=-0.25\%\): negativa pese a la subida. Con la inflación ya observada (2.4% en noviembre, tras 3.1% en octubre) sale \(+0.35\%\). El signo depende de qué inflación restas: la esperada es la que cuenta para quien decide hoy. Ese tipo de cuenta te separa de quien solo leyó el titular. El siguiente anuncio con informe está fijado para el 27 de enero de 2027.

## Para ir más hondo

El libro *Intermediate Macroeconomics* de Garín, Lester y Sims se descarga gratis y desarrolla los modelos con cálculo. La base está en [[core-econ]], los números en [[datos-economicos]], qué hace la tasa con los bonos en [[mapa-quant]], y cómo limpiar esas series en [[pandas-mckinney]]. La competencia de [[comunidad-economia]] es este ejercicio, en equipo.`,
 fuentes:[
  ["Understanding inflation targeting, Bank of Canada","https://www.bankofcanada.ca/2020/08/understanding-inflation-targeting/","Explica el objetivo de 2% y el rezago con que actúa la tasa."],
  ["Bank of Canada raises the policy rate to 2¾% (9 de diciembre de 2026)","https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/","Subida de 25 puntos base y sus razones."],
  ["Resumen de deliberaciones del 9 de diciembre de 2026","https://www.bankofcanada.ca/2026/12/summary-of-governing-council-deliberations-fixed-announcement-date-of-december-9-2026/","Lo que discutió el consejo antes de subir."],
  ["Calendario 2027 de anuncios","https://www.bankofcanada.ca/2026/07/bank-canada-publishes-2027-schedule-policy-interest-rate-announcements-other-major-publications/","Ocho fechas; el informe acompaña a las de enero, abril, julio y octubre."],
  ["Intermediate Macroeconomics, Julio Garín","https://juliogarin.com/textbook/","El autor ofrece el PDF gratuito de la última versión."]]
});
NOTAS.push({
 id:'datos-economicos',t:R`FRED, Statistics Canada y Valet`,tipo:'recurso',area:'economia',tags:["datos","python","api","gratis"],
 r:R`Las tres fuentes oficiales con las que haces cualquier gráfico de economía desde Python.`,
 url:'https://fred.stlouisfed.org/',precio:'Gratis',nivel:'Intermedio',
 mods:["a0","a1","x6"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres fuentes oficiales alimentan una tabla de Python de la que sale un gráfico de variación anual"><path d="M20 28V58A40 8 0 0 0 100 58V28" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><ellipse cx="60" cy="28" rx="40" ry="8" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".8"/><text x="60" y="54" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">FRED</text><path d="M20 84V114A40 8 0 0 0 100 114V84" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".6"/><ellipse cx="60" cy="84" rx="40" ry="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".8"/><text x="60" y="110" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">StatCan</text><path d="M20 140V170A40 8 0 0 0 100 170V140" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".6"/><ellipse cx="60" cy="140" rx="40" ry="8" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/><text x="60" y="166" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">Valet</text><path d="M102 46C124 46 124 96 144 98M102 101H144M102 158C124 158 124 106 144 104" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".7"/><rect x="146" y="72" width="54" height="58" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="173" y="97" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">pandas</text><text x="173" y="115" font-size="12" text-anchor="middle" fill="#fff">% anual</text><path d="M202 101L218 101M211.9 97.6L218 101L211.9 104.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><g class="flota"><rect x="220" y="42" width="84" height="118" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><path d="M232 58L232 144L294 144" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><rect x="237" y="118.8" width="6" height="25.2" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="245" y="112.8" width="6" height="31.2" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="253" y="97.2" width="6" height="46.8" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="261" y="76.8" width="6" height="67.2" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="269" y="86.4" width="6" height="57.6" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="277" y="104.4" width="6" height="39.6" rx="2" fill="#a8f0c0" fill-opacity=".85"/><rect x="285" y="115.2" width="6" height="28.8" rx="2" fill="#a8f0c0" fill-opacity=".85"/></g><text x="262" y="178" font-size="12" text-anchor="middle" fill="#fff">tu gráfico</text></svg>`,
 md:R`Un trabajo con datos propios se distingue de lejos. Con estas tres fuentes cubres casi todo lo que pide una carrera de economía.

| Fuente | Para qué | Cómo entrar |
|---|---|---|
| **FRED** | EE. UU. y series internacionales, unas 850 mil | Web, o ${'`'}fredapi${'`'} con clave gratuita |
| **Statistics Canada** | CPI, empleo, GDP de Canadá | Tablas web, o ${'`'}stats_can${'`'} |
| **Valet** (Bank of Canada) | Tipo de cambio, tasas, bonos | Una URL que devuelve CSV |

## Empieza por aquí

> [!pasos] Primera hora
> 1. En FRED abre una serie y cambia las unidades a variación anual. Casi todos los malentendidos vienen de mezclar nivel con crecimiento.
> 2. Pide a Valet el dólar: ${'`'}https://www.bankofcanada.ca/valet/observations/FXUSDCAD/csv?start_date=2024-12-12&end_date=2025-12-12${'`'}
> 3. Busca la tabla **18-10-0004-01**, la del CPI canadiense, y reproduce la inflación anual del último comunicado.

${'`'}${'`'}${'`'}python
import pandas as pd
# cpi: serie mensual con el índice
inflacion = 100 * cpi.pct_change(12)
${'`'}${'`'}${'`'}

Si tu número coincide con el de *The Daily*, ya sabes usar datos oficiales. *The Daily* es el boletín de Statistics Canada: dato, contexto y tablas en dos páginas.

## Errores caros

- Comparar una serie **desestacionalizada** con otra que no lo está.
- Sumar trimestres que ya vienen anualizados.
- Usar datos revisados como si se hubieran conocido ese día. En una estrategia eso se llama *look-ahead*: ver [[backtest-honesto]].
- Correlacionar dos series que solo comparten tendencia. Usa variaciones.

## Para quién no

Si buscas datos de empresas o precios de acciones, mira [[mapa-quant]]. Más fuentes de Canadá en [[datos-canada]] y la limpieza en [[pandas-mckinney]]. Para saber qué dato importa en cada anuncio usa [[leer-banco-central]], y para no confundir correlación con causa, [[sesgo-omitido]].`,
 fuentes:[
  ["What is FRED?","https://fredhelp.stlouisfed.org/fred/about/about-fred/what-is-fred/","Base de datos en línea con cientos de miles de series de muchas fuentes."],
  ["fredapi en GitHub","https://github.com/mortada/fredapi","Cliente de Python para FRED; pide una clave gratuita."],
  ["stats_can, documentación","https://stats-can.readthedocs.io/en/latest/index.html","Lee tablas y vectores de Statistics Canada como DataFrames."],
  ["Valet API: How-to guide, Bank of Canada","https://www.bankofcanada.ca/valet-api-how-to/","Guía oficial para encontrar series y pedirlas."],
  ["The Daily, CPI de marzo de 2026","https://www150.statcan.gc.ca/n1/daily-quotidien/260420/dq260420a-eng.htm","Ejemplo de comunicado que cita la tabla del CPI."]]
});
NOTAS.push({
 id:'teoria-juegos-yale',t:R`Teoría de juegos con Ben Polak`,tipo:'recurso',area:'economia',tags:["juegos","video","gratis"],
 r:R`El curso abierto de Yale, más un libro con ejercicios resueltos y un juego de 30 minutos para empezar.`,
 url:'https://oyc.yale.edu/economics/econ-159',precio:'Gratis',nivel:'Intermedio',
 mods:["e7","i4"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Matriz del dilema del prisionero con las mejores respuestas subrayadas; coinciden en traicionar y traicionar, pagos 1 y 1"><rect x="108" y="58" width="86" height="56" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><text x="136" y="94" font-size="20" text-anchor="middle" fill="#8ec5ff" font-weight="700">2</text><text x="167" y="94" font-size="20" text-anchor="middle" fill="#ffd08a" font-weight="700">2</text><rect x="200" y="58" width="86" height="56" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><text x="228" y="94" font-size="20" text-anchor="middle" fill="#8ec5ff" font-weight="700">0</text><text x="259" y="94" font-size="20" text-anchor="middle" fill="#ffd08a" font-weight="700">3</text><path d="M251 101h16" fill="none" stroke="#ffd08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><rect x="108" y="120" width="86" height="56" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><text x="136" y="156" font-size="20" text-anchor="middle" fill="#8ec5ff" font-weight="700">3</text><text x="167" y="156" font-size="20" text-anchor="middle" fill="#ffd08a" font-weight="700">0</text><path d="M128 163h16" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><g class="late"><rect x="200" y="120" width="86" height="56" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="228" y="156" font-size="20" text-anchor="middle" fill="#8ec5ff" font-weight="700">1</text><text x="259" y="156" font-size="20" text-anchor="middle" fill="#ffd08a" font-weight="700">1</text><path d="M220 163h16" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M251 163h16" fill="none" stroke="#ffd08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></g><text x="197" y="20" font-size="12" text-anchor="middle" fill="#ffd08a" font-weight="700">el otro</text><text x="151" y="46" font-size="12" text-anchor="middle" fill="#fff">coopera</text><text x="243" y="46" font-size="12" text-anchor="middle" fill="#fff">traiciona</text><text x="50" y="76" font-size="12" text-anchor="middle" fill="#8ec5ff" font-weight="700">tú</text><text x="72" y="98" font-size="12" text-anchor="middle" fill="#fff">cooperas</text><text x="72" y="154" font-size="12" text-anchor="middle" fill="#fff">traicionas</text><text x="243" y="192" font-size="12" text-anchor="middle" fill="#a8f0c0" font-weight="700">Nash</text></svg>`,
 md:R`Veinticuatro clases grabadas en 2007 que siguen siendo mi recomendación para entrar. Polak hace jugar a la clase, muestra los resultados y saca la teoría de ahí. En The Incidental Economist, quien lo siguió completo lo llama uno de los mejores cursos que ha tomado.

## El calentamiento

Juega **The Evolution of Trust**, de Nicky Case. Dura unos 30 minutos y enseña el dilema del prisionero repetido: por qué la confianza necesita trato repetido, ganancia mutua y pocos malentendidos.

## Cómo tomarlo

> [!pasos] Doce semanas, dos clases por semana
> 1. **Clases 1 a 5**: dominancia, mejor respuesta, Nash. La 4 trae los penales.
> 2. **Mixtas**: por qué conviene ser impredecible, y cuánto.
> 3. **Secuenciales**: inducción hacia atrás.
> 4. **Repetidos e información asimétrica**: cooperación y señales.

Pide haber visto micro introductoria. Las tareas están en la página. Pausa cada juego y decide tu jugada antes de que la diga.

## Para practicar en serio

*Game Theory*, de Giacomo Bonanno (UC Davis), es un PDF gratuito con 193 ejercicios resueltos en su tercera edición, de 2024. Es más seco que Polak; úsalo como cuaderno de problemas. Los videos *Game Theory 101* de William Spaniel son buen repuesto para un tema suelto.

## El dibujo de arriba

> [!pasos] Encontrar Nash en una matriz
> 1. Fija una columna y marca la mejor respuesta tuya (tu pago más alto). Repite con la otra.
> 2. Fija una fila y marca la mejor respuesta del otro. Repite.
> 3. Donde coinciden las dos marcas hay equilibrio. Aquí es 1, 1, aunque 2, 2 sea mejor para ambos.

## A dónde lleva

A oligopolio en micro intermedia, a precios en [[plataformas-dos-lados]], al diseño de incentivos en [[economia-virtual]] y a los juegos de mercado de [[figgie]] y [[hacer-mercado]]. El primer contacto con Nash está en la unidad 4 de [[core-econ]].`,
 fuentes:[
  ["ECON 159: Game Theory, Open Yale Courses","https://oyc.yale.edu/economics/econ-159","Curso de Ben Polak con 24 clases, tareas y exámenes."],
  ["Reseña en The Incidental Economist","https://theincidentaleconomist.com/wordpress/yales-econ-159-game-theory-made-fun/","Un economista que siguió el curso cuenta su experiencia."],
  ["Game Theory, Giacomo Bonanno","https://faculty.econ.ucdavis.edu/faculty/bonanno/GT_Book.html","PDF gratuito de la tercera edición, con ejercicios resueltos."],
  ["The Evolution of Trust, notas del autor","https://ncase.me/trust/notes/","Guía interactiva basada en el trabajo de Robert Axelrod."]]
});
NOTAS.push({
 id:'the-effect',t:R`The Effect: econometría que se entiende`,tipo:'recurso',area:'economia',tags:["econometria","causalidad","libro","gratis"],
 r:R`Libro web gratuito que enseña a responder preguntas de causa y efecto con datos, con código.`,
 url:'https://theeffectbook.net/',precio:'Gratis',nivel:'Intermedio',
 mods:["x0","x1","x4","x5"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Diagrama causal: la fama afecta a los anuncios y a los jugadores; controlar por fama cierra la puerta trasera"><path d="M150 64L82 122M170 64L238 122" fill="none" stroke="#ff9fb8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5"/><path d="M78 125L83 114L90 121Z M242 125L237 114L230 121Z" fill="#ff9fb8"/><g class="flota"><circle cx="160" cy="48" r="31" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.7"/><text x="160" y="52" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">fama</text></g><circle cx="62" cy="144" r="34" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.7"/><text x="62" y="148" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">anuncios</text><circle cx="258" cy="144" r="34" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.7"/><text x="258" y="148" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">jugadores</text><path d="M100 146L218 146M211.9 142.6L218 146L211.9 149.4" fill="none" stroke="#a8f0c0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><text x="160" y="138" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">¿causa?</text><g transform="rotate(-41 112 96)"><rect x="108" y="82" width="8" height="28" rx="3" fill="#fff"/></g><text x="56" y="82" font-size="12" text-anchor="middle" fill="#ff9fb8">puerta trasera</text><text x="56" y="98" font-size="12" text-anchor="middle" fill="#fff">cerrada</text><text x="160" y="170" font-size="12" text-anchor="middle" fill="#fff" fill-opacity=".85">lo que quieres medir</text></svg>`,
 md:R`Nick Huntington-Klein lo escribió para quien se pierde en los manuales. La primera mitad va de conceptos y deja la estimación para después: enseña a preguntarse **de dónde sale la variación de los datos** usando diagramas causales. La segunda pasa a los métodos, con código en R, Stata y Python. La versión web es gratis con permiso de la editorial, y hay más de 70 videos.

## Cómo leerlo

> [!pasos] Ocho semanas, dos capítulos cada una
> 1. **Caps. 1 a 5**: preguntas, variables, relaciones, identificación.
> 2. **Caps. 6 a 9**: diagramas y puertas traseras. No los saltes: son el libro.
> 3. **Cap. 13**: regresión, junto con [[sesgo-omitido]] y tu curso.
> 4. **Caps. 16 a 18**: efectos fijos, estudios de eventos, diferencias en diferencias.
> 5. **Instrumentos y regresión discontinua** al final.

Por cada método, busca un artículo que lo use y dibuja su diagrama.

## Con qué se combina

- **Mastering Econometrics** en [[mru-economia]], para ver las ideas en video.
- **Ben Lambert** en YouTube, unas 18 horas de curso universitario: tu ayuda para demostraciones (Gauss-Markov, sesgo, varianza) que The Effect trata por encima.
- **Using Python for Introductory Econometrics**, de Heiss y Brunner (impreso de pago; busca la versión en línea): sigue a Wooldridge capítulo a capítulo con código.
- **Causal Inference: The Mixtape**, de Scott Cunningham, y **Causal Inference for the Brave and True**, de Matheus Facure en Python: gratis y un escalón más exigentes. Elige uno.

## Por qué este enfoque

Angrist y Pischke publicaron en 2017 un ensayo donde critican que las aulas sigan con supuestos abstractos mientras la investigación ya gira alrededor de preguntas causales. El examen, eso sí, suele pedir también lo abstracto: errores estándar, tests, demostraciones. Estudia las dos cosas.

## Para quién no

Si aún no dominas un intervalo de confianza, pasa antes por [[think-stats]] o [[stat-110]]. En tech este conocimiento se llama *A/B testing* y pricing: ver [[plataformas-dos-lados]].`,
 fuentes:[
  ["The Effect, edición web","https://theeffectbook.net/","Versión gratuita que la editorial permitió mantener, con código en varios lenguajes."],
  ["Videos from The Effect","https://nickchk.com/theeffectvideos.html","Más de 70 videos gratuitos que acompañan cada capítulo."],
  ["Undergraduate Econometrics Instruction: Through Our Classes, Darkly","https://econpapers.repec.org/RePEc:aea:jecper:v:31:y:2017:i:2:p:125-44","Pide enseñar econometría a partir de preguntas y diseños causales."],
  ["A Full Course in Econometrics, Ben Lambert (Class Central)","https://classcentral.com/course/youtube-a-full-course-in-econometrics-undergraduate-level-part-1-53324","Ficha del curso en video."],
  ["Causal Inference: The Mixtape","https://mixtape.scunning.com/","Edición web gratuita del libro de Scott Cunningham."],
  ["Causal Inference for the Brave and True","https://www.github.com/matheusfacure/python-causality-handbook","Manual abierto de inferencia causal en Python."]]
});
NOTAS.push({
 id:'sesgo-omitido',t:R`Sesgo por variable omitida`,tipo:'concepto',area:'economia',tags:["econometria","causalidad","regresion"],
 r:R`La razón por la que una regresión correcta puede contar una historia falsa, y la cuenta para saber hacia dónde engaña.`,
 mods:["x0","x1"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dentro de cada grupo la pendiente es suave; al juntar los grupos sin distinguir la fama, la pendiente parece mucho mayor"><path d="M40 20L40 166L304 166" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><ellipse cx="110" cy="122.80000000000001" rx="58" ry="24" fill="url(#g-azul)" fill-opacity=".5" stroke="#fff" stroke-opacity=".4"/><ellipse cx="223.4" cy="51.7" rx="60" ry="24" fill="url(#g-ambar)" fill-opacity=".5" stroke="#fff" stroke-opacity=".4"/><path d="M56.8 146.8L280.8 26.8" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><path d="M62.4 131.9L160.4 115.1" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M174.4 60.8L275.2 42.4" fill="none" stroke="#ffd08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><circle cx="68" cy="128.2" r="4" fill="#fff"/><circle cx="90.4" cy="131.8" r="4" fill="#fff"/><circle cx="112.8" cy="119.2" r="4" fill="#fff"/><circle cx="132.4" cy="124.6" r="4" fill="#fff"/><circle cx="152" cy="113.8" r="4" fill="#fff"/><circle cx="180" cy="58" r="4" fill="#fff"/><circle cx="202.4" cy="59.8" r="4" fill="#fff"/><circle cx="222" cy="47.2" r="4" fill="#fff"/><circle cx="244.4" cy="52.6" r="4" fill="#fff"/><circle cx="266.8" cy="41.8" r="4" fill="#fff"/><text x="238" y="140" font-size="12" text-anchor="middle" fill="#8ec5ff">juegos poco conocidos</text><text x="118" y="44" font-size="12" text-anchor="middle" fill="#ffd08a">juegos famosos</text><text x="104" y="84" font-size="12" text-anchor="middle" fill="#ff9fb8">línea engañosa</text><text x="172" y="186" font-size="12" text-anchor="middle" fill="#fff">gasto en anuncios</text><g transform="translate(28 94) rotate(-90)"><text x="0" y="0" font-size="12" text-anchor="middle" fill="#fff">jugadores</text></g></svg>`,
 md:R`Si solo te llevas una idea de econometría, que sea esta. Comparas juegos: los que gastan más en anuncios tienen más jugadores. ¿Funcionan los anuncios? Quizá los estudios famosos gastan más **y además** atraen jugadores por su fama. La fama quedó fuera, y su efecto se lo apuntó la publicidad.

## La cuenta

Si el modelo bueno es \(y=\beta_0+\beta_1x+\beta_2z+u\) y te olvidas de \(z\), lo que estimas tiende a

\(\beta_1+\beta_2\,\delta\)

donde \(\delta\) es la pendiente de \(z\) sobre \(x\). El sesgo tiene dos piezas: cuánto influye lo omitido en \(y\), y cuánto se mueve junto con \(x\). Si una de las dos es cero, no hay sesgo.

| | \(z\) y \(x\) suben juntas | van al revés |
|---|---|---|
| **\(z\) aumenta \(y\)** | exageras hacia arriba | sesgo hacia abajo |
| **\(z\) reduce \(y\)** | sesgo hacia abajo | exageras hacia arriba |

## Míralo tú

${'`'}${'`'}${'`'}python
import numpy as np
g = np.random.default_rng(0); n = 100_000
z = g.normal(size=n); x = z + g.normal(size=n)
y = 1*x + 2*z + g.normal(size=n)
print(np.polyfit(x, y, 1)[0])      # cerca de 2
X = np.c_[np.ones(n), x, z]
print(np.linalg.lstsq(X, y, rcond=None)[0][1])  # cerca de 1
${'`'}${'`'}${'`'}

El efecto verdadero es 1. Sin \(z\), la regresión dice 2, con miles de datos y un valor p minúsculo. **Más datos no lo arreglan.**

> [!tip] En un examen
> Tres frases: nombra la variable omitida, di el signo de sus dos relaciones, concluye la dirección del sesgo.

## Qué hacer

Controlar por \(z\) si la mides. Si no la mides, buscar un experimento o un diseño como los de [[the-effect]]. Nunca controles por algo que \(x\) provoca: eso abre otro sesgo. El dibujo de arriba, llevado al extremo, es la paradoja de [[simpson]]; la geometría de la regresión está en [[proyeccion-regresion]].`,
 fuentes:[
  ["Selection Bias, Mastering Econometrics (MRU)","https://mru.org/courses/mastering-econometrics/selection-bias","Presenta el sesgo de selección como el problema central de comparar grupos."],
  ["The Effect, capítulo 7: Drawing Causal Diagrams","https://theeffectbook.net/ch-DrawingCausalDiagrams.html","Enseña a representar las variables que explican una relación."]]
});
NOTAS.push({
 id:'plataformas-dos-lados',t:R`Plataformas: cobrar a un lado, regalar al otro`,tipo:'concepto',area:'economia',tags:["tech","precios","mercados"],
 r:R`El modelo que explica tiendas de apps, consolas, marketplaces y por qué los jugadores entran gratis.`,
 mods:["e6","e7","i4"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Una plataforma une a jugadores que entran gratis y creadores que pagan comisión; más de un lado atrae más del otro"><rect x="14" y="52" width="82" height="84" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><circle cx="36" cy="73" r="6" fill="#dbeaff"/><path d="M26 93a10 12 0 0 1 20 0Z" fill="#dbeaff"/><circle cx="74" cy="73" r="6" fill="#dbeaff"/><path d="M64 93a10 12 0 0 1 20 0Z" fill="#dbeaff"/><circle cx="55" cy="73" r="6" fill="#dbeaff"/><path d="M45 93a10 12 0 0 1 20 0Z" fill="#dbeaff"/><circle cx="45" cy="107" r="6" fill="#dbeaff"/><path d="M35 127a10 12 0 0 1 20 0Z" fill="#dbeaff"/><circle cx="65" cy="107" r="6" fill="#dbeaff"/><path d="M55 127a10 12 0 0 1 20 0Z" fill="#dbeaff"/><rect x="224" y="52" width="82" height="84" rx="16" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><rect x="238" y="66" width="24" height="24" rx="6" fill="#fff" fill-opacity=".8"/><path d="M246 72l10 6l-10 6Z" fill="#c26a10"/><rect x="268" y="66" width="24" height="24" rx="6" fill="#fff" fill-opacity=".8"/><path d="M276 72l10 6l-10 6Z" fill="#c26a10"/><rect x="238" y="96" width="24" height="24" rx="6" fill="#fff" fill-opacity=".8"/><path d="M246 102l10 6l-10 6Z" fill="#c26a10"/><rect x="268" y="96" width="24" height="24" rx="6" fill="#fff" fill-opacity=".8"/><path d="M276 102l10 6l-10 6Z" fill="#c26a10"/><g class="late"><rect x="122" y="66" width="76" height="56" rx="16" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/></g><text x="160" y="99" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">plataforma</text><path d="M98 94L120 94M113.9 90.6L120 94L113.9 97.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M222 94L200 94M206.1 97.4L200 94L206.1 90.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="55" y="40" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">jugadores</text><text x="265" y="40" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">creadores</text><text x="55" y="154" font-size="12" text-anchor="middle" fill="#fff">pagan 0</text><text x="265" y="154" font-size="12" text-anchor="middle" fill="#fff">pagan comisión</text><path d="M70 164C110 194 210 194 250 164" fill="none" stroke="#a8f0c0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /><path d="M241 164L251 163L249 173" fill="none" stroke="#a8f0c0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /><path d="M246 24C210 2 110 2 74 24" fill="none" stroke="#a8f0c0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /><path d="M84 24L73 25L76 15" fill="none" stroke="#a8f0c0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /><text x="160" y="176" font-size="12" text-anchor="middle" fill="#a8f0c0">más atrae a más</text></svg>`,
 md:R`En un mercado normal hay un precio. En una plataforma hay dos: el que paga cada lado. Jean-Charles Rochet y Jean Tirole lo formalizaron así: un mercado es de **dos lados** (two-sided market) si repartir el mismo precio total de otra manera cambia cuánta gente participa.

## La lógica

Los jugadores van donde hay juegos; los creadores, donde hay jugadores. Eso es un **efecto de red cruzado**. Si bajar la entrada para jugadores atrae a muchos creadores, conviene cobrarles poco, incluso menos de lo que cuestan, y recuperar por el otro lado. El caso clásico son las consolas: se gana con regalías de los estudios y el jugador es el lado subsidiado.

> [!pasos] Tres preguntas ante cualquier plataforma
> 1. ¿Qué lado es más sensible al precio? A ese se le cobra menos.
> 2. ¿Qué lado atrae más al otro? Ese también recibe trato especial.
> 3. ¿Puede la gente usar varias a la vez (*multi-homing*)? Si es fácil, el poder de la plataforma baja.

Aplícalas a una tienda de apps, a una app de comida y a Roblox ([[roblox-descubrimiento]]). Escribe media página de cada una con el método de [[escribir-economia]].

> [!ojo] El error de examen
> Ver un precio de cero y llamarlo "precio predatorio", o ver un margen alto y llamarlo "monopolio", sin mirar el otro lado.

## Qué leer

- El artículo de Rochet y Tirole: la introducción y los ejemplos bastan; las cuentas son de nivel avanzado.
- *Information Rules*, de Shapiro y Varian (de pago, busca en la biblioteca). Un curso del MIT sobre economía de la información lo usa como lectura.
- **Aggregation Theory**, de Ben Thompson en Stratechery: visión de analista, clara y discutible.

## Por qué te sirve

En tech contratan economistas para esto. Un reportaje de CNN de 2019 cuenta que los de Amazon participan en decisiones de precios y que buena parte de su trabajo es inferencia causal: el terreno de [[the-effect]]. Las ofertas que vi pedían posgrado o experiencia. La estrategia entre rivales viene de [[teoria-juegos-yale]] y el lado del creador se cuenta en [[economia-virtual]] y [[mapa-dinero]].`,
 fuentes:[
  ["Platform Competition in Two-Sided Markets, Rochet y Tirole","https://publications.ut-capitole.fr/id/eprint/1019/1/platform.pdf","Modelo original, con consolas y sistemas de pago como ejemplos."],
  ["Two-Sided Markets: A Progress Report","https://publications.ut-capitole.fr/1207/1/2sided_markets.pdf","Define mercado de dos lados según el reparto del precio."],
  ["15.567 The Economics of Information, lecturas (MIT)","https://ocw.mit.edu/courses/15-567-the-economics-of-information-strategy-structure-and-pricing-fall-2010/pages/readings","Incluye Information Rules y artículos sobre efectos de red."],
  ["Aggregation Theory, Stratechery","https://stratechery.com/2015/aggregation-theory/","Marco de Ben Thompson sobre intermediarios de internet."],
  ["CNN sobre los economistas de Amazon (2019)","https://www.cnn.com/2019/03/13/tech/amazon-economists","Describe su papel en precios y su uso de inferencia causal."]]
});
NOTAS.push({
 id:'economia-virtual',t:R`La economía dentro de un juego`,tipo:'concepto',area:'economia',tags:["videojuegos","dinero","inflacion","roblox"],
 r:R`Monedas que entran, monedas que salen: macro que puedes programar y medir el mismo día.`,
 mods:["e1","a4","e8"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Una bañera de monedas: entran 120 por jugador, salen 90 y el nivel sube 30 cada día"><path d="M46 30H92V44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><rect x="60" y="16" width="20" height="8" rx="4" fill="#fff" fill-opacity=".7"/><circle cx="92" cy="60" r="5" fill="#ffd08a" stroke="#fff" stroke-opacity=".8"/><circle cx="92" cy="74" r="5" fill="#ffd08a" stroke="#fff" stroke-opacity=".8"/><circle cx="92" cy="88" r="5" fill="#ffd08a" stroke="#fff" stroke-opacity=".8"/><path d="M56 72H226V128Q226 160 194 160H88Q56 160 56 128Z" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M60 104Q80 98 100 104T141 104T182 104T222 104V128Q222 156 194 156H88Q60 156 60 128Z" fill="url(#g-ambar)"/><path d="M60 122H222" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4" stroke-opacity=".6"/><g class="flota"><circle cx="112" cy="136" r="7" fill="#ffd08a" fill-opacity=".8" stroke="#fff" stroke-opacity=".9"/><circle cx="142" cy="142" r="7" fill="#ffd08a" fill-opacity=".8" stroke="#fff" stroke-opacity=".9"/><circle cx="170" cy="132" r="7" fill="#ffd08a" fill-opacity=".8" stroke="#fff" stroke-opacity=".9"/><circle cx="198" cy="140" r="7" fill="#ffd08a" fill-opacity=".8" stroke="#fff" stroke-opacity=".9"/></g><path d="M204 160V178H232" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><circle cx="244" cy="178" r="5" fill="#ffd08a" stroke="#fff" stroke-opacity=".8"/><circle cx="258" cy="178" r="5" fill="#ffd08a" stroke="#fff" stroke-opacity=".8"/><text x="104" y="36" font-size="12" text-anchor="start" fill="#fff" font-weight="700">recompensas +120</text><text x="278" y="160" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">gastos −90</text><path d="M240 124L240 102M236.6 108.1L240 102L243.4 108.1" fill="none" stroke="#a8f0c0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><text x="250" y="108" font-size="12" text-anchor="start" fill="#a8f0c0" font-weight="700">+30 al día</text><text x="250" y="126" font-size="12" text-anchor="start" fill="#fff" fill-opacity=".8">ayer</text></svg>`,
 md:R`Tu juego tiene un banco central: tú. Cada recompensa imprime dinero (un **faucet**, grifo) y cada compra al sistema lo destruye (un **sink**, desagüe). Si entra más de lo que sale, los jugadores acumulan, y en un mercado entre jugadores los precios suben.

## La cuenta mínima

Si cada jugador activo gana 120 monedas al día y gasta 90 en sinks, quedan 30. Con 1,000 activos son 30,000 diarias, **900,000 en un mes**. La ecuación cuantitativa \(MV=PY\) dice lo que sigue: con \(V\) y \(Y\) quietos, si \(M\) crece 10%, \(P\) también.

> [!pasos] Experimento de una tarde
> 1. Lista tus faucets y sinks con monedas por hora.
> 2. Registra cada día cuánto se creó, cuánto se destruyó y el saldo mediano.
> 3. Predice el saldo de la semana y compara.
> 4. Mueve **un** sink y mide. Si puedes, a la mitad de los servidores: ya tienes un experimento como los de [[the-effect]].

> [!ojo] Vender al jugador no siempre es un sink
> Si un jugador le vende una espada a otro, la moneda cambia de manos y sigue ahí. Solo la comisión desaparece.

## Economistas de verdad en juegos

- **EVE Online** contrató en 2007 a Eyjólfur Guðmundsson, que publicaba informes trimestrales. NPR contó en 2009 un escándalo bancario dentro del juego.
- **Valve** fichó en 2012 a Yanis Varoufakis, que escribió sobre arbitraje en Team Fortress 2.
- Tyler Cowen se declaró escéptico: aprender del mundo real con juegos tiene límites. Los jugadores se van cuando quieren.

## La otra economía

La de los creadores. Según Roblox, más de 42,000 participan en DevEx, y el **mediano** recibió cerca de 1,500 dólares en los doce meses hasta junio de 2026. TechSpot calcula 65.7 millones de promedio para los diez primeros. Ejemplo perfecto de por qué se pide la mediana. Roblox anunció que su Wallet reemplazará a DevEx, hacia mediados de 2027 en Estados Unidos y después en otros países. Los detalles del pago: [[roblox-devex]]; el diseño de precios y sinks: [[roblox-economia]]. Quién paga a quién: [[plataformas-dos-lados]]. El banco central de verdad: [[leer-banco-central]].`,
 fuentes:[
  ["The F-Words of MMOs: Faucets (Game Developer)","https://gamedeveloper.com/design/the-f-words-of-mmos-faucets","Explica cómo las fuentes de dinero de un MMO generan inflación."],
  ["Virtual currency: sources and sinks (Android Developers)","https://android-developers.googleblog.com/2015/10/virtual-currency-sources-and-sinks.html?hl=es_VE","Muestra cómo comparar moneda ganada y gastada."],
  ["EVE Online's Got a Real Economist (NPR, 2009)","https://www.npr.org/sections/money/2009/08/eve_onlines_got_a_real_economi.html","Cuenta el caso del banco dentro del juego."],
  ["What Can Virtual-World Economists Tell Us about Real-World Economies? (Scientific American)","https://www.scientificamerican.com/article/virtual-world-economists-on-real-economies/","Recoge los casos de EVE y Valve y las dudas de otros economistas."],
  ["The Global Impact of Creation on Roblox (2026)","https://about.roblox.com/newsroom/2026/09/global-impact-of-creation-on-roblox","Más de 42,000 creadores en DevEx y mediana cercana a 1,500 dólares."],
  ["Roblox Wallet (documentación)","https://create.roblox.com/docs/production/monetization/wallet","Transición de DevEx a Wallet por países."],
  ["TechSpot sobre pagos a creadores de Roblox","https://www.techspot.com/news/113855-roblox-top-creators-making-65-million-year-while.html","Promedio de los diez creadores con más ingresos."]]
});
NOTAS.push({
 id:'escribir-economia',t:R`Escribir economía sin relleno`,tipo:'metodo',area:'economia',tags:["escritura","ensayos","tecnica"],
 r:R`Cuatro piezas por párrafo y dos guías gratuitas para que tus ensayos ganen puntos.`,
 mods:["e8","a5","x2"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Un párrafo se arma con cuatro capas: afirmación, mecanismo, evidencia y límite"><rect x="22" y="16" width="236" height="40" rx="13" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".7"/><path d="M36 21H244" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><circle cx="43" cy="37" r="10" fill="#fff" fill-opacity=".9"/><text x="43" y="41.3" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">1</text><text x="62" y="41" font-size="13" text-anchor="start" fill="#fff" font-weight="700">Afirmación</text><text x="248" y="41" font-size="12" text-anchor="end" fill="#fff">una idea discutible</text><rect x="35" y="59" width="236" height="40" rx="13" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><path d="M49 64H257" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><circle cx="56" cy="80" r="10" fill="#fff" fill-opacity=".9"/><text x="56" y="84.3" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">2</text><text x="75" y="84" font-size="13" text-anchor="start" fill="#fff" font-weight="700">Mecanismo</text><text x="261" y="84" font-size="12" text-anchor="end" fill="#fff">paso a paso</text><rect x="48" y="102" width="236" height="40" rx="13" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/><path d="M62 107H270" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><circle cx="69" cy="123" r="10" fill="#fff" fill-opacity=".9"/><text x="69" y="127.3" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">3</text><text x="88" y="127" font-size="13" text-anchor="start" fill="#fff" font-weight="700">Evidencia</text><text x="274" y="127" font-size="12" text-anchor="end" fill="#fff">número y fuente</text><g class="flota"><rect x="61" y="145" width="236" height="40" rx="13" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><path d="M75 150H283" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><circle cx="82" cy="166" r="10" fill="#fff" fill-opacity=".9"/><text x="82" y="170.3" font-size="12" text-anchor="middle" fill="#1b2550" font-weight="800">4</text><text x="101" y="170" font-size="13" text-anchor="start" fill="#fff" font-weight="700">Límite</text><text x="287" y="170" font-size="12" text-anchor="end" fill="#fff">cuándo falla</text></g></svg>`,
 md:R`Quien corrige lee decenas de textos parecidos. Gana el que deja ver el argumento en la primera frase.

## Un párrafo, cuatro piezas

> [!pasos] Afirma, explica, prueba, limita
> 1. **Afirmación.** Una frase que alguien podría discutir.
> 2. **Mecanismo.** La cadena paso a paso, con el gráfico al lado.
> 3. **Evidencia.** Un número con fuente, un caso, un estudio.
> 4. **Límite.** Cuándo dejaría de ser cierto.

Un ejemplo sobre alquileres:

> Un tope de alquiler por debajo del equilibrio reduce la cantidad de vivienda ofrecida. Con menos ingreso por unidad, algunos dueños venden o convierten. *(Aquí va tu dato.)* El efecto es menor a corto plazo, cuando la oferta casi no puede moverse.

La última frase es la que demuestra que entiendes elasticidad.

## Qué guía usar

- **McCloskey, "Economical Writing"**: el artículo original de 1985 está en la página de un profesor de SFU. Es corto, mordaz y sirve para corregir estilo. Léelo primero.
- **Guía de Duke**, de Paul Dudenhefer: pensada para estudiantes de carrera. Úsala como consulta cuando tengas un trabajo largo.
- **Guía de Harvard**, *Writing Economics*: buena para pasar de tema a pregunta de investigación.

## Lista antes de entregar

- [ ] La primera frase responde la pregunta.
- [ ] Cada gráfico tiene ejes, título y una frase en el texto que lo usa.
- [ ] Un coeficiente se interpreta con unidades: "un año más de estudio se asocia con...".
- [ ] "Se asocia" y "causa" están donde toca, según [[sesgo-omitido]].
- [ ] Quité una de cada diez palabras.

> [!tip] Truco de diez minutos
> Lee en voz alta solo la primera frase de cada párrafo. Si juntas cuentan el argumento, está listo.

Los dibujos, con [[dibujar-economia]]; los números, de [[datos-economicos]]; la técnica general de estudio, en [[mapa-aprender]]. Si un ensayo te queda bien, publícalo: [[escribir-en-publico]].`,
 fuentes:[
  ["Economical Writing, McCloskey (PDF en sfu.ca)","https://www.sfu.ca/~allen/McCloskeyEW.pdf","Artículo de 1985 en Economic Inquiry con reglas de estilo."],
  ["A Guide to Writing in Economics, Paul Dudenhefer (Duke)","https://minerva.union.edu:443/motahare/Thesis/Guide_Writing_Economics%20Dudenhefer.pdf","Copia en Union College de la guía del tutor de escritura de economía de Duke."],
  ["Writing Economics, guía de Harvard","https://sites.asit.columbia.edu/wp-content/uploads/sites/18/2018/03/writingec_f2014_0.pdf","Guía de Neugeboren y Jacobson para estudiantes de Harvard."]]
});
NOTAS.push({
 id:'radar-economico',t:R`Radar: qué leer y escuchar`,tipo:'recurso',area:'economia',tags:["podcast","newsletter","noticias"],
 r:R`Una dieta corta de podcasts, blogs y un libro para ver economía en todas partes.`,
 url:'https://www.npr.org/podcasts/510325/the-indicator-from-planet-money',precio:'Gratis',nivel:'Desde cero',
 mods:["e0","a1","a6"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Radar de tres anillos: una dosis corta diaria al centro, conversaciones semanales y datos oficiales cada mes"><circle cx="118" cy="100" r="84" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><circle cx="118" cy="100" r="56" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><circle cx="118" cy="100" r="28" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><path d="M118 100L148.4 21.7A84 84 0 0 1 191.7 59.7Z" fill="#fff" fill-opacity=".22"/><circle cx="107.7" cy="109.5" r="5" fill="#fff"/><circle cx="82" cy="78.3" r="5" fill="#ffd08a"/><circle cx="137.1" cy="137.4" r="5" fill="#ffd08a"/><g class="late"><circle cx="164.2" cy="47.4" r="5" fill="#a8f0c0"/></g><circle cx="61.9" cy="141.9" r="5" fill="#a8f0c0"/><circle cx="222" cy="58" r="5" fill="#fff"/><text x="234" y="62" font-size="12" text-anchor="start" fill="#fff">10 min al día</text><circle cx="222" cy="100" r="5" fill="#ffd08a"/><text x="234" y="104" font-size="12" text-anchor="start" fill="#fff">1 a la semana</text><circle cx="222" cy="142" r="5" fill="#a8f0c0"/><text x="234" y="146" font-size="12" text-anchor="start" fill="#fff">dato al mes</text></svg>`,
 md:R`Escuchar economía no te aprueba un examen. Sirve para otra cosa: que reconozcas los modelos en la calle y tengas ejemplos frescos al escribir. Por eso el límite es estricto.

## La dieta

| Cada cuánto | Qué | Por qué |
|---|---|---|
| Entre semana | **The Indicator** (NPR) | Unos 10 minutos, una idea |
| Semanal | **EconTalk**, de Russ Roberts | Conversación larga; elige por invitado |
| Semanal | **Economic Forces** | Teoría de precios aplicada, de dos profesores |
| Mensual | *The Daily* y el Bank of Canada | El dato antes que la opinión |
| Una vez | *The Undercover Economist*, Tim Harford | Intuición con ejemplos cotidianos |

Si vas a empezar de cero, la temporada **Microeconomics** de *Planet Money Summer School* es un curso en audio. Para macro con datos, *Apricitas Economics*, de Joseph Politano, que está entre las recomendaciones de *Noahpinion*.

## Cómo se convierte en estudio

> [!pasos] La regla del dibujo
> 1. Escucha un episodio.
> 2. Pregunta: ¿qué curva se movió, o qué incentivo cambió?
> 3. Dibújalo con [[dibujar-economia]] en dos minutos.
> 4. Guarda el ejemplo en una nota de una línea. En parciales vale oro: es material para [[sistemas-de-notas]] y para [[escribir-en-publico]].

## Ten presente el sesgo

EconTalk y Economic Forces nacen en ambientes favorables al mercado. Combina con *Stay-At-Home Macro*, de Claudia Sahm, o el Substack de Paul Krugman, y fíjate en **qué supuesto** cambia entre los dos. Ese ejercicio enseña más que cualquiera de ellos solo.

> [!ojo] Lo que dejaría fuera
> Predicciones de la bolsa, canales de "colapso inminente" y listas de 100 blogs. Con tres fuentes fijas basta.

Los datos para comprobar lo que oyes: [[datos-economicos]]. Los anuncios de tasas: [[leer-banco-central]]. El libro de fondo sigue siendo [[core-econ]].`,
 fuentes:[
  ["The Indicator from Planet Money, NPR","https://www.npr.org/podcasts/510325/the-indicator-from-planet-money","Programa corto sobre lo que pasa en la economía."],
  ["EconTalk FAQ","https://www.econlib.org/guides/econtalk-faq/","Todos los episodios son gratuitos y hay archivo completo."],
  ["Economic Forces (podcast y newsletter)","https://podcasts.apple.com/us/podcast/economic-forces/id1584165491","Brian Albrecht y Josh Hendrickson sobre teoría de precios."],
  ["Planet Money Summer School: Microeconomics","https://events.npr.org/series/1190058995/planet-money-summer-school-microeconomics","Temporada de lecciones de micro en audio."],
  ["Recomendaciones de Noahpinion","https://www.noahpinion.blog/recommendations","Lista a Paul Krugman, Apricitas Economics y The Overshoot, entre otros."],
  ["Reseña de The Undercover Economist (MoneyWeek)","https://moneyweek.com/11082/moneyweek-book-review-the-undercover-economist","La recomienda a quien quiere entender cómo funciona lo cotidiano."]]
});
NOTAS.push({
 id:'comunidad-economia',t:R`Dónde preguntar y con quién competir`,tipo:'comunidad',area:'economia',tags:["discord","foros","competencia"],
 r:R`Un Discord con ayuda académica, cómo preguntar para que contesten y el Governor's Challenge.`,
 url:'https://economicsdiscord.github.io/',precio:'Gratis',nivel:'Desde cero',
 mods:["a4","i0","x0"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Una buena pregunta lleva enunciado, intento, punto exacto de la duda y tipo de ayuda; así llega una respuesta útil"><text x="93" y="22" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">tu pregunta</text><rect x="18" y="32" width="150" height="30" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="30" y="51.5" font-size="12" text-anchor="start" fill="#fff">enunciado completo</text><rect x="18" y="68" width="150" height="30" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="30" y="87.5" font-size="12" text-anchor="start" fill="#fff">lo que intentaste</text><g class="late"><rect x="18" y="104" width="150" height="30" rx="10" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="30" y="123.5" font-size="12" text-anchor="start" fill="#fff">dónde te pierdes</text></g><rect x="18" y="140" width="150" height="30" rx="10" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="30" y="159.5" font-size="12" text-anchor="start" fill="#fff">pista o revisión</text><path d="M174 101H198" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><path d="M191 95L199 101L191 107" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><g class="flota"><path d="M218 58H290Q304 58 304 72V116Q304 130 290 130H246L228 148V130H218Q204 130 204 116V72Q204 58 218 58Z" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/><path d="M220 80H288M220 95H278M220 110H262" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".8"/></g><text x="254" y="46" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">respuesta útil</text></svg>`,
 md:R`Estudiar economía a solas falla en un punto: nadie te dice que tu razonamiento tiene un hueco. Aquí van los sitios donde sí.

## Economics Discord

Su página lo presenta como apoyo académico en micro y macro introductorias e intermedias, matemáticas, estadística y econometría. Las preguntas van en ${'`'}#econ_help${'`'} o en el canal del tema, y piden que **preguntes directo**, sin pedir permiso. El enlace de entrada está en su web. No pude leer los chats, así que juzga el ambiente una semana antes de confiar en las respuestas.

## La pregunta que sí contestan

> [!pasos] Cuatro líneas
> 1. El enunciado completo, copiado.
> 2. Lo que intentaste, con la cuenta o una foto del dibujo.
> 3. El paso exacto donde te pierdes.
> 4. Qué tipo de ayuda quieres: pista o revisión.

Al armarla, muchas veces encuentras el error solo. Y no subas problemas de una tarea calificada: revisa antes las reglas de tu curso.

## Governor's Challenge

Competencia del **Bank of Canada**: un equipo universitario hace de asesor del consejo que fija la tasa y presenta su recomendación. En la edición 2026-27 participaron más de 120 estudiantes de 31 universidades canadienses; la ronda inicial fue en noviembre y la final es el 5 de febrero de 2027. UBC ganó la edición anterior.

Es lo mejor que conozco para juntar macro, datos y presentar en público. Prepararte es fácil: haz el ejercicio de [[leer-banco-central]] con dos amigos durante un trimestre y practica gráficos con [[datos-economicos]]. Pregunta en el departamento quién arma el equipo; más cosas del campus en [[mapa-sfu]].

> [!tip] El grupo más útil es de tres
> Una hora por semana: cada quien explica un problema en la pizarra y los otros dos lo atacan. Reglas en [[mapa-aprender]].`,
 fuentes:[
  ["Economics Discord","https://economicsdiscord.github.io/","Describe el apoyo académico que ofrece el servidor."],
  ["Economics Discord, preguntas frecuentes","https://economicsdiscord.github.io/faq.html","Pide publicar la pregunta directamente, en econ_help o en el canal del tema."],
  ["Finalistas del duodécimo Governor's Challenge","https://www.bankofcanada.ca/2026/12/bank-canada-announces-finalists-twelfth-annual-governors-challenge/","Más de 120 estudiantes de 31 universidades; final el 5 de febrero de 2027."],
  ["UBC, campeona del Governor's Challenge","https://www.bankofcanada.ca/2026/02/university-of-british-columbia-crowned-national-champion-of-the-governors-challenge/","Resultado de la edición anterior."]]
});
NOTAS.push({
 id:'plan-economia',t:R`Plan de 12 semanas`,tipo:'plan',area:'economia',tags:["plan","rutina","micro","econometria"],
 r:R`Cinco horas por semana para llegar a tus cursos con la micro dibujada, la macro leída y un proyecto con datos.`,
 mods:["e0","e1","a3","x1"],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Doce semanas: micro de la 1 a la 4, macro de la 5 a la 7, juegos 8 y 9, datos de la 10 a la 12"><text x="32" y="26" font-size="12" text-anchor="middle" fill="#fff">1</text><text x="102.2" y="26" font-size="12" text-anchor="middle" fill="#fff">4</text><text x="172.4" y="26" font-size="12" text-anchor="middle" fill="#fff">7</text><text x="242.6" y="26" font-size="12" text-anchor="middle" fill="#fff">10</text><text x="289.4" y="26" font-size="12" text-anchor="middle" fill="#fff">12</text><path d="M114.1 34V74" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5" stroke-opacity=".5"/><path d="M184.3 34V106" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5" stroke-opacity=".5"/><path d="M231.1 34V138" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5" stroke-opacity=".5"/><path d="M22 34H300" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".6"/><rect x="22" y="42" width="90.6" height="28" rx="9" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="67.3" y="60.5" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">micro</text><rect x="115.6" y="74" width="67.2" height="28" rx="9" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="149.2" y="92.5" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">macro</text><rect x="185.8" y="106" width="43.8" height="28" rx="9" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="207.7" y="124.5" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">juegos</text><rect x="232.6" y="138" width="67.2" height="28" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="266.2" y="156.5" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">datos</text><g class="late"><circle cx="289.4" cy="185" r="7" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.7"/></g><text x="273.4" y="189" font-size="12" text-anchor="end" fill="#fff">proyecto de dos páginas</text><text x="22" y="156" font-size="12" text-anchor="start" fill="#fff" fill-opacity=".85">5 horas por semana</text></svg>`,
 md:R`Cinco horas semanales: dos de libro, dos de problemas, una de proyecto. Si una semana se cae, recorta el libro y conserva los problemas.

## Semanas 1 a 4: micro

- [ ] **1.** [[core-econ]] unidad 3. Diez dibujos de restricción y elección, a mano.
- [ ] **2.** Unidad 8 y los videos de oferta y demanda de [[mru-economia]]. Un titular diario con el guion de [[dibujar-economia]].
- [ ] **3.** Elasticidad, impuestos y controles de precio. Tarea 1 de [[mit-micro]].
- [ ] **4.** Unidad 7: monopolio. Prueba en blanco de los módulos e0 a e6 de la app.

## Semanas 5 a 7: macro

- [ ] **5.** GDP, CPI y desempleo. Reproduce la inflación de Canadá con [[datos-economicos]].
- [ ] **6.** AD y AS, dinero y tasas. CORE macro, unidad 4.
- [ ] **7.** Un anuncio completo con [[leer-banco-central]]: predicción, dibujo y comparación.

## Semanas 8 y 9: juegos

- [ ] **8.** The Evolution of Trust y clases 1 a 5 de [[teoria-juegos-yale]].
- [ ] **9.** Estrategias mixtas. Analiza una plataforma con [[plataformas-dos-lados]].

## Semanas 10 a 12: datos

- [ ] **10.** [[the-effect]], capítulos 1 a 8. Dibuja tres diagramas causales.
- [ ] **11.** Ejecuta la simulación de [[sesgo-omitido]] y cambia sus números hasta que el sesgo desaparezca y luego cambie de signo.
- [ ] **12.** Proyecto: dos páginas y un gráfico, con la estructura de [[escribir-economia]].

## Ideas de proyecto

1. El tipo de cambio alrededor de las decisiones de tasa de 2026.
2. Un mes de faucets y sinks de un juego tuyo, con [[economia-virtual]].
3. Inflación de alimentos contra inflación total.

> [!ojo] Señal de que vas bien
> Al final de cada bloque, explica el tema tres minutos en voz alta con una hoja vacía. Si te trabas dos veces, repite la semana. Para encajar las cinco horas con lo demás, [[plan-semanal]].

Cuando empiecen las clases, el temario del curso manda y este plan pasa a ser el refuerzo. Antes, prepara el cálculo en [[mapa-mate]].`,
 fuentes:[]
});
