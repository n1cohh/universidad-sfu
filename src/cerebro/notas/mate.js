// Notas del segundo cerebro: matemáticas.
NOTAS.push({
 id:'mapa-mate',t:R`Mapa: matemáticas`,tipo:'mapa',area:'mate',tags:['ruta','calculo','probabilidad'],
 r:R`Qué estudiar, en qué orden y con qué materiales, desde el bachillerato hasta probabilidad.`,
 mods:['b0','m0','l0','s0'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Mapa de ruta: de bases a cálculo I y discreta, luego cálculo II, álgebra lineal y probabilidad"><path d="M78 100C92 100 86 58 100 58" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><path d="M78 100C92 100 86 146 100 146" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><path d="M190 58C206 58 198 34 212 34" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><path d="M190 58C206 58 198 98 212 98" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><path d="M190 146C202 146 200 162 212 162" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><path d="M304 34C322 60 322 136 304 162" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/><rect x="12" y="78" width="66" height="44" rx="16" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="45" y="105" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Bases</text><rect x="100" y="34" width="90" height="48" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="145" y="63" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Cálculo I</text><rect x="100" y="122" width="90" height="48" rx="16" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="145" y="151" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Discreta</text><rect x="212" y="14" width="92" height="40" rx="14" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="258" y="39" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Cálculo II</text><rect x="212" y="78" width="92" height="40" rx="14" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="258" y="103" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Lineal</text><g class="late"><rect x="212" y="142" width="92" height="40" rx="14" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="258" y="167" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Probabilidad</text></g></svg>`,
 md:R`Hay miles de recursos gratis y casi todos repiten lo mismo. Este mapa elige **uno por función**: un texto, un banco de problemas, una fuente de intuición y un método. Lo demás se consulta solo cuando algo no se entiende.

## Orden

> [!pasos] De abajo hacia arriba
> 1. **Bases:** [[algebra-sin-fugas]]. Es donde se pierden los puntos de cálculo.
> 2. **Cálculo I:** texto y ejercicios en [[clp-calculus]], la idea central en [[derivada-recta]], y al final [[problemas-finales-151]].
> 3. **Cálculo II:** el mismo CLP, con [[elegir-prueba-series]] para la parte que más cuesta.
> 4. **Discreta:** [[book-of-proof]], mejor antes del curso que durante.
> 5. **Álgebra lineal:** [[ruta-algebra-lineal]] y después [[proyeccion-regresion]].
> 6. **Probabilidad:** [[stat-110]] y [[bayes-areas]].

Las pruebas y la probabilidad pueden empezar antes de terminar cálculo II. El álgebra lineal casi no usa cálculo.

## Los hábitos valen más que el recurso

- [[resolver-atascado]]: qué hacer en el minuto diez, cuando nada sale.
- [[errores-mate|cuaderno de errores]]: que cada fallo se pague una sola vez.
- [[examenes-ubc]]: finales reales con la pista escondida.
- [[pedir-ayuda]]: dónde preguntar y cómo escribirlo.
- [[plan-12-semanas]]: todo lo anterior puesto en un calendario.

## Qué hacer primero

- [ ] El módulo de álgebra rápida de la app, sin calculadora.
- [ ] El primer video de [[essence-3b1b]] y diez ejercicios de límites el mismo día.
- [ ] Abrir el cuaderno de errores, aunque tenga una sola línea.

## Qué ignorar

- **Una segunda serie completa de videos.** Si un tema no entra, busca ese tema.
- **Resolver integrales raras por deporte** antes de dominar sustitución y por partes.
- **Análisis real** hasta tener cálculo II y varias semanas de pruebas.
- **Math Academy**, por ahora. Un usuario que terminó varios cursos lo recomienda y también cuenta que exige mucha constancia. Costaba 49 dólares al mes en 2026; con lo gratis alcanza.

## Hacia dónde va esto

La regresión que verás en [[mapa-datos]] es una proyección. Los precios de opciones y los juegos de [[mapa-quant]] son valor esperado. Optimizar con restricciones es medio [[mapa-economia]]. Para repasar mejor, [[mapa-aprender]]; para elegir curso, [[mapa-sfu]].

> [!ojo] Cómo se investigó
> Diciembre de 2026. Las fuentes se leyeron por extractos de buscador, sin abrir cada página completa. Reddit y Discord no se leyeron. Confirma fechas, salones y requisitos en la página oficial.`,
 fuentes:[['Math Academy, part 11: Final thoughts (Frank Hecker)','https://frankhecker.com/2025/02/18/math-academy-part-11/','Un adulto que pagó un año lo valora bien y advierte del costo y la motivación que pide'],['Can this AI tutor turbocharge math learning? (EdWeek)','https://www.edweek.org/teaching-learning/opinion-can-this-ai-tutor-turbocharge-math-learning/2026/12','Precio base de 49 dólares al mes por estudiante, según la empresa']]
},{
 id:'clp-calculus',t:R`CLP Calculus (UBC)`,tipo:'recurso',area:'mate',tags:['calculo','libro','problemas','gratis'],
 r:R`Texto y libro de problemas de la Universidad de Columbia Británica: cada ejercicio trae pista, respuesta y solución completa.`,
 url:'https://personal.math.ubc.ca/~CLP/',precio:'Gratis',nivel:'Intermedio',mods:['m1','m3','n2','n6'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres etapas crecientes de ejercicios y las cuatro capas de cada uno: enunciado, pista, respuesta y solución"><rect x="14" y="12" width="96" height="22" rx="8" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><text x="62" y="27.5" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">Enunciado</text><rect x="23" y="34" width="96" height="22" rx="8" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="71" y="49.5" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">Pista</text><rect x="32" y="56" width="96" height="22" rx="8" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="80" y="71.5" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">Respuesta</text><rect x="41" y="78" width="96" height="22" rx="8" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="89" y="93.5" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">Solución</text><rect x="12" y="150" width="94" height="38" rx="12" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="59" y="174" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Ideas</text><rect x="112" y="118" width="94" height="70" rx="12" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="159" y="158" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Cálculo</text><rect x="212" y="70" width="94" height="118" rx="12" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="259" y="134" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Retos</text><text x="59" y="143" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.8">Etapa 1</text><text x="175" y="111" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.8">Etapa 2</text><text x="259" y="62" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.8">Etapa 3</text><g class="flota"><circle cx="259" cy="34" r="9" fill="#ffd08a" stroke="#fff" stroke-opacity=".9"/></g></svg>`,
 md:R`Si solo vas a usar un material de cálculo, que sea este. Lo escribieron tres profesores de UBC (Feldman, Rechnitzer y Yeager) para sus propios cursos. CLP-1 es cálculo diferencial, CLP-2 integral, CLP-3 y CLP-4 varias variables y vectorial.

## Por qué gana

El libro de problemas ordena cada sección en tres etapas: ideas con poca cuenta, cálculo de rutina y problemas difíciles. Los ejercicios con asterisco salieron de exámenes de UBC. Y las soluciones están separadas de las pistas, así que puedes pedir ayuda sin arruinar el problema.

## Cómo usarlo

> [!pasos] Una sección en dos sesiones
> 1. Lee el texto 20 minutos con lápiz. Tapa cada ejemplo y resuélvelo antes de mirar.
> 2. Haz toda la etapa 1. Si fallas dos, relee: el hueco es de concepto.
> 3. Elige 5 o 6 de la etapa 2, salteados.
> 4. Otro día, dos de la etapa 3 y todos los que tengan asterisco.

Lo que falles va al [[errores-mate|cuaderno de errores]]. Cuando te trabes, aplica [[resolver-atascado]] antes de abrir la pista.

La coautora Elyse Yeager mantiene además versiones recortadas para Math 100 y Math 101, con libro de práctica. Son más cortas y siguen un semestre real.

## Para quién no

Si \(\frac{1}{a+b}\) todavía te hace dudar, empieza por [[algebra-sin-fugas]]. El texto explica con cuidado, y con el álgebra floja se siente lento. Tampoco es un libro de análisis: demuestra lo necesario.

> [!tip] Combínalo
> Intuición con [[essence-3b1b]] antes de la sección y [[problemas-finales-151]] al terminar el curso. Sobre cuándo leer un ejemplo y cuándo resolver, [[ejemplos-resueltos]]; si prefieres trabajar en persona, [[calculus-workshop]].`,
 fuentes:[['CLP Calculus textbooks (UBC)','https://personal.math.ubc.ca/~CLP/','Los cuatro tomos y sus libros de problemas, gratis en PDF y web'],['CLP Calculus (American Institute of Mathematics)','https://textbooks.aimath.org/textbooks/approved-textbooks/clp-calculus/','Cada ejercicio tiene enunciado, pista, respuesta corta y solución completa'],['CLP-2 Integral Calculus Exercises','https://personal.math.ubc.ca/~CLP/CLP2/clp_2_ic_problems.pdf','Explica las etapas 1, 2 y 3 y los problemas de examen'],['Practice book for Math 101, AY 2025/26','https://personal.math.ubc.ca/~elyse/Math101Text/practice-integral-calculus.pdf','Versión recortada para un semestre de cálculo integral'],['UBC Math 100 Textbook and Practice Book','https://personal.math.ubc.ca/~elyse/Math100Text/','Versión recortada para cálculo diferencial']]
},{
 id:'problemas-finales-151',t:R`Problemas de finales de MATH 150 y 151`,tipo:'recurso',area:'mate',tags:['sfu','calculo','examenes','gratis'],
 r:R`Colección de SFU con preguntas de finales de MATH 150 y 151, con respuestas, pistas y soluciones.`,
 url:'https://www.sfu.ca/~vjungic/Zbornik2020/frontmatter.html',precio:'Gratis',nivel:'Intermedio',mods:['m1','m4','m7','m8'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Las preguntas de un final se reparten en cuatro temas: límites, derivadas, optimizar y Newton"><rect x="14" y="12" width="104" height="176" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.6"/><path d="M30 36H100" fill="none" stroke="#8ec5ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><path d="M30 60H84" fill="none" stroke="#ffd08a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><path d="M30 84H100" fill="none" stroke="#a8f0c0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><path d="M30 108H84" fill="none" stroke="#8ec5ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><path d="M30 132H100" fill="none" stroke="#d3b5ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><path d="M30 156H84" fill="none" stroke="#a8f0c0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/><text x="66" y="180" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">Final viejo</text><path d="M118 36C160 36 160 78 204 78" fill="none" stroke="#8ec5ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><path d="M118 60C160 60 160 34 204 34" fill="none" stroke="#ffd08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><path d="M118 84C160 84 160 122 204 122" fill="none" stroke="#a8f0c0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><path d="M118 108C160 108 160 78 204 78" fill="none" stroke="#8ec5ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><path d="M118 132C160 132 160 166 204 166" fill="none" stroke="#d3b5ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><path d="M118 156C160 156 160 122 204 122" fill="none" stroke="#a8f0c0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/><rect x="204" y="16" width="102" height="36" rx="11" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="255" y="38.5" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Límites</text><rect x="204" y="60" width="102" height="36" rx="11" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="255" y="82.5" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Derivadas</text><rect x="204" y="104" width="102" height="36" rx="11" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="255" y="126.5" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Optimizar</text><rect x="204" y="148" width="102" height="36" rx="11" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="255" y="170.5" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">Newton</text></svg>`,
 md:R`Tres profesores de SFU (Jungic, Menz y Pyke) juntaron las preguntas que se usaron en los finales de MATH 151 y 150 entre 2000 y 2020. Es lo más cercano que vas a encontrar a saber **cómo pregunta tu universidad**, y es gratis.

## Qué trae

Preguntas ordenadas por tema de cálculo diferencial, y la mayoría trae pista o solución. La dificultad varía y el prefacio avisa que algunas se repitieron en exámenes. Los autores piden que les reporten erratas: si tu respuesta no coincide, comprueba derivando o con SymPy antes de pensar que fallaste.

## Cómo usarlo

> [!pasos] Dos pasadas
> 1. **Durante el curso:** al cerrar un tema en [[clp-calculus]], haz tres preguntas de ese tema aquí.
> 2. **Las últimas tres semanas:** mezcla. Saca una pregunta de cada capítulo sin mirar el título, 60 minutos, sin apuntes.

La segunda pasada es la importante: es [[practica-intercalada]]. En el examen nadie te dice que un problema es de related rates, y reconocerlo es media pregunta. Anota lo que no reconociste en el [[errores-mate|cuaderno de errores]].

## Para quién no

No sirve para aprender un tema desde cero, porque casi no explica. Y si tu curso es MATH 157, el estilo cambia: más aplicaciones de negocios y una introducción a varias variables. Para ese curso Petra Menz hizo con Nicola Mulberry un texto abierto propio, con más de 90 videos, que el departamento adoptó en otoño de 2018.

## Con qué se combina

El departamento también cuelga exámenes de muestra de sus talleres, con el aviso de que pueden incluir temas que ya no se cubren. Los [[examenes-ubc]] dan más volumen, y para revisar en persona está [[pedir-ayuda]]. Los requisitos de cada curso, en [[mapa-sfu]].`,
 fuentes:[['A Collection of Problems in Differential Calculus (SFU)','https://www.sfu.ca/~vjungic/Zbornik2020/preface.html','Problemas de finales de Math 151 y 150, pensados como material suplementario'],['This math lecturer developed her own open textbook (SFU News, 2021)','https://www.sfu.ca/sfunews/stories/2021/02/this-math-lecturer-developed-her-own-open-textbook.html','Texto abierto de MATH 157 y 158, adoptado en otoño de 2018, con más de 90 videos'],['Midterm and Final Exam Samples (SFU Math)','https://www.sfu.ca/math/undergraduate/workshops/midterm-and-final-exam-samples.html','Muestras de exámenes con aviso de temas que pueden no estar en tu curso']]
},{
 id:'examenes-ubc',t:R`Math Exam Resources (UBC)`,tipo:'recurso',area:'mate',tags:['examenes','calculo','algebra-lineal','gratis'],
 r:R`Wiki con finales reales de UBC, pistas ocultas y soluciones revisadas que explican el proceso.`,
 url:'https://wiki.ubc.ca/Science:Math_Exam_Resources',precio:'Gratis',nivel:'Intermedio',mods:['m7','n2','n6','l5'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de tiempo de un problema: quince minutos solo, luego la pista, después la solución y rehacerlo de cero"><rect x="16" y="34" width="140" height="104" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="86" y="84" font-size="17" font-weight="600" text-anchor="middle" fill="#fff">Tú solo</text><text x="86" y="106" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">papel y reloj</text><g class="flota"><rect x="146" y="48" width="76" height="90" rx="14" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.8"/><text x="184" y="98" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Pista</text></g><rect x="212" y="60" width="94" height="78" rx="14" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.8"/><text x="259" y="103" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Solución</text><path d="M16 162H306" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.5"/><circle cx="16" cy="162" r="4" fill="#fff" stroke="#fff" stroke-opacity=".9"/><circle cx="156" cy="162" r="4" fill="#ffd08a" stroke="#fff" stroke-opacity=".9"/><circle cx="222" cy="162" r="4" fill="#a8f0c0" stroke="#fff" stroke-opacity=".9"/><text x="18" y="184" font-size="12" font-weight="600" text-anchor="start" fill="#fff">0 min</text><text x="156" y="184" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">15</text><text x="222" y="184" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">20</text><text x="306" y="184" font-size="12" font-weight="600" text-anchor="end" fill="#fff">rehacer</text><text x="16" y="22" font-size="13" font-weight="600" text-anchor="start" fill="#fff" fill-opacity="0.9">Un problema de examen</text></svg>`,
 md:R`Gente del departamento de matemáticas de UBC escribe y revisa soluciones completas de exámenes finales antiguos. Primero ves la pregunta; la pista y la solución están plegadas. Ese detalle la hace mejor que un PDF con las respuestas al lado.

## Qué abrir

- **MATH 100:** cálculo diferencial. Hay finales desde 2010. La wiki también tiene MATH 102 y 104/184, otras versiones de cálculo de primer semestre: sirven de práctica extra, saltando lo que no esté en tu temario.
- **MATH 101 y 105:** integral. Desde 2022 las tres versiones de UBC se unieron en MATH 101, y los exámenes viejos de MATH 105 siguen sirviendo.
- Los más recientes pueden estar incompletos: la wiki marca el porcentaje terminado.

## Cómo usarlo

> [!pasos] La regla de los 15 minutos
> 1. Lee y trabaja solo 15 minutos, con reloj.
> 2. Abre la pista. Cinco minutos más.
> 3. Abre la solución y léela **hasta el primer paso que no se te ocurrió**. Ciérrala.
> 4. Termina por tu cuenta y rehazlo entero dentro de tres días.

Los tiempos son una regla práctica mía; la rutina del día del examen está en [[tecnica-examen]]. En un examen completo aplica el tiempo real y califícate como si fuera otra persona.

## Para quién no

Para el primer contacto con un tema, no: ve a [[clp-calculus]]. Y no gastes todos los finales en la semana uno. Guarda al menos dos sin mirar para los simulacros de [[plan-12-semanas]].

> [!tip] Lo que casi nadie hace
> Al terminar un final, clasifica cada punto perdido en el [[errores-mate|cuaderno de errores]]. Tres finales clasificados te dicen qué estudiar mejor que cualquier consejo: ver [[cuaderno-errores]]. Si el fallo fue no saber por dónde empezar, vuelve a [[resolver-atascado]].`,
 fuentes:[['Science:Math Exam Resources (UBC Wiki)','https://wiki.ubc.ca/Science:Math_Exam_Resources','Exámenes pasados con pistas y soluciones ocultas'],['Math Exam Resource Wiki (Open UBC)','https://open.ubc.ca/math-exam-resource-wiki/','Las soluciones se centran en el proceso, no solo en la respuesta'],['MATH 100 en la wiki','https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100','Lista de finales y cursos con contenido parecido'],['MATH 105 en la wiki','https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH105','Los cursos 101, 103 y 105 se unieron en MATH 101 en 2022']]
},{
 id:'essence-3b1b',t:R`3Blue1Brown: Essence of...`,tipo:'recurso',area:'mate',tags:['video','intuicion','algebra-lineal','calculo'],
 r:R`Dos series cortas de video que muestran qué significan la derivada, la integral y una matriz.`,
 url:'https://3blue1brown.com/topics/linear-algebra',precio:'Gratis',nivel:'Desde cero',mods:['m3','n1','l2','l3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Una matriz lleva la cuadrícula a otra inclinada; el cuadrado de área 1 termina con área 3"><rect x="8" y="22" width="116" height="136" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.4"/><rect x="152" y="22" width="160" height="136" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.4"/><path d="M10 150L122 150M10 128L122 128M10 106L122 106M10 84L122 84M10 62L122 62M10 40L122 40M16 156L16 24M38 156L38 24M60 156L60 24M82 156L82 24M104 156L104 24" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".35"/><path d="M308 156L310 155M242 156L310 122M176 156L310 89M154 134L310 56M154 101L308 24M154 68L242 24M154 35L176 24M194 156L154 116M260 156L154 50M310 140L194 24M310 74L260 24" fill="none" stroke="#8ec5ff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".55"/><path d="M60 128h22v-22h-22z" fill="url(#g-ambar)" stroke="#fff"/><path d="M232 128l44 -22l-22 -22l-44 22z" fill="url(#g-ambar)" stroke="#fff"/><path d="M60 128L82 128M75 124.2L82 128L75 131.8" fill="none" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M60 128L60 106M56.2 113L60 106L63.8 113" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M232 128L276 106M268 105.7L276 106L271.4 112.6" fill="none" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M232 128L210 106M212.3 113.7L210 106L217.7 108.3" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M128 90L148 90M141.9 86.6L148 90L141.9 93.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><text x="138" y="78" font-size="15" font-weight="600" text-anchor="middle" fill="#fff">A</text><text x="66" y="180" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">área 1</text><text x="232" y="180" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">área 3 = det A</text></svg>`,
 md:R`Grant Sanderson explica con animaciones qué está pasando detrás de las fórmulas. *Essence of calculus* son unos 12 videos, de la idea de derivada a las series de Taylor. *Essence of linear algebra* trata cada matriz como un movimiento del plano.

## La idea que tienes que llevarte

Una matriz dice **a dónde van los vectores base**. En el dibujo, el primero cae en \((2,1)\) y el segundo en \((-1,1)\), así que

\(A=\begin{pmatrix}2&-1\\1&1\end{pmatrix}\)

El cuadrado de área 1 termina con área \(2\cdot1-(-1)\cdot1=3\). Eso es el determinante. Con esta imagen, multiplicar matrices es hacer un movimiento tras otro, y \(\det A=0\) significa que el plano quedó aplastado en una recta o en un punto.

## Cómo usarlo

- Un video **antes** de estudiar el tema y otra vez al terminar. La segunda vista suele enseñar más.
- Pausa cuando haga una pregunta y dibuja tu respuesta.
- Las versiones escritas del sitio sirven para volver a una idea sin buscar el minuto.
- El mismo día, ocho o diez ejercicios: cálculo con [[clp-calculus]], álgebra con [[ruta-algebra-lineal]].

## Para quién no

Ningún examen se aprueba con esto solo. Al terminar un video sientes que entendiste, y puede que no sepas reducir una matriz de \(3\times3\) sin errores. El remedio es [[recuperacion-activa]]. En LessWrong hay un hilo entero preguntando qué ejercicios lo acompañan mejor, señal de que hace falta otra pieza; ahí mismo cuentan que se añadieron ejercicios interactivos a las lecciones.

> [!idea] Prueba de que entendiste
> Explica en voz alta por qué \(\det(AB)=\det A\cdot\det B\) usando solo áreas. Si te sale, sigue con [[proyeccion-regresion]]. Si no, vuelve al capítulo del determinante.

La derivada como ampliación de una curva está en [[derivada-recta]]. Las matrices vuelven, con datos reales, en [[mapa-datos]].`,
 fuentes:[['Linear Algebra (3Blue1Brown)','https://3blue1brown.com/topics/linear-algebra','Lecciones de álgebra lineal del autor'],['Calculus (3Blue1Brown)','https://3blue1brown.com/topics/calculus','Introducción visual a derivadas, integrales y límites'],['What exercises go best with 3Blue1Brown? (LessWrong)','https://www.lesswrong.com/posts/9MCm4GJNRN886SBTK/what-exercises-go-best-with-3-blue-1-brown-s-linear-algebra','Un lector busca ejercicios que lo completen y menciona los interactivos nuevos']]
},{
 id:'algebra-sin-fugas',t:R`Álgebra sin fugas`,tipo:'metodo',area:'mate',tags:['precalculo','algebra','errores'],
 r:R`Antes de cálculo, tapa los huecos de álgebra y trigonometría: de ahí salen casi todos los errores.`,
 mods:['b0','b1','b2','b3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Cancelar un factor común es correcto; cancelar un término de una suma es incorrecto"><rect x="10" y="14" width="146" height="172" rx="18" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><rect x="164" y="14" width="146" height="172" rx="18" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="83" y="38" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Factor: sí</text><text x="237" y="38" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Término: no</text><text x="83" y="80" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">x (x + 3)</text><path d="M44 92H122" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.95"/><text x="83" y="114" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">x</text><path d="M46 82L58 66M77 116L89 100" fill="none" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="83" y="144" font-size="16" font-weight="600" text-anchor="middle" fill="#fff">= x + 3</text><text x="237" y="80" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">x + 3</text><path d="M204 92H270" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.95"/><text x="237" y="114" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">x</text><path d="M210 82L222 66M231 116L243 100" fill="none" stroke="#ff4f6f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="237" y="144" font-size="16" font-weight="600" text-anchor="middle" fill="#fff">no es 3</text><text x="83" y="170" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.9">x = 1 da 4</text><text x="237" y="170" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.9">x = 1 da 4</text></svg>`,
 md:R`Paul Dawkins, que mantiene unas notas de cálculo muy usadas, avisa en su lista de errores que muchos de los "errores de cálculo" en realidad ocurren en clase de cálculo pero vienen de antes. Dartmouth dice lo mismo a sus estudiantes nuevos: los tropiezos suelen venir de álgebra y trigonometría.

## La regla que más puntos salva

Un **factor** multiplica a todo; un **término** solo se suma. Solo se cancelan factores.

\(\frac{x^2+3x}{x}=\frac{x(x+3)}{x}=x+3\), con \(x\ne0\). En cambio \(\frac{x+3}{x}\) se queda como está: con \(x=1\) vale 4, y "cancelar" daría 3.

## Las cinco fugas

| Falso | Verdad | Prueba rápida |
|---|---|---|
| \((a+b)^2=a^2+b^2\) | falta \(2ab\) | \(a=b=1\): 4 y 2 |
| \(\sqrt{a^2+b^2}=a+b\) | no se reparte | 3 y 4: 5 y 7 |
| \(\frac{1}{a+b}=\frac1a+\frac1b\) | tampoco | \(a=b=1\): 0.5 y 2 |
| \(\sin(2x)=2\sin x\) | \(2\sin x\cos x\) | \(x=90°\): 0 y 2 |
| \(-3^2=9\) | \(-9\) | el signo va fuera |

Todas son la misma tentación: tratar cualquier función como si fuera lineal.

## Cómo entrenar

> [!pasos] Quince minutos al día, tres semanas
> 1. Diez ejercicios mezclados, sin calculadora ([[practica-intercalada]]).
> 2. Ante la duda, mete \(x=1\) o \(x=2\) en los dos lados. Si no coinciden, es falso.
> 3. Cada fallo, una línea en el [[errores-mate|cuaderno de errores]].

SFU ya no ofrece su Calculus Readiness Test, y desde septiembre de 2024 no vale como requisito para Cálculo I. Las páginas viejas con la práctica y el temario siguen sirviendo como diagnóstico. Los requisitos vigentes, con un asesor: [[mapa-sfu]].

**Para quién no:** si sacas 27 de 30 en esa práctica con reloj (listón mío; para MATH 151 pedían 24), pasa directo a [[clp-calculus]]. Si no, tapar esto rinde más que cualquier video de [[essence-3b1b]].`,
 fuentes:[['Calculus Errors (Paul\'s Online Notes)','https://tutorial.math.lamar.edu/Extras/CommonErrors/CalculusErrors.aspx','Muchos de esos errores no son de cálculo, solo ocurren en clase de cálculo'],['Pre-calculus Review Material (Dartmouth)','https://math.dartmouth.edu/undergraduate/first-year-students/placement-info/pre-calculus','Los tropiezos en cálculo suelen venir de álgebra y trigonometría'],['Calculus Readiness Test: práctica (SFU)','https://sfu.ca/math/undergraduate/advising/calculus-readiness-test/calculus-readiness-test-practice-test','Práctica con intentos ilimitados'],['Calculus Readiness Test: temas (SFU)','https://sfu.ca/math/undergraduate/advising/calculus-readiness-test/calculus-readiness-test-assessment-topics.html','Lista de temas que evaluaba'],['Placement tests (SFU)','https://www.sfu.ca/math/undergraduate/current-students/advising/placement-tests.html','El Calculus Readiness Test ya no se ofrece ni sirve como requisito desde septiembre de 2024']]
},{
 id:'errores-mate',t:R`Cuaderno de errores de mate`,tipo:'metodo',area:'mate',tags:['errores','repaso','habitos'],
 r:R`Una línea por fallo, con causa y regla, y volver a hacer el problema a los 3 y a los 7 días.`,
 mods:['b0','m4','n2','s1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ciclo de cuatro pasos: error, causa, regla y repetir a los 3 y a los 7 días"><path d="M206 32C240 38 258 54 262 74M262 126C258 148 240 162 206 168M114 168C80 162 62 148 58 126M58 74C62 54 80 38 114 32" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".5" stroke-dasharray="2 6"/><path d="M256 58L261 76M262.8 68.2L261 76L255.4 70.3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M224 164L208 168M215.7 170L208 168L213.9 162.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M63 142L58 126M56.4 133.8L58 126L63.8 131.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M98 35L113 32M105.4 29.6L113 32L106.9 37.1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><rect x="114" y="8" width="92" height="44" rx="16" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="160" y="35" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Error</text><rect x="216" y="78" width="92" height="44" rx="16" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="262" y="105" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Causa</text><rect x="114" y="148" width="92" height="44" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="160" y="175" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Regla</text><rect x="12" y="78" width="92" height="44" rx="16" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="58" y="105" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">Repetir</text><g class="late"><circle cx="160" cy="100" r="34" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/><text x="160" y="98" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">día 3</text><text x="160" y="114" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">día 7</text></g></svg>`,
 md:R`Ver la solución y pensar "ah, claro" no arregla nada. Lo que arregla es **nombrar la causa** y volver a resolver el problema cuando ya se te olvidó.

## El formato

| Fecha | Problema | Causa | Regla para la próxima |
|---|---|---|---|
| 4 ene | CLP 2.9, 12 | Concepto | En la cadena, multiplico por la derivada de adentro |
| 5 ene | Final 2012, 3b | Signo | Paréntesis al restar una expresión |

Usa solo cuatro causas:

- **Signo o cuenta.** Eric Schechter, profesor de Vanderbilt, los llama los errores más comunes de todos y advierte que tratarlos como descuidos sin importancia es parte del problema.
- **Concepto.** No sabías qué significaba algo.
- **Lectura.** Respondiste otra pregunta.
- **Estrategia.** Sabías todo y no viste por dónde entrar. Eso se entrena con [[resolver-atascado]].

## El ciclo

> [!pasos] Diez minutos al final de cada sesión
> 1. Escribe la línea antes de cerrar el cuaderno.
> 2. Rehaz el problema en blanco a los 3 días y a los 7. Si sale dos veces, táchalo.
> 3. El domingo cuenta por causa. La mayor decide la semana siguiente.

Los 3 y 7 días son una regla práctica, no un número mágico. Lo que sí está medido: en un curso de cálculo para ingeniería, repartir los ejercicios en varios cuestionarios mejoró lo retenido al final del semestre, aunque empeoró la nota de los propios cuestionarios. Que cueste más es señal de que está funcionando.

## Comprobar con Python

Antes de culparte, verifica con SymPy:

${'```'}
from sympy import *
x = symbols('x')
print(diff(x**2*sin(x), x))
print(limit(sin(x)/x, x, 0))   # 1
print(integrate(x*exp(x), x))
${'```'}

Úsalo después de intentar, nunca antes. Los fallos de [[algebra-sin-fugas]] van en su propia página, y la versión para cualquier materia es [[cuaderno-errores]]. Por qué espaciar: [[repaso-espaciado]]. Más, en [[mapa-aprender]].`,
 fuentes:[['The Most Common Errors in Undergraduate Mathematics (Eric Schechter)','https://math.vanderbilt.edu/schectex/commerrs/','Catálogo de errores con causas y remedios'],['Extracto sobre errores de signo (UPenn)','https://www.math.upenn.edu/~ancoop/teaching/132/common.html','Los de signo son seguramente los más comunes y sí importan'],['Spaced retrieval practice in calculus (Lyle y otros, 2022)','https://link.springer.com/article/10.1007/s10648-022-09677-2','Espaciar mejoró la retención al final del semestre y bajó la nota de los cuestionarios'],['SymPy tutorial (Illinois, TAM 210)','https://courses.grainger.illinois.edu/TAM210/sympy_tutorial.pdf','Propone SymPy para verificar tareas hechas a mano']]
},{
 id:'resolver-atascado',t:R`Qué hacer cuando te atascas`,tipo:'metodo',area:'mate',tags:['problemas','estrategia','metacognicion'],
 r:R`Las cuatro fases de Pólya más la pieza que falta: parar cada pocos minutos a revisar si vas a algún lado.`,
 mods:['m5','m7','d1','s0'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Esquema: quien se atasca salta de leer a ejecutar y no sale; quien resuelve va y vuelve entre analizar, planear, ejecutar y verificar"><rect x="84" y="14" width="226" height="152" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.45"/><text x="76" y="36" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Leer</text><path d="M92 32H302" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.18"/><text x="76" y="65" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Analizar</text><path d="M92 61H302" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.18"/><text x="76" y="94" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Planear</text><path d="M92 90H302" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.18"/><text x="76" y="123" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Ejecutar</text><path d="M92 119H302" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.18"/><text x="76" y="152" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Verificar</text><path d="M92 148H302" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.18"/><path d="M92 32H108V124H300" fill="none" stroke="#ff9fb8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M92 27H120V61H150V90H166V114H192V61H208V90H222V114H262V148H300" fill="none" stroke="#a8f0c0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><circle cx="300" cy="148" r="6" fill="#a8f0c0" stroke="#fff" stroke-opacity=".9"/><circle cx="300" cy="124" r="5" fill="#ff9fb8" stroke="#fff" stroke-opacity=".9"/><path d="M96 185H112" fill="none" stroke="#ff9fb8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><text x="118" y="189" font-size="12" font-weight="600" text-anchor="start" fill="#fff">atascado</text><path d="M206 185H222" fill="none" stroke="#a8f0c0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><text x="228" y="189" font-size="12" font-weight="600" text-anchor="start" fill="#fff">con control</text></svg>`,
 md:R`George Pólya resumió la resolución de problemas en cuatro fases: entender, planear, ejecutar y mirar atrás. Alan Schoenfeld grabó a estudiantes resolviendo problemas nuevos y encontró por qué no basta con saberlas: cerca del 60 % leía, elegía un camino rápido y lo seguía hasta el final aunque no sirviera. Un profesor de matemáticas también se equivocó de camino muchas veces, pero **lo notaba y lo soltaba**.

## El protocolo

> [!pasos] Con reloj a la vista
> 1. **Entender (2 min).** Dibuja. Escribe qué te dan y qué te piden, con unidades.
> 2. **Planear (3 min).** Un caso pequeño, un caso extremo, un problema parecido, trabajar desde el final.
> 3. **Ejecutar (5 min)** y parar.
> 4. **Control.** ¿Qué estoy haciendo? ¿Para qué? ¿Cómo me ayuda a llegar? Si no contestas la tercera, vuelve al paso 2.
> 5. **Mirar atrás (2 min).** ¿Unidades, signo y tamaño razonables? ¿Qué truco sirve para otro problema?

## Ejemplo

*Caja sin tapa con una lámina de 12 por 12, cortando esquinas de lado \(x\).*

Extremos primero: con \(x=0\) y con \(x=6\) el volumen es 0, así que el máximo está en medio. \(V=x(12-2x)^2\), y \(V'=12(x-6)(x-2)\) da \(x=2\), \(V=128\). Mirar atrás: con \(x=1\) sale 100 y con \(x=3\) sale 108. Cuadra.

## Si aun así no sale

Barbara Oakley recomienda soltar el problema cuando deja de avanzar y volver después, para que la cabeza siga en segundo plano. Quince minutos de intento real, una pista de [[examenes-ubc]], y si no, [[pedir-ayuda]].

**Para quién no:** en ejercicios de rutina esto estorba; ahí haz volumen con [[clp-calculus]]. Los problemas donde faltó estrategia van al [[errores-mate|cuaderno de errores]]. El mismo control sirve en [[puzzles-jane-street]], de [[mapa-quant]].`,
 fuentes:[['Schoenfeld y la metacognición (SERC, Carleton)','https://serc.carleton.edu/quantskills/teaching_methods/metacognition/schoenfeld.html','Cerca del 60 % de los intentos seguía un solo camino; el profesor revisaba su avance'],['How to Solve It (Wikipedia)','https://en.wikipedia.org/wiki/How_to_Solve_It','Las fases de Pólya y su lista de heurísticas'],['Modes of Thinking (Shortform, sobre Oakley)','https://www.shortform.com/blog/modes-of-thinking/','Cambiar de modo cuando dejas de avanzar']]
},{
 id:'derivada-recta',t:R`La derivada es una recta local`,tipo:'concepto',area:'mate',tags:['calculo','aproximacion','derivada'],
 r:R`De cerca, toda curva suave parece recta. Esa idea sola explica casi todo Cálculo I.`,
 mods:['m3','m4','m8','n7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Parábola con su tangente en un punto; al ampliar cerca del punto la curva casi coincide con la recta"><path d="M20 168H176M24 172V20" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.6"/><path d="M24 168L27.7 167.9L31.4 167.6L35.1 167.2L38.8 166.6L42.5 165.8L46.2 164.8L49.9 163.6L53.6 162.2L57.3 160.7L61 159L64.7 157.1L68.4 155L72.1 152.8L75.8 150.4L79.5 147.8L83.2 145L86.9 142L90.6 138.8L94.3 135.5L98 132L101.7 128.3L105.4 124.4L109.1 120.4L112.8 116.2L116.5 111.8L120.2 107.2L123.9 102.4L127.6 97.4L131.3 92.3L135 87L138.7 81.5L142.4 75.8L146.1 70L149.8 64L153.5 57.8L157.2 51.4L160.9 44.8L164.6 38L168.3 31.1L172 24" fill="none" stroke="#8ec5ff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /><path d="M64.7 164.4L168.3 63.6" fill="none" stroke="#ffd08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><circle cx="98" cy="132" r="5" fill="#fff" stroke="#fff" stroke-opacity=".9"/><circle cx="98" cy="132" r="13" fill="none" stroke="#fff" stroke-opacity=".7"/><path d="M108 122L210 30M106 143L222 134" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.35"/><circle cx="246" cy="78" r="60" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><path d="M206 113.8L207.9 112.2L209.9 110.6L211.8 109L213.8 107.4L215.7 105.7L217.6 104L219.6 102.4L221.5 100.7L223.4 99L225.4 97.2L227.3 95.5L229.3 93.8L231.2 92L233.1 90.2L235.1 88.4L237 86.6L238.9 84.8L240.9 82.9L242.8 81.1L244.7 79.2L246.7 77.3L248.6 75.4L250.6 73.5L252.5 71.6L254.4 69.7L256.4 67.7L258.3 65.7L260.3 63.7L262.2 61.7L264.1 59.7L266.1 57.7L268 55.7L269.9 53.6L271.9 51.5L273.8 49.4L275.8 47.3L277.7 45.2L279.6 43.1L281.6 40.9L283.5 38.8" fill="none" stroke="#8ec5ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M201 121.8L291 34.2" fill="none" stroke="#ffd08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><circle cx="246" cy="78" r="5" fill="#fff" stroke="#fff" stroke-opacity=".9"/><text x="246" y="164" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">de cerca, una recta</text><text x="44" y="34" font-size="13" font-weight="600" text-anchor="start" fill="#fff">y = x²</text><text x="100" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">x = 1</text></svg>`,
 md:R`Amplía una curva suave alrededor de un punto y se vuelve indistinguible de su tangente. Escrito:

\(f(x)\approx f(a)+f'(a)(x-a)\)

La derivada \(f'(a)\) es la pendiente de esa recta. Todo lo demás del curso es usar la recta en lugar de la curva.

## Ejemplo con números

\(\sqrt{4.1}\) sin calculadora. Con \(f(x)=\sqrt x\) y \(a=4\): \(f'(4)=\frac{1}{2\sqrt4}=\frac14\). Entonces \(\sqrt{4.1}\approx2+0.25\cdot0.1=2.025\). El valor real es 2.02485. El error es 0.00015, y viene de la curvatura: crece con \((x-a)^2\).

## Lo que sale de aquí

- **Regla de la cadena:** ampliar dos veces multiplica las pendientes.
- **Máximos:** si la recta sube, puedes mejorar moviéndote; por eso en un máximo interior \(f'=0\).
- **Newton:** sigue la recta hasta el eje, repite.
- **L'Hôpital:** cerca de un cero común, el cociente de curvas es el cociente de rectas.
- **Taylor:** añade el término con \(f''\) y la recta se dobla. Continúa en [[elegir-prueba-series]].

En [[mapa-economia]] se llama "marginal": si el costo marginal es 7, una unidad más cuesta *aproximadamente* 7. En opciones, delta es la pendiente del precio y gamma mide cuánto se dobla la recta; eso vive en [[mapa-quant]].

> [!ojo] El fallo típico
> \(|x|\) en 0 nunca se vuelve recta por más que amplíes: hay una esquina, no hay derivada. Continuidad no alcanza.

## Compruébalo

- [ ] Aproxima \(\ln(1.05)\) y \(e^{0.02}\). Salen 0.05 y 1.02.
- [ ] Explica por qué el error de la primera (unos 0.0012) es mayor.

La versión animada está en [[essence-3b1b]] y los ejercicios en [[clp-calculus]].`,
 fuentes:[['Calculus (3Blue1Brown)','https://3blue1brown.com/topics/calculus','Presentación visual de derivadas, límites y Taylor'],['CLP-1 Differential Calculus (UBC)','https://personal.math.ubc.ca/~CLP/CLP1/','Texto con el desarrollo completo de derivadas y aproximaciones']]
},{
 id:'elegir-prueba-series',t:R`Elegir la prueba de convergencia`,tipo:'metodo',area:'mate',tags:['calculo','series','estrategia'],
 r:R`Una lista corta de preguntas, en orden, para saber qué prueba usar con cada serie.`,
 mods:['n6','n7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Un cuadrado de área 1 llenado por mitades, y una tabla que asocia la forma de la serie con su prueba"><rect x="14" y="20" width="80" height="160" rx="3" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.75"/><text x="54" y="105" font-size="20" font-weight="600" text-anchor="middle" fill="#fff">1/2</text><rect x="94" y="20" width="80" height="80" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.75"/><text x="134" y="65" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">1/4</text><rect x="94" y="100" width="40" height="80" rx="3" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.75"/><text x="114" y="145" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">1/8</text><rect x="134" y="100" width="40" height="40" rx="3" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.75"/><text x="154" y="125" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">1/16</text><rect x="134" y="140" width="20" height="40" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.75"/><rect x="154" y="140" width="20" height="20" rx="3" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.75"/><rect x="190" y="20" width="118" height="37" rx="10" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="249" y="35" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">aₙ no va a 0</text><text x="249" y="50" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">diverge</text><rect x="190" y="61" width="118" height="37" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="249" y="76" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">rⁿ o n!</text><text x="249" y="91" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">razón</text><rect x="190" y="102" width="118" height="37" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="249" y="117" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">1/nᵖ</text><text x="249" y="132" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">comparar</text><rect x="190" y="143" width="118" height="37" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="249" y="158" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">(−1)ⁿ</text><text x="249" y="173" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">alternante</text></svg>`,
 md:R`Series es el tema que más cuesta en Cálculo II, y la gente que lo cuenta en Physics Forums coincide: aprender las pruebas es fácil, **elegir** cuál usar es lo difícil. Se entrena clasificando, antes de calcular.

## La idea

Sumar infinitos números puede dar algo finito si encogen lo bastante rápido. En el dibujo, \(\frac12+\frac14+\frac18+\dots=1\): cada pieza llena la mitad de lo que falta. En cambio \(1+\frac12+\frac13+\dots\) crece sin límite, aunque sus términos vayan a 0.

## Las preguntas, en orden

> [!pasos] Para en la primera que conteste
> 1. ¿\(a_n\) no va a 0? **Diverge.** Fin. (Si va a 0, todavía no sabes nada.)
> 2. ¿Es geométrica o \(\frac{1}{n^p}\)? Converge si \(|r|<1\) o si \(p>1\).
> 3. ¿Hay \(n!\) o algo elevado a la \(n\)? **Razón** (ratio test).
> 4. ¿Es un cociente de potencias? Quédate con los términos dominantes y haz **comparación al límite**.
> 5. ¿Alterna signo y encoge hacia 0? **Serie alternante.**
> 6. ¿Se deja integrar, como \(\frac{1}{n\ln n}\)? **Integral.**

## Aplicado

| Serie | Pista | Resultado |
|---|---|---|
| \(\sum\frac{n}{2n+1}\) | términos a \(\frac12\) | diverge |
| \(\sum\frac{2^n}{n!}\) | factorial, razón \(\frac{2}{n+1}\to0\) | converge |
| \(\sum\frac{n+1}{n^3+2}\) | como \(\frac{1}{n^2}\) | converge |
| \(\sum\frac{(-1)^n}{n}\) | alternante | converge, no en valor absoluto |

## Cómo practicarlo

Toma 20 series de [[clp-calculus]] y **solo escribe la prueba y por qué**, 30 segundos cada una: es [[practica-intercalada]] pura. Luego resuelve completas las cinco que dudaste. Repite con otras a la semana. Las confusiones van al [[errores-mate|cuaderno de errores]].

La misma serie geométrica valora un bono perpetuo en [[mapa-economia]] y da el tiempo esperado hasta el primer éxito en [[stat-110]].`,
 fuentes:[['Calc II and difficulty of sequences and series (Physics Forums)','https://www.physicsforums.com/threads/calc-ii-and-difficulty-of-sequences-and-series.175232/','Estudiantes hablan de la cantidad de pruebas y de ganar olfato con muchos problemas'],['Series guidance (CSU San Marcos)','https://www.csusm.edu/lts/studentresources/handouts/calc_series_guidance.pdf','Empezar por la prueba de divergencia y luego comparar con series conocidas']]
},{
 id:'ruta-algebra-lineal',t:R`Álgebra lineal: qué libro y en qué orden`,tipo:'recurso',area:'mate',tags:['algebra-lineal','libro','gratis'],
 r:R`Interactive Linear Algebra como texto, Strang para verlo en clase y Hefferon por sus soluciones completas.`,
 url:'https://personal.math.ubc.ca/~tbjw/ila/',precio:'Gratis',nivel:'Intermedio',mods:['l0','l1','l4','l5'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="El mismo sistema visto como dos rectas que se cruzan en (2, 1) y como combinación de dos columnas que llega a (3, 1)"><rect x="8" y="14" width="148" height="150" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.45"/><rect x="164" y="14" width="148" height="150" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.45"/><path d="M20.4 134H145.2M36 152.2V32.60000000000001" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.5"/><path d="M28.2 48.2L129.60000000000002 149.6" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M46.4 149.6L140 56" fill="none" stroke="#ffd08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><circle cx="88" cy="108" r="6" fill="#fff" stroke="#fff" stroke-opacity=".9"/><text x="100" y="113" font-size="12" font-weight="600" text-anchor="start" fill="#fff">(2, 1)</text><path d="M180.4 106H300M196 147.6V33.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.5"/><path d="M196 106L222 80M214.3 82.3L222 80L219.7 87.7" fill="none" stroke="#8ec5ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M222 80L248 54M240.3 56.3L248 54L245.7 61.7" fill="none" stroke="#8ec5ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M248 54L274 80M271.7 72.3L274 80L266.3 77.7" fill="none" stroke="#ffd08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M196 106L274 80M266.1 78.6L274 80L268.6 85.9" fill="none" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="274" y="123" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">(3, 1)</text><text x="82" y="184" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">por filas</text><text x="238" y="184" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">por columnas</text></svg>`,
 md:R`Empieza con **Interactive Linear Algebra**, de Margalit y Rabinoff. Es gratis, corre en el navegador y tiene figuras que puedes mover. La edición de UBC, preparada por Ben Williams, añade sistemas dinámicos discretos y rehace la parte de matrices estocásticas, útil si te atraen las cadenas de Markov.

## Las dos miradas

El sistema \(x+y=3\), \(x-y=1\) se puede leer de dos formas:

- **Por filas:** dos rectas que se cruzan en \((2,1)\).
- **Por columnas:** \(2\,(1,1)+1\,(1,-1)=(3,1)\). ¿Cuánto de cada columna hace falta?

La segunda es la que usarás en datos. Dedícale tiempo.

## Orden

> [!pasos] Ocho semanas, cuatro horas por semana
> 1. Filas, span e independencia. Reduce veinte matrices a mano hasta no fallar cuentas.
> 2. Transformaciones y determinante, con [[essence-3b1b]] al lado.
> 3. Subespacios, base, rango. Aquí se frena casi todo el mundo; es normal.
> 4. Eigenvalores y diagonalización.
> 5. Ortogonalidad y mínimos cuadrados: [[proyeccion-regresion]].

## Los acompañantes

- **MIT 18.06SC (Strang):** clases en video, problemas y exámenes con solución. Elígelo si prefieres oír.
- **Hefferon:** libro gratis con *todos* los ejercicios resueltos, pruebas incluidas.
- **VMLS (Boyd y Vandenberghe):** vectores y mínimos cuadrados aplicados, con cuadernos de Python. Va después y conecta con [[mapa-datos]].

## Strang o Axler

En Hacker News la discusión no se cierra: a unos les gusta la intuición de Strang, otros le critican la falta de rigor y prefieren *Linear Algebra Done Right*, de Axler. Mi postura: Axler es excelente como **segundo** curso, y la cuarta edición es gratis. Leerlo primero, sin haber pasado por [[book-of-proof]], frustra.

> [!ojo] MATH 232
> SFU no publica en su calendario qué libro usa. Mira el outline de tu sección, y los requisitos en [[mapa-sfu]].`,
 fuentes:[['Interactive Linear Algebra, edición UBC','https://personal.math.ubc.ca/~tbjw/ila/preface-2.html','Lista de cambios de Ben Williams sobre el texto original'],['Interactive Linear Algebra (Georgia Tech)','https://textbooks.math.gatech.edu/ila/','Texto original, libre'],['18.06SC Linear Algebra (MIT OCW)','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/exams-with-solutions','Exámenes con soluciones'],['Linear Algebra (Jim Hefferon)','https://hefferon.net/linearalgebra/','Libro gratis con todos los ejercicios resueltos'],['Introduction to Applied Linear Algebra','https://web.stanford.edu/~boyd/vmls','PDF gratis y cuadernos de Python'],['Linear Algebra Done Right','https://linear.axler.net/','Cuarta edición de acceso abierto'],['Hilo sobre libros de álgebra lineal (Hacker News)','https://news.ycombinator.com/item?id=45798741','Opiniones divididas entre Strang y Axler']]
},{
 id:'proyeccion-regresion',t:R`Regresión es una proyección`,tipo:'concepto',area:'mate',tags:['algebra-lineal','estadistica','minimos-cuadrados'],
 r:R`Ajustar una recta a unos datos es buscar el punto más cercano dentro de un plano.`,
 mods:['l6','s6','l7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="El vector y se proyecta sobre el plano de las columnas de X; el error es perpendicular al plano"><path d="M20 158L96 92H304L228 158Z" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><path d="M100 140L214 116M204.4 113.1L214 116L206.4 122.5" fill="none" stroke="#a8f0c0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M100 140L214 26M204.4 28.8L214 26L211.2 35.6" fill="none" stroke="#ffd08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M214 116L214 32M209.7 39.9L214 32L218.3 39.9" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M214 104L202 106.5V118.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.9"/><circle cx="100" cy="140" r="5" fill="#fff" stroke="#fff" stroke-opacity=".9"/><text x="146" y="74" font-size="18" font-weight="600" text-anchor="middle" fill="#fff">y</text><text x="226" y="76" font-size="13" font-weight="600" text-anchor="start" fill="#fff">error</text><text x="196" y="143" font-size="14" font-weight="600" text-anchor="start" fill="#fff">ŷ = Xb</text><text x="82" y="182" font-size="12" font-weight="600" text-anchor="start" fill="#fff">plano de las columnas de X</text></svg>`,
 md:R`Esta idea une álgebra lineal, estadística y econometría. Si la entiendes una vez, media asignatura de regresión se vuelve geometría.

## La imagen

Tienes \(n\) datos, así que \(y\) es una flecha en un espacio de \(n\) dimensiones. Las columnas de \(X\) generan un plano: todas las predicciones que tu modelo puede dar. Casi nunca \(y\) cae en el plano. Lo mejor que puedes hacer es su **sombra** \(\hat y=Xb\), y el error \(e=y-\hat y\) queda perpendicular al plano.

Perpendicular a cada columna significa \(X^T(y-Xb)=0\), y de ahí sale la fórmula de todos los libros:

\(X^TX\,b=X^Ty\)

## Con números

Datos \((1,1)\), \((2,2)\), \((3,2)\). Columnas: \((1,1,1)\) y \((1,2,3)\).

- Ecuaciones: \(3b_0+6b_1=5\) y \(6b_0+14b_1=11\).
- Solución: \(b_1=\frac12\), \(b_0=\frac23\). La recta es \(\hat y=\frac23+\frac12x\).
- Errores: \(-\frac16,\ \frac13,\ -\frac16\). Suman 0, y multiplicados por 1, 2, 3 también suman 0. Es la perpendicularidad.

## Lo que se vuelve obvio

- **Los residuos suman cero** cuando hay constante, porque son perpendiculares a la columna de unos.
- **\(R^2\)** es el coseno al cuadrado del ángulo entre \(y\) y \(\hat y\), tras restar la media.
- **Multicolinealidad:** dos columnas casi paralelas definen mal el plano. \(\hat y\) sale bien y los coeficientes bailan.
- **Agregar variables nunca baja \(R^2\)** en la muestra: el plano solo puede crecer.

> [!ojo] Lo que la geometría no te da
> La proyección existe siempre. Que \(b\) mida una *causa* depende de cómo se generaron los datos. Eso es trabajo de [[mapa-datos]] y [[mapa-economia]].

Antes de esto conviene tener subespacios claros con [[ruta-algebra-lineal]]. El libro de Boyd y Vandenberghe está dedicado justo a este tema. La parte aleatoria, por qué \(b\) cambia de muestra en muestra, viene de [[stat-110]].`,
 fuentes:[['Introduction to Applied Linear Algebra (Boyd y Vandenberghe)','https://web.stanford.edu/~boyd/vmls','Libro gratis centrado en vectores, matrices y mínimos cuadrados'],['Interactive Linear Algebra','https://textbooks.math.gatech.edu/ila/','Texto gratis de álgebra lineal con enfoque geométrico']]
},{
 id:'book-of-proof',t:R`Book of Proof`,tipo:'recurso',area:'mate',tags:['demostraciones','discreta','libro','gratis'],
 r:R`El libro gratis de Richard Hammack para aprender a leer y escribir demostraciones desde cero.`,
 url:'https://people.vcu.edu/~rhammack/BookOfProof',precio:'Gratis con opción de pago',nivel:'Desde cero',mods:['d0','d1','d2','d3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Fichas de dominó que caen: la primera es el caso base y cada una tira a la siguiente"><path d="M12 150H308" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.6"/><g transform="rotate(58 41 150)"><rect x="28" y="62" width="18" height="88" rx="5" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(46 85 150)"><rect x="72" y="62" width="18" height="88" rx="5" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(31 127 150)"><rect x="114" y="62" width="18" height="88" rx="5" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(14 167 150)"><rect x="154" y="62" width="18" height="88" rx="5" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(0 211 150)"><rect x="198" y="62" width="18" height="88" rx="5" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(0 247 150)"><rect x="234" y="62" width="18" height="88" rx="5" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.8"/></g><g transform="rotate(0 283 150)"><rect x="270" y="62" width="18" height="88" rx="5" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.8"/></g><text x="16" y="176" font-size="12" font-weight="600" text-anchor="start" fill="#fff">base P(1)</text><path d="M166 48C180 34 196 36 206 50" fill="none" stroke="#ffd08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><path d="M200 44L206 52M204.9 44.1L206 52L198.7 48.7" fill="none" stroke="#ffd08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><text x="186" y="26" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">P(k) tira P(k+1)</text><text x="306" y="176" font-size="12" font-weight="600" text-anchor="end" fill="#fff">todo n</text></svg>`,
 md:R`Lo más nuevo de la universidad no son las integrales, son las **demostraciones**. Aquí la respuesta es un texto, y se practica escribiendo. El PDF es gratis; el impreso se paga.

## Qué leer

> [!pasos] Seis semanas, tres horas por semana
> 1. Conjuntos, lógica y conteo. Rápido si ya hiciste los módulos de la app.
> 2. Prueba directa, contrapositiva y contradicción. **El corazón del libro.**
> 3. Demostraciones de "si y solo si" y refutaciones.
> 4. Inducción. Una prueba escrita al día.

Trae respuestas de los ejercicios impares. En un hilo de Hacker News sobre cómo entrar en matemáticas lo recomiendan; en Goodreads una crítica pide ejercicios más duros al final. Las dos cosas son ciertas.

## Una prueba bien escrita

*Si \(n^2\) es par, \(n\) es par.* Por contrapositiva: suponemos \(n\) impar, \(n=2k+1\). Entonces \(n^2=2(2k^2+2k)+1\), que es impar. Fin.

Inducción es la fila de fichas: la primera cae (base) y cada una tira a la siguiente (\(P(k)\Rightarrow P(k+1)\)). Si falta una de las dos cosas, no hay prueba.

## Revisa antes de entregar

Resumen de guías de Stanford, Harvard y UVic:

- [ ] ¿Dije qué supongo y qué método uso?
- [ ] ¿Presenté cada variable?
- [ ] ¿Usé la hipótesis de inducción y dije dónde?
- [ ] ¿Confundí la recíproca con la contrapositiva?
- [ ] ¿Es contradicción falsa, una prueba directa disfrazada?

## Con qué se combina

Para grafos, combinatoria y más práctica usa *Discrete Mathematics: An Open Introduction*, de Levin: su cuarta edición es gratis, interactiva, con más de 750 ejercicios y muchas pistas ocultas. MACM 101 usa Grimaldi en unas secciones y Rosen en otras; mira tu outline.

**Para quién no:** si solo te falta conteo para probabilidad, ve directo a [[stat-110]]. Antes de probar algo, juega con casos como en [[resolver-atascado]]. Los invariantes de [[mapa-codigo]] son inducción con otro nombre. Para escribir una prueba de memoria, [[recuperacion-activa]].`,
 fuentes:[['Book of Proof (Richard Hammack)','https://people.vcu.edu/~rhammack/BookOfProof','PDF gratis y edición impresa'],['Book of Proof (AIM)','https://textbooks.aimath.org/textbooks/approved-textbooks/hammack/','Respuestas cortas a los impares'],['Reseñas en Goodreads','https://www.goodreads.com/book/show/18060393','Elogios y una petición de ejercicios más difíciles'],['Proofwriting Checklist (Stanford CS103)','https://web.stanford.edu/class/cs103/proofwriting_checklist','Lista de revisión para demostraciones'],['Notes on writing proofs (Harvard)','https://legacy-www.math.harvard.edu/archive/25a_fall_02/proofs.pdf','Nombrar el método, la variable de inducción y evitar el razonamiento circular'],['Writing proofs (UVic)','https://web.uvic.ca/~nmehta/csc226_fall2025/writing_proofs.pdf','Errores típicos, como confundir recíproca y contrapositiva'],['Discrete Mathematics: An Open Introduction','https://open.umn.edu/opentextbooks/textbooks/394','Cuarta edición libre'],['Hilo de Hacker News con recomendaciones de libros','https://news.ycombinator.com/item?id=31800081','Recomiendan Book of Proof'],['MACM 101 con Matt Amy (SFU)','https://www.cs.sfu.ca/~meamy/Teaching/macm101/index.html','Sección que usa Rosen'],['MACM 101, Spring 2026 (SFU)','https://coursys.sfu.ca/2026sp-macm-101-d3/pages/outline/view','Usa Grimaldi como texto']]
},{
 id:'stat-110',t:R`Stat 110 (Harvard)`,tipo:'recurso',area:'mate',tags:['probabilidad','curso','libro','gratis'],
 r:R`El curso de probabilidad de Joe Blitzstein: clases, libro y unos 250 problemas con solución.`,
 url:'https://stat110.hsites.harvard.edu/',precio:'Gratis',nivel:'Intermedio',mods:['s0','s1','s2','s3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Barras de la binomial con n igual a 10 y p igual a un medio, con la curva normal encima"><rect x="19" y="163.5" width="22" height="0.5" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="45" y="158.9" width="22" height="5.1" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="71" y="141.1" width="22" height="22.9" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="97" y="103.1" width="22" height="60.9" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="123" y="57.4" width="22" height="106.6" rx="4" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/><rect x="149" y="36" width="22" height="128" rx="4" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".6"/><rect x="175" y="57.4" width="22" height="106.6" rx="4" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/><rect x="201" y="103.1" width="22" height="60.9" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="227" y="141.1" width="22" height="22.9" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="253" y="158.9" width="22" height="5.1" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><rect x="279" y="163.5" width="22" height="0.5" rx="4" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><path d="M19.6 163.6L26.6 163.3L33.6 162.8L40.7 162.1L47.7 160.9L54.7 159.1L61.7 156.5L68.7 152.8L75.8 147.9L82.8 141.5L89.8 133.5L96.8 123.7L103.8 112.4L110.9 99.8L117.9 86.4L124.9 72.9L131.9 60.1L138.9 48.9L146 40.2L153 34.7L160 32.8L167 34.7L174 40.2L181.1 48.9L188.1 60.1L195.1 72.9L202.1 86.4L209.1 99.8L216.2 112.4L223.2 123.7L230.2 133.5L237.2 141.5L244.2 147.9L251.3 152.8L258.3 156.5L265.3 159.1L272.3 160.9L279.3 162.1L286.4 162.8L293.4 163.3L300.4 163.6" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M16 164H304" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.6"/><text x="30" y="182" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">0</text><text x="160" y="182" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">5 caras</text><text x="290" y="182" font-size="12" font-weight="600" text-anchor="middle" fill="#fff">10</text><text x="18" y="28" font-size="14" font-weight="600" text-anchor="start" fill="#fff">10 monedas</text><text x="18" y="46" font-size="12" font-weight="600" text-anchor="start" fill="#fff" fill-opacity="0.85">Binomial(10, 1/2)</text><text x="302" y="28" font-size="13" font-weight="600" text-anchor="end" fill="#fff">normal</text><path d="M238 24H250" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>`,
 md:R`Es la mejor preparación gratis de probabilidad si te interesan datos o quant. El curso enseña a pensar con **historias**: cada distribución responde a una situación, y reconocer la historia ahorra la cuenta. "Cuántas caras en 10 monedas" es Binomial, y al sumar muchas piezas independientes aparece la normal.

## Las piezas

- **Clases** en video, gratis.
- **Libro** de Blitzstein y Hwang: segunda edición, versión en línea gratuita.
- **Strategic Practice:** unos 250 problemas por concepto, con soluciones detalladas. Esto es lo valioso.

## Cómo usarlo

> [!pasos] Una semana por tema
> 1. Una clase a velocidad normal, con pausas para adivinar.
> 2. El Strategic Practice del tema. Intento real antes de mirar.
> 3. Simula en Python el problema que menos creíste.
> 4. Dos ejercicios del libro marcados con s, que tienen solución publicada.

Orden: conteo, condicional y Bayes, variables e indicadores, esperanza, distribuciones, normal y límite central. Con eso cubres STAT 270 en probabilidad. Las cadenas de Markov pueden esperar.

## Qué dice la gente

Geoff Ruddock escribió en 2018 que fue el primer libro de texto que terminó completo por su cuenta, y calcula unos 600 ejercicios, con alrededor de 100 resueltos en detalle. Las clases se entienden con facilidad y los problemas cuestan bastante más: resérvales el tiempo.

## Para quién no

Pide cálculo: integrales y series de verdad, así que ve después de [[elegir-prueba-series]]. Si solo quieres la idea, mira *Seeing Theory*, de Brown: seis capítulos interactivos, archivado pero en línea. Y casi no cubre pruebas de hipótesis ni regresión; para eso, OpenIntro Statistics y [[proyeccion-regresion]].

Empieza por [[bayes-areas]]. Después, los acertijos de [[mapa-quant]] y los datos reales de [[mapa-datos]].`,
 fuentes:[['Statistics 110: Probability (Harvard)','https://stat110.hsites.harvard.edu/','Clases, libro y materiales del curso'],['Strategic Practice and Homework Problems','https://stat110.hsites.harvard.edu/strategic-practice-problems','Problemas por concepto con soluciones'],['Thoughts on Blitzstein\'s Probability course (Geoff Ruddock)','https://geoffruddock.com/blitzstein-probability-course/','Reseña de alguien que terminó el libro estudiando solo'],['Seeing Theory (Brown)','https://seeing-theory.brown.edu/','Introducción visual, sitio archivado'],['OpenIntro Statistics','https://www.openintro.org/book/os/','Texto gratis de estadística']]
},{
 id:'bayes-areas',t:R`Bayes como áreas`,tipo:'concepto',area:'mate',tags:['probabilidad','bayes','intuicion'],
 r:R`Condicionar es recortar el mundo a lo que ya sabes y volver a repartir las proporciones.`,
 mods:['s0','s1','q1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Cuadro de probabilidad: enfermos 10 por ciento con prueba positiva 90 por ciento, sanos 90 por ciento con positiva 10 por ciento; las dos áreas positivas son iguales"><rect x="16" y="18" width="160" height="160" rx="4" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.5"/><rect x="16" y="34" width="16" height="144" fill="url(#g-rosa)" stroke="#fff"/><rect x="32" y="162" width="144" height="16" fill="url(#g-ambar)" stroke="#fff"/><path d="M32 18V178" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.7"/><text x="104" y="92" font-size="14" font-weight="600" text-anchor="middle" fill="#fff">sanos 90%</text><path d="M24 26L46 40" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.7"/><text x="50" y="46" font-size="12" font-weight="600" text-anchor="start" fill="#fff">enfermos 10%</text><text x="104" y="154" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">positivos</text><rect x="192" y="30" width="24" height="24" rx="6" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="224" y="47" font-size="13" font-weight="600" text-anchor="start" fill="#fff">9 enfermos</text><rect x="192" y="66" width="24" height="24" rx="6" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="224" y="83" font-size="13" font-weight="600" text-anchor="start" fill="#fff">9 sanos</text><g class="late"><rect x="190" y="108" width="118" height="62" rx="14" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="249" y="132" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">P(enf | +)</text><text x="249" y="156" font-size="15" font-weight="600" text-anchor="middle" fill="#fff">9/18 = 50%</text></g></svg>`,
 md:R`Dibuja un cuadrado de área 1: es todo lo que puede pasar. Aprender algo borra una parte. La probabilidad condicional es la proporción **dentro de lo que queda**.

## El ejemplo del dibujo

El 10 % tiene una enfermedad. La prueba detecta al 90 % de los enfermos y da falso positivo en el 10 % de los sanos. Sale positivo. ¿Qué tan probable es estar enfermo?

- Enfermos con positivo: \(0.10\cdot0.90=0.09\)
- Sanos con positivo: \(0.90\cdot0.10=0.09\)

Las dos áreas son iguales, así que la respuesta es **50 %**. Mucha gente dice 90 % porque confunde \(P(+\mid enf)\) con \(P(enf\mid +)\).

\(P(enf\mid +)=\frac{0.09}{0.09+0.09}=\frac12\)

## La versión rápida: momios (odds)

Momios de después = momios de antes × razón de verosimilitud (likelihood ratio).

Antes: 1 a 9. La prueba multiplica por \(\frac{0.90}{0.10}=9\). Después: 9 a 9, o sea 1 a 1. Con un segundo positivo independiente: 9 a 1, 90 %. En cálculo mental esta forma gana siempre.

## Trampas

> [!ojo] Tres clásicas
> - **Olvidar la base.** Si el evento es raro, casi todos los positivos son falsos.
> - **Condicionar en lo que no es.** "Al menos un hijo es niño" y "el mayor es niño" recortan áreas distintas: \(\frac13\) y \(\frac12\).
> - **Multiplicar pruebas que dependen entre sí** como si fueran independientes.

## Compruébalo

${'```'}
from random import random
n = pos = enf = 0
for _ in range(200000):
    e = random() < .10
    p = random() < (.90 if e else .10)
    pos += p; enf += p and e
print(enf / pos)   # cerca de 0.5
${'```'}

Sigue con [[stat-110]], donde condicionar es el tema de todo el curso. Es la base de actualizar precios en [[mapa-quant]] y de los filtros de [[mapa-datos]]. Si te trabas, prueba un caso pequeño como en [[resolver-atascado]].`,
 fuentes:[['Statistics 110: Probability (Harvard)','https://stat110.hsites.harvard.edu/','Curso con materiales sobre probabilidad condicional'],['Seeing Theory (Brown)','https://seeing-theory.brown.edu/','Capítulos interactivos de probabilidad compuesta e inferencia bayesiana']]
},{
 id:'pedir-ayuda',t:R`Dónde y cómo pedir ayuda`,tipo:'comunidad',area:'mate',tags:['sfu','ayuda','foros'],
 r:R`Los talleres de cálculo de SFU primero, y para lo demás foros y el servidor Mathematics de Discord.`,
 url:'https://www.sfu.ca/math/undergraduate/current-students/workshops.html',precio:'Gratis',nivel:'Desde cero',mods:['m0','n0','d0'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dos mensajes: uno vago sin respuesta y otro con el intento que recibe el paso exacto"><rect x="14" y="12" width="166" height="34" rx="14" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.6"/><text x="97" y="34" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">No entiendo la 4</text><text x="192" y="34" font-size="12" font-weight="600" text-anchor="start" fill="#fff" fill-opacity="0.75">sin respuesta</text><rect x="14" y="60" width="214" height="66" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="28" y="82" font-size="13" font-weight="600" text-anchor="start" fill="#fff">Probé u = x² + 1.</text><text x="28" y="100" font-size="13" font-weight="600" text-anchor="start" fill="#fff">Me sobra una x.</text><text x="28" y="117" font-size="12" font-weight="600" text-anchor="start" fill="#fff" fill-opacity="0.9">¿Dónde fallo?</text><g class="flota"><rect x="116" y="140" width="192" height="48" rx="16" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="130" y="160" font-size="13" font-weight="600" text-anchor="start" fill="#fff">du = 2x dx: esa x</text><text x="130" y="177" font-size="13" font-weight="600" text-anchor="start" fill="#fff">ya va en du</text></g><path d="M96 126C96 150 100 162 112 163" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.5"/></svg>`,
 md:R`Lo más útil está en el campus: salones dedicados a tu curso exacto. Los talleres abren a partir de la segunda semana de clases.

## En SFU

| Lugar | Cursos |
|---|---|
| Calculus Workshop, AQ 4110 | MATH 150, 151, 152, 251 |
| Applied Calculus Workshop, AQ 4135 | MATH 154, 155, 157, 158 |
| Surrey | versión propia de los talleres |

Datos de la página del departamento vistos en diciembre de 2026; los horarios están en Canvas. La mejor forma de usarlos es sentarte ahí a hacer la tarea y preguntar cuando te trabes.

## En internet

- **Physics Forums:** tiene secciones de tarea y exige que muestres tu intento. Esa regla mejora las respuestas.
- **Mathematics (Discord):** su ficha oficial lo describe como un servidor de 2017 para gente de secundaria hasta doctorado, y a fines de 2026 mostraba unos 337 mil miembros. No leí sus chats, así que júzgalo tú. Entra por el [enlace oficial](https://discord.com/servers/mathematics-268882317391429632).

## Cómo preguntar

> [!pasos] Cuatro líneas
> 1. El enunciado **completo** y de dónde sale.
> 2. Qué intentaste, con los pasos.
> 3. El punto exacto donde dejas de entender.
> 4. Qué esperas: una pista o revisar el razonamiento.

*Mala:* "No entiendo la 4". *Buena:* "En \(\int 2x\cos(x^2+1)\,dx\) usé \(u=x^2+1\) y me sobra una \(x\). ¿Dónde fallo?". Escribirla bien resuelve la duda muchas veces antes de enviarla.

> [!ojo] Tareas que cuentan para nota
> Pregunta por la idea, no por la respuesta, y revisa qué permite tu curso.

## Cuándo

Después de un intento real con [[resolver-atascado]] y antes de perder una tarde. Lo que te expliquen va al [[errores-mate|cuaderno de errores]] con tus palabras. Otras opciones gratis del campus: [[ayuda-gratis]] y [[office-hours]]. Sobre estudiar en grupo en [[mapa-aprender]].`,
 fuentes:[['Workshops (SFU Mathematics)','https://www.sfu.ca/math/undergraduate/current-students/workshops.html','Salones, cursos y apertura en la segunda semana'],['How to Ask for Homework Help (Physics Forums)','https://www.physicsforums.com/help/homeworkhelp/','Pide mostrar un intento propio y dice qué cuenta como intento'],['Mathematics en Discord','https://discord.com/servers/mathematics-268882317391429632','Ficha pública del servidor'],['How to Ask a Good Question (The Math Doctors)','https://www.themathdoctors.org/?p=2085','Dar el problema entero y el contexto']]
},{
 id:'plan-12-semanas',t:R`Plan de 12 semanas`,tipo:'plan',area:'mate',tags:['plan','calculo','repaso'],
 r:R`Llegar a Cálculo I con las bases firmes, el curso visto una vez y tres finales hechos.`,
 mods:['b0','m0','m7','d1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Calendario de doce semanas: bases, cálculo, demostraciones, repaso mezclado y simulacros en las semanas 6, 9 y 12"><rect x="82" y="12" width="230" height="158" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.35"/><text x="78" y="36" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Bases</text><rect x="86" y="20" width="52.2" height="23" rx="9" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.6"/><text x="78" y="67" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Cálculo I</text><rect x="122.8" y="51" width="162.6" height="23" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.6"/><text x="78" y="98" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Pruebas</text><rect x="178" y="82" width="125.8" height="23" rx="9" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.6"/><text x="78" y="129" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Mezclado</text><rect x="104.4" y="113" width="199.4" height="23" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.6"/><text x="78" y="160" font-size="12" font-weight="600" text-anchor="end" fill="#fff">Simulacro</text><circle cx="185.7" cy="156" r="7" fill="#ff9fb8" stroke="#fff" stroke-opacity=".9"/><circle cx="240.9" cy="156" r="7" fill="#ff9fb8" stroke="#fff" stroke-opacity=".9"/><circle cx="296.1" cy="156" r="7" fill="#ff9fb8" stroke="#fff" stroke-opacity=".9"/><text x="93.7" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">1</text><text x="130.5" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">3</text><text x="185.7" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">6</text><text x="240.9" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">9</text><text x="296.1" y="188" font-size="12" font-weight="600" text-anchor="middle" fill="#fff" fill-opacity="0.85">12</text><text x="78" y="188" font-size="12" font-weight="600" text-anchor="end" fill="#fff" fill-opacity="0.85">semana</text></svg>`,
 md:R`Una hora al día, seis días a la semana. Si solo tienes media, duplica las semanas y conserva el orden.

## La hora

> [!pasos] Siempre igual
> - **10 min:** repaso mezclado. Problemas de temas distintos, sin títulos.
> - **40 min:** tema nuevo, con lápiz. Un tercio leer, dos tercios resolver.
> - **10 min:** [[errores-mate|cuaderno de errores]].

## Las semanas

| Semana | Tema | Material |
|---|---|---|
| 1 y 2 | Álgebra, funciones, trigonometría | [[algebra-sin-fugas]] |
| 3 | Límites | [[clp-calculus]] |
| 4 y 5 | Reglas de derivación, cadena | CLP y [[derivada-recta]] |
| 6 | Implícita, related rates. **Simulacro 1** | [[examenes-ubc]] |
| 7 y 8 | Extremos, gráficas, optimización | CLP, etapa 3 |
| 9 | Aproximación, Newton. **Simulacro 2** | [[problemas-finales-151]] |
| 10 y 11 | Paramétricas, ecuaciones diferenciales | app, m9 y m10 |
| 12 | Solo mezcla. **Simulacro 3** | final completo |

Desde la semana 6, cambia una sesión por [[book-of-proof]].

## Por qué mezclar

En un ensayo con 54 clases de séptimo grado, quienes practicaron los mismos problemas mezclados sacaron 61 % en un examen sorpresa un mes después, contra 38 % de quienes los hicieron por bloques. Ojo: un estudio de un año en 62 clases de Nigeria, todavía documento de trabajo, vio mejora a corto plazo y ningún efecto en las pruebas acumuladas de fin de curso. Mezcla, y no esperes magia. Más en [[practica-intercalada]].

## Cómo saber si avanzas

- [ ] Semana 2: diez ejercicios de álgebra, cero errores de signo.
- [ ] Semana 6: 60 % en el simulacro.
- [ ] Semana 9: 70 %, y puedes decir qué causa domina en tu cuaderno.
- [ ] Semana 12: 80 % con el tiempo oficial.

Los porcentajes son metas mías, no un estándar.

> [!ojo] Si te atrasas
> Recorta problemas de etapa 2, nunca el repaso ni los simulacros. Dos semanas seguidas por debajo de la meta: retrocede un tema y usa [[pedir-ayuda]].

Cuando termines, sigue con integrales y [[elegir-prueba-series]]. Para acomodarlo con otras materias, [[mapa-aprender]].`,
 fuentes:[['A randomized controlled trial of interleaved mathematics practice (Rohrer y otros, 2019)','https://ies.ed.gov/ncee/wwc/Study/88770','54 clases; 61 % contra 38 % un mes después'],['Estudio de un año sobre práctica intercalada (NBER)','https://nber.org/system/files/working_papers/w31853/w31853.pdf','Mejora a corto plazo y sin efecto en evaluaciones acumuladas de fin de año'],['Test preparation (UBC Math Study Skills)','https://blogs.ubc.ca/mathstudyskills/test-preparation/','Exestudiantes recomiendan practicar justo lo que sale débil usando exámenes viejos']]
});
