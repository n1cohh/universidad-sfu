// En md el acento agudo ´ se cambia por la comilla invertida del código.
NOTAS.push({
 id:'mapa-codigo',t:R`Mapa: programar de verdad`,tipo:'mapa',area:'codigo',tags:['ruta','programacion'],
 r:R`El orden que recomiendo para pasar de "sé algo de Python" a construir, explicar y defender código tuyo.`,
 mods:['c0','k0','g0','q7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Escalera de cuatro bloques: Python, C, estructuras y problemas, apoyada en una base de terminal, git y depuración">
<rect x="16" y="158" width="288" height="28" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/>
<text x="160" y="177" font-size="13" fill="#fff" text-anchor="middle">terminal · git · depurar</text>
<rect x="20" y="118" width="70" height="36" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/>
<rect x="92" y="92" width="66" height="62" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".7"/>
<rect x="160" y="66" width="72" height="88" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/>
<rect x="234" y="40" width="68" height="114" rx="10" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/>
<text x="55" y="140" font-size="13" fill="#fff" text-anchor="middle">Python</text>
<text x="125" y="118" font-size="13" fill="#fff" text-anchor="middle">C</text>
<text x="125" y="136" font-size="12" fill="#fff" text-anchor="middle">memoria</text>
<text x="196" y="94" font-size="13" fill="#fff" text-anchor="middle">Datos</text>
<text x="196" y="112" font-size="12" fill="#fff" text-anchor="middle">y su costo</text>
<text x="268" y="70" font-size="12" fill="#fff" text-anchor="middle">Problemas</text>
<text x="268" y="88" font-size="12" fill="#fff" text-anchor="middle">nuevos</text>
<path d="M50 104 L118 76 L190 50 L262 24" fill="none" stroke="#a8f0c0" stroke-width="2" stroke-dasharray="5 5"/>
<g class="flota"><circle cx="50" cy="104" r="5" fill="#fff"/><circle cx="118" cy="76" r="5" fill="#fff"/><circle cx="190" cy="50" r="5" fill="#fff"/><circle cx="262" cy="24" r="7" fill="#ffd08a" stroke="#fff"/></g>
<text x="20" y="30" font-size="13" fill="#fff">y siempre un</text><text x="20" y="47" font-size="13" fill="#ffd08a">proyecto propio</text>
</svg>`,
 md:R`Hay cientos de listas de recursos. El riesgo real es empezar ocho cursos y terminar cero. Aquí hay **uno por trabajo**.

## Orden

1. **Python con ejercicios corregidos por máquina.** [[mooc-helsinki]] es la columna. Fija pronto el modelo de [[nombres-y-valores]], de donde sale la mitad de los errores raros.
2. **Herramientas, desde la primera semana.** Terminal con [[missing-semester]], historial con [[git-instantaneas]] y método con [[depurar]]. Se usan a diario y pocos cursos las enseñan.
3. **C, sin prisa.** [[beej-c]] para el lenguaje y [[memoria-en-c]] para la idea central. Vas a entender qué hace Python por ti.
4. **Estructuras y su precio.** [[costo-estructuras]] te dice cuándo un diccionario salva el programa.
5. **Problemas.** [[neetcode]] da la lista y [[tres-pasadas]] la forma de estudiarla. Si te divierte competir, sigue [[usaco-guide]] y asómate al [[club-programacion-sfu]].
6. **Algo tuyo.** [[proyectos-propios]] desde el primer mes. Tus juegos de Roblox ya son proyectos: ponles Git y pruebas.

El calendario de doce semanas está en [[plan-codigo]].

## Qué hacer hoy

- [ ] Abre la parte 1 del MOOC y salta hasta la primera parte donde falles un ejercicio.
- [ ] Crea un repositorio para todo lo que resuelvas.
- [ ] Lee las reglas de [[ia-sin-atrofia]] antes de pedirle código a un asistente.

## Qué ignorar por ahora

- **La lista completa de nueve materias.** [[teachyourselfcs]] vale como mapa a años vista. Este año elige una.
- **CLRS como primer libro.** Es riguroso y largo. Vuelve a él cuando ya demuestres cosas en [[mapa-mate]].
- **Cambiar de lenguaje cada mes.** Python y C cubren lo que necesitas.
- **Problemas de entrevista antes de dominar bucles, funciones y diccionarios.** Se vuelven memoria sin comprensión.

> [!idea] Cómo saber que avanzas
> Mides por programas escritos en un archivo vacío, sin guía al lado. Los vídeos vistos no cuentan.

## Hacia dónde conecta

Para trabajar con tablas y modelos salta a [[mapa-datos]]. Para entrevistas de trading, donde el código convive con probabilidad, a [[mapa-quant]]. Las técnicas de memoria que usas aquí vienen de [[mapa-aprender]]. Qué cursos de computación existen en la universidad está en [[mapa-sfu]], y cobrar por lo que construyes, en [[mapa-dinero]].`.replace(/´/g,'`'),
 fuentes:[['Ask HN: How Sound Is the Teach Yourself CS Learning Resource?','https://news.ycombinator.com/item?id=22286340','Hilo donde se señala que lo más difícil de aprender solo es perseverar']]
},{
 id:'mooc-helsinki',t:R`Python MOOC de Helsinki`,tipo:'recurso',area:'codigo',tags:['python','curso','gratis'],
 r:R`Curso universitario completo de Python en catorce partes, con texto y ejercicios que se corrigen solos.`,
 url:'https://programming-26.mooc.fi/part-1',precio:'Gratis',nivel:'Desde cero',mods:['c0','c2','c3','c5'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Catorce fichas en dos filas: partes 1 a 7 introducción y 8 a 14 avanzado, con el ciclo escribir, probar, corregir debajo">
<text x="20" y="24" font-size="13" fill="#fff">Introducción</text>
<g stroke="#fff" stroke-opacity=".65" fill="url(#g-menta)"><rect x="20" y="32" width="36" height="32" rx="8"/><rect x="60" y="32" width="36" height="32" rx="8"/><rect x="100" y="32" width="36" height="32" rx="8"/><rect x="140" y="32" width="36" height="32" rx="8"/><rect x="180" y="32" width="36" height="32" rx="8"/><rect x="220" y="32" width="36" height="32" rx="8"/><rect x="260" y="32" width="36" height="32" rx="8"/></g>
<g font-size="14" fill="#fff" text-anchor="middle"><text x="38" y="53">1</text><text x="78" y="53">2</text><text x="118" y="53">3</text><text x="158" y="53">4</text><text x="198" y="53">5</text><text x="238" y="53">6</text><text x="278" y="53">7</text></g>
<text x="20" y="86" font-size="13" fill="#fff">Avanzado: clases, juegos</text>
<g stroke="#fff" stroke-opacity=".65" fill="url(#g-azul)"><rect x="20" y="94" width="36" height="32" rx="8"/><rect x="60" y="94" width="36" height="32" rx="8"/><rect x="100" y="94" width="36" height="32" rx="8"/><rect x="140" y="94" width="36" height="32" rx="8"/><rect x="180" y="94" width="36" height="32" rx="8"/><rect x="220" y="94" width="36" height="32" rx="8"/><rect x="260" y="94" width="36" height="32" rx="8"/></g>
<g font-size="14" fill="#fff" text-anchor="middle"><text x="38" y="115">8</text><text x="78" y="115">9</text><text x="118" y="115">10</text><text x="158" y="115">11</text><text x="198" y="115">12</text><text x="238" y="115">13</text><text x="278" y="115">14</text></g>
<g fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"><rect x="20" y="148" width="76" height="30" rx="15"/><rect x="122" y="148" width="76" height="30" rx="15"/><rect x="224" y="148" width="76" height="30" rx="15"/></g>
<g font-size="13" fill="#fff" text-anchor="middle"><text x="58" y="168">escribe</text><text x="160" y="168">prueba</text><text x="262" y="168">corrige</text></g>
<path d="M98 163 H118 M113 158 L119 163 L113 168 M200 163 H220 M215 158 L221 163 L215 168" fill="none" stroke="#a8f0c0" stroke-width="2"/>
<path d="M262 180 Q262 193 250 193 H70 Q58 193 58 184 M53 189 L58 182 L63 189" fill="none" stroke="#ffd08a" stroke-width="2"/>
</svg>`,
 md:R`Es el curso que recomiendo como columna de Python. Lo publica la Universidad de Helsinki. La edición 2026 tiene 14 partes: de la 1 a la 7 son *Introduction to Programming* y de la 8 a la 14 el curso avanzado.

## Por qué este

La mayoría de los cursos explican mucho y piden poco. Este hace lo contrario: texto corto, ejercicio, prueba automática, siguiente. Frente a CS50P, Helsinki tiene más ejercicios y más programación con objetos; CS50P tiene clases en vídeo y dedica una semana a las pruebas (testing).

## Cómo usarlo

> [!pasos] Si ya sabes algo de Python
> 1. Haz los dos últimos ejercicios de cada parte, en orden, sin leer el texto.
> 2. En la primera parte donde falles, detente y hazla completa.
> 3. Sigue sin saltos hasta la 7. Después las partes 8 a 10, de clases y objetos.
> 4. Las partes finales, que terminan en juegos, déjalas para cuando quieras un proyecto.

Reserva bloques de 60 a 90 minutos. Al terminar cada parte, reescribe un ejercicio desde cero al día siguiente, como en [[tres-pasadas]]. Es [[recuperacion-activa]] con teclado.

## Para quién no

Si necesitas una persona en pantalla, usa las clases de [CS50P](https://cs50.harvard.edu/python) y los ejercicios de Helsinki. Si buscas solo análisis de datos, ve por [[mapa-datos]] al acabar la parte 7.

## Con qué se combina

- [[nombres-y-valores]] en cuanto aparezcan las listas.
- [Exercism](https://exercism.org/tracks/python/exercises) para practicar suelto: es gratis y puedes pedir que una persona voluntaria comente tu código. Eso es lo que falta en un corrector automático.
- [[depurar]] desde el primer error que no entiendas.

> [!ojo] Fechas
> La edición 2026 está abierta hasta el final de 2026. Desde enero de 2027 busca la nueva en mooc.fi. Si solo quieres aprender, los ejercicios bastan.`.replace(/´/g,'`'),
 fuentes:[['Python Programming MOOC 2026','https://programming-26.mooc.fi/part-1','Estructura de 14 partes, con introducción y curso avanzado'],['Helsinki MOOC: Python best free course','https://docs.bswen.com/blog/2026-03-17-helsinki-mooc-python-best-free-course','Un autor lo recomienda por sus lecciones de texto y más de 250 ejercicios'],['Python track en Exercism','https://www.exercism.org/tracks/python','Ejercicios gratuitos con análisis automático y mentoría personal']]
},{
 id:'nombres-y-valores',t:R`Nombres y valores`,tipo:'concepto',area:'codigo',tags:['python','memoria'],
 r:R`En Python asignar nunca copia: pega otro nombre al mismo objeto. Entenderlo evita una familia entera de errores.`,
 mods:['c0','c4','c3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Los nombres a y b apuntan a la misma lista, que ahora termina en 4; el nombre c apunta a una copia que sigue en 1, 2, 3">
<g stroke="#fff" stroke-opacity=".75"><rect x="18" y="26" width="48" height="32" rx="16" fill="url(#g-azul)"/><rect x="18" y="76" width="48" height="32" rx="16" fill="url(#g-lila)"/><rect x="18" y="142" width="48" height="32" rx="16" fill="url(#g-menta)"/></g>
<g font-size="17" fill="#fff" text-anchor="middle" font-family="monospace"><text x="42" y="47">a</text><text x="42" y="97">b</text><text x="42" y="163">c</text></g>
<path d="M68 42 C100 42 108 62 134 64 M127 58 L136 64 L127 70" fill="none" stroke="#8ec5ff" stroke-width="2.5"/>
<path d="M68 92 C100 92 108 76 134 72 M125 69 L136 72 L128 79" fill="none" stroke="#d3b5ff" stroke-width="2.5"/>
<path d="M68 158 H134 M127 152 L136 158 L127 164" fill="none" stroke="#a8f0c0" stroke-width="2.5"/>
<rect x="140" y="44" width="164" height="46" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8"/>
<g stroke="#fff" stroke-opacity=".5" fill="url(#g-azul)"><rect x="147" y="51" width="34" height="32" rx="7"/><rect x="186" y="51" width="34" height="32" rx="7"/><rect x="225" y="51" width="34" height="32" rx="7"/></g>
<g class="late"><rect x="264" y="51" width="34" height="32" rx="7" fill="url(#g-rosa)" stroke="#fff"/></g>
<g font-size="16" fill="#fff" text-anchor="middle"><text x="164" y="73">1</text><text x="203" y="73">2</text><text x="242" y="73">3</text><text x="281" y="73">4</text></g>
<text x="140" y="32" font-size="13" fill="#fff" font-family="monospace">b.append(4)</text>
<text x="140" y="110" font-size="13" fill="#fff">un objeto, dos nombres</text>
<rect x="140" y="135" width="126" height="46" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".8"/>
<g stroke="#fff" stroke-opacity=".5" fill="url(#g-menta)"><rect x="147" y="142" width="34" height="32" rx="7"/><rect x="186" y="142" width="34" height="32" rx="7"/><rect x="225" y="142" width="34" height="32" rx="7"/></g>
<g font-size="16" fill="#fff" text-anchor="middle"><text x="164" y="164">1</text><text x="203" y="164">2</text><text x="242" y="164">3</text></g>
<text x="292" y="163" font-size="12" fill="#fff" text-anchor="middle">copia</text>
</svg>`,
 md:R`Predice qué imprime esto antes de seguir leyendo:

´´´python
a = [1, 2, 3]
b = a
c = list(a)
b.append(4)
print(a, c)
´´´

Sale ´[1, 2, 3, 4] [1, 2, 3]´. La línea ´b = a´ no creó otra lista: le puso un segundo nombre a la misma. Ned Batchelder lo resume en una regla: **la asignación nunca copia datos**.

## Las tres reglas

1. Un nombre apunta a un objeto. Varios nombres pueden apuntar al mismo.
2. **Cambiar** (mutate) el objeto se ve desde todos sus nombres: ´append´, ´d[k] = v´, ´sort()´.
3. **Reasignar** (rebind) mueve un solo nombre: después de ´b = []´, ´a´ sigue igual.

Los números, textos y tuplas parecen comportarse distinto porque no tienen operaciones que los cambien por dentro. La regla de asignación es la misma.

## Dónde muerde

- Pasar una lista a una función: la función recibe el mismo objeto y puede modificarlo.
- ´[[0]*3]*3´: tres nombres para una única fila.
- Un argumento por defecto como ´def f(x, acc=[])´: esa lista se comparte entre llamadas.
- ´list(a)´ copia un nivel. Las listas de adentro siguen compartidas.

## Cómo fijarlo

Pega el ejemplo en [Python Tutor](https://pythontutor.com/visualize.html), avanza paso a paso y dibuja las flechas en papel **antes** de cada clic. Con diez minutos y cinco ejemplos suele bastar. Python Tutor también dibuja punteros de C, así que te acompaña hasta [[memoria-en-c]].

Cuando el modelo te salga natural, *Fluent Python* de Luciano Ramalho es el siguiente libro. Las reseñas coinciden en que no es para empezar; el [capítulo 1 se ofrece gratis](https://www.thoughtworks.com/en-gb/insights/books/fluent-python-2nd-edition).

> [!idea] Conexión
> En pandas pasa algo parecido con vistas y copias. Lo verás en [[mapa-datos]]. Y muchos errores "imposibles" de [[depurar]] son un nombre compartido sin querer.`.replace(/´/g,'`'),
 fuentes:[['Facts and myths about Python names and values','https://nedbatchelder.com/text/names1.html','La asignación nunca copia datos; varios nombres pueden referirse al mismo valor'],['Python Tutor','https://pythontutor.com/articles/python-visualizer.html','Dibuja marcos y objetos paso a paso mientras corre el programa'],['Reseña de Fluent Python en ACCU','https://accu.org/bookreviews/2023/wiesenhuetter_2005','Lo sitúa para quien ya ha escrito programas en Python']]
},{
 id:'beej-c',t:R`Beej's Guide to C`,tipo:'recurso',area:'codigo',tags:['c','libro','gratis'],
 r:R`Libro gratuito y con humor para aprender C cuando ya programas en otro lenguaje.`,
 url:'https://beej.us/guide/bgc/html/',precio:'Gratis',nivel:'Intermedio',mods:['k0','k2','k3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Arreglo de cuatro enteros en direcciones 100, 104, 108 y 112; p apunta a 100, p más 2 a 108, y p más 4 cae fuera del arreglo">
<text x="20" y="26" font-size="13" fill="#fff" font-family="monospace">int a[4]; int *p = a;</text>
<g stroke="#fff" stroke-opacity=".7" fill="url(#g-azul)"><rect x="20" y="92" width="52" height="44" rx="10"/><rect x="76" y="92" width="52" height="44" rx="10"/><rect x="188" y="92" width="52" height="44" rx="10"/></g>
<rect x="132" y="92" width="52" height="44" rx="10" fill="url(#g-menta)" stroke="#fff"/>
<g class="late"><rect x="248" y="92" width="52" height="44" rx="10" fill="url(#g-rosa)" stroke="#ff9fb8" stroke-width="2" stroke-dasharray="5 4"/></g>
<g font-size="18" fill="#fff" text-anchor="middle"><text x="46" y="120">7</text><text x="102" y="120">3</text><text x="158" y="120">9</text><text x="214" y="120">5</text><text x="274" y="120">?</text></g>
<g font-size="12" fill="#fff" fill-opacity=".85" text-anchor="middle"><text x="46" y="152">100</text><text x="102" y="152">104</text><text x="158" y="152">108</text><text x="214" y="152">112</text><text x="274" y="152">116</text></g>
<g font-size="14" fill="#fff" text-anchor="middle" font-family="monospace"><text x="46" y="58">p</text><text x="158" y="58">p+2</text><text x="274" y="58">p+4</text></g>
<path d="M46 64 V86 M41 80 L46 88 L51 80" stroke="#8ec5ff" stroke-width="2.5" fill="none"/>
<path d="M158 64 V86 M153 80 L158 88 L163 80" stroke="#a8f0c0" stroke-width="2.5" fill="none"/>
<path d="M274 64 V86 M269 80 L274 88 L279 80" stroke="#ff9fb8" stroke-width="2.5" fill="none"/>
<text x="20" y="182" font-size="13" fill="#fff">+1 avanza 4 bytes, un int</text><text x="300" y="182" font-size="13" fill="#ff9fb8" text-anchor="end">fuera: error</text>
</svg>`,
 md:R`C es pequeño, y un buen libro corto basta. Este lo escribe Brian "Beej" Hall, se lee gratis en la web o en PDF, y está dirigido a quien ya conoce otro lenguaje. La versión en línea que encontré es la 0.10.5, de abril de 2026.

## Cómo usarlo

El propio autor aconseja seguir el tutorial en orden al principio; más adelante el orden importa menos.

> [!pasos] Mi recorrido
> 1. Primeros capítulos, hasta funciones: una tarde. Ya sabes programar, solo cambia la sintaxis.
> 2. Punteros, arreglos y cadenas: una semana. Escribe cada ejemplo a mano.
> 3. Estructuras y memoria dinámica (´malloc´, ´free´): otra semana, junto con [[memoria-en-c]].
> 4. Para ahí y construye una lista enlazada, una pila y una tabla hash.

Lo demás úsalo como consulta. El segundo volumen es una referencia de la biblioteca estándar.

## Compila siempre así

´´´bash
gcc -g -Wall -Wextra -fsanitize=address prog.c -o prog
´´´

La opción ´-fsanitize=address´ activa AddressSanitizer: cuando lees fuera de un arreglo o usas memoria ya liberada, el programa se detiene y te dice la línea. Sin ella, C puede seguir como si nada con un dato basura. Para aprender, esa diferencia vale más que cualquier capítulo.

## Para quién no

Si nunca has programado, empieza por [[mooc-helsinki]]. Si prefieres clases en vídeo con tareas, la semana 4 de [CS50x](https://cs50.harvard.edu/x/weeks/4) cubre punteros, stack, heap y desbordamientos.

## Qué te da

El temario de primavera de 2026 de CMPT 125 en SFU incluye comandos de Linux e introducción a C, así que esto y [[missing-semester]] te adelantan trabajo si tomas ese curso ([[mapa-sfu]]). Y aunque no lo tomes, entenderás por qué unas operaciones cuestan más que otras: [[costo-estructuras]]. Lo de escribir cada ejemplo a mano sigue la idea de [[ejemplos-resueltos]].`.replace(/´/g,'`'),
 fuentes:[["Beej's Guide to C Programming",'https://beej.us/guide/bgc/html/','Texto completo gratuito, versión 0.10.5'],['Prólogo de la guía','https://beej.us/guide/bgc/html/split/foreword.html','Recomienda seguir el tutorial en orden y dice para quién está escrito'],['Understanding AddressSanitizer, Trail of Bits','https://blog.trailofbits.com/2024/05/16/understanding-addresssanitizer-better-memory-safety-for-your-code/','GCC y Clang aceptan la opción y detecta desbordes y uso tras liberar'],['CMPT 125, temario de primavera 2026','https://www.cs.sfu.ca/~ishinkar/teaching/spring26/cmpt125/syllabus.html','Incluye comandos básicos de Linux e introducción a C']]
},{
 id:'memoria-en-c',t:R`Punteros, stack y heap`,tipo:'concepto',area:'codigo',tags:['c','memoria','punteros'],
 r:R`Quién crea cada dato, quién lo borra y qué pasa cuando una flecha apunta a algo que ya no existe.`,
 mods:['k1','k2','k3','k4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="A la izquierda el stack con dos marcos; a la derecha el heap con un bloque vivo señalado por p y otro liberado señalado por q, que queda colgando">
<rect x="14" y="30" width="122" height="156" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/>
<rect x="184" y="30" width="122" height="156" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/>
<text x="75" y="21" font-size="14" fill="#fff" text-anchor="middle">stack</text><text x="245" y="21" font-size="14" fill="#fff" text-anchor="middle">heap</text>
<rect x="24" y="108" width="102" height="66" rx="11" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="34" y="126" font-size="12" fill="#fff">main</text>
<rect x="24" y="42" width="102" height="58" rx="11" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".7"/><text x="34" y="60" font-size="12" fill="#fff">crear()</text>
<rect x="84" y="60" width="32" height="28" rx="7" fill="url(#g-cristal)" stroke="#fff"/><text x="100" y="79" font-size="14" fill="#fff" text-anchor="middle" font-family="monospace">p</text>
<rect x="84" y="134" width="32" height="28" rx="7" fill="url(#g-cristal)" stroke="#fff"/><text x="100" y="153" font-size="14" fill="#fff" text-anchor="middle" font-family="monospace">q</text>
<rect x="196" y="46" width="98" height="46" rx="11" fill="url(#g-menta)" stroke="#fff"/><text x="245" y="67" font-size="13" fill="#fff" text-anchor="middle">bloque vivo</text><text x="245" y="83" font-size="12" fill="#fff" text-anchor="middle" font-family="monospace">malloc</text>
<rect x="196" y="124" width="98" height="46" rx="11" fill="none" stroke="#ff9fb8" stroke-width="2" stroke-dasharray="6 5"/><text x="245" y="145" font-size="13" fill="#fff" text-anchor="middle">ya liberado</text><text x="245" y="161" font-size="12" fill="#ff9fb8" text-anchor="middle" font-family="monospace">free</text>
<path d="M118 72 H188 M181 66 L190 72 L181 78" fill="none" stroke="#a8f0c0" stroke-width="3"/>
<g class="late"><path d="M118 148 H188 M181 142 L190 148 L181 154" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-dasharray="6 4"/></g>
</svg>`,
 md:R`Un puntero es una variable que guarda una dirección. Lo difícil viene después: **¿sigue existiendo lo que hay en esa dirección?**

## Las dos zonas

| | Stack | Heap |
|---|---|---|
| Se crea | al llamar una función | con ´malloc´ |
| Se borra | solo, al volver la función | cuando tú llamas a ´free´ |
| Sirve para | datos cortos, de tamaño conocido | datos grandes o que sobreviven a la función |

En Python casi todo vive en el heap y lo limpia el intérprete. En C esa tarea es tuya.

## Los cuatro errores que cubren casi todo

1. **Devolver la dirección de una variable local.** El marco (frame) desaparece y la flecha queda colgando.
2. **Usar tras liberar** (use after free): el bloque ya es de otro.
3. **Pasarse del final** (buffer overflow): escribes encima de un vecino.
4. **Fuga** (leak): pierdes la última flecha a un bloque sin haberlo liberado.

AddressSanitizer, explicado en [[beej-c]], detecta los tres últimos en muchos casos.

## La disciplina que funciona

> [!pasos] Dueño y dibujo
> 1. Por cada ´malloc´, escribe en un comentario quién es el dueño: la función que hará ´free´.
> 2. Dibuja cajas y flechas antes de escribir ´lista->sig´.
> 3. Después de ´free(p)´, pon ´p = NULL´.
> 4. Corre los casos vacío, de un elemento y de dos.

[Python Tutor](https://pythontutor.com/visualize.html/cpp.html) dibuja estas flechas para C y puede mostrar las direcciones. Predice el dibujo y luego compruébalo. Un estudio de 2025 señala que a principiantes estos diagramas todavía pueden abrumarlos: usa programas de menos de 15 líneas y tápalos antes de predecir ([[recuperacion-activa]]).

## Por qué importa fuera de C

Es la misma idea de [[nombres-y-valores]], ahora con las tripas a la vista. También explica por qué insertar al inicio de una lista cuesta tanto, en [[costo-estructuras]], y es la base de cualquier trabajo de baja latencia que veas en [[mapa-quant]].`.replace(/´/g,'`'),
 fuentes:[['How the Python Tutor visualizer can help in C or C++ courses','https://pythontutor.com/articles/c-cpp-visualizer.html','Muestra punteros, memoria sin inicializar y accesos fuera de rango'],['From Code to Concept (arXiv 2509.26466)','https://arxiv.org/html/2509.26466v1','Principiantes siguen reportando sentirse abrumados por diagramas de memoria muy concretos'],['AddressSanitizer, lectura de la Universidad de Rochester','https://cs.rochester.edu/u/sree/courses/csc-252-452/fall-2022/asan_reading.html','Ejemplos de desborde y uso tras liberar con la salida esperada']]
},{
 id:'costo-estructuras',t:R`Lo que cuesta cada estructura`,tipo:'concepto',area:'codigo',tags:['estructuras','big-o','algoritmos'],
 r:R`Buscar en una lista, en una lista ordenada o en un diccionario: la elección que decide si tu programa tarda un segundo o una hora.`,
 mods:['c7','g0','g1','g2','g3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Pasos para buscar según n: la lista crece en línea recta hasta 32, la búsqueda binaria llega a 5 y el diccionario se queda en 1">
<rect x="36" y="22" width="206" height="150" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/>
<path d="M44 165 L234 35 L234 165 Z" fill="url(#g-rosa)" opacity=".45"/>
<path d="M44 165 H236 M44 165 V30" stroke="#fff" stroke-opacity=".6" fill="none"/>
<path d="M44 165 L234 35" stroke="#ff9fb8" stroke-width="3" fill="none"/>
<path d="M50 165 L56 160.9 L68 156.9 L91.5 152.8 L139 148.8 L186.5 146.4 L234 144.7" stroke="#8ec5ff" stroke-width="3" fill="none" stroke-linejoin="round"/>
<path d="M50 160.9 H234" stroke="#a8f0c0" stroke-width="3" fill="none"/>
<circle cx="234" cy="35" r="5" fill="#ff9fb8" stroke="#fff"/><circle cx="234" cy="144.7" r="5" fill="#8ec5ff" stroke="#fff"/><circle cx="234" cy="160.9" r="5" fill="#a8f0c0" stroke="#fff"/>
<text x="248" y="40" font-size="13" fill="#fff">lista 32</text><text x="248" y="143" font-size="13" fill="#fff">binaria 5</text><text x="248" y="165" font-size="13" fill="#fff">dict 1</text>
<text x="44" y="16" font-size="12" fill="#fff">pasos</text><text x="44" y="190" font-size="12" fill="#fff">n = 0</text><text x="234" y="190" font-size="12" fill="#fff" text-anchor="end">n = 32</text>
</svg>`,
 md:R`Casi toda la optimización que harás en tus primeros años es cambiar una estructura por otra. Para acertar necesitas esta tabla y una regla.

| Operación | ´list´ | ´dict´ / ´set´ | Árbol equilibrado | Heap |
|---|---|---|---|---|
| Buscar un valor | \(O(n)\) | \(O(1)\) medio | \(O(\log n)\) | \(O(n)\) |
| Insertar | \(O(1)\) al final, \(O(n)\) al inicio | \(O(1)\) medio | \(O(\log n)\) | \(O(\log n)\) |
| Mínimo | \(O(n)\) | \(O(n)\) | \(O(\log n)\) | \(O(1)\) |

Desde hace poco la [documentación oficial de Python](https://docs.python.org/3/library/time-complexity.html) tiene esta información para sus tipos, así que ya no hay que fiarse de tablas ajenas. Avisa de que el \(O(1)\) del diccionario es un promedio: si todas las claves chocan, sube a \(O(n)\).

## La regla

> [!idea] Pregunta qué operación repites más
> ¿Buscar por clave? ´dict´. ¿Entrar y salir por los dos extremos? ´collections.deque´. ¿Sacar siempre el menor? ´heapq´. ¿Rangos en orden? Lista ordenada con ´bisect´.

El caso clásico: ´if x in lista´ dentro de un bucle. Con 100 000 elementos son hasta diez mil millones de comparaciones. Con un ´set´, unas cien mil búsquedas.

## Compruébalo tú

Mide con ´timeit´ para \(n = 10^3, 10^4, 10^5\). Si al multiplicar \(n\) por 10 el tiempo sube por 10, es lineal; si sube por 100, cuadrático.

## Para ir a fondo

[Algorithms, Part I](https://www.coursera.org/learn/algorithms-part1/reviews?page=5), de Princeton, es el curso que elegiría: gratis según su ficha. En las reseñas elogian las clases y las tareas, y avisan de que es difícil y de que pide Java. Si prefieres libro, Skiena es más práctico y CLRS más formal.

Implementa cada estructura una vez en C, con [[memoria-en-c]]. Luego úsala en [[neetcode]] y en [[proyectos-propios]]. La notación se apoya en los límites de [[mapa-mate]]. La tabla se memoriza bien en tarjetas: [[escribir-tarjetas]].`.replace(/´/g,'`'),
 fuentes:[['Time complexity of operations on built-in types','https://docs.python.org/3/library/time-complexity.html','Costos oficiales de list y dict en CPython, con sus casos peores'],['Opiniones de Algorithms, Part I','https://coursera.org/learn/algorithms-part1/reviews?page=10','Alumnos elogian clases y tareas y avisan de la dificultad y de Java'],["Algorithms books: one size doesn't fit all, Fabien Sanglard",'https://fabiensanglard.net/algorithms_and_datastructures','Compara varios libros de algoritmos según el lector']]
},{
 id:'neetcode',t:R`NeetCode 150 y los patrones`,tipo:'recurso',area:'codigo',tags:['entrevistas','algoritmos','patrones'],
 r:R`Lista de 150 problemas agrupados por patrón, cada uno con vídeo gratuito. La que yo elegiría para entrevistas.`,
 url:'https://neetcode.io/roadmap',precio:'Gratis con opción de pago',nivel:'Intermedio',mods:['q7','g3','g4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ventana deslizante de tamaño 3 sobre 2, 1, 5, 1, 3, 2: las sumas son 8, 7, 9 y 6, y la mejor es 9">
<text x="20" y="24" font-size="13" fill="#fff">ventana deslizante, k = 3</text>
<g stroke="#fff" stroke-opacity=".6" fill="url(#g-azul)"><rect x="22" y="44" width="42" height="40" rx="9"/><rect x="69" y="44" width="42" height="40" rx="9"/><rect x="116" y="44" width="42" height="40" rx="9"/><rect x="163" y="44" width="42" height="40" rx="9"/><rect x="210" y="44" width="42" height="40" rx="9"/><rect x="257" y="44" width="42" height="40" rx="9"/></g>
<g font-size="18" fill="#fff" text-anchor="middle"><text x="43" y="70">2</text><text x="90" y="70">1</text><text x="137" y="70">5</text><text x="184" y="70">1</text><text x="231" y="70">3</text><text x="278" y="70">2</text></g>
<g class="late"><rect x="111" y="38" width="146" height="52" rx="14" fill="url(#g-ambar)" fill-opacity=".45" stroke="#ffd08a" stroke-width="2.5"/></g>
<path d="M184 92 V104 M179 99 L184 106 L189 99" stroke="#ffd08a" stroke-width="2" fill="none"/>
<g stroke="#fff" stroke-opacity=".6"><rect x="66" y="126" width="36" height="48" rx="7" fill="url(#g-lila)"/><rect x="116" y="132" width="36" height="42" rx="7" fill="url(#g-lila)"/><rect x="166" y="120" width="36" height="54" rx="7" fill="url(#g-ambar)"/><rect x="216" y="138" width="36" height="36" rx="7" fill="url(#g-lila)"/></g>
<g font-size="14" fill="#fff" text-anchor="middle"><text x="84" y="156">8</text><text x="134" y="158">7</text><text x="184" y="153">9</text><text x="234" y="161">6</text></g>
<text x="14" y="154" font-size="12" fill="#fff">sumas</text>
<text x="160" y="193" font-size="12" fill="#fff" text-anchor="middle">entra uno, sale uno: O(n)</text>
</svg>`,
 md:R`Los problemas de entrevista parecen infinitos, pero giran alrededor de unas pocas ideas: tabla hash, dos punteros, ventana deslizante, búsqueda binaria, árboles, grafos y programación dinámica. NeetCode las ordena en un mapa y cada problema de su lista tiene un vídeo gratis.

## Qué lista elegir

| Lista | Cuándo |
|---|---|
| Blind 75 | Menos de un mes y base sólida |
| Grind 75 | Quieres ajustar horas y semanas; la hizo la misma persona que Blind 75 |
| **NeetCode 150** | Aprendes el patrón por primera vez; contiene Blind 75 y añade 75 |

Elige **una**. PracHub, que también vende preparación, lo dice bien: acabar las tres da repetición y no prueba que resuelvas algo desconocido.

## Cómo usarla

1. Entra por el [mapa](https://neetcode.io/roadmap), de arriba abajo. Empieza por arreglos y tablas hash.
2. En cada patrón: mira el vídeo de **un** problema, resuelve tres o cuatro sin ayuda con [[tres-pasadas]].
3. Al cerrar el patrón, escribe su **señal**: "subarreglo contiguo" sugiere ventana, "ordenado" sugiere binaria.
4. Cada semana resuelve un problema al azar de otra fuente, sin saber el patrón ([[practica-intercalada]]).

Uno al día durante cinco meses rinde más que seis diarios en un mes de pánico.

> [!ojo] Sobre pagar
> Una comparación en dev.to, de una cuenta que promueve un competidor, también concluye que a la mayoría le basta NeetCode gratis más LeetCode. Empieza por ahí.

## Para quién no

Si dudas al escribir un bucle o un diccionario, vuelve a [[mooc-helsinki]]. Si vas a competir, [[usaco-guide]] pide más.

## Lo que la lista no entrena

Pensar en voz alta. Jane Street publica una [entrevista de ejemplo](https://www.janestreet.com/mock-interview) en vídeo: un conversor de unidades que se diseña conversando, sin truco escondido. Para puestos de trading manda además la probabilidad: [[mapa-quant]]. Repasa los costos en [[costo-estructuras]].`.replace(/´/g,'`'),
 fuentes:[['How to Prepare for Coding Interviews, NeetCode','https://blog.neetcode.io/p/prepare-coding-interviews','El autor remite al mapa y dice que cada problema tiene solución en vídeo gratis'],['Grind 75 vs Blind 75 vs NeetCode 150, PracHub','https://prachub.com/resources/grind-75-vs-blind-75-vs-neetcode-150-which-list-should-you-finish','Relación entre las listas y consejo de dominar una sola'],['Best NeetCode Pro alternatives','https://dev.to/alex_hunter_44f4c9ed6671e/best-neetcode-pro-alternatives-in-2026-free-paid-options-compared-134n','Comparación escrita desde un competidor; para la mayoría, lo gratuito alcanza'],['Software Engineering Interviews at Jane Street','https://blog.janestreet.com/interviewing-at-jane-street/','Piden código en un lenguaje real, no pseudocódigo']]
});
NOTAS.push({
 id:'tres-pasadas',t:R`Tres pasadas por problema`,tipo:'metodo',area:'codigo',tags:['practica','entrevistas','memoria'],
 r:R`Un protocolo para que cada problema difícil te deje algo: intentar con reloj, rehacer sin mirar y volver días después.`,
 mods:['q7','c7','k5'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres pasadas: hoy 35 minutos, mañana 20 y a la semana 10, con barras que se acortan">
<rect x="14" y="20" width="292" height="150" rx="18" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".45"/>
<rect x="38" y="44" width="56" height="106" rx="12" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".8"/>
<rect x="132" y="90" width="56" height="60" rx="12" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/>
<rect x="226" y="120" width="56" height="30" rx="12" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/>
<g font-size="15" fill="#fff" text-anchor="middle"><text x="66" y="92">35</text><text x="160" y="120">20</text><text x="254" y="140">10</text></g>
<g font-size="12" fill="#fff" text-anchor="middle"><text x="66" y="110">min</text><text x="160" y="136">min</text></g>
<path d="M100 56 C124 56 144 64 156 80 M145 78 L158 84 L159 70" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2"/>
<path d="M194 104 C218 100 238 102 250 110 M240 111 L252 113 L250 101" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2"/>
<text x="224" y="46" font-size="13" fill="#fff" text-anchor="middle">mismo problema,</text><text x="230" y="63" font-size="13" fill="#fff" text-anchor="middle">archivo vacío</text>
<g font-size="13" fill="#fff" text-anchor="middle"><text x="66" y="190">hoy</text><text x="160" y="190">mañana</text><text x="254" y="190">en 7 días</text></g>
</svg>`,
 md:R`Leer una solución da sensación de entender. La prueba llega cuando cierras la pestaña.

> [!pasos] El protocolo
> 1. **Hoy, hasta 35 minutos.** Repite el enunciado con tus palabras, resuelve un ejemplo a mano, escribe la versión lenta y pregúntate qué trabajo repite.
> 2. **Si te atascas**, abre solo la pista o la categoría. Diez minutos más.
> 3. **Si sigue sin salir**, lee la solución, ciérrala y escríbela desde cero.
> 4. **Mañana**: archivo vacío, sin mirar. Meta: 20 minutos.
> 5. **En siete días**: otra vez. Si sale en 10, archívalo. Si falla, vuelve al paso 4.

Los minutos son metas mías; ajústalos.

## De dónde sale

Es una versión ordenada de lo que cuentan practicantes. En Hacker News alguien propone media hora por problema y, si no sale, leer la solución, reimplementarla y pensar en la idea de fondo. Otro resolvía dos o tres al día en papel, con una hora de tope. En Codeforces hay desacuerdo: unos fijan un límite y otros piden no mirar el editorial hasta estar atascado del todo. Un límite funciona mejor si estás empezando, porque un problema imposible puede comerse la tarde.

La evidencia de laboratorio también pide matices. Recordar sin mirar ayuda claramente a retener; para habilidades de resolución aprendidas con ejemplos, un estudio de 2023 no encontró ventaja. Por eso el protocolo mezcla ejemplos resueltos y reescritura.

## Qué anotar

Una línea por problema en tu repositorio:

´´´text
two-sum | señal: buscar complemento | idea: dict | fallo: índice repetido
´´´

La columna **fallo** es la que estudias antes de una entrevista.

## Dónde aplicarlo

En la lista de [[neetcode]], en los ejercicios de [[mooc-helsinki]] y en las demostraciones de [[mapa-mate]]. El calendario de repasos se explica en [[mapa-aprender]]. Si el código falla y no sabes por qué, cambia de modo y abre [[depurar]].`.replace(/´/g,'`'),
 fuentes:[['Ask HN: Better Way to Practice Leetcode?','https://news.ycombinator.com/item?id=40906680','Hilo con consejos de práctica'],['Ask HN: How to not fail on coding interview questions?','https://news.ycombinator.com/item?id=17333697','Hilo con rutinas personales de preparación'],['How to practice competitive programming, SuperJ6','https://codeforces.com/blog/entry/116371','Guía y debate sobre dificultad y uso del editorial'],['Retrieval practice y resolución de problemas, Frontiers 2023','https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1093653/pdf','No halló efecto de recuperación en una prueba posterior de resolución']]
},{
 id:'usaco-guide',t:R`USACO Guide y CSES`,tipo:'recurso',area:'codigo',tags:['competitiva','algoritmos','gratis'],
 r:R`La ruta gratuita mejor ordenada para programación competitiva, con problemas elegidos por tema y dificultad.`,
 url:'https://usaco.guide/',precio:'Gratis',nivel:'Intermedio',mods:['g4','g5','c6','c7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Curva de probabilidad de resolver según la dificultad: 50 por ciento a tu nivel y entre 30 y 40 por ciento un poco por encima, la zona para practicar">
<rect x="32" y="22" width="266" height="146" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/>
<rect x="187" y="28" width="26" height="132" rx="6" fill="url(#g-menta)" stroke="#a8f0c0"/>
<path d="M40 160 H292 M40 160 V30" stroke="#fff" stroke-opacity=".55" fill="none"/>
<path d="M165 160 V100 H40" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 4" fill="none"/>
<path d="M40 51 C52 53.5 61 55.5 71 58 C82 61 92 65 102.5 69 C113 73 124 78 134 83 C145 88 155 94 165 100 C175 106 186 111.5 196 117 C206 122 217 127 227.5 131 C238 135 248 139 259 142 C269 144.8 280 147 290 149" stroke="#8ec5ff" stroke-width="3" fill="none"/>
<circle cx="165" cy="100" r="5" fill="#fff"/><circle class="late" cx="200" cy="119" r="7" fill="#a8f0c0" stroke="#fff"/>
<text x="46" y="94" font-size="12" fill="#fff">50 %</text>
<text x="220" y="48" font-size="13" fill="#fff">tu banda</text><text x="220" y="65" font-size="13" fill="#a8f0c0">30–40 %</text>
<text x="165" y="186" font-size="12" fill="#fff" text-anchor="middle">tu nivel</text><text x="36" y="186" font-size="12" fill="#fff">fácil</text><text x="296" y="186" font-size="12" fill="#fff" text-anchor="end">difícil</text>
<text x="40" y="16" font-size="12" fill="#fff">probabilidad de resolverlo sin ayuda</text>
</svg>`,
 md:R`La programación competitiva es resolver problemas de algoritmos con límite de tiempo. Entrena justo lo que las listas de entrevista no: enfrentarte a algo que nunca has visto.

USACO es la olimpiada de informática de Estados Unidos, y esta guía, hecha para prepararla, sirve a cualquiera. Tiene secciones de Intro a Advanced.

## Cómo usarla

> [!pasos] Ruta
> 1. En *General*, abre [Expected Knowledge](https://usaco.guide/general/expected-knowledge). Propone problemas introductorios de CSES, una colección finlandesa gratuita.
> 2. Haz **Bronze** completo: simulación, búsqueda exhaustiva, ordenar.
> 3. Sigue con **Silver**: sumas prefijas, búsqueda binaria, grafos.
> 4. Para ahí. Gold y Platinum rinden solo si compites.

La propia guía dice que no todo es esencial y que puedes saltarte lo opcional. Como libro de apoyo, el *Competitive Programmer's Handbook* de Antti Laaksonen es gratis en PDF.

## Elegir la dificultad

En Codeforces, SuperJ6 recomienda la banda donde resuelves por tu cuenta entre el 30 y el 40 %. La curva del dibujo es la fórmula Elo clásica: a tu nivel, 50 %; 100 puntos arriba, 36 %; 200 arriba, 24 %. Así que esa banda cae unos 100 puntos por encima de ti, y +200 ya es exigente.

## ¿Te conviene?

- **Sí**, si disfrutas los acertijos o apuntas a trading cuantitativo: el hábito de razonar bajo reloj se parece al de [[mapa-quant]].
- **No todavía**, si buscas un trabajo de datos este año. Ahí rinden más [[mapa-datos]] y [[proyectos-propios]].

> [!tip] Lenguaje
> Python vale para Bronze y buena parte de Silver. Más arriba el límite de tiempo empuja a C++.

Trabaja cada problema fallido con [[tres-pasadas]]. Entrenar con gente cambia todo: [[club-programacion-sfu]]. Si tu meta es una entrevista normal, basta con [[neetcode]].`.replace(/´/g,'`'),
 fuentes:[['USACO Guide: General','https://usaco.guide/general','Explica secciones y que el contenido opcional se puede saltar'],['How to practice competitive programming, SuperJ6','https://codeforces.com/blog/entry/116371?locale=en','Aconseja la banda en la que resuelves cerca del 30 al 40 %'],["Laaksonen sobre su Handbook",'https://codeforces.com/blog/entry/50728?mobile=true','El autor dice que el PDF seguirá siendo gratis']]
},{
 id:'club-programacion-sfu',t:R`SFU Competitive Programming`,tipo:'comunidad',area:'codigo',tags:['sfu','comunidad','competitiva'],
 r:R`El club de SFU que organiza concursos semanales y del que salen los equipos para ICPC.`,
 url:'https://go.sfss.ca/clubs/857/info',precio:'Gratis',nivel:'Intermedio',mods:['q7','g4'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres personas alrededor de un solo ordenador: una lee, otra piensa y otra escribe">
<ellipse cx="160" cy="164" rx="132" ry="22" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/>
<g stroke="#fff" stroke-opacity=".8"><circle cx="160" cy="60" r="16" fill="url(#g-menta)"/><path d="M130 100 Q130 80 160 80 Q190 80 190 100 Z" fill="url(#g-menta)"/></g>
<g transform="translate(0 24)"><rect x="110" y="62" width="100" height="66" rx="12" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".9"/>
<path d="M124 80 H168 M124 93 H192 M124 106 H154" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/>
<g class="late"><circle cx="194" cy="110" r="10" fill="url(#g-menta)" stroke="#fff"/><path d="M189 110 L193 114 L200 105" stroke="#fff" stroke-width="2.5" fill="none"/></g>
<path d="M148 128 L143 146 H177 L172 128 Z" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/></g>
<g stroke="#fff" stroke-opacity=".8"><circle cx="50" cy="96" r="17" fill="url(#g-lila)"/><path d="M22 160 Q22 118 50 118 Q78 118 78 160 Z" fill="url(#g-lila)"/><circle cx="270" cy="96" r="17" fill="url(#g-ambar)"/><path d="M242 160 Q242 118 270 118 Q298 118 298 160 Z" fill="url(#g-ambar)"/></g>
<path d="M76 110 H102 M96 104 L104 110 L96 116 M244 110 H218 M224 104 L216 110 L224 116" stroke="#fff" stroke-opacity=".85" stroke-width="2" fill="none"/>
<g font-size="13" fill="#fff" text-anchor="middle"><text x="50" y="68">lee</text><text x="270" y="68">piensa</text><text x="160" y="39">escribe</text></g>
<text x="160" y="18" font-size="14" fill="#fff" text-anchor="middle">3 cabezas, 1 teclado</text>
</svg>`,
 md:R`Es el club de programación competitiva registrado en la asociación de estudiantes (SFSS). Se define como un espacio para practicar, aprender y disfrutar de los concursos, con la meta de tener un equipo fuerte en el noroeste de Norteamérica.

## Qué hacen

- **Concursos semanales.** Una página de la universidad de la época del concurso de 2024 habla de martes por la noche y casi todos los sábados. Confirma el horario vigente en la ficha del club.
- **Discord.** Su ficha invita a unirse a él para prácticas y conversación. Lo que se dice dentro no lo puedo leer, así que no te cuento el ambiente; entra y mira una semana.
- **ICPC.** SFU compite en la regional del noroeste del Pacífico desde 1994. La selección se hace con varios concursos clasificatorios. En 2021 un equipo de SFU quedó segundo de la División 2 y primero entre los canadienses.

## Cómo entrar sin sentirte perdido

> [!pasos] Primer mes
> 1. Haz la sección Bronze de [[usaco-guide]] antes o durante las primeras semanas.
> 2. Ve a un concurso con una meta chica: resolver **un** problema.
> 3. Al día siguiente, termina uno que no te salió (upsolving) con [[tres-pasadas]].
> 4. Pregunta a quien lo resolvió qué vio primero en el enunciado.

La ficha del club no menciona que haya que estudiar computación; pregúntalo en la primera visita. Las reglas de elegibilidad para ICPC pregúntaselas al entrenador.

## Por qué vale la pena

La parte útil para tu futuro es explicar una idea en voz alta a dos personas que comparten un solo teclado. Es lo mismo que pide una entrevista técnica en [[neetcode]], y muchas de trading en [[mapa-quant]]. De paso conoces gente de otros programas.

## Para quién no

Si llegas a competir solo por el currículum, un proyecto publicado cuesta menos y enseña más: [[proyectos-propios]]. Otros clubes y cursos están en [[mapa-sfu]].`.replace(/´/g,'`'),
 fuentes:[['SFU Competitive Programming, SFSS','https://go.sfss.ca/clubs/857/info','Ficha del club, con propósito e invitación a su Discord'],['ACM ICPC en SFU','https://sfu.ca/computing/acm/about','Participación en la regional desde 1994 y selección de equipos'],['Premios en ICPC 2021','https://www.sfu.ca/fas/computing/news-events/news/2022/07/sfu-computing-science-students-win-multiple-awards-at-2021-icpc-.html','Segundo lugar de División 2 y primero de Canadá'],['Eventos ICPC en SFU','https://www.sfu.ca/fas/computing/news-events/events/icpc.html','Página universitaria de prácticas y concursos']]
},{
 id:'depurar',t:R`Depurar como detective`,tipo:'metodo',area:'codigo',tags:['depuracion','python','c'],
 r:R`Reproducir, mirar en vez de adivinar y partir el problema por la mitad hasta que quede una sola línea sospechosa.`,
 mods:['c3','k5','k1','q8'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dieciséis pasos sospechosos se reducen a 8, 4, 2 y 1 con cuatro comprobaciones">
<g fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"><rect x="66" y="16" width="236" height="26" rx="8"/><rect x="66" y="50" width="236" height="26" rx="8"/><rect x="66" y="84" width="236" height="26" rx="8"/><rect x="66" y="118" width="236" height="26" rx="8"/><rect x="66" y="152" width="236" height="26" rx="8"/></g>
<g stroke="#fff" stroke-opacity=".75"><rect x="70" y="20" width="228" height="18" rx="6" fill="url(#g-azul)"/><rect x="184" y="54" width="114" height="18" rx="6" fill="url(#g-lila)"/><rect x="184" y="88" width="57" height="18" rx="6" fill="url(#g-menta)"/><rect x="212.5" y="122" width="28.5" height="18" rx="6" fill="url(#g-ambar)"/></g>
<g class="late"><rect x="226.7" y="154" width="14.3" height="22" rx="5" fill="#ff9fb8" stroke="#fff"/></g>
<path d="M184 16 V48 M241 50 V82 M212.5 84 V116 M226.7 118 V150" stroke="#fff" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
<g font-size="13" fill="#fff" text-anchor="end"><text x="56" y="34">16</text><text x="56" y="68">8</text><text x="56" y="102">4</text><text x="56" y="136">2</text><text x="56" y="170">1</text></g>
<text x="76" y="68" font-size="12" fill="#fff">aquí iba bien</text><text x="76" y="170" font-size="13" fill="#fff">el culpable</text><path d="M150 166 H218 M211 160 L220 166 L211 172" stroke="#ff9fb8" stroke-width="2" fill="none"/>
<text x="184" y="195" font-size="12" fill="#fff" text-anchor="middle">16 pasos, 4 comprobaciones</text>
</svg>`,
 md:R`Depurar se aprende como método, y con método deja de dar miedo. El mejor resumen que encontré son las nueve reglas del libro *Debugging* de David Agans. Tres bastan para empezar: **haz que falle**, **deja de pensar y mira**, **divide y vencerás**.

## El método

> [!pasos] En este orden
> 1. **Lee el error completo.** En Python, la última línea dice qué pasó y las de arriba dónde.
> 2. **Haz que falle a voluntad.** Busca la entrada más pequeña que lo rompe y guárdala como prueba.
> 3. **Escribe una hipótesis**: "aquí ´total´ debería ser 6". Una frase, en papel.
> 4. **Mira.** Con ´breakpoint()´ en Python o ´gdb´ en C, comprueba ese valor. Un ´print´ también sirve.
> 5. **Parte por la mitad.** Si a mitad del programa todo está bien, el fallo está después. Repite.
> 6. **Cambia una sola cosa** y vuelve a correr. Si no lo arregló, deshazla.
> 7. **Deja la prueba** del paso 2 en el proyecto.

La división por la mitad es una búsqueda binaria: mil pasos se resuelven en unas diez comprobaciones. ´git bisect´ hace lo mismo con tu historial, una razón más para commits pequeños ([[git-instantaneas]]).

## La actitud cuenta

Julia Evans escribió un manifiesto de depuración corto. Dos ideas suyas, según un resumen: inspecciona el error antes de aplastarlo, y estar atascado es temporal. Apunta en un diario los errores que te costaron más de media hora. Los patrones se repiten.

## Prevenir

- Prueba primero los bordes: vacío, un elemento, repetidos, negativos.
- [Hypothesis](https://hypothesis.readthedocs.io/en/latest/tutorial/introduction.html) genera casos raros por ti en Python.
- En C, compila con AddressSanitizer: ver [[beej-c]].

> [!ojo] Con asistentes de IA
> En un experimento con 52 personas, la mayor diferencia entre quienes usaron IA y quienes no apareció justo en las preguntas de depuración. Haz los pasos 1 a 4 tú, y luego pregunta: [[ia-sin-atrofia]].

El diario de fallos es el mismo de [[cuaderno-errores]], y partir en mitades sirve igual para un problema de mate: [[resolver-atascado]].`.replace(/´/g,'`'),
 fuentes:[['Debugging Rules, Universidad de Washington','https://courses.cs.washington.edu/courses/cse466/15au/pdfs/lectures/DebuggingRules.pdf','Diapositivas de curso con las reglas de Agans'],['A debugging manifesto, Julia Evans','https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/','Lista de actitudes y hábitos para depurar'],['A Short Guide to Debugging','https://www.fosslife.org/short-guide-debugging.html','Resume las ideas del manifiesto'],['How AI Impacts Skill Formation','https://arxiv.org/abs/2601.20245','La brecha mayor apareció en depuración']]
},{
 id:'git-instantaneas',t:R`Git: fotos y etiquetas`,tipo:'concepto',area:'codigo',tags:['git','herramientas'],
 r:R`Cada commit es una foto completa del proyecto y una rama es una etiqueta que apunta a una foto. Con eso, los comandos se entienden solos.`,
 mods:['q8'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres commits como fotos encadenadas; la etiqueta main apunta al tercero y la rama prueba apunta a un cuarto commit que sale del segundo">
<path d="M114 122 H90 M97 116 L88 122 L97 128 M212 122 H188 M195 116 L186 122 L195 128" stroke="#fff" stroke-width="2.5" fill="none"/>
<path d="M216 62 C196 66 184 78 176 90 M177 79 L174 93 L187 88" stroke="#d3b5ff" stroke-width="2.5" fill="none"/>
<g stroke="#fff" stroke-opacity=".8"><rect x="18" y="94" width="66" height="58" rx="12" fill="url(#g-azul)"/><rect x="118" y="94" width="66" height="58" rx="12" fill="url(#g-azul)"/><rect x="216" y="94" width="66" height="58" rx="12" fill="url(#g-menta)"/></g>
<g class="flota"><rect x="220" y="24" width="66" height="54" rx="12" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".8"/><rect x="230" y="34" width="46" height="8" rx="3" fill="#fff" fill-opacity=".8"/><rect x="230" y="46" width="46" height="8" rx="3" fill="#d3b5ff"/><rect x="230" y="58" width="46" height="8" rx="3" fill="#d3b5ff"/></g>
<g fill="#fff" fill-opacity=".8"><rect x="28" y="105" width="46" height="8" rx="3"/><rect x="128" y="105" width="46" height="8" rx="3"/><rect x="226" y="105" width="46" height="8" rx="3"/><rect x="128" y="118" width="46" height="8" rx="3"/><rect x="226" y="118" width="46" height="8" rx="3"/></g>
<rect x="226" y="131" width="46" height="8" rx="3" fill="#a8f0c0"/>
<rect x="222" y="172" width="54" height="22" rx="11" fill="url(#g-ambar)" stroke="#fff"/><text x="249" y="187" font-size="13" fill="#fff" text-anchor="middle">main</text>
<path d="M249 171 V156 M244 162 L249 154 L254 162" stroke="#ffd08a" stroke-width="2.5" fill="none"/>
<rect x="112" y="38" width="62" height="22" rx="11" fill="url(#g-ambar)" stroke="#fff"/><text x="143" y="53" font-size="13" fill="#fff" text-anchor="middle">prueba</text>
<path d="M175 48 H214 M207 42 L216 48 L207 54" stroke="#ffd08a" stroke-width="2.5" fill="none"/>
<text x="18" y="176" font-size="13" fill="#fff">cada foto recuerda</text><text x="18" y="192" font-size="13" fill="#fff">de cuál viene</text>
</svg>`,
 md:R`Mucha gente memoriza diez comandos de Git y se asusta con el undécimo. El modelo correcto cabe en tres frases:

1. Un **commit** es una foto (snapshot) de todos los archivos, más un puntero a la foto anterior.
2. Una **rama** (branch) es una etiqueta movible que apunta a un commit.
3. Los cambios que ves con ´git diff´ se calculan comparando dos fotos.

Con eso, crear una rama cuesta casi nada: es pegar otra etiqueta. Es la misma idea que [[nombres-y-valores]] y que un puntero de [[memoria-en-c]].

## Cómo aprenderlo en una semana

> [!pasos] Ruta
> 1. **Día 1 y 2:** los niveles de introducción de [Learn Git Branching](https://github.com/pcottle/learnGitBranching). Cada comando mueve el dibujo en vivo.
> 2. **Día 3:** crea un repositorio con tus ejercicios. Un commit por problema resuelto.
> 3. **Día 4:** capítulos 1 a 3 de [Pro Git](https://git-scm.com/book/en/v2), gratis. Los siguientes, cuando los necesites.
> 4. **Día 5:** rompe algo a propósito y recupéralo con ´git reflog´.

## Los comandos de todos los días

´´´bash
git status            # siempre primero
git add -p            # elige trozo a trozo
git commit -m "Corrige caso vacío en media()"
git switch -c prueba  # nueva etiqueta
git log --oneline --graph --all
´´´

## Red de seguridad

Lo que entró en un commit casi siempre se puede recuperar con el reflog durante un tiempo. Lo que nunca guardaste en un commit, Git no puede devolverlo. Conclusión: haz commits pequeños y seguidos. Cuando metas la pata, [ohshitgit.com](https://ohshitgit.com) tiene la receta para cada desastre común.

> [!ojo] Antes de publicar
> Nunca subas contraseñas ni claves. Borrarlas en un commit posterior las deja en la foto anterior.

Un historial limpio hace posible ´git bisect´ en [[depurar]] y convierte tus [[proyectos-propios]] en algo que otra persona puede leer. Lo necesitarás en [[hackathons-sfu]] y para que un [[proyecto-datos]] se pueda repetir.`.replace(/´/g,'`'),
 fuentes:[['Commits are snapshots, not diffs, GitHub Blog','https://github.blog/open-source/git/commits-are-snapshots-not-diffs/','Cada commit apunta a un árbol completo; las ramas son punteros'],['Do we think of git commits as diffs, snapshots, or histories?, Julia Evans','https://jvns.ca/blog/2024/01/05/do-we-think-of-git-commits-as-diffs--snapshots--or-histories/','Compara los modelos mentales y explica que Git no guarda diffs'],['Pro Git','https://git-scm.com/book/en/v2','Libro completo gratuito'],['How to undo (almost) anything with Git','https://github.blog/2015-08-17-how-to-undo-almost-anything-with-git/','El reflog recupera lo confirmado; lo no confirmado se pierde']]
},{
 id:'missing-semester',t:R`The Missing Semester`,tipo:'recurso',area:'codigo',tags:['terminal','herramientas','gratis'],
 r:R`Curso corto del MIT sobre lo que las carreras dan por sabido: terminal, Git, depuración y, en 2026, agentes de código.`,
 url:'https://missing.csail.mit.edu/2026',precio:'Gratis',nivel:'Desde cero',mods:['q8','k0','c5'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tubería de terminal: un archivo con seis líneas pasa por grep, que deja tres, y por wc, que devuelve el número 3">
<rect x="14" y="14" width="292" height="30" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/><text x="26" y="34" font-size="13" fill="#fff" font-family="monospace">cat log | grep ERROR | wc -l</text>
<g stroke="#fff" stroke-opacity=".7"><rect x="14" y="64" width="80" height="104" rx="14" fill="url(#g-azul)"/><rect x="120" y="64" width="80" height="104" rx="14" fill="url(#g-ambar)"/><rect x="226" y="64" width="80" height="104" rx="14" fill="url(#g-menta)"/></g>
<g stroke-width="6" stroke-linecap="round"><path d="M28 80 H78 M28 108 H70 M28 122 H80" stroke="#fff" stroke-opacity=".6"/><path d="M28 94 H74 M28 136 H78 M28 150 H72" stroke="#ff9fb8"/><path d="M134 94 H180 M134 136 H184 M134 150 H178" stroke="#ff9fb8"/></g>
<g class="late"><text x="266" y="130" font-size="42" fill="#fff" text-anchor="middle">3</text></g>
<path d="M96 116 H114 M108 110 L116 116 L108 122 M202 116 H220 M214 110 L222 116 L214 122" stroke="#fff" stroke-width="2.5" fill="none"/>
<g font-size="13" fill="#fff" text-anchor="middle"><text x="54" y="188">todo</text><text x="160" y="188">filtra</text><text x="266" y="188">cuenta</text></g>
</svg>`,
 md:R`La edición de enero de 2026 tiene nueve clases, con apuntes y vídeos públicos. Incluye temas nuevos: empaquetar y publicar código, calidad y una clase de programación con agentes (agentic coding). Es la mejor relación entre horas y utilidad de toda esta área.

## Qué ver y en qué orden

1. [Shell](https://missing.csail.mit.edu/2026/course-shell): moverse, permisos, tuberías. Imprescindible.
2. Git, junto con [[git-instantaneas]].
3. [Depuración y perfilado](https://missing.csail.mit.edu/2026/debugging-profiling), con [[depurar]].
4. Agentes de código, después de leer [[ia-sin-atrofia]].
5. El resto, cuando te haga falta.

Una clase por semana, con sus ejercicios. Sin hacerlos se olvida en días.

## La idea central: tuberías

Cada programa hace una cosa y pasa texto al siguiente:

´´´bash
cat log | grep ERROR | wc -l
´´´

Tres piezas pequeñas responden "¿cuántos errores hubo?". Es la misma composición que usas al encadenar funciones en Python, y el antepasado de los flujos de trabajo de [[mapa-datos]].

## Primer día con la terminal

- [ ] Muévete con ´pwd´, ´ls´, ´cd´. Autocompleta con Tab.
- [ ] Busca un comando viejo con Ctrl+R.
- [ ] Lee la ayuda con ´man grep´ o ´grep --help´.
- [ ] Corre tu programa de Python desde la terminal, sin el botón del editor.

> [!ojo] Dos comandos con respeto
> ´rm -rf´ borra sin papelera. Y nunca pegues una línea con ´sudo´ que no sepas explicar.

## Para quién no

Si ya usas la terminal cada día, salta a las clases nuevas. Si usas Windows, instala WSL para seguir el curso en un Linux de verdad.

## Con qué se combina

El temario de CMPT 125 en SFU trae comandos básicos de Linux ([[mapa-sfu]]), y [[beej-c]] se trabaja entero desde aquí. Publicar tus [[proyectos-propios]] también.`.replace(/´/g,'`'),
 fuentes:[['Missing Semester, clases de 2026','https://missing.csail.mit.edu/2026','Calendario y apuntes de la edición 2026'],['Why we are teaching this class','https://missing.csail.mit.edu/about','Motivo del curso y materiales abiertos'],['Hilo en Hacker News sobre la edición 2026','https://news.ycombinator.com/item?id=47124171','Anuncio y conversación sobre los temas nuevos']]
},{
 id:'teachyourselfcs',t:R`Teach Yourself CS y OSSU`,tipo:'recurso',area:'codigo',tags:['curriculo','libros','largo-plazo'],
 r:R`Dos mapas para estudiar computación por tu cuenta. Uno elige pocos libros excelentes y el otro imita una carrera entera.`,
 url:'https://teachyourselfcs.com/',precio:'Gratis con opción de pago',nivel:'Avanzado',mods:['c7','g0','k1'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Nueve materias en cuadrícula, con las tres primeras resaltadas: programación, arquitectura y algoritmos">
<g stroke="#fff"><rect x="14" y="36" width="94" height="40" rx="11" fill="url(#g-ambar)"/><rect x="113" y="36" width="94" height="40" rx="11" fill="url(#g-ambar)"/><rect x="212" y="36" width="94" height="40" rx="11" fill="url(#g-ambar)"/></g>
<g stroke="#fff" stroke-opacity=".5"><rect x="14" y="82" width="94" height="40" rx="11" fill="url(#g-azul)"/><rect x="113" y="82" width="94" height="40" rx="11" fill="url(#g-azul)"/><rect x="212" y="82" width="94" height="40" rx="11" fill="url(#g-azul)"/><rect x="14" y="128" width="94" height="40" rx="11" fill="url(#g-lila)"/><rect x="113" y="128" width="94" height="40" rx="11" fill="url(#g-lila)"/><rect x="212" y="128" width="94" height="40" rx="11" fill="url(#g-lila)"/></g>
<g font-size="12" fill="#fff" text-anchor="middle"><text x="61" y="60">Programar</text><text x="160" y="60">Arquitectura</text><text x="259" y="60">Algoritmos</text><text x="61" y="106">Matemáticas</text><text x="160" y="106">Sist. operat.</text><text x="259" y="106">Redes</text><text x="61" y="152">Bases datos</text><text x="160" y="152">Compiladores</text><text x="259" y="152">Distribuidos</text></g>
<text x="14" y="24" font-size="13" fill="#ffd08a">empieza por esta fila</text>
<text x="160" y="190" font-size="13" fill="#fff" text-anchor="middle">9 materias × 100 a 200 horas</text>
</svg>`,
 md:R`**Teach Yourself CS** propone nueve materias, con un libro y una serie de clases en vídeo para cada una, y pide de 100 a 200 horas por materia. **OSSU** es un plan comunitario en GitHub que encadena cursos en línea hasta parecerse a una licenciatura.

## La cuenta honesta

Nueve materias por 100 horas son 900. A cuatro horas por semana, más de cuatro años. OSSU estima en su README unos dos años a 20 horas semanales; un resumen ajeno que suma los cursos uno tras otro llega a siete. Mientras estudias otra carrera, ninguno cabe entero.

## Cuál uso

Teach Yourself CS, por su criterio: pocos libros, bien elegidos. OSSU sirve para encontrar el curso gratuito de un tema concreto.

> [!pasos] Versión para alguien en Economía
> 1. **Algoritmos**, con lo que propongo en [[costo-estructuras]].
> 2. **Arquitectura**: *Computer Systems: A Programmer's Perspective* (CS:APP), después de [[memoria-en-c]]. Haz su famoso Bomb Lab, que tiene [versión para autodidactas](https://csapp.cs.cmu.edu/3e/labs.html): desactivas una "bomba" leyendo ensamblador.
> 3. **Bases de datos**, porque vas a vivir entre ellas: [[mapa-datos]].
> 4. *Designing Data-Intensive Applications*, si acabas construyendo sistemas.

Una materia por verano es un ritmo realista.

## Qué opina la gente

En Hacker News hay de todo. Un autodidacta dice que el camino valió la pena; otros señalan que lo difícil es perseverar sin compañeros ni profesor. Alguien recuerda el Bomb Lab como la tarea más divertida de su carrera. En blogs, la crítica habitual es el tamaño: años de trabajo a tiempo parcial.

## Para quién no

Para quien aún no termina un curso de Python: [[mooc-helsinki]] primero. Y para quien usa la planificación como forma de aplazar: hoy rinde más avanzar en [[plan-codigo]] o en [[proyectos-propios]].

> [!tip] Coste
> Las webs son gratis. Algunos libros se pagan; mira antes en la biblioteca, ver [[mapa-sfu]].`.replace(/´/g,'`'),
 fuentes:[['Teach Yourself Computer Science','https://teachyourselfcs.com/','Nueve materias, 100 a 200 horas cada una'],['Should I learn Computer Science?, Pete Millspaugh','https://www.petemillspaugh.com/should-i-learn-computer-science','Reflexión sobre lo que cuesta en tiempo seguir el plan'],['README de OSSU','https://github.com/ossu/computer-science','Unos dos años con 20 horas por semana'],['Cuánto se tarda en completar OSSU','https://instagit.com/ossu/computer-science/how-long-to-complete-ossu-computer-science-curriculum','Resumen ajeno: dos años a 20 horas, o siete en secuencia'],['Ask HN: How Sound Is Teach Yourself CS?','https://news.ycombinator.com/item?id=22286340','Opiniones a favor y en contra']]
},{
 id:'ia-sin-atrofia',t:R`IA sin dejar de aprender`,tipo:'metodo',area:'codigo',tags:['ia','aprendizaje','habitos'],
 r:R`Reglas para usar asistentes de código como tutor. Si escriben por ti lo que estás aprendiendo, los experimentos muestran que aprendes menos.`,
 mods:['c0','c3','q7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Barras con la nota media en un examen posterior: 67 por ciento a mano y 50 por ciento con asistente de IA">
<rect x="20" y="28" width="280" height="140" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/>
<path d="M40 158 H284" stroke="#fff" stroke-opacity=".7"/><path d="M40 98 H284 M40 38 H284" stroke="#fff" stroke-opacity=".25" stroke-dasharray="4 4"/>
<rect x="66" y="77.6" width="62" height="80.4" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".9"/>
<rect x="158" y="98" width="62" height="60" rx="9" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".9"/>
<text x="97" y="112" font-size="18" fill="#fff" text-anchor="middle">67 %</text><text x="189" y="128" font-size="18" fill="#fff" text-anchor="middle">50 %</text>
<text x="97" y="186" font-size="13" fill="#fff" text-anchor="middle">a mano</text><text x="189" y="186" font-size="13" fill="#fff" text-anchor="middle">con IA</text>
<g class="late"><path d="M240 78 V97 M235 84 L240 77 L245 84 M235 91 L240 98 L245 91" stroke="#ffd08a" stroke-width="2.5" fill="none"/><path d="M132 77.6 H250 M224 98 H250" stroke="#ffd08a" stroke-dasharray="3 3" fill="none"/></g>
<text x="256" y="92" font-size="14" fill="#ffd08a">−17</text><text x="24" y="20" font-size="13" fill="#fff">nota al examinarlos justo después</text>
</svg>`,
 md:R`En enero de 2026, investigadores de Anthropic (la empresa que hace Claude, así que hablan de su propio producto) publicaron un ensayo aleatorio con 52 programadores que aprendían una biblioteca nueva. Quienes tenían asistente sacaron **50 %** en el examen; quienes lo hicieron a mano, **67 %**. La ganancia de tiempo fue de unos dos minutos, sin significancia estadística. En otro experimento, con casi mil alumnos de secundaria en Turquía, en matemáticas, el acceso libre a GPT-4 dejó un resultado 17 % peor al quitarlo. Una versión que daba pistas redujo casi todo ese daño.

Son muestras concretas, y la primera es una prepublicación. Pero apuntan igual: **depende de cómo lo uses**. Quienes pedían explicaciones puntuaron más alto que quienes delegaban, aunque los autores no afirman causalidad en esa parte.

## Mis reglas

> [!pasos] Mientras aprendes un tema
> 1. **Veinte minutos solo.** Con un intento escrito y el error leído.
> 2. **Pide una pista.** "No me des código. Hazme una pregunta que me acerque."
> 3. **Pide explicación**, luego cierra el chat y escribe tú.
> 4. **Prueba de propiedad:** borra la función y reescríbela mañana. Si no puedes, todavía no es tuya.

Y si ya dominas el tema, delega sin culpa: configuración, formato, tareas repetidas. Revisa cada línea que vayas a publicar.

## Peticiones que enseñan

- "¿Qué entrada rompe mi función?"
- "Critica esta solución sin reescribirla."
- "Dame tres variantes de este problema, sin respuesta."
- "Hazme cinco preguntas sobre este código y corrige mis respuestas."

> [!ojo] En la universidad
> Cada curso fija qué se permite. Lee el temario antes de usarlo en una entrega.

## Conexiones

La depuración es donde más se nota la diferencia: [[depurar]]. Reescribir sin mirar es [[tres-pasadas]]. En una entrevista de [[neetcode]] normalmente estás solo ante el problema. El porqué general está en [[recuperacion-activa]] y en [[mapa-aprender]].`.replace(/´/g,'`'),
 fuentes:[['How AI assistance impacts the formation of coding skills, Anthropic','https://www.anthropic.com/research/AI-assistance-coding-skills','Ensayo con 52 personas; 50 % contra 67 % en el examen'],['How AI Impacts Skill Formation (arXiv 2601.20245)','https://arxiv.org/abs/2601.20245','Artículo original y patrones de interacción'],['Without Guardrails, Generative AI Can Harm Education, Wharton','https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education','Cobertura del experimento de Bastani y colegas en secundaria']]
},{
 id:'proyectos-propios',t:R`Proyectos que enseñan`,tipo:'metodo',area:'codigo',tags:['proyectos','portafolio'],
 r:R`Cómo elegir, recortar y terminar proyectos en el borde de tu capacidad, incluida la idea de reconstruir herramientas famosas.`,
 mods:['c5','q8','g3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres versiones que crecen: v0 funciona en un día, v1 en una semana y v2 en un mes, cada una contiene a la anterior">
<rect x="20" y="14" width="190" height="172" rx="22" fill="url(#g-lila)" fill-opacity=".6" stroke="#fff" stroke-opacity=".7"/>
<rect x="36" y="58" width="158" height="116" rx="18" fill="url(#g-azul)" fill-opacity=".75" stroke="#fff" stroke-opacity=".8"/>
<g class="flota"><rect x="54" y="102" width="122" height="58" rx="14" fill="url(#g-ambar)" stroke="#fff"/><text x="115" y="126" font-size="14" fill="#fff" text-anchor="middle">v0: 1 día</text><text x="115" y="145" font-size="12" fill="#fff" text-anchor="middle">ya funciona</text></g>
<text x="115" y="84" font-size="14" fill="#fff" text-anchor="middle">v1: 1 semana</text><text x="115" y="42" font-size="14" fill="#fff" text-anchor="middle">v2: 1 mes</text>
<path d="M194 131 H222 M210 71 H222 M194 71 H210 M210 28 H222" stroke="#fff" stroke-opacity=".5" fill="none"/>
<circle cx="226" cy="28" r="4" fill="#d3b5ff"/><circle cx="226" cy="71" r="4" fill="#8ec5ff"/><circle cx="226" cy="131" r="4" fill="#ffd08a"/>
<text x="236" y="33" font-size="12" fill="#fff">otros lo usan</text><text x="236" y="76" font-size="12" fill="#fff">con pruebas</text><text x="236" y="136" font-size="12" fill="#fff">una función</text>
</svg>`,
 md:R`Los cursos te dan el problema ya recortado. Un proyecto te obliga a decidir qué construir, qué dejar fuera y cuándo parar. Esa es la parte que falta.

## Elegir

El Recurse Center, un retiro para programadores, aconseja trabajar **en el borde de tu capacidad**: que cueste sin desanimar. Su ejemplo: quien solo sabe Python y JavaScript y sueña con escribir un sistema operativo puede empezar por pequeñas herramientas de terminal en C.

Usa esta prueba: conoces cerca del 70 % de lo que hace falta y puedes nombrar el 30 % que no.

## Recortar

> [!pasos] Tres versiones
> 1. **v0, un día.** Una sola función que sirve de principio a fin, aunque sea fea.
> 2. **v1, una semana.** Pruebas, errores claros y un README que otra persona pueda seguir.
> 3. **v2, un mes.** Alguien que no eres tú lo usa. Anota dónde se atasca.

Si la v0 no cabe en un día, el proyecto es demasiado grande. Córtalo.

## Cuatro ideas con mi orden

1. **Economía de tu juego de Roblox.** Exporta datos, simula precios y premios en Python y decide con números. Une [[mapa-economia]] y [[mapa-datos]].
2. **Un Git mínimo en Python**: guardar una foto y volver a ella. Fija [[git-instantaneas]].
3. **Una tabla hash en C** con pruebas y AddressSanitizer, desde [[memoria-en-c]].
4. **Un simulador de libro de órdenes** con ´heapq´, puente a [[mapa-quant]].

Para más, [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x) reúne tutoriales gratuitos para rehacer bases de datos, terminales o Git. CodeCrafters, la empresa detrás, vende retos guiados; la lista basta para empezar.

> [!ojo] La trampa del tutorial
> Copiar un tutorial entero deja poco. Sigue la primera mitad, ciérralo y termina tú. Después añade algo que no estaba. Con la IA pasa lo mismo: [[ia-sin-atrofia]].

Uno terminado y explicado vale más que diez a medias. Si quieres cobrar por alguno, sigue por [[mapa-dinero]].`.replace(/´/g,'`'),
 fuentes:[['The self-directives, Recurse Center','https://www.recurse.com/self-directives','Trabajar en el borde de tu capacidad, con el ejemplo del sistema operativo'],['You can do more than you think, Recurse Center','https://bangbangcon.recurse.com/blog/185-do-more-than-you-think','Ejercicio para encontrar ese borde pasándose a propósito'],['README de Build Your Own X','https://raw.githubusercontent.com/codecrafters-io/build-your-own-x/master/README.md','Lista de tutoriales para reconstruir tecnologías conocidas']]
},{
 id:'plan-codigo',t:R`Plan de doce semanas`,tipo:'plan',area:'codigo',tags:['plan','python','c'],
 r:R`Seis horas por semana durante doce semanas: Python firme, C suficiente, estructuras, 25 problemas y un proyecto publicado.`,
 mods:['c0','k0','g0','q7','q8'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Calendario de doce semanas: Python 1 a 4, C 5 a 8, estructuras 7 a 10, problemas 9 a 12 y proyecto 4 a 12">
<rect x="92" y="28" width="216" height="156" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/>
<path d="M146 28 V184 M200 28 V184 M254 28 V184" stroke="#fff" stroke-opacity=".3" stroke-dasharray="3 4"/>
<g stroke="#fff" stroke-opacity=".8"><rect x="94" y="36" width="68" height="22" rx="9" fill="url(#g-azul)"/><rect x="166" y="65" width="68" height="22" rx="9" fill="url(#g-lila)"/><rect x="202" y="94" width="68" height="22" rx="9" fill="url(#g-menta)"/><rect x="238" y="123" width="68" height="22" rx="9" fill="url(#g-rosa)"/></g>
<g class="late"><rect x="148" y="152" width="158" height="22" rx="9" fill="url(#g-ambar)" stroke="#fff"/></g>
<g font-size="13" fill="#fff" text-anchor="end"><text x="84" y="52">Python</text><text x="84" y="81">C</text><text x="84" y="110">Estructuras</text><text x="84" y="139">Problemas</text><text x="84" y="168">Proyecto</text></g>
<g font-size="12" fill="#fff" text-anchor="middle"><text x="101" y="20">1</text><text x="155" y="20">4</text><text x="209" y="20">7</text><text x="263" y="20">10</text><text x="299" y="20">12</text></g>
<text x="84" y="20" font-size="12" fill="#fff" text-anchor="end">semana</text>
</svg>`,
 md:R`Seis horas semanales en cuatro bloques de 90 minutos. Tres bloques de aprender y uno de construir. Si tienes menos tiempo, estira las semanas y conserva el orden.

## Semanas 1 a 4: Python firme

- [ ] Diagnóstico en [[mooc-helsinki]]: encuentra la primera parte donde fallas. Meta: llegar al final de la 7.
- [ ] Una clase de [[missing-semester]] por semana, las cuatro primeras de mi orden.
- [ ] Repositorio desde el día 1 ([[git-instantaneas]]).
- [ ] Semana 2: explica en voz alta [[nombres-y-valores]] con dos ejemplos tuyos.
- [ ] Semana 4: v0 de tu proyecto ([[proyectos-propios]]).

**Control:** escribe en 40 minutos, sin ayuda, un programa que lea un CSV y dé el total por categoría.

## Semanas 5 a 8: C y memoria

- [ ] [[beej-c]] hasta memoria dinámica.
- [ ] Dibuja cajas y flechas de cada ejercicio con [[memoria-en-c]].
- [ ] Desde la semana 7, implementa lista enlazada, pila y tabla hash en C.

**Control:** tu lista enlazada pasa los casos vacío, uno y muchos, sin avisos de AddressSanitizer.

## Semanas 7 a 10: estructuras

- [ ] Mide tú los tiempos de [[costo-estructuras]].
- [ ] Usa ´dict´, ´deque´ y ´heapq´ en problemas reales.

## Semanas 9 a 12: problemas y entrega

- [ ] 25 problemas de [[neetcode]], seis o siete por semana, en cuatro patrones: hash, dos punteros, ventana y binaria.
- [ ] Cada fallo pasa por [[tres-pasadas]].
- [ ] v1 publicada con README y pruebas.

**Control final:** dos problemas medios nuevos, 35 minutos cada uno, hablando en voz alta y grabándote.

> [!ojo] Señales para frenar
> Si suspendes un control, repite dos semanas. Avanzar con huecos en funciones o diccionarios sale caro en la semana 9.

> [!tip] Regla de IA
> Durante las doce semanas, las de [[ia-sin-atrofia]]. En el bloque de construir puedes aflojarlas.

## Después

Elige una rama: concursos con [[usaco-guide]], datos con [[mapa-datos]] o trading con [[mapa-quant]].`.replace(/´/g,'`'),
 fuentes:[]
});
