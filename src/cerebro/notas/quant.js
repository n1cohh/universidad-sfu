// Quant: carreras, entrevistas, juegos de mercado, competencias y opciones. Datos con fecha: diciembre de 2026.
NOTAS.push({
 id:'mapa-quant',
 t:R`Quant: el mapa`,
 tipo:'mapa',
 area:'quant',
 tags:['mapa','quant','entrevistas'],
 r:R`Qué estudiar, en qué orden y qué dejar fuera para llegar a trading, investigación o desarrollo cuantitativo.`,
 mods:['q0','q1','q4','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Mapa por capas: probabilidad en la base, luego decisiones, luego mercados, y arriba prueba pública"><ellipse cx="150" cy="186" rx="130" ry="7" fill="#000" fill-opacity=".25"/><g stroke="#fff" stroke-opacity=".75"><rect x="18" y="140" width="264" height="42" rx="13" fill="url(#g-azul)"/><rect x="38" y="102" width="224" height="42" rx="13" fill="url(#g-menta)"/><rect x="58" y="64" width="184" height="42" rx="13" fill="url(#g-ambar)"/><g class="flota"><rect x="82" y="22" width="136" height="38" rx="13" fill="url(#g-rosa)"/></g></g><g stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"><path d="M32 146H268M52 108H248M72 70H228"/></g><g fill="#fff" font-size="14" text-anchor="middle"><text x="150" y="167">Probabilidad y código</text><text x="150" y="129">Decidir con valor esperado</text><text x="150" y="91">Mercados y opciones</text></g><text class="flota" x="150" y="46" font-size="14" fill="#fff" text-anchor="middle">Prueba pública</text><path d="M302 178V30M296 38L302 28L308 38" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/></svg>`,
 md:R`La probabilidad sostiene todo lo demás. Quien la entiende aprende los juegos de entrevista en semanas; quien memoriza acertijos se cae con la primera variante.

> [!tip] Si solo haces una cosa
> Diez minutos de [[zetamac]] y un problema de probabilidad explicado en voz alta, cinco días a la semana. Lo demás se apoya en eso.

## Orden recomendado

1. **Elegir con información.** Lee [[roles-quant]] y [[probabilidades-reales]]. Un camino con pocos puestos necesita un plan B que use las mismas materias.
2. **Base.** Probabilidad en [[mapa-mate]] y [[stat-110]], Python en [[mapa-codigo]] y problemas de [[libros-entrevista]].
3. **Decidir bajo incertidumbre.** [[moneda-kelly]] para el tamaño de la apuesta, [[hacer-mercado]] para cotizar y [[figgie]] para practicar contra otros.
4. **Mercados.** [[opciones-natenberg]] y [[backtest-honesto]].
5. **Prueba pública.** [[imc-prosperity]], [[puzzles-jane-street]] y las [[competencias-quant]].
6. **Puertas.** [[programas-primer-ano]] por calendario y [[quant-en-vancouver]] por cercanía.

El [[plan-quant]] convierte todo esto en doce semanas. Para preguntar y leer a otros, [[comunidades-quant]].

## Qué hacer primero

- [ ] Anota tu primer puntaje de cálculo mental, sin practicar antes
- [ ] Resuelve tres problemas de probabilidad y escribe dónde te atoraste
- [ ] Pon en el calendario las fechas de [[programas-primer-ano]]

## Qué ignorar por ahora

- **Cursos caros de preparación.** Hay material gratis para un año entero.
- **Cálculo estocástico en primer año.** Primero cálculo, álgebra lineal, probabilidad y estadística.
- **Bots con dinero propio.** Un backtest bonito casi nunca sobrevive; mira por qué en [[backtest-honesto]].
- **Listas de sueldos.** Muestran a los pocos que entraron.

> [!ojo] Fechas
> Los datos de convocatorias son de diciembre de 2026 y cambian cada año. Confirma siempre en la página de la firma.`,
 fuentes:[]
},{
 id:'roles-quant',
 t:R`Trader, researcher y developer`,
 tipo:'concepto',
 area:'quant',
 tags:['carrera','roles'],
 r:R`Tres trabajos con entrevistas distintas: uno decide, otro descubre y otro construye.`,
 mods:['q1','q4','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres círculos de cristal superpuestos: trader decide, researcher descubre, developer construye, y en el centro probabilidad más código"><circle cx="118" cy="74" r="60" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><circle cx="202" cy="74" r="60" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".7"/><circle cx="160" cy="132" r="60" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/><g fill="#fff" text-anchor="middle"><text x="96" y="58" font-size="14">Trader</text><text x="94" y="75" font-size="12">decide</text><text x="219" y="58" font-size="13">Researcher</text><text x="227" y="75" font-size="12">descubre</text><text x="160" y="160" font-size="14">Developer</text><text x="160" y="176" font-size="12">construye</text></g><g class="late"><circle cx="160" cy="95" r="17" fill="url(#g-cristal)" stroke="#fff"/><path d="M152 101L157 94L162 97L169 87" fill="none" stroke="#fff" stroke-width="2"/></g><path d="M178 95H262" stroke="#fff" stroke-opacity=".6" stroke-dasharray="2 3"/><text x="289" y="92" font-size="12" fill="#fff" text-anchor="middle">base</text><text x="289" y="107" font-size="12" fill="#fff" text-anchor="middle">común</text></svg>`,
 md:R`Los tres nombres describen qué entrega cada persona. En la práctica las firmas los mezclan, así que lee la descripción del puesto antes que el título.

| Puesto | Qué entrega | Qué te preguntan |
| --- | --- | --- |
| **Trader** | Decisiones, precio y riesgo | Probabilidad, cálculo mental, juegos de mercado |
| **Researcher** | Señales y modelos | Estadística, aprendizaje automático, diseño de estudios |
| **Developer** | Sistemas que operan | Algoritmos, estructuras de datos, sistemas |

## Cómo saber cuál es el tuyo

- Te gusta decidir rápido con datos incompletos y no te molesta equivocarte en público: **trader**. Pruébalo con [[figgie]] y [[hacer-mercado]].
- Prefieres pasar dos semanas con una pregunta y dudar de tu propio resultado: **researcher**. Pruébalo con [[backtest-honesto]] y [[proyecto-datos]].
- Disfrutas que algo corra más rápido y no se caiga: **developer**. Pruébalo con [[neetcode]] y [[beej-c]].

## Lo que cambia para alguien de pregrado

Una guía de la propia industria de preparación dice que en investigación abundan los doctorados, y que trading y desarrollo contratan más con licenciatura o maestría. Es una generalización, pero ayuda: desde Economics, la ruta corta hacia research casi siempre pasa por más matemática y quizá un posgrado.

> [!idea] Mi postura
> En primer año no elijas. Probabilidad, estadística y Python sirven para los tres, y también para datos y tech si quant no sale. Decide al final de segundo, con una competencia y un proyecto terminados.

Antes de decidir mira también [[probabilidades-reales]].`,
 fuentes:[['Day in the Life: Quant Researcher, Trader, Developer, and Strats','https://www.techinterview.org/post/3233474729/day-in-life-quant-researcher-trader-developer-strats/','Compara el trabajo diario de cada puesto en 2026.'],['Quant Trader vs Quant Researcher','https://quantvault.org/quant-trader-vs-quant-researcher.html','Sostiene que la firma pesa más que el título. Es un sitio que vende preparación.'],['Quant Trading vs. Quant Research vs. Quant Engineering Internships','https://tower-research.com/?p=1293','Una firma (Tower) explica cómo elegir entre sus tres rutas.']]
},{
 id:'probabilidades-reales',
 t:R`Qué tan difícil es entrar`,
 tipo:'concepto',
 area:'quant',
 tags:['carrera','decisiones'],
 r:R`Los números públicos de admisión, cómo leerlos y cómo planear para que el intento valga aunque no salga.`,
 mods:['q2','s1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Mil puntos en una cuadrícula, tres de ellos resaltados: unos tres seleccionados por cada mil solicitudes"><rect x="12" y="14" width="296" height="140" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/><path d="M22 26H299M22 32H299M22 38H299M22 44H299M22 50H299M22 56H299M22 62H299M22 68H299M22 74H299M22 80H299M22 86H299M22 92H299M22 98H299M22 104H299M22 110H299M22 116H299M22 122H299M22 128H299M22 134H299M22 140H299" stroke="#8ec5ff" stroke-opacity=".75" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 5.62" fill="none"/><g class="late" fill="#ffd08a" stroke="#fff"><circle cx="89.4" cy="50" r="5"/><circle cx="196.2" cy="98" r="5"/><circle cx="263.7" cy="68" r="5"/></g><circle cx="36" cy="177" r="5" fill="#ffd08a" stroke="#fff"/><text x="50" y="182" font-size="14" fill="#fff">3 entran de cada 1,000 solicitudes</text></svg>`,
 md:R`El dato público más claro es de Citadel. En junio de 2026 Fortune publicó más de 115,000 solicitudes para unas 350 plazas de verano. La división da **0.30 %**; el titular dice 0.36 %. En cualquier caso, unas tres por cada mil. De Jane Street y Optiver no encontré cifras confiables, y desconfía de quien te las dé.

## Cómo leerlo

- **Mide solicitudes.** Una persona manda decenas, y muchas llegan sin preparación. Tu probabilidad no es 0.3 %: depende de si pasas el primer test. Es [[bayes-areas|probabilidad condicional]] pura.
- **El primer filtro es de habilidad.** Las prácticas suelen empezar con un examen en línea de matemática y programación. Ahí sí puedes moverte con trabajo.
- **La universidad pesa, sin decidir sola.** En un hilo de Wall Street Oasis, alguien de una universidad objetivo dice que estas firmas miran menos el nombre que el resto de las finanzas, aunque todavía cuenta. Un boletín para gente fuera de esas universidades es más duro: el obstáculo grande es conseguir la entrevista.

## Qué hacer con eso

> [!pasos] Un plan que gana aunque pierda
> 1. Elige materias que sirvan para quant, datos y software a la vez.
> 2. Consigue señales que se vean sin conocer tu universidad: un puesto en [[imc-prosperity]], un proyecto con código, soluciones de [[puzzles-jane-street]].
> 3. Apunta también a firmas sin fama y a lo local: [[quant-en-vancouver]].
> 4. Fija una fecha de revisión. Al terminar segundo, si no hay ninguna entrevista, mueve horas hacia [[mapa-datos]] o busca un puesto de [[ra-economia]].

La misma idea de [[moneda-kelly]] sirve aquí: no pongas toda tu carrera en una apuesta, por buena que se vea.`,
 fuentes:[['115K young people applied for Citadel internships','https://fortune.com/2026/06/11/115k-young-people-applied-citadel-internships-350-made-cut-acceptance-rate-0-36/','Más de 115,000 solicitudes y 350 seleccionados en 2026.'],['Citadel expands elite internship pipeline','https://www.hedgeweek.com/citadel-expands-elite-internship-pipeline/','Da una cifra parecida: más de 115,900 solicitudes.'],['Undergraduate to Quantitative Trading Decision Process','https://www.wallstreetoasis.com/forums/ama-undergraduate-quantitative-trading-decision-process-advice','Hilo donde se discute cuánto pesa la universidad.'],['Zero to hero: paths to quant from non-target','https://ntquant.substack.com/p/zero-to-hero-paths-to-quant-from','Boletín que cobra por asesorar; describe los obstáculos para conseguir entrevista.']]
},{
 id:'zetamac',
 t:R`Zetamac`,
 tipo:'recurso',
 area:'quant',
 tags:['calculo-mental','gratis','entrevistas'],
 r:R`Juego de aritmética contra reloj: la forma más barata de entrenar el primer filtro de trading.`,
 url:'https://arithmetic.zetamac.com',
 precio:'Gratis',
 nivel:'Desde cero',
 mods:['q0'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Cronómetro de 120 segundos y barras con el tiempo por pregunta: 20 puntos son 6 segundos, 40 puntos son 3, 60 puntos son 2"><circle cx="70" cy="98" r="54" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><circle cx="70" cy="98" r="43" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="7"/><path d="M70 55A43 43 0 1 1 29.1 84.7" fill="none" stroke="#a8f0c0" stroke-width="7" stroke-linecap="round"/><rect x="63" y="33" width="14" height="9" rx="3" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8"/><text x="70" y="101" font-size="22" fill="#fff" text-anchor="middle">120</text><text x="70" y="118" font-size="12" fill="#fff" text-anchor="middle">segundos</text><text x="146" y="36" font-size="13" fill="#fff">Segundos por respuesta</text><rect x="146" y="50" width="150" height="28" rx="9" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".7"/><rect x="146" y="92" width="75" height="28" rx="9" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><g class="late"><rect x="146" y="134" width="50" height="28" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/></g><g fill="#fff" font-size="13"><text x="156" y="69">20 puntos: 6 s</text><text x="156" y="111">40</text><text x="230" y="111">3 s</text><text x="156" y="153">60</text><text x="205" y="153">2 s</text></g></svg>`,
 md:R`Suma, resta, multiplica y divide durante 120 segundos. Sin cuenta, sin curso. Sirve para que la aritmética deje de ocupar tu cabeza mientras piensas en probabilidad.

**No es para ti todavía** si tu meta es research o desarrollo: ahí importa mucho menos.

## Cómo usarlo

1. Deja la configuración por defecto. Si la cambias, tus puntajes dejan de ser comparables.
2. Juega **tres partidas, seis minutos**, a la misma hora. Anota la mediana de las tres.
3. Al terminar, escribe las dos cuentas que más te frenaron. Practica esas a mano, con los atajos del módulo de cálculo mental.
4. Un día por semana haz un examen con **castigo por error**: 80 preguntas en 8 minutos, donde fallar resta.

## Qué puntaje buscar

Ninguna firma publica un corte. Un estudiante que terminó de practicante de software en Optiver cuenta en su repositorio que su base era 50 y su máximo 60. Un sitio que vende preparación habla de 50 a 70 o más entre candidatos fuertes. Tómalo como referencia de foro: lo útil es tu propia curva.

> [!ojo] La trampa
> Zetamac no castiga errores y el examen tipo Optiver sí. En ese formato tienes seis segundos por pregunta: saltar una fea es jugar bien.

Combínalo con [[libros-entrevista]] y [[hacer-mercado]]. Cuando la curva se aplane tres semanas, baja a mantenimiento y pasa esas horas a problemas; así funciona el [[repaso-espaciado]]. Si lo que falla es el álgebra, [[algebra-sin-fugas]].`,
 fuentes:[['Zetamac: What a Good Score Is','https://quantvault.org/zetamac-practice.html','Describe los 120 segundos por defecto y dice que ninguna firma publica un corte. Vende un producto rival.'],['quant-prep, notas de un estudiante','https://github.com/Aniruddha-Deb/quant-prep','Cuenta su base de 50 y su máximo de 60, y qué test se parece más al de Optiver.'],['Mental Math Drills for Trading Interviews','https://www.techinterview.org/post/3233474557/mental-math-trading-interviews/','Describe 80 preguntas en 8 minutos con penalización.']]
},{
 id:'libros-entrevista',
 t:R`Los tres libros de entrevista`,
 tipo:'recurso',
 area:'quant',
 tags:['libros','probabilidad','entrevistas'],
 r:R`Mosteller para pensar, el libro verde de Zhou para cubrir el temario y Crack para la variedad.`,
 url:'https://quantvault.org/best-quant-interview-books.html',
 precio:'De pago',
 nivel:'Intermedio',
 mods:['q1','q2','s1','s2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="El problema del cajón de calcetines: tres rojos y uno negro; sacar dos rojos vale tres cuartos por dos tercios, un medio"><rect x="14" y="66" width="128" height="100" rx="14" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><rect x="24" y="76" width="108" height="66" rx="10" fill="#0b1024" fill-opacity=".45" stroke="#fff" stroke-opacity=".3"/><rect x="62" y="150" width="32" height="7" rx="3.5" fill="#fff" fill-opacity=".8"/><g stroke="#fff" stroke-opacity=".85" stroke-linejoin="round"><path d="M34 86H46V110H57Q62 110 62 116T56 122H40Q34 122 34 116Z" fill="#ff7d9c"/><path d="M60 82H72V106H83Q88 106 88 112T82 118H66Q60 118 60 112Z" fill="#ff7d9c"/><path d="M83 92H95V116H106Q111 116 111 122T105 128H89Q83 128 83 122Z" fill="#ff7d9c"/><path d="M104 82H114V102H122Q127 102 127 108T121 114H109Q104 114 104 108Z" fill="#20253f"/></g><text x="78" y="50" font-size="13" fill="#fff" text-anchor="middle">3 rojos, 1 negro</text><path d="M168 100L204 66M168 100L204 144M232 62L262 40M232 66L262 94" stroke="#fff" stroke-opacity=".8" stroke-width="1.5" fill="none"/><circle cx="162" cy="100" r="7" fill="url(#g-cristal)" stroke="#fff"/><circle cx="218" cy="62" r="14" fill="#ff7d9c" stroke="#fff"/><circle cx="218" cy="146" r="14" fill="#20253f" stroke="#fff"/><g class="flota"><circle cx="276" cy="36" r="14" fill="#ff7d9c" stroke="#fff"/></g><circle cx="276" cy="98" r="14" fill="#20253f" stroke="#fff"/><g fill="#fff" font-size="13" text-anchor="middle"><text x="176" y="74">3/4</text><text x="176" y="136">1/4</text><text x="244" y="42">2/3</text><text x="244" y="96">1/3</text><text x="238" y="184" font-size="14">3/4 · 2/3 = 1/2</text></g></svg>`,
 md:R`Tres libros cubren casi todo lo que pregunta un trader en la parte de probabilidad. Compra uno o pídelos en biblioteca; no necesitas los tres a la vez. El enlace de arriba es una comparación, escrita por un sitio que vende preparación.

## Cuál y para qué

| Libro | Úsalo para | Cuándo |
| --- | --- | --- |
| **Fifty Challenging Problems in Probability**, Mosteller | Aprender a plantear | Primero, 2 por semana |
| **A Practical Guide to Quantitative Finance Interviews**, Zhou (el libro verde) | Cubrir el temario | Después de probabilidad básica |
| **Heard on the Street**, Crack | Variedad y tono de entrevista | El último mes |

El de Mosteller es corto: 56 problemas en unas 88 páginas, y abre con el cajón de calcetines del dibujo.

## Cómo usarlos

1. **15 minutos sin mirar la solución.** Escribe el espacio muestral y un caso pequeño.
2. Mira solo la primera línea de la solución y sigue tú.
3. Explícalo en voz alta en dos minutos.
4. Rehazlo a los 3 y a los 14 días.

De Zhou, haz primero los capítulos de acertijos y de probabilidad. Deja cálculo estocástico para cuando lo hayas estudiado.

## Qué dice la gente

El autor de un repositorio de preparación, que acabó de practicante en Optiver, llama al libro verde imprescindible y, en cambio, encontró ambiguo el de Mosteller. Reseñas de lectores dicen que los primeros de Mosteller son fáciles y los últimos mucho más duros. Yo lo dejo primero: enseña a aclarar un enunciado, que en una entrevista también cuenta.

Si te atoras en la base, vuelve a [[stat-110]]; para no olvidar lo resuelto, [[cuaderno-errores]]. Alterna con [[puzzles-jane-street]] y lleva las apuestas a [[hacer-mercado]].`,
 fuentes:[['The Best Quant Interview Books, Compared (2026)','https://quantvault.org/best-quant-interview-books.html','Recomienda empezar por el libro verde y compara los demás.'],['quant-prep, notas de un estudiante','https://github.com/Aniruddha-Deb/quant-prep','Opina que el libro verde es imprescindible y que Mosteller es ambiguo.'],['Fifty Challenging Problems in LibraryThing','https://www.librarything.com/work/7527','Reseñas: primeros problemas directos, últimos mucho más difíciles.']]
},{
 id:'puzzles-jane-street',
 t:R`Puzzles de Jane Street`,
 tipo:'recurso',
 area:'quant',
 tags:['problemas','python','gratis'],
 r:R`Un acertijo difícil cada mes, con archivo de años y soluciones oficiales.`,
 url:'https://www.janestreet.com/puzzles/archive/',
 precio:'Gratis',
 nivel:'Avanzado',
 mods:['q1','q2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Círculos con 2, 3, 4, 5 y 6 puntos unidos: hacen 2, 4, 8, 16 y 31 regiones, y el patrón de duplicar se rompe"><g stroke="#fff" stroke-opacity=".8" fill="url(#g-azul)"><circle cx="38" cy="58" r="25"/><circle cx="102" cy="58" r="25"/><circle cx="38" cy="142" r="25"/><circle cx="102" cy="142" r="25"/></g><path d="M13 58H63M102 33L80.3 70.5H123.7ZM20.3 124.3H55.7V159.7H20.3ZL55.7 159.7M55.7 124.3L20.3 159.7M102 117L125.8 134.3L116.7 162.2H87.3L78.2 134.3ZL116.7 162.2M102 117L87.3 162.2M125.8 134.3L87.3 162.2M125.8 134.3H78.2L116.7 162.2" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.2"/><g fill="#fff" font-size="15" text-anchor="middle"><text x="38" y="100">2</text><text x="102" y="100">4</text><text x="38" y="184">8</text><text x="102" y="184">16</text></g><g class="flota"><circle cx="228" cy="86" r="66" fill="url(#g-rosa)" stroke="#fff"/><path d="M228 20L289 61L281 125L217 151L170 117L172 51ZM228 20L281 125L170 117ZM289 61L217 151L172 51ZM228 20L217 151M289 61L170 117M281 125L172 51" fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></g><text x="228" y="180" font-size="17" fill="#ffd08a" text-anchor="middle">31, no 32</text></svg>`,
 md:R`Jane Street publica un problema nuevo cada mes y guarda el archivo con soluciones. Son más duros y más largos que una pregunta de entrevista. Un estudiante que pasó por el proceso los pone un nivel por encima de lo que te tocaría. Por eso sirven para otra cosa: aprender a atacar un problema que no se parece a ningún ejemplo.

**No es para ti** si aún fallas problemas básicos de probabilidad. Empieza por [[libros-entrevista]].

## Cómo usarlo

1. Elige uno del archivo que ya tenga solución. El del mes solo si vas con tiempo.
2. **Media hora a mano.** Reduce el problema a su versión más pequeña y busca un patrón.
3. **Media hora con Python.** Simula o prueba todos los casos. La técnica está en [[mooc-helsinki]] y, si te pierdes, en [[resolver-atascado]].
4. Compara tu número con la solución y escribe tres líneas: qué idea faltó, cómo la habrías encontrado.

> [!ojo] Desconfía del patrón
> Une puntos en un círculo y cuenta regiones: 2, 4, 8, 16. El siguiente es **31**. Un patrón de cuatro casos es una sospecha; falta la prueba o un caso más.

## Con qué se combina

El repositorio de miguelbper tiene soluciones en Python por año desde 2014, solo de puzzles ya cerrados. Míralo después de tu intento: usa mucho los buscadores de restricciones Z3 y OR-Tools, que vale la pena conocer.

Uno al mes, bien escrito, vale más que diez a medias. Súbelo a tu portafolio junto a [[imc-prosperity]]: enseña cómo piensas, que es justo lo que [[probabilidades-reales]] te pide demostrar.`,
 fuentes:[['Jane Street, archivo de puzzles','https://www.janestreet.com/puzzles/archive/','Archivo oficial con páginas de solución.'],['miguelbper/jane-street-puzzles','https://github.com/miguelbper/jane-street-puzzles','Soluciones en Python por año, solo de puzzles ya resueltos por la firma.'],['quant-prep, notas de un estudiante','https://github.com/Aniruddha-Deb/quant-prep','Dice que estos puzzles van un nivel por encima de la entrevista.']]
});
NOTAS.push({
 id:'figgie',
 t:R`Figgie`,
 tipo:'recurso',
 area:'quant',
 tags:['juegos','mercado','gratis'],
 r:R`Juego de cartas de Jane Street que imita un mercado a gritos: compras y vendes palos sin saber cuál paga.`,
 url:'https://figgie.com/how-to-play',
 precio:'Gratis',
 nivel:'Desde cero',
 mods:['q4','s1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Mano de cinco picas, dos corazones, dos diamantes y un trébol; la probabilidad de ser el palo de 12 cartas pasa de 25 por ciento a 49 en picas"><g class="flota"><g stroke="#fff" stroke-opacity=".8"><rect x="18" y="52" width="38" height="56" rx="7" fill="url(#g-azul)" transform="rotate(-14 37 108)"/><rect x="40" y="46" width="38" height="56" rx="7" fill="url(#g-azul)" transform="rotate(-6 59 102)"/><rect x="64" y="44" width="38" height="56" rx="7" fill="url(#g-azul)" transform="rotate(3 83 100)"/><rect x="88" y="48" width="38" height="56" rx="7" fill="url(#g-cristal)" transform="rotate(12 107 104)"/></g><path d="M80 60C74 67 71 70 71 75A5 5 0 0 0 79 78L77 84H84L82 78A5 5 0 0 0 90 75C90 70 86 67 80 60Z" fill="#fff"/></g><text x="72" y="138" font-size="13" fill="#fff" text-anchor="middle">Tu mano</text><text x="72" y="156" font-size="13" fill="#fff" text-anchor="middle">5 picas de 10</text><text x="232" y="26" font-size="13" fill="#fff" text-anchor="middle">¿Cuál tiene 12?</text><path d="M160 158H306" stroke="#fff" stroke-opacity=".6"/><path d="M160 97H306" stroke="#ffd08a" stroke-width="1.5" stroke-dasharray="4 4"/><g stroke="#fff" stroke-opacity=".8"><rect x="163" y="37" width="34" height="121" rx="8" fill="url(#g-menta)"/><rect x="199" y="113" width="34" height="45" rx="8" fill="url(#g-rosa)"/><rect x="235" y="113" width="34" height="45" rx="8" fill="url(#g-rosa)"/><rect x="271" y="125" width="34" height="33" rx="8" fill="url(#g-lila)"/></g><g fill="#fff" font-size="12" text-anchor="middle"><text x="180" y="54">49%</text><text x="216" y="130">19%</text><text x="252" y="130">19%</text><text x="288" y="142">14%</text></g><text x="306" y="91" font-size="12" fill="#ffd08a" text-anchor="end">antes: 25%</text><g fill="#fff"><path d="M180 166C175 172 172 174 172 178A4 4 0 0 0 179 181L177 186H183L181 181A4 4 0 0 0 188 178C188 174 185 172 180 166Z"/><path d="M252 166L259 176L252 186L245 176Z" fill="#ff9fb8"/><path d="M216 186L208 176A4.5 4.5 0 0 1 216 171A4.5 4.5 0 0 1 224 176Z" fill="#ff9fb8"/><path d="M288 166A4.5 4.5 0 0 1 292 173A4.5 4.5 0 1 1 290 181L291 186H285L286 181A4.5 4.5 0 1 1 284 173A4.5 4.5 0 0 1 288 166Z"/></g></svg>`,
 md:R`Jane Street lo inventó en 2013 para imitar el mercado de viva voz (open outcry). Hay 40 cartas: un palo de 12, dos de 10 y uno de 8, y nadie sabe cuál es cuál. El **palo meta** es el del mismo color que el de 12 cartas, y solo sus cartas pagan.

Aprendes tres cosas a la vez: actualizar una creencia, poner precio y leer a los demás por lo que compran.

## La cuenta que hay detrás

Son cuatro jugadores con diez cartas. Te tocan 5 picas, 2 corazones, 2 diamantes y 1 trébol. Antes de mirar, cada palo tenía 25 % de ser el de 12. Con [[bayes-areas|Bayes]], picas sube a **49 %**. Entonces el palo meta más probable es **trébol**, el otro negro, del que casi no tienes. Lo que abunda en tu mano es la pista; lo que vale está fuera.

## Cómo usarlo

1. Mira la guía oficial y juega primero el modo de aprendizaje, que da 20 minutos.
2. Diez rondas contra bots. Antes de cada ronda escribe tu palo meta y tu confianza.
3. Pasa a personas. Anota cuándo compraste porque otro compró y qué información te dio.
4. Cuando te acomodes, cotiza siempre compra y venta, como en [[hacer-mercado]].

> [!tip] Con amigos
> Una baraja, fichas y cuatro personas. Es la mejor forma: hablas, dudas y negocias.

## Lo que se dice de él

Un ensayo en LessWrong sostiene que enseña a razonar sobre creencias mejor que el póker. Yo coincido en lo práctico: operas todo el rato, sin esperar turno. Un comentario ahí avisa que a veces no hay partidas en línea; para eso están los bots.

Combínalo con [[zetamac]] para ir rápido y con [[comunidades-quant]] para encontrar mesa, o propónlo en [[sociedades-sfu]].`,
 fuentes:[['Figgie: How to Play','https://figgie.com/how-to-play','Reglas oficiales, con baraja de 40 cartas y palos de 12, 10, 10 y 8.'],['The Rules of the Game: Figgie','https://www.janestreet.com/figgie/','Página de Jane Street sobre el juego que creó.'],['Poker is a bad game for teaching epistemics. Figgie is a better one','https://www.lesswrong.com/posts/PypgeCxFHLzmBENK4/poker-is-a-bad-game-for-teaching-epistemics-figgie-is-a','Defiende Figgie frente al póker para aprender a razonar.']]
},{
 id:'hacer-mercado',
 t:R`Hacer un mercado en la entrevista`,
 tipo:'metodo',
 area:'quant',
 tags:['market-making','entrevistas','decisiones'],
 r:R`Qué responder cuando te dicen "make me a market": centro, ancho, y mover el precio cuando te operan.`,
 mods:['q4','q2','s2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Suma de tres dados: cotizas 9.5 a 11.5 alrededor de 10.5; te compran a 11.5 y subes tu cotización a 11 a 13"><g stroke="#fff" stroke-opacity=".9"><rect x="16" y="14" width="26" height="26" rx="6" fill="url(#g-lila)"/><rect x="48" y="14" width="26" height="26" rx="6" fill="url(#g-lila)"/><rect x="80" y="14" width="26" height="26" rx="6" fill="url(#g-lila)"/></g><g fill="#fff"><circle cx="29" cy="27" r="3"/><circle cx="55" cy="21" r="2.6"/><circle cx="67" cy="33" r="2.6"/><circle cx="87" cy="21" r="2.6"/><circle cx="93" cy="27" r="2.6"/><circle cx="99" cy="33" r="2.6"/></g><text x="118" y="32" font-size="13" fill="#fff">suma de tres dados</text><path d="M20 176H300" stroke="#fff" stroke-opacity=".6"/><path d="M160 50V126M160 162V176" stroke="#ffd08a" stroke-dasharray="4 4"/><text x="160" y="193" font-size="12" fill="#ffd08a" text-anchor="middle">justo 10.5</text><rect x="115" y="62" width="90" height="34" rx="11" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".8"/><g fill="#fff" font-size="14"><text x="123" y="84">9.5</text><text x="197" y="84" text-anchor="end">11.5</text></g><text x="106" y="83" font-size="12" fill="#fff" text-anchor="end">Compro</text><text x="214" y="83" font-size="12" fill="#fff">Vendo</text><path d="M197 98C197 112 206 112 216 124" fill="none" stroke="#ff9fb8" stroke-width="2.5"/><path d="M208 121L218 126L218 115" fill="none" stroke="#ff9fb8" stroke-width="2.5"/><text x="226" y="112" font-size="12" fill="#ff9fb8">te compran</text><g class="flota"><rect x="182" y="130" width="90" height="34" rx="11" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".9"/><g fill="#fff" font-size="14"><text x="192" y="152">11</text><text x="262" y="152" text-anchor="end">13</text></g></g><text x="172" y="152" font-size="12" fill="#fff" text-anchor="end">Ahora cotizas</text></svg>`,
 md:R`Te piden un precio de compra (bid) y uno de venta (ask) para algo incierto. El entrevistador elige de qué lado opera. Miran tu proceso: cómo llegas al centro, qué ancho pones y qué haces después de que te operan.

> [!pasos] La respuesta en 20 segundos
> 1. **Centro.** Tu valor esperado, dicho en voz alta.
> 2. **Ancho.** Más duda, más ancho.
> 3. **Tamaño.** Cuánto aceptas operar.
> 4. **Mueve.** Si te compran, sube. Si te venden, baja.

## Un ejemplo con números

La suma de tres dados vale en promedio 10.5. Cotizas **9.5 a 11.5**.

- Contra alguien que no sabe nada, ganas 1 por operación en promedio.
- Contra alguien que **ya vio los dados**, solo te compra cuando la suma es 12 o más. En esos casos el promedio es 13.56: pierdes 2.06.

Eso es **selección adversa** (adverse selection). Con esos números, si cerca de un tercio de tus operaciones viene de gente informada, ya no ganas nada. Tienes dos defensas: ensanchar o mover el precio después de cada operación.

## Errores comunes

- Cotizar muy ancho por miedo. Contesta con un ancho que defenderías.
- Quedarte quieto mientras te compran tres veces seguidas.
- Olvidar tu inventario. Si ya compraste mucho, baja los dos precios. Es la idea central del modelo de Avellaneda y Stoikov.

## Cómo practicar

Por parejas, diez minutos: "¿cuántos asientos tiene este salón?". Cinco operaciones, luego se revela la respuesta y se calcula quién ganó. Alterna con [[figgie]] y con problemas de [[libros-entrevista]]. Citadel Securities describe su día presencial con un ejercicio de trading en grupo y tres entrevistas, así que practica también con ruido y compañía.

El tamaño de cada operación se piensa con [[moneda-kelly]]. El juego contra alguien que sabe más es tema de [[teoria-juegos-yale]] y de [[bayes-areas]].`,
 fuentes:[['Make Me a Market guide','https://www.tradermath.org/articles/make-me-a-market-guide','Explica el juego y sus variantes. Sitio de preparación.'],['Quantitative Trading Interview Process','https://www.citadelsecurities.com/careers/career-perspectives/quantitative-trading-interview-process/','La firma describe llamada de 45 minutos y día presencial con ejercicio en grupo.'],['High-frequency Trading in a Limit Order Book','https://math.nyu.edu/%7Eavellane/HighFrequencyTrading.pdf','Artículo de Avellaneda y Stoikov: el precio de reserva baja cuando tienes inventario.']]
},{
 id:'moneda-kelly',
 t:R`La moneda de 60 % y Kelly`,
 tipo:'concepto',
 area:'quant',
 tags:['probabilidad','riesgo','decisiones'],
 r:R`Tener ventaja no alcanza: el tamaño de la apuesta decide si creces o te arruinas.`,
 mods:['q3','q2','s2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Curva de crecimiento por apuesta con moneda de 60 por ciento: sube hasta apostar 20 por ciento, cruza cero cerca de 39 y después cae"><path d="M40 110L53 96L65 85L78 75L90 66L103 60L115 55L128 53L140 52L153 53L165 55L177 60L190 67L203 76L215 88L228 101L235 110Z" fill="url(#g-menta)"/><path d="M235 110L240 117L253 136L265 157L278 181V110Z" fill="url(#g-rosa)"/><path d="M40 24V184M40 110H304" stroke="#fff" stroke-opacity=".6"/><path d="M40 110L53 96L65 85L78 75L90 66L103 60L115 55L128 53L140 52L153 53L165 55L177 60L190 67L203 76L215 88L228 101L240 117L253 136L265 157L278 181" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M140 52V110" stroke="#ffd08a" stroke-width="1.6" stroke-dasharray="4 4"/><g class="late"><circle cx="140" cy="52" r="6.5" fill="#ffd08a" stroke="#fff"/></g><circle cx="235" cy="110" r="5" fill="#ff9fb8" stroke="#fff"/><g fill="#fff" font-size="13"><text x="140" y="36" text-anchor="middle">Kelly: 20%</text><text x="140" y="128" text-anchor="middle">creces</text><text x="236" y="152" text-anchor="end">te encoges</text><text x="243" y="102">39%</text><text x="172" y="194" font-size="12" text-anchor="middle">fracción apostada cada vez</text></g><text x="48" y="32" font-size="12" fill="#fff">ritmo</text></svg>`,
 md:R`Tienes 25 dólares y media hora para apostar a una moneda que cae cara el 60 % de las veces. Haghani y Dewey hicieron ese experimento con 61 personas, casi todas estudiantes de finanzas o profesionales jóvenes. **18 apostaron todo en un solo tiro** en algún momento. Solo 5 habían oído hablar de Kelly.

## La fórmula

Con pago uno a uno y probabilidad \(p\) de ganar, la fracción que más hace crecer tu dinero a largo plazo es

\(f^* = 2p - 1\)

Con \(p = 0.6\) sale **20 %** de lo que tengas en ese momento.

## Lo que enseña la curva

- La cima es plana. Apostar 15 % o 25 % crece casi igual que 20 %.
- Pasado el **39 %** pierdes a la larga, con la moneda a tu favor.
- Apostar 10 %, la mitad de Kelly, conserva cerca de tres cuartas partes del crecimiento con bastante menos sacudida. Por eso en la práctica se usa una fracción de Kelly: tu estimación de \(p\) también puede estar mal.

> [!idea] Pruébalo en Python
> Simula 1,000 personas que tiran 100 veces con 10 %, 20 % y 60 %. Compara la **mediana**, porque el promedio lo inflan unos pocos con suerte. Son quince líneas; la base está en [[mooc-helsinki]].

## Dónde aparece

En [[hacer-mercado]], cuando te preguntan cuántas unidades operas. En [[backtest-honesto]], porque una ventaja mal estimada lleva a apostar de más. Y en tu carrera: [[probabilidades-reales]]. El mismo criterio pone tope al [[plan-ocho-semanas]].

Esto explica una idea matemática. No es consejo de inversión, y en la vida real casi nunca conoces \(p\).`,
 fuentes:[['Rational Decision-Making under Uncertainty: Observed Betting Patterns on a Biased Coin','https://papers.ssrn.com/abstract=2856963','El artículo original de Haghani y Dewey, 2016.'],['Versión en arXiv','https://arxiv.org/pdf/1701.01427','61 participantes, 25 dólares, 18 apostaron todo en un tiro.'],['Gwern: Coin flip','https://gwern.net/coin-flip','Análisis posterior del mismo juego, que tenía un tope de ganancia.']]
},{
 id:'imc-prosperity',
 t:R`IMC Prosperity`,
 tipo:'recurso',
 area:'quant',
 tags:['competencias','python','gratis'],
 r:R`Competencia mundial de trading con algoritmos en Python: la mejor primera prueba pública para un estudiante.`,
 url:'https://prosperity.imc.com/',
 precio:'Gratis',
 nivel:'Intermedio',
 mods:['q4','x6','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ejemplo de diferencia entre una canasta y sus partes que oscila alrededor de 370: se vende arriba de la banda y se compra abajo"><rect x="28" y="30" width="264" height="134" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/><rect x="28" y="62" width="264" height="48" fill="url(#g-azul)" fill-opacity=".45"/><path d="M28 62H292" stroke="#ff9fb8" stroke-dasharray="5 4" stroke-width="1.5"/><path d="M28 110H292" stroke="#a8f0c0" stroke-dasharray="5 4" stroke-width="1.5"/><path d="M28 86H292" stroke="#fff" stroke-opacity=".55"/><path d="M34 90L40 105L46 86L52 98L58 110L64 99L70 98L76 105L82 94L88 84L94 86L100 81L106 79L112 70L118 87L124 95L130 87L136 81L142 104L148 95L154 98L160 80L166 71L172 93L178 94L184 77L190 74L196 73L202 75L208 63L214 53L220 68L226 81L232 71L238 84L244 102L250 110L256 111L262 117L268 95L274 94L280 86L286 73" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><g class="late"><circle cx="214" cy="53" r="6" fill="#ff9fb8" stroke="#fff"/><circle cx="262" cy="117" r="6" fill="#a8f0c0" stroke="#fff"/></g><g font-size="13"><text x="204" y="50" fill="#ff9fb8" text-anchor="end">vende</text><text x="262" y="139" fill="#a8f0c0" text-anchor="middle">compra</text><text x="38" y="154" fill="#fff">media 370</text></g><text x="160" y="20" font-size="13" fill="#fff" text-anchor="middle">canasta menos sus partes</text><text x="160" y="186" font-size="12" fill="#fff" fill-opacity=".9" text-anchor="middle">serie de ejemplo</text></svg>`,
 md:R`Escribes un programa en Python que cotiza y opera productos inventados contra bots. Cada ronda trae además un reto manual de probabilidad y optimización. Es gratis, en línea y en equipos de hasta cinco.

## La última edición

Prosperity 4 fue del **14 al 30 de abril de 2026**, con tutorial, cinco rondas y una bolsa de 50,000 dólares. Para cobrar el premio, las bases exigen que los miembros de los 25 primeros equipos estén inscritos en una universidad; lee el resto de los requisitos antes de registrarte. A diciembre de 2026 no encontré fechas para 2027. Cae cerca de los finales de primavera, así que avísales a tus compañeros antes de comprometerte.

## Cómo prepararte sin esperar

1. Lee el informe de **Linear Utility**, segundo lugar en 2024. Explica cada ronda: hacer mercado sobre un precio fijo, la diferencia entre una canasta y sus partes, opciones con cobertura.
2. Instala el backtester de jmerle con ~pip install -U prosperity3bt~ y corre el algoritmo de ejemplo.
3. Reproduce una sola idea: la canasta. En su informe la diferencia oscilaba cerca de 370.
4. Haz los cuadernos de retos manuales de gabsens. Son de probabilidad pura.

## Lo que enseñan los que quedaron arriba

- **Simple gana.** Ese equipo descartó regresiones con datos de clima por ser distracción.
- **La vida real recorta.** Su estrategia de canasta marcaba unos 135 mil en pruebas y dio 111 mil en vivo.
- **El límite de posición manda.** Vaciar inventario sin ganancia les subió el resultado cerca de 3 %.

> [!tip] Meta sana para la primera vez
> Terminar todas las rondas y publicar un informe honesto. El puesto importa menos que poder explicarlo.

Relaciona [[hacer-mercado]], [[opciones-natenberg]] y [[backtest-honesto]]. Guarda el código con [[git-instantaneas]] y analiza los datos con [[pandas-mckinney]].`.replace(/~/g,'`'),
 fuentes:[['Prosperity 4, anuncio de IMC','https://www.imc.com/us/corporate-news/prosperity-4','Describe el reto y la bolsa de 50,000 dólares.'],['Bases de Prosperity','https://prosperity.imc.com/docs/terms-and-conditions.pdf','Fechas de 2026 y requisitos de inscripción.'],['ericcccsliu/imc-prosperity-2','https://github.com/ericcccsliu/imc-prosperity-2','Informe del segundo lugar en 2024, con ideas y resultados por ronda.'],['jmerle/imc-prosperity-3-backtester','https://github.com/jmerle/imc-prosperity-3-backtester','Backtester abierto para la edición 3.'],['gabsens/IMC-Prosperity-2-Manual','https://github.com/gabsens/IMC-Prosperity-2-Manual','Cuadernos con los retos manuales de 2024.']]
},{
 id:'competencias-quant',
 t:R`Calendario de competencias`,
 tipo:'recurso',
 area:'quant',
 tags:['competencias','fechas','canada'],
 r:R`Cuáles puedes hacer desde Canadá, cuándo son en 2027 y en cuál vale la pena gastar el semestre.`,
 url:'https://www.rotman.utoronto.ca/faculty-and-research/education-labs/bmo-financial-group-finance-research-and-trading-lab/rotman-international-trading-competition/registration/',
 precio:'Gratis con opción de pago',
 nivel:'Intermedio',
 mods:['q4','q5','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de tiempo de febrero a mayo de 2027 con Rotman en febrero, Stevens de marzo a mayo, UChicago en abril y Prosperity en abril según la edición 2026"><rect x="82" y="16" width="226" height="168" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/><path d="M138 42V178M195 42V178M251 42V178" stroke="#fff" stroke-opacity=".25"/><g fill="#fff" font-size="13" text-anchor="middle"><text x="110" y="35">feb</text><text x="167" y="35">mar</text><text x="223" y="35">abr</text><text x="279" y="35">may</text></g><g stroke="#fff" stroke-opacity=".85"><rect class="late" x="115" y="50" width="8" height="22" rx="4" fill="#ffd08a"/><rect x="138" y="84" width="170" height="22" rx="8" fill="url(#g-azul)"/><rect x="210" y="118" width="7" height="22" rx="3.5" fill="#ff9fb8"/><rect x="219" y="152" width="32" height="22" rx="8" fill="url(#g-menta)" stroke-dasharray="4 3"/></g><g fill="#fff" font-size="13" text-anchor="end"><text x="74" y="66">Rotman</text><text x="74" y="100">Stevens</text><text x="74" y="134">UChicago</text><text x="74" y="168">Prosperity</text></g><g fill="#fff" font-size="12"><text x="130" y="66">18 al 20, Toronto</text><text x="222" y="99" text-anchor="middle">en línea</text><text x="224" y="134">9 y 10</text><text x="212" y="168" text-anchor="end">como en 2026</text></g></svg>`,
 md:R`Hay docenas. Con clases encima, elige **una** por semestre y termínala. Fechas consultadas en diciembre de 2026.

| Competencia | Cuándo | Cómo se entra |
| --- | --- | --- |
| **Rotman (RITC)**, Toronto | 18 al 20 de febrero de 2027 | Un equipo por universidad |
| **Stevens HFT**, en línea | Marzo a mayo de 2027 | Solicitud hasta el 15 de febrero; 250 USD por equipo |
| **UChicago** | 9 y 10 de abril de 2027, presencial | Solo primer y segundo año; solicitud hasta el 15 de enero |
| [[imc-prosperity]], en línea | Abril en 2026 | Registro abierto |
| **WorldQuant IQC**, en línea | Abrió el 17 de marzo en 2026 | Equipos de 1 a 4, gratis |

Rotman, Stevens y UChicago salen de sus páginas oficiales. UChicago pide equipos de 3 o 4, que pueden mezclar universidades, con alguien que programe en Python.

## Rotman, la gran cita canadiense

Mercados simulados con casos de liquidez, volatilidad, materias primas y algoritmos. Cuesta **2,000 dólares canadienses por equipo de cuatro**, más impuesto, y cada universidad manda uno. Por eso el camino es tu facultad: pregunta en otoño quién arma el equipo. No pude confirmar si SFU participa hoy.

## La Bolsa de Montreal

Su simulación de opciones es para estudiantes de universidades canadienses, y Beedie ya tuvo tres equipos entre los veinte primeros (la nota no trae fecha). El sitio anuncia que vuelve, sin fechas que yo haya podido confirmar.

## En cuál gastar tu tiempo

> [!pasos] Orden sugerido
> 1. Primer año: Prosperity. Si puedes viajar, UChicago, porque caduca al pasar a tercero.
> 2. Segundo: la simulación de Montreal si reabre, con [[opciones-natenberg]] leído a medias.
> 3. Después: Rotman con equipo de la universidad.

Los datatones de Citadel admiten universidades de Canadá en algunas convocatorias; entrena para ellos en [[kaggle]]. Busca equipo en [[sociedades-sfu]] y en [[comunidades-quant]].`,
 fuentes:[['RITC, registro oficial','https://www.rotman.utoronto.ca/faculty-and-research/education-labs/bmo-financial-group-finance-research-and-trading-lab/rotman-international-trading-competition/registration/','Fechas de 2027, cuotas y un equipo por universidad.'],['UChicago Trading Competition','https://tradingcompetition.uchicago.edu/','Página oficial: fechas de 2027, solicitud y requisito de primer o segundo año.'],['Stevens High Frequency Trading Competition','https://fsc.stevens.edu/hftc/','Página oficial: plazo, calendario y cuota de 250 USD por equipo.'],['2026-2027 Quant Competition Calendar','https://quantchallenges.com/guides/quant-competition-calendar-2026-2027','Calendario externo con más competencias.'],['WorldQuant IQC','https://www.worldquant.com/iqc/','Competencia gratuita de señales, por equipos.'],['Simulación de opciones de la Bolsa de Montreal','https://optionscontest.m-x.ca','Anuncia el regreso del concurso.'],['Three top 20 finishes for Beedie','https://beedie.sfu.ca/blog/?p=9855','Tres equipos de Beedie entre los veinte primeros en esa simulación.']]
},{
 id:'programas-primer-ano',
 t:R`Programas de primer y segundo año`,
 tipo:'recurso',
 area:'quant',
 tags:['programas','fechas','carrera'],
 r:R`Visitas pagadas de pocos días a firmas de trading. Se piden meses antes, cuando casi nadie sabe que existen.`,
 url:'https://www.janestreet.com/join-jane-street/our-programs/fttp/',
 precio:'Gratis',
 nivel:'Desde cero',
 mods:['q0','q1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Calendario del primer año: empiezas en septiembre, FOCUS cierra en noviembre, FTTP cierra en enero y se hace en marzo"><path d="M20 150C70 150 66 112 112 112S160 84 196 84S244 50 300 50" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="16" stroke-linecap="round"/><path d="M20 150C70 150 66 112 112 112S160 84 196 84S244 50 300 50" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 5"/><g stroke="#fff"><path d="M26 138L34 114" stroke-opacity=".6"/><circle cx="24" cy="150" r="9" fill="url(#g-azul)"/><circle cx="112" cy="112" r="11" fill="#ff9fb8"/><circle cx="196" cy="84" r="11" fill="#ff9fb8"/><g class="flota"><circle cx="276" cy="52" r="15" fill="url(#g-menta)"/><path d="M269 52L275 58L285 46" fill="none" stroke-width="2.5"/></g></g><path d="M112 124V140M196 96V112" stroke="#fff" stroke-opacity=".6"/><g fill="#fff" text-anchor="middle"><text x="46" y="106" font-size="13">sep: entras</text><text x="112" y="154" font-size="13">noviembre</text><text x="112" y="170" font-size="12">cierra FOCUS</text><text x="200" y="126" font-size="13">enero</text><text x="200" y="142" font-size="12">cierra FTTP</text><text x="272" y="88" font-size="13">marzo</text><text x="272" y="104" font-size="12">viaje</text></g><rect x="16" y="16" width="150" height="50" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/><text x="91" y="37" font-size="13" fill="#fff" text-anchor="middle">Tienes 10 semanas</text><text x="91" y="54" font-size="12" fill="#fff" text-anchor="middle">desde que entras</text></svg>`,
 md:R`Son estancias cortas para estudiantes sin experiencia: clases, juegos de mercado y contacto con gente de la firma. Después de una visita así, la solicitud de prácticas deja de ser fría.

> [!ojo] El calendario es la trampa
> Los plazos caen entre noviembre y enero. Si entras a la universidad en septiembre, tienes unas diez semanas para enterarte, preparar un currículum y pasar un examen.

## Los que conviene vigilar

Fechas del ciclo 2026-2027, consultadas en diciembre de 2026. Sirven para estimar el siguiente.

- **Jane Street FTTP.** Primer año, con interés en matemática, física, computación u otra área técnica. Nueva York, 21 al 25 de marzo de 2027. Las guías no coinciden en el cierre: Harvard pone el 31 de enero y otra guía el 3. Cuenta con el 3. No piden saber finanzas.
- **Jane Street FOCUS.** Primer año. Nueva York, 11 al 14 de enero de 2027; una guía externa da como cierre el 15 de noviembre. Es para quien tuvo barreras para llegar a ciencias y matemática avanzadas.
- **Five Rings QT Connect.** Nueva York, dos días en marzo o abril; cierre el 4 de enero de 2027. Pide graduarse entre diciembre de 2028 y verano de 2029.
- **Inside HRT.** Primer y segundo año, tres días en Nueva York. En 2026 fue del 18 al 20 de mayo.
- **Optiver FutureFocus Quants.** Chicago, sesiones en marzo y abril de 2027, para quien se gradúa entre diciembre de 2028 y junio de 2030.

## Lo que no pude confirmar

Ninguna página que vi dice con claridad si FTTP acepta a estudiantes de universidades canadienses. Pregúntalo por correo a la firma: es una línea y te ahorra una suposición. De Optiver no encontré una versión para Canadá.

## Qué preparar

- [ ] Currículum de una página, con un proyecto que funcione
- [ ] Respuesta de 150 palabras a "¿por qué trading?"
- [ ] Seis semanas de [[zetamac]] y [[libros-entrevista]]
- [ ] Alguien que te haga [[hacer-mercado]] en voz alta

Si no entras, la preparación sirve igual para [[competencias-quant]]. Para el currículum, un [[proyectos-propios|proyecto propio]] y un repaso en [[ayuda-gratis|la ayuda gratuita de SFU]].`,
 fuentes:[['Jane Street FTTP','https://www.janestreet.com/join-jane-street/our-programs/fttp/','Página oficial del programa.'],['FTTP deadline, Harvard Career Services','https://careerservices.fas.harvard.edu/events/2027/01/31/jane-street-fttp-program-application-deadline/','Pone el cierre el 31 de enero de 2027.'],['Jane Street application process, EP Advisory','https://ep-advisory.com/blog/jane-street-quantitative-trader-application-process/','Pone el cierre el 3 de enero de 2027.'],['QT Connect 2027','https://www.tradermath.org/firms/five-rings/jobs/qt-connect-2027-us-in-new-york-c7c5ba','Copia de la convocatoria de Five Rings.'],['FutureFocus Quants 2027, Optiver','https://www.optiver.com/join-us/jobs/trading/chicago/futurefocus-quants-trading-and-research-2027/','Convocatoria oficial de Chicago.'],['Jane Street FTTP Guide','https://everythingquant.com/guides/jane-street-fttp/','Guía externa con fechas y requisitos de 2027.'],['Quant Insight Programs 2027','https://quantvault.org/quant-early-insight-programs-2027.html','Lista externa de programas y plazos por firma.'],['HRT, oportunidades para estudiantes','https://www.hudsonrivertrading.com/student-opportunities','Describe Inside HRT: tres días para primer y segundo año.']]
},{
 id:'quant-en-vancouver',
 t:R`Quant desde Vancouver`,
 tipo:'concepto',
 area:'quant',
 tags:['canada','vancouver','carrera'],
 r:R`Qué hay cerca, qué hay en Toronto y Montreal, y cómo usar la co-op para entrar por la puerta local.`,
 mods:['x9','q4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres polos en Canadá de oeste a este: Vancouver con fondos sistemáticos, Toronto con bancos y Rotman, Montreal con la bolsa de derivados"><path d="M14 122C40 70 70 96 96 84S150 58 178 78S214 112 236 98S280 60 308 74V132C280 146 250 142 224 150S160 132 128 142S50 146 14 138Z" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"/><path d="M48 116C100 40 170 40 220 130M220 130C236 84 262 76 280 98" fill="none" stroke="#ffd08a" stroke-width="1.8" stroke-dasharray="5 5"/><g stroke="#fff"><g class="flota"><circle cx="48" cy="116" r="24" fill="url(#g-menta)"/><path d="M36 124V114H42V124M45 124V106H51V124M54 124V110H60V124" fill="none" stroke-width="1.8"/></g><circle cx="220" cy="130" r="19" fill="url(#g-azul)"/><circle cx="280" cy="98" r="16" fill="url(#g-lila)"/></g><g fill="#fff" stroke="none"><circle cx="220" cy="130" r="4"/><circle cx="280" cy="98" r="4"/></g><g fill="#fff" text-anchor="middle"><text x="54" y="164" font-size="14">Vancouver</text><text x="60" y="180" font-size="12">fondo sistemático</text><text x="212" y="168" font-size="14">Toronto</text><text x="212" y="184" font-size="12">bancos, Rotman</text><text x="276" y="54" font-size="14">Montreal</text><text x="276" y="70" font-size="12">derivados</text></g><text x="134" y="36" font-size="13" fill="#ffd08a" text-anchor="middle">prácticas y viajes</text></svg>`,
 md:R`Vancouver no es Chicago. Tiene pocos puestos, menos competencia global y una ventaja concreta: puedes trabajar durante el semestre de co-op sin mudarte.

## Lo que vi publicado en la ciudad

- **Connor, Clark & Lunn (CC&L).** Es el nombre que más se repite. Su equipo de acciones cuantitativas ha publicado prácticas de investigación, análisis y desarrollo en Vancouver, una de ellas de 4 a 8 meses desde septiembre de 2026 o enero de 2027. La de desarrollo nombra Python, R, Spark, AWS y kdb+/q.
- **Z1 Tech.** Puesto de trader e investigador cuantitativo, híbrido.
- **NumerixS Quant.** Desarrollo en C++ para datos de mercado en vivo.

Son ofertas que ya aparecían a finales de 2026; algunas pueden estar cerradas. Son exigentes: una de CC&L pide GPA de 3.7 o experiencia en investigación académica, y otras prefieren a quien está cerca de graduarse. Z1 pide más de tres años de experiencia y NumerixS al menos uno, así que te sirven como lista de lo que hay que saber.

## El resto de Canadá

**Toronto** concentra bancos y fondos, y aloja Rotman. **Montreal** tiene la bolsa de derivados, y ahí han publicado puestos Squarepoint y Tower Research.

## Qué señal pide un fondo sistemático

Trabaja con horizontes de días o meses, así que cuenta más la estadística que el cálculo mental. La oferta de investigación de CC&L pide investigación cuantitativa rigurosa y equilibrio entre intuición y validación. Traducido a un proyecto: una pregunta clara, datos limpios, costos incluidos y una sección de por qué podría ser falso. Es [[backtest-honesto]] hecho con cuidado, sobre bases de [[islp]].

> [!pasos] Este semestre
> 1. Guarda tres ofertas locales y subraya lo que se repite.
> 2. Escoge un proyecto que cubra dos de esas líneas.
> 3. Pregunta en la oficina de [[coop-artes|co-op]] quién contrató antes.

Elige entre research y desarrollo con [[roles-quant]].`,
 fuentes:[['CC&L, prácticas de investigación cuantitativa','https://job-boards.greenhouse.io/cclim/jobs/4383943009','Oferta de Vancouver en acciones cuantitativas.'],['CC&L, Quantitative Equity Research Intern','https://www.tealhq.com/job/quantitative-equity-research-intern_7ea1a3b2a6f1b60598357a2071d5f30245f61','Copia de la oferta con la petición de investigación rigurosa.'],['Z1 Tech, Quantitative Trader','https://jobs.lever.co/z1tech/fce47318-07a3-452b-b106-8a33c8559329','Puesto híbrido en Vancouver.'],['NumerixS Quant, desarrollador','https://www.tealhq.com/job/quantitative-developer_7ea1ac3061f0d8b10c0357609ad25ee95b0c4','Puesto en Vancouver con C++ y datos en vivo.'],['Quant Finance Internships Canada','https://everythingquant.com/jobs/canada/internships/','Lista externa de prácticas en Canadá.']]
},{
 id:'opciones-natenberg',
 t:R`Opciones con Natenberg`,
 tipo:'recurso',
 area:'quant',
 tags:['opciones','libros','volatilidad'],
 r:R`El libro con el que aprenden opciones muchos traders, más un curso gratis del MIT para la matemática.`,
 url:'https://www.goodreads.com/book/show/18761978',
 precio:'De pago',
 nivel:'Intermedio',
 mods:['q5','q4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Paridad put-call: comprar una call y vender una put con el mismo precio de ejercicio da una línea recta, igual que un contrato a futuro"><g fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".55"><rect x="8" y="40" width="86" height="104" rx="13"/><rect x="114" y="40" width="86" height="104" rx="13"/></g><rect x="224" y="40" width="88" height="104" rx="13" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/><path d="M16 92H86M122 92H192M232 92H304" stroke="#fff" stroke-opacity=".5"/><path d="M51 48V136M157 48V136M268 48V136" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 4"/><path d="M16 92H51L86 57" fill="none" stroke="#8ec5ff" stroke-width="3.4" stroke-linejoin="round"/><path d="M122 127L157 92H192" fill="none" stroke="#ff9fb8" stroke-width="3.4" stroke-linejoin="round"/><g class="late"><path d="M233 127L303 57" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g><g fill="#fff" text-anchor="middle"><text x="104" y="98" font-size="17">+</text><text x="212" y="98" font-size="17">=</text><text x="51" y="28" font-size="13">Compras call</text><text x="157" y="28" font-size="13">Vendes put</text><text x="268" y="28" font-size="13">Línea recta</text><text x="51" y="157" font-size="12">K</text><text x="157" y="157" font-size="12">K</text><text x="268" y="157" font-size="12">K</text><text x="160" y="185" font-size="14">C − P = S − K·e^(−rT)</text></g></svg>`,
 md:R`**Option Volatility and Pricing**, de Sheldon Natenberg, explica opciones como las usa quien las negocia: primero la intuición, después la fórmula. Reseñas de lectores lo llaman exigente y poco matemático. En un hilo de Wall Street Oasis lo recomiendan antes que *Dynamic Hedging* de Taleb, que supone que ya dominas esto.

**No es para ti** si quieres recetas para operar tu cuenta. Tampoco si aún no manejas valor esperado.

## Cómo leerlo

1. **Vocabulario y estrategias básicas.** Dibuja a mano cada pago al vencimiento.
2. **Modelos de precio y volatilidad.** Aquí está el centro del libro. Dos semanas, sin prisa.
3. **Posiciones sintéticas y arbitraje.** Hasta que la imagen de arriba te parezca obvia.
4. **Sensibilidades** (delta, gamma, theta, vega). Con un cuaderno de Python al lado.
5. Deja sesgo de volatilidad y contratos exóticos para una segunda vuelta.

Media hora diaria, seis semanas.

## La idea que más rinde

Comprar una call y vender una put con el mismo precio y fecha equivale a tener la acción comprada a crédito. Eso es la **paridad put-call**, para opciones europeas sin dividendos:

\(C - P = S - K e^{-rT}\)

Ejemplo: \(S = 100\), \(K = 100\), tasa cero. Si la call vale 6, la put vale 6. Si la ves a 5, algo está mal, o te falta un dato. Ese "me falta un dato" es la respuesta que buscan.

## Con qué combinarlo

- La matemática: el curso 18.642 del MIT, versión 2024, gratis en OCW, con una clase sobre Black-Scholes. Pide lo que ves en [[clp-calculus]] y [[stat-110]].
- La voz de un market maker: el boletín Moontower; buena parte es de pago.
- La práctica: la ronda de opciones de [[imc-prosperity]] y [[hacer-mercado]].

Es teoría para entender mercados, no consejo para operar. Las opciones pueden perder todo lo que pones, y más si las vendes.`,
 fuentes:[['Option Volatility and Pricing en Goodreads','https://www.goodreads.com/book/show/18761978','Reseñas de lectores sobre dificultad y enfoque.'],['Dynamic Hedging or Option Volatility & Pricing','https://www.wallstreetoasis.com/forum/trading/dynamic-hedging-or-option-volatility-pricing','Hilo que recomienda Natenberg antes que Taleb.'],['MIT 18.642, Fall 2024','https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/','Curso abierto de matemática para finanzas.'],['Moontower','https://moontower.substack.com/','Boletín de un antiguo market maker de opciones.']]
},{
 id:'backtest-honesto',
 t:R`Backtest honesto`,
 tipo:'metodo',
 area:'quant',
 tags:['backtesting','estadistica','proyectos'],
 r:R`Cómo probar una estrategia sin engañarte: cuenta tus intentos, separa datos y paga los costos.`,
 mods:['x9','x6','s4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Mejor Sharpe de un año esperado por puro azar según el número de estrategias probadas: 1.5 con diez, 2.5 con cien y 3.2 con mil"><path d="M66 165V143.2L91 126.0L116 111.3L142 98.1L168 86.3L193 76.1L219 66.4L244 57.8L270 49.4L295 41.8V165Z" fill="url(#g-rosa)"/><path d="M40 24V165H306" fill="none" stroke="#fff" stroke-opacity=".6"/><path d="M40 127H306M40 89H306M40 51H306" stroke="#fff" stroke-opacity=".18"/><path d="M66 143.2L91 126.0L116 111.3L142 98.1L168 86.3L193 76.1L219 66.4L244 57.8L270 49.4L295 41.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><g fill="#ffd08a" stroke="#fff"><circle cx="125" cy="106.5" r="6"/><circle cx="210" cy="69.7" r="6"/><circle class="late" cx="295" cy="41.8" r="7"/></g><path d="M40 165H306" stroke="#a8f0c0" stroke-width="3"/><g fill="#fff" font-size="13" text-anchor="middle"><text x="119" y="95">1.5</text><text x="202" y="57">2.5</text><text x="282" y="33">3.2</text><text x="125" y="182">10</text><text x="210" y="182">100</text><text x="290" y="182">1,000</text></g><text x="66" y="182" font-size="12" fill="#fff" text-anchor="middle">intentos</text><text x="300" y="158" font-size="12" fill="#a8f0c0" text-anchor="end">ventaja real: 0</text><g fill="#fff" font-size="12"><text x="47" y="30">Sharpe del mejor</text></g><g fill="#fff" font-size="12" text-anchor="end"><text x="34" y="131">1</text><text x="34" y="93">2</text><text x="34" y="55">3</text></g></svg>`,
 md:R`Un backtest prueba una regla con datos del pasado. Es fácil que mienta, y casi siempre miente a tu favor.

## El error que nadie confiesa

Prueba 100 estrategias sin ninguna ventaja sobre un año de datos. La mejor tendrá, por puro azar, un **Sharpe cercano a 2.5**. Con 1,000 intentos, 3.2. Si publicas solo la ganadora, engañas sin mentir. Bailey y López de Prado formalizaron la corrección: descontar el Sharpe según cuántas veces buscaste (*deflated Sharpe ratio*).

> [!pasos] Protocolo
> 1. **Escribe la hipótesis antes** de abrir los datos: quién paga y por qué seguiría pagando.
> 2. **Guarda el último 30 %** de las fechas y no lo mires.
> 3. **Lleva un diario de intentos.** Cada variante cuenta, también las que borraste.
> 4. **Opera en la barra siguiente.** Si la señal usa el cierre de hoy, compras mañana.
> 5. **Resta costos.** Repite con el doble de costo.
> 6. **Abre el 30 % una sola vez.** Publica lo que salga.

## Lista de trampas

- **Mirar el futuro** (look-ahead bias): usar el máximo del día antes de que termine el día.
- **Supervivencia** (survivorship bias): probar solo con empresas que siguen vivas.
- **Partir al azar.** En series de tiempo, el corte es por fecha.
- **Parámetros mágicos.** Si con 20 días gana y con 19 pierde, no hay nada ahí.

## Un proyecto que sí enseña algo

Elige una idea conocida, aplícale el protocolo y escribe por qué falló. Un informe honesto con resultado nulo muestra más criterio que una curva perfecta. Sirve para [[quant-en-vancouver]] y para la parte de research en [[roles-quant]].

Es [[fuga-de-datos]] con dinero de por medio; el vicio de fondo, buscar hasta encontrar, también lo ves en [[the-effect]]. El vínculo con el tamaño de la apuesta, en [[moneda-kelly]]: si tu ventaja está inflada, apostarás de más.`,
 fuentes:[['The Deflated Sharpe Ratio','https://papers.ssrn.com/abstract=2460551','Corrige el Sharpe por selección entre muchos intentos y por retornos no normales.'],['The Probability of Backtest Overfitting','https://papers.ssrn.com/abstract=2326253','Método para estimar la probabilidad de que un backtest esté sobreajustado.'],['Successful Backtesting of Algorithmic Trading Strategies','https://www.quantstart.com/articles/Successful-Backtesting-of-Algorithmic-Trading-Strategies-Part-I/','Explica sesgos de futuro, supervivencia y optimización.']]
},{
 id:'comunidades-quant',
 t:R`Dónde preguntar y a quién leer`,
 tipo:'comunidad',
 area:'quant',
 tags:['comunidad','foros','noticias'],
 r:R`Foros, un servidor oficial y una lista viva de ofertas, con lo que vale de cada uno y el sesgo que trae.`,
 url:'https://quantnet.com/threads/looking-for-a-group-to-discuss-quant-topics-with.64694/',
 precio:'Gratis',
 nivel:'Desde cero',
 mods:['q1','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Embudo: muchos mensajes de foros entran, un filtro pregunta quién lo dice y qué vende, y salen pocas notas útiles"><g class="flota" stroke="#fff" stroke-opacity=".7"><rect x="14" y="20" width="58" height="26" rx="10" fill="url(#g-azul)"/><rect x="30" y="58" width="62" height="26" rx="10" fill="url(#g-lila)"/><rect x="10" y="96" width="54" height="26" rx="10" fill="url(#g-rosa)"/><rect x="34" y="134" width="58" height="26" rx="10" fill="url(#g-ambar)"/></g><g stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"><path d="M24 33H56M40 71H80M20 109H48M44 147H80"/></g><path d="M112 22L206 70V114L112 164Z" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8"/><g fill="#fff" font-size="13" text-anchor="middle"><text x="156" y="82">¿quién?</text><text x="156" y="99">¿cuándo?</text><text x="156" y="116">¿qué vende?</text></g><path d="M212 92H236M229 85L238 92L229 99" fill="none" stroke="#a8f0c0" stroke-width="2.5"/><g class="late"><rect x="246" y="56" width="58" height="72" rx="12" fill="url(#g-menta)" stroke="#fff"/><path d="M256 74H294M256 88H294M256 102H280" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g><text x="275" y="150" font-size="13" fill="#fff" text-anchor="middle">tu nota</text><text x="52" y="184" font-size="13" fill="#fff" text-anchor="middle">foros</text></svg>`,
 md:R`Internet tiene mucho sobre quant y casi todo viene de gente que vende un curso o presume una oferta. Estos sitios sirven si sabes para qué entrar a cada uno.

| Sitio | Para qué | Sesgo |
| --- | --- | --- |
| **QuantNet** (foro) | Maestrías, materias, dudas largas | Vende sus propios cursos |
| **Wall Street Oasis** | Cómo es cada firma por dentro | Mucho anónimo, mucho ego |
| **Blind** | Procesos y comparación de ofertas | Gente ya empleada, en software sobre todo |
| **Lista de NUFT en GitHub** | Ofertas de verano 2027 con enlaces | Mira sobre todo a Estados Unidos |
| **Discord de QuantConnect** | Dudas de código y backtesting | Usa su plataforma |

La lista la mantiene el club de tecnología financiera de Northwestern. Cuando la abrí en diciembre de 2026 no tenía puestos en Canadá; para eso, [[quant-en-vancouver]].

El Discord de QuantConnect es el único que encontré documentado como oficial por su empresa. Hay otros servidores de estudiantes; de lo que se habla dentro no puedo decirte nada. El enlace de arriba es un hilo de QuantNet que pide justo eso, un grupo para conversar de temas quant.

## Cómo sacarles provecho

1. **Busca antes de preguntar.** Casi toda pregunta de primer año ya tiene hilo.
2. **Pregunta con trabajo hecho.** "Probé esto, me dio 0.42, esperaba 0.5" recibe respuestas; "¿cómo entro a quant?" no.
3. **Guarda la fecha.** Un proceso de 2021 puede ya no existir.
4. **Media hora por semana.** Con alarma.

> [!idea] Lo que más ayuda es pequeño
> Tres compañeros que juegan [[figgie]] los jueves y se hacen [[hacer-mercado]] unos a otros valen más que un servidor de miles. No encontré un club quant en SFU; revisa el directorio en [[sociedades-sfu]]. Para preguntar bien, [[pedir-ayuda]]. Si no existe, empieza por esa mesa.`,
 fuentes:[['QuantNet: Looking for a group to discuss quant topics with','https://quantnet.com/threads/looking-for-a-group-to-discuss-quant-topics-with.64694/','Hilo que pide grupos activos de conversación.'],['northwesternfintech/2027QuantInternships','https://github.com/northwesternfintech/2027QuantInternships','Lista abierta de prácticas para verano de 2027.'],['QuantConnect: Discord','https://www.quantconnect.com/docs/v2/cloud-platform/community/discord.md','Documentación de su servidor oficial.'],['Interview prep material for quant roles, en Blind','https://www.teamblind.com/post/interview-prep-material-for-quant-roles-vfsgxqzw','Ejemplo de hilo de Blind sobre preparación.']]
},{
 id:'plan-quant',
 t:R`Doce semanas para empezar`,
 tipo:'plan',
 area:'quant',
 tags:['plan','habitos','entrevistas'],
 r:R`Cinco horas a la semana durante un semestre, con una prueba al final de cada mes.`,
 mods:['q0','q1','q2','q4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Plan de doce semanas en tres carriles: cálculo mental todo el tiempo, problemas en tres bloques, mercado desde la semana cinco, y una prueba cada cuatro semanas"><g fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"><rect x="78" y="34" width="72" height="136" rx="10"/><rect x="154" y="34" width="72" height="136" rx="10"/><rect x="230" y="34" width="72" height="136" rx="10"/></g><g stroke="#fff" stroke-opacity=".8"><rect x="82" y="46" width="216" height="24" rx="9" fill="url(#g-azul)"/><rect x="82" y="82" width="140" height="24" rx="9" fill="url(#g-ambar)"/><rect x="158" y="118" width="140" height="24" rx="9" fill="url(#g-menta)"/></g><g fill="#fff" font-size="13" text-anchor="end"><text x="70" y="63">Cálculo</text><text x="70" y="99">Problemas</text><text x="70" y="135">Mercado</text></g><g fill="#fff" font-size="12" text-anchor="middle"><text x="114" y="26">sem 1-4</text><text x="190" y="26">sem 5-8</text><text x="266" y="26">sem 9-12</text><text x="190" y="63">10 min al día</text><text x="152" y="99">3 por semana</text><text x="228" y="135">juego y proyecto</text></g><g class="late" fill="#ff9fb8" stroke="#fff"><path d="M150 148L160 158L150 168L140 158Z"/><path d="M226 148L236 158L226 168L216 158Z"/><path d="M302 148L312 158L302 168L292 158Z"/></g><text x="190" y="188" font-size="13" fill="#fff" text-anchor="middle">tres pruebas, una al mes</text></svg>`,
 md:R`Cinco horas por semana caben junto a cuatro materias. Si una semana se complica, conserva los diez minutos diarios y suelta el resto.

## Semana tipo

| Bloque | Tiempo | Qué |
| --- | --- | --- |
| Diario | 5 × 10 min | [[zetamac]], mediana de tres |
| Dos tardes | 2 × 60 min | Problemas de [[libros-entrevista]] |
| Fin de semana | 2 h | Juego de mercado o proyecto |

## Semanas 1 a 4: base

- [ ] Medir puntaje inicial y anotarlo
- [ ] 12 problemas: conteo, condicional, valor esperado
- [ ] Simular la moneda de [[moneda-kelly]] en Python
- [ ] **Prueba:** explicar tres problemas en voz alta, grabado, dos minutos cada uno

## Semanas 5 a 8: decidir

- [ ] 12 problemas más, repitiendo los que fallaste
- [ ] Diez rondas de [[figgie]] con tu predicción escrita
- [ ] Cuatro sesiones de [[hacer-mercado]] con otra persona
- [ ] **Prueba:** examen de 80 preguntas en 8 minutos, con castigo por error

## Semanas 9 a 12: construir

- [ ] Leer el informe de segundo lugar que está en [[imc-prosperity]] y reproducir una idea
- [ ] Un [[backtest-honesto]] pequeño, con diario de intentos
- [ ] Un puzzle de [[puzzles-jane-street]] resuelto y escrito
- [ ] **Prueba:** publicar código e informe de una página

## Cómo saber si seguir

> [!idea] Tres preguntas en la semana 12
> 1. ¿Hiciste al menos nueve semanas de doce?
> 2. ¿Algún problema te enganchó fuera del horario?
> 3. ¿Puedes explicar tu proyecto a alguien que no estudia esto?

Dos respuestas afirmativas: sigue y apunta a los [[programas-primer-ano]]. Una o ninguna: lo aprendido sirve entero para [[mapa-datos]], y ese también es un buen resultado.

Para que el hábito aguante, encájalo en tu [[plan-semanal]].`,
 fuentes:[]
});
