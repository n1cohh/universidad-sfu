// Datos, estadística y machine learning: notas del segundo cerebro
NOTAS.push(
{
id:'mapa-datos',t:R`Datos, estadística y machine learning`,tipo:'mapa',area:'datos',tags:["mapa","ruta","datos"],
r:R`El orden recomendado para pasar de saber algo de Python a contestar preguntas con datos.`,
mods:["q6","s5","x7","c5"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Escalera de seis peldaños: SQL, pandas, estadística, gráficas, proyecto y machine learning"><rect x="10" y="150" width="50" height="34" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="35" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">SQL</text><rect x="60" y="128" width="50" height="56" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="85" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">Tablas</text><rect x="110" y="106" width="50" height="78" rx="9" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="135" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">Azar</text><rect x="160" y="84" width="50" height="100" rx="9" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><text x="185" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">Gráfica</text><rect x="210" y="62" width="50" height="122" rx="9" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="235" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">Crear</text><rect x="260" y="40" width="50" height="144" rx="9" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.5"/><text x="285" y="176" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">ML</text><path d="M35 136L85 114L135 92L185 70L235 48L285 26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 6"/><g class="late"><circle cx="285" cy="26" r="7" fill="#ffd08a"/><circle cx="285" cy="26" r="12" fill="none" stroke="#ffd08a" stroke-opacity=".6"/></g><text x="14" y="30" fill="#fff" font-size="13">cada peldaño carga al siguiente</text></svg>`,
md:R`Este mapa lleva de "sé algo de Python" a "contesto preguntas con datos y alguien me cree". El orden importa más que la cantidad de cursos.

## El orden

1. **SQL.** Empieza por [[orden-sql]], que explica la lógica, y practica con [[pgexercises]]. Es lo primero que te van a preguntar y lo que antes se aprende.
2. **Tablas en Python.** [[pandas-mckinney]], capítulos escogidos.
3. **Estadística con simulación.** [[think-stats]] mientras llega STAT 270.
4. **Gráficas.** [[elegir-grafica]]. Dos tardes bastan para mejorar mucho.
5. **Un proyecto propio con datos de aquí.** Los datos están en [[datos-canada]], el ejemplo a seguir es [[mountainmath]] y las reglas están en [[proyecto-datos]].
6. **Machine learning.** [[islp]], con [[kaggle]] como gimnasio.
7. **Herramientas de equipo y entrevistas.** [[duckdb-dbt]] y [[entrevista-datos]].

El calendario semana a semana está en [[plan-datos]].

## Tres trampas que conviene conocer desde el primer día

- [[simpson]]: el total puede decir lo contrario que cada grupo.
- [[mirar-antes]]: revisar un experimento cada día fabrica ganadores falsos.
- [[fuga-de-datos]]: el modelo que sale demasiado bien casi siempre vio la respuesta.

> [!tip] Si solo tienes una hora hoy
> Lee [[orden-sql]] y resuelve cinco ejercicios de [[pgexercises]]. Nada más.

## Qué ignorar por ahora

- Certificados sueltos. Un proyecto publicado enseña más que diez insignias.
- Deep learning, hasta que un modelo lineal y un random forest te salgan sin copiar.
- Spark, Airflow y la nube. Tus datos caben en tu laptop.
- Aprender Tableau y Power BI a la vez. Elige uno cuando una oferta te lo pida.
- Las listas de "50 recursos". Este mapa tiene 16 notas a propósito.

## Conexiones

La teoría de probabilidad y álgebra está en [[mapa-mate]]. La pregunta "¿esto causa aquello?" se trabaja en [[the-effect]] y [[sesgo-omitido]], de [[mapa-economia]]. Si vas hacia trading, [[mapa-quant]] usa casi todo lo de aquí, sobre todo validación honesta. Para escribir código que otro pueda leer, [[mapa-codigo]].

> [!ojo] De dónde salen las opiniones
> De Hacker News, el foro de Posit y blogs, leídos casi siempre en extractos de búsqueda y no en la página completa. Reddit no se consultó. Muchos comparadores de cursos venden cursos: cuando una fuente tiene interés, la nota lo dice.`,
fuentes:[]
},
{
id:'orden-sql',t:R`El orden secreto de una consulta`,tipo:'concepto',area:'datos',tags:["sql","window-functions"],
r:R`Una consulta se escribe desde SELECT y se piensa desde FROM; ese orden explica casi todos los errores.`,
mods:["q6"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Embudo con el orden lógico de una consulta: FROM, WHERE, GROUP BY, HAVING, SELECT y ORDER BY"><rect x="10" y="10" width="190" height="27" rx="13" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="28" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">FROM</text><text x="212" y="28" fill="#fff" font-size="12.5">1  todas las filas</text><rect x="23" y="41" width="164" height="27" rx="13" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="59" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">WHERE</text><text x="212" y="59" fill="#fff" font-size="12.5">2  menos filas</text><rect x="36" y="72" width="138" height="27" rx="13" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="90" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">GROUP BY</text><text x="212" y="90" fill="#fff" font-size="12.5">3  una por grupo</text><rect x="47" y="103" width="116" height="27" rx="13" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="121" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">HAVING</text><text x="212" y="121" fill="#fff" font-size="12.5">4  menos grupos</text><g class="late"><rect x="47" y="134" width="116" height="27" rx="13" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="152" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">SELECT</text></g><text x="212" y="152" fill="#ffd08a" font-size="12.5">5  ventanas aquí</text><rect x="47" y="165" width="116" height="27" rx="13" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="105" y="183" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">ORDER BY</text><text x="212" y="183" fill="#fff" font-size="12.5">6  lo que ves</text></svg>`,
md:[
"Una consulta se escribe empezando por `SELECT`, pero se *piensa* empezando por `FROM`. Ese orden lógico explica casi todos los errores de principiante.",
"",
"| Paso | Qué hace | Qué queda |",
"|---|---|---|",
"| `FROM` y `JOIN` | junta tablas | todas las filas |",
"| `WHERE` | filtra filas | menos filas |",
"| `GROUP BY` | agrupa | una fila por grupo |",
"| `HAVING` | filtra grupos | menos grupos |",
"| `SELECT` | calcula columnas y ventanas | columnas nuevas |",
"| `ORDER BY`, `LIMIT` | ordena y corta | lo que ves |",
"",
"El motor puede ejecutar otra cosa por dentro para ir más rápido. El resultado es *como si* siguiera este orden.",
"",
"## Lo que se entiende solo",
"",
"- `WHERE COUNT(*) > 5` falla porque todavía no hay grupos. Va en `HAVING`.",
"- No puedes filtrar una **window function** en `WHERE`: se calcula después. Envuélvela.",
"",
"```",
"WITH r AS (",
"  SELECT jugador, dia, minutos,",
"         ROW_NUMBER() OVER (",
"           PARTITION BY jugador",
"           ORDER BY minutos DESC) AS puesto",
"  FROM sesiones",
")",
"SELECT * FROM r WHERE puesto = 1;",
"```",
"",
"Eso es \"la mejor sesión de cada jugador\". `GROUP BY` aplasta filas. Una ventana calcula sobre el grupo y **conserva cada fila**. Con `ROW_NUMBER`, `LAG` y `SUM() OVER` cubres la mayoría de lo que piden.",
"",
"> [!ojo] Dos trampas silenciosas",
"> Un `WHERE` sobre la tabla derecha de un `LEFT JOIN` borra las filas sin pareja y lo vuelve `INNER JOIN`. Y si la llave se repite en ambos lados, las filas se multiplican: cuenta filas antes y después.",
"",
"Practícalo en [[pgexercises]], úsalo sobre tus DataFrames con [[duckdb-dbt]] y repásalo antes de [[entrevista-datos]]. La tabla del orden cabe en una tarjeta: [[escribir-tarjetas]]. Si la consulta falla, córrela por partes, como en [[depurar]]. La misma idea de \"qué es una fila\" vuelve en [[pandas-mckinney]]."].join("\n"),
fuentes:[
 ["SQL queries don't start with SELECT (Julia Evans)","https://jvns.ca/blog/2019/10/03/sql-queries-don-t-start-with-select/","El orden lógico es FROM y JOIN, WHERE, GROUP BY, HAVING, y las ventanas se calculan después, así que no se filtran en WHERE"]]
},
{
id:'pgexercises',t:R`PostgreSQL Exercises`,tipo:'recurso',area:'datos',tags:["sql","practica","gratis"],
r:R`81 ejercicios de SQL sobre un club deportivo, para aprender haciéndolo.`,
url:'https://pgexercises.com/',precio:'Gratis',nivel:'Desde cero',
mods:["q6"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dos tablas, socios y reservas, se unen por la llave id y producen la tabla resultado"><rect x="10" y="14" width="88" height="81" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="54" y="30" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">socios</text><text x="28" y="52" fill="#ffd08a" font-size="12" text-anchor="middle">1</text><text x="68" y="52" fill="#fff" font-size="12" text-anchor="middle">Ana</text><text x="28" y="71" fill="#ffd08a" font-size="12" text-anchor="middle">2</text><text x="68" y="71" fill="#fff" font-size="12" text-anchor="middle">Leo</text><text x="28" y="90" fill="#ffd08a" font-size="12" text-anchor="middle">3</text><text x="68" y="90" fill="#fff" font-size="12" text-anchor="middle">Mia</text><rect x="10" y="108" width="88" height="81" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="54" y="124" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">reservas</text><text x="28" y="146" fill="#ffd08a" font-size="12" text-anchor="middle">1</text><text x="68" y="146" fill="#fff" font-size="12" text-anchor="middle">tenis</text><text x="28" y="165" fill="#ffd08a" font-size="12" text-anchor="middle">1</text><text x="68" y="165" fill="#fff" font-size="12" text-anchor="middle">squash</text><text x="28" y="184" fill="#ffd08a" font-size="12" text-anchor="middle">3</text><text x="68" y="184" fill="#fff" font-size="12" text-anchor="middle">tenis</text><path d="M102 58L142 90M139.7 84.5L142 90L136.1 89" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M102 146L142 112M136.1 113.2L142 112L139.9 117.6" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="162" cy="101" r="20" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".6"/><text x="162" y="105" fill="#fff" font-size="14" text-anchor="middle" font-weight="700">id</text><path d="M184 101L208 101M202.7 98.1L208 101L202.7 103.9" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="flota"><rect x="212" y="50" width="98" height="102" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="261" y="68" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">resultado</text><text x="219" y="92" fill="#8ec5ff" font-size="12">Ana</text><text x="255" y="92" fill="#a8f0c0" font-size="12">tenis</text><text x="219" y="113" fill="#8ec5ff" font-size="12">Ana</text><text x="255" y="113" fill="#a8f0c0" font-size="12">squash</text><text x="219" y="134" fill="#8ec5ff" font-size="12">Mia</text><text x="255" y="134" fill="#a8f0c0" font-size="12">tenis</text></g><text x="261" y="172" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.8">Leo no reservó</text></svg>`,
md:[
"Un sitio con 81 ejercicios sobre la base de datos de un club: socios, canchas y reservas. Escribes la consulta en el navegador y ves si la tabla sale igual. Va de `SELECT` simple a joins, agregaciones, window functions y consultas recursivas.",
"",
"## Cómo usarlo",
"",
"> [!pasos] Dos semanas, 40 minutos al día",
"> 1. Si nunca has escrito SQL, haz antes [SQLBolt](https://sqlbolt.com/) completo: lecciones cortas, sin instalar nada.",
"> 2. En pgexercises sigue el orden: Basic, Joins, Aggregates.",
"> 3. Antes de escribir, di en voz alta **qué representa una fila** del resultado.",
"> 4. Si te atoras 10 minutos, mira la solución, ciérrala y escríbela de memoria ([[recuperacion-activa]]).",
"> 5. Al día siguiente repite los que fallaste ([[repaso-espaciado]]).",
"",
"Las window functions déjalas para el final y léelas junto con [[orden-sql]]. Las recursivas puedes saltarlas.",
"",
"## Qué dice la gente",
"",
"En dos hilos de Hacker News sobre dónde practicar SQL lo recomiendan varias personas: gratis, sin crear cuenta y con una ruta que sube poco a poco. Son hilos de hace años. Para más window functions, complementa con las preguntas de [[entrevista-datos]].",
"",
"## Para quién no",
"",
"Si ya resuelves un \"top 3 por grupo\" sin pensar, ve directo a problemas de entrevista o a tu propio proyecto con [[duckdb-dbt]].",
"",
"> [!idea] Una noche divertida",
"> [SQL Murder Mystery](https://mystery.knightlab.com) te hace resolver un crimen con consultas. Dura unas horas y es buen repaso de joins.",
"",
"- [ ] SQLBolt terminado",
"- [ ] Joins y Aggregates sin ver soluciones",
"- [ ] Una consulta propia sobre datos de [[datos-canada]]"].join("\n"),
fuentes:[
 ["PostgreSQL Exercises","https://pgexercises.com/","Ejercicios desde SELECT hasta window functions y consultas recursivas sobre un club"],
 ["Ask HN: What are some great resources to practice SQL?","https://news.ycombinator.com/item?id=22910243","Recomiendan pgexercises: gratis, sin cuenta y con ruta de aprendizaje"],
 ["Ask HN: best online resource to learn advanced SQL","https://news.ycombinator.com/item?id=13417326","Mencionan pgexercises, SQLBolt y Use the Index, Luke"],
 ["SQLBolt","https://sqlbolt.com/","Lecciones interactivas de SQL en el navegador"],
 ["SQL Murder Mystery","https://mystery.knightlab.com","Juego gratuito del Knight Lab de Northwestern para practicar SQL"]]
},
{
id:'pandas-mckinney',t:R`Python for Data Analysis`,tipo:'recurso',area:'datos',tags:["pandas","libro","limpieza"],
r:R`El libro del creador de pandas, gratis en línea, para limpiar, unir y resumir tablas.`,
url:'https://wesmckinney.com/book',precio:'Gratis con opción de pago',nivel:'Desde cero',
mods:["c5","q6"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dos filas con la llave 7 en cada tabla producen cuatro filas al unirlas"><rect x="14" y="60" width="72" height="28" rx="8" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="32" y="79" fill="#ffd08a" font-size="13" text-anchor="middle" font-weight="700">7</text><text x="61" y="79" fill="#fff" font-size="13" text-anchor="middle">A</text><rect x="14" y="100" width="72" height="28" rx="8" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="32" y="119" fill="#ffd08a" font-size="13" text-anchor="middle" font-weight="700">7</text><text x="61" y="119" fill="#fff" font-size="13" text-anchor="middle">B</text><rect x="124" y="60" width="72" height="28" rx="8" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="142" y="79" fill="#ffd08a" font-size="13" text-anchor="middle" font-weight="700">7</text><text x="171" y="79" fill="#fff" font-size="13" text-anchor="middle">X</text><rect x="124" y="100" width="72" height="28" rx="8" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="142" y="119" fill="#ffd08a" font-size="13" text-anchor="middle" font-weight="700">7</text><text x="171" y="119" fill="#fff" font-size="13" text-anchor="middle">Y</text><path d="M86 74L124 74" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 74L124 114" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 114L124 74" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 114L124 114" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M202 94L224 94M218.7 91.1L224 94L218.7 96.9" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="flota"><rect x="234" y="32" width="74" height="27" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="258" y="50" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">A</text><text x="285" y="50" fill="#fff" font-size="13" text-anchor="middle">X</text><rect x="234" y="65" width="74" height="27" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="258" y="83" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">A</text><text x="285" y="83" fill="#fff" font-size="13" text-anchor="middle">Y</text><rect x="234" y="98" width="74" height="27" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="258" y="116" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">B</text><text x="285" y="116" fill="#fff" font-size="13" text-anchor="middle">X</text><rect x="234" y="131" width="74" height="27" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="258" y="149" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">B</text><text x="285" y="149" fill="#fff" font-size="13" text-anchor="middle">Y</text></g><text x="105" y="40" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">2 filas  ×  2 filas</text><text x="271" y="20" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">4 filas</text><text x="118" y="158" fill="#fff" font-size="12.5" text-anchor="middle">llave repetida en ambos lados:</text><text x="118" y="176" fill="#ff9fb8" font-size="12.5" text-anchor="middle">la suma se infla al doble</text></svg>`,
md:[
"Es el libro de Wes McKinney, quien creó pandas. La tercera edición se lee gratis en su sitio y los cuadernos están en GitHub. Sirve para limpiar, unir y resumir tablas. No enseña estadística ni machine learning.",
"",
"## Qué leer",
"",
"| Capítulos | Tema | Cómo |",
"|---|---|---|",
"| 5 | Series y DataFrame | completo |",
"| 7 y 8 | limpiar, unir, cambiar de forma | completo, con tus datos |",
"| 10 | `groupby` | completo, es el corazón |",
"| 11 | fechas | cuando lo necesites |",
"| 2, 3 y 4 | Python y NumPy | solo lo que no sepas |",
"",
"Son unas 15 horas si escribes el código. Leerlo sin teclear no sirve.",
"",
"> [!ojo] El libro es anterior a pandas 3",
"> Sus cuadernos corren con pandas 2.0.3. En la versión 3.0 (enero de 2026) el texto tiene su propio tipo y **copy-on-write** es obligatorio. `df[df.x > 1][\"y\"] = 0` no modifica `df`. Escribe `df.loc[df.x > 1, \"y\"] = 0`, que funciona en todas.",
"",
"## El error que más duele: la unión que multiplica",
"",
"Si la llave se repite en las dos tablas, `merge` crea todas las combinaciones y tus sumas se inflan sin avisar. Pídele a pandas que lo revise:",
"",
"```",
"df = ventas.merge(clientes, on=\"id\",",
"       how=\"left\", validate=\"many_to_one\",",
"       indicator=True)",
"```",
"",
"`validate` lanza un error si la llave se repite donde no debe. `indicator` agrega una columna que dice qué filas quedaron sin pareja.",
"",
"## Con qué se combina",
"",
"Un ejercicio que rinde: toma una tabla de [[datos-canada]], límpiala aquí y responde lo mismo en SQL con [[duckdb-dbt]]. Las gráficas, con [[elegir-grafica]]. Si te faltan archivos, errores o diccionarios, repasa en [[mapa-codigo]] y aprende a [[depurar]]."].join("\n"),
fuentes:[
 ["pydata-book en GitHub","https://www.github.com/wesm/pydata-book","El contenido con correcciones se puede leer gratis en el sitio del autor"],
 ["pandas 3.0 released","https://pandas.pydata.org/community/blog/pandas-3.0.html","Los cambios principales son el tipo de texto y copy-on-write"],
 ["pandas.merge","https://pandas.pydata.org/docs/reference/api/pandas.merge.html","validate revisa si las llaves son únicas e indicator marca el origen de cada fila"]]
},
{
id:'think-stats',t:R`Think Stats`,tipo:'recurso',area:'datos',tags:["estadistica","simulacion","libro","gratis"],
r:R`Estadística para quien programa: en vez de fórmulas, simulaciones en Python.`,
url:'https://allendowney.github.io/ThinkStats',precio:'Gratis con opción de pago',nivel:'Desde cero',
mods:["s2","s4","s5"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Histograma de 10 000 medias bootstrap con el 95 por ciento central entre 7.4 y 15.4"><rect x="75.9" y="30" width="164.8" height="128" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 4"/><rect x="27" y="157.7" width="18.6" height="0.3" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".45"/><rect x="47.6" y="153.3" width="18.6" height="4.7" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".45"/><rect x="68.2" y="128.1" width="18.6" height="29.9" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="88.8" y="89.6" width="18.6" height="68.4" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="109.4" y="51.2" width="18.6" height="106.8" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="130" y="40.8" width="18.6" height="117.2" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="150.6" y="51.7" width="18.6" height="106.3" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="171.2" y="76.7" width="18.6" height="81.3" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="191.8" y="105.3" width="18.6" height="52.7" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="212.4" y="129.2" width="18.6" height="28.8" rx="3" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".45"/><rect x="233" y="144.7" width="18.6" height="13.3" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".45"/><rect x="253.6" y="151.1" width="18.6" height="6.9" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".45"/><rect x="274.2" y="155.5" width="18.6" height="2.5" rx="3" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".45"/><path d="M20 158L300 158" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M149.6 158L149.6 38" fill="none" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><text x="75.4" y="174" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">7.4</text><text x="149.6" y="174" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">11</text><text x="240.2" y="174" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">15.4</text><text x="157.8" y="22" fill="#fff" font-size="13" text-anchor="middle" font-weight="600">95% de las medias cae aquí</text><text x="160" y="192" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">media de minutos en 10 000 remuestreos</text></svg>`,
md:[
"Allen Downey enseña estadística como la haría alguien que programa: en vez de memorizar fórmulas, simulas. La tercera edición se lee gratis en línea como cuadernos que puedes correr en Google Colab.",
"",
"## Por qué va antes que un curso formal",
"",
"STAT 270 te dará la teoría. Este libro te da la intuición de qué preguntan esas fórmulas. Casi toda la inferencia cabe en una receta:",
"",
"> [!pasos] La receta por simulación",
"> 1. Resume tus datos en un número, por ejemplo la media.",
"> 2. Imagina un mundo donde no pasa nada interesante y simúlalo miles de veces.",
"> 3. Mira qué tan raro es tu número en ese mundo.",
"",
"Para un intervalo se usa el **bootstrap**: sacas muestras *con reemplazo* de tus propios datos y repites el cálculo. El dibujo viene de 12 sesiones de juego con media de 11 minutos. Tras 10 000 remuestreos, el 95% central cae entre 7.4 y 15.4.",
"",
"```",
"import numpy as np",
"m = [np.random.choice(x, len(x)).mean()",
"     for _ in range(10_000)]",
"np.percentile(m, [2.5, 97.5])",
"```",
"",
"## Cómo usarlo",
"",
"Lee los capítulos sobre distribuciones, estimación, pruebas de hipótesis y regresión, a uno por semana. Haz dos ejercicios de cada uno con datos tuyos.",
"",
"**Para quién no:** si buscas demostraciones, ve a [[stat-110]].",
"",
"> [!ojo] Límite del bootstrap",
"> No arregla una muestra sesgada ni una muy pequeña. Con 12 datos el intervalo es una idea, no una garantía.",
"",
"## Sigue por",
"",
"[[mirar-antes]] aplica la misma simulación a experimentos y [[backtest-honesto]] a estrategias de trading. [[simpson]] muestra lo que ningún intervalo detecta. Después entra [[islp]]. Si quieres la versión bayesiana, Richard McElreath publica gratis las clases de *Statistical Rethinking*. Es excelente, pero déjala para el segundo año."].join("\n"),
fuentes:[
 ["Think Stats, tercera edición","https://greenteapress.com/wp/think-stats-3e/","Versión gratuita en línea con cuadernos ejecutables"],
 ["Statistical Rethinking 2025","https://github.com/rmcelreath/stat_rethinking_2025","Materiales gratuitos del curso bayesiano de Richard McElreath"],
 ["Simulación propia","https://allendowney.github.io/ThinkStats/chap00.html","El intervalo del texto y el dibujo se calculó para esta nota con 10 000 remuestreos; el enlace es la introducción del libro"]]
},
{
id:'elegir-grafica',t:R`Elegir y limpiar una gráfica`,tipo:'recurso',area:'datos',tags:["visualizacion","diseno","gratis"],
r:R`Dos guías gratuitas para decidir qué gráfica usar y hacer que diga algo.`,
url:'https://clauswilke.com/dataviz/',precio:'Gratis con opción de pago',nivel:'Desde cero',
mods:["s0","s6"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Cuarteto de Anscombe: cuatro nubes de puntos distintas con la misma recta y la misma correlación"><rect x="8" y="6" width="149" height="78" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><path d="M19.9 65L148.6 13.8" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><circle cx="70.6" cy="44.6" r="3.1" fill="#fff"/><circle cx="55" cy="51.3" r="3.1" fill="#fff"/><circle cx="94" cy="47.4" r="3.1" fill="#fff"/><circle cx="62.8" cy="39.8" r="3.1" fill="#fff"/><circle cx="78.4" cy="42.8" r="3.1" fill="#fff"/><circle cx="101.8" cy="32.6" r="3.1" fill="#fff"/><circle cx="39.4" cy="49.5" r="3.1" fill="#fff"/><circle cx="23.8" cy="68" r="3.1" fill="#fff"/><circle cx="86.2" cy="27.2" r="3.1" fill="#fff"/><circle cx="47.2" cy="64.5" r="3.1" fill="#fff"/><circle cx="31.6" cy="59.2" r="3.1" fill="#fff"/><rect x="163" y="6" width="149" height="78" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><path d="M174.9 65L303.6 13.8" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><circle cx="225.6" cy="37.7" r="3.1" fill="#fff"/><circle cx="210" cy="43.9" r="3.1" fill="#fff"/><circle cx="249" cy="40.2" r="3.1" fill="#fff"/><circle cx="217.8" cy="40" r="3.1" fill="#fff"/><circle cx="233.4" cy="37" r="3.1" fill="#fff"/><circle cx="256.8" cy="44.2" r="3.1" fill="#fff"/><circle cx="194.4" cy="56.4" r="3.1" fill="#fff"/><circle cx="178.8" cy="75.2" r="3.1" fill="#fff"/><circle cx="241.2" cy="37.8" r="3.1" fill="#fff"/><circle cx="202.2" cy="49.4" r="3.1" fill="#fff"/><circle cx="186.6" cy="65" r="3.1" fill="#fff"/><rect x="8" y="89" width="149" height="78" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><path d="M19.9 147.9L148.6 96.8" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><circle cx="70.6" cy="131.1" r="3.1" fill="#fff"/><circle cx="55" cy="135.4" r="3.1" fill="#fff"/><circle cx="94" cy="98.4" r="3.1" fill="#fff"/><circle cx="62.8" cy="133.3" r="3.1" fill="#fff"/><circle cx="78.4" cy="129" r="3.1" fill="#fff"/><circle cx="101.8" cy="122.6" r="3.1" fill="#fff"/><circle cx="39.4" cy="139.7" r="3.1" fill="#fff"/><circle cx="23.8" cy="144" r="3.1" fill="#fff"/><circle cx="86.2" cy="126.9" r="3.1" fill="#fff"/><circle cx="47.2" cy="137.6" r="3.1" fill="#fff"/><circle cx="31.6" cy="141.9" r="3.1" fill="#fff"/><rect x="163" y="89" width="149" height="78" rx="10" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><path d="M174.9 147.9L303.6 96.8" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><circle cx="210" cy="136.6" r="3.1" fill="#fff"/><circle cx="210" cy="141.7" r="3.1" fill="#fff"/><circle cx="210" cy="129.6" r="3.1" fill="#fff"/><circle cx="210" cy="122.6" r="3.1" fill="#fff"/><circle cx="210" cy="124.9" r="3.1" fill="#fff"/><circle cx="210" cy="133.8" r="3.1" fill="#fff"/><circle cx="210" cy="144.8" r="3.1" fill="#fff"/><circle cx="295.8" cy="99.9" r="3.1" fill="#fff"/><circle cx="210" cy="142.9" r="3.1" fill="#fff"/><circle cx="210" cy="128.4" r="3.1" fill="#fff"/><circle cx="210" cy="134.7" r="3.1" fill="#fff"/><text x="160" y="188" fill="#fff" font-size="13" text-anchor="middle" font-weight="600">misma media, misma recta, r = 0.82</text></svg>`,
md:R`Los cuatro grupos del dibujo tienen la misma media en x (9), la misma en y (7.5), la misma correlación (0.82) y la misma recta. Son el **cuarteto de Anscombe**, de 1973. En 2017 un equipo de Autodesk repitió la idea con doce formas y un dinosaurio. La lección: **dibuja antes de resumir**.

## Los dos recursos

- **Fundamentals of Data Visualization**, de Claus Wilke. Explica principios, sin código, y se lee gratis en su web.
- **Visual Vocabulary**, del equipo gráfico del Financial Times. Una lámina que va de "qué quiero mostrar" a "qué gráfica uso".

| Quieres mostrar | Usa | Evita |
|---|---|---|
| cambio en el tiempo | línea | barras apretadas |
| comparación | barras ordenadas | pastel |
| relación | puntos | dos ejes y |
| distribución | histograma, puntos | solo la media |

## Cómo usarlos

> [!pasos] Dos tardes
> 1. Hojea Wilke: visualizar distribuciones, proporciones y el uso del color.
> 2. Ten la lámina del FT abierta al empezar cualquier gráfica.
> 3. Toma una gráfica tuya, quítale bordes, cuadrícula y leyenda, y escribe la conclusión como título.

El título es lo que más cambia el resultado. "Ventas por mes" describe. "Las ventas cayeron al subir el precio" comunica.

> [!ojo] Barras desde cero
> En una barra el ojo lee el largo. Si el eje no empieza en cero, mientes sin querer. En una línea sí puedes recortar.

Storytelling with Data propone un reto mensual de rediseño que sirve de práctica. La cuenta básica es gratis; los videos completos son de pago.

Úsalo en [[proyecto-datos]] y en lo que muestres en [[entrevista-datos]]. Para limpiar los datos antes, [[pandas-mckinney]]. La trampa que sobrevive a una buena gráfica es [[simpson]]. En economía las reglas cambian un poco: [[dibujar-economia]]. Y una buena gráfica es la mejor excusa para [[escribir-en-publico]].`,
fuentes:[
 ["Fundamentals of Data Visualization","https://clauswilke.com/dataviz/","Sitio del libro de Claus Wilke, legible en línea"],
 ["Visual Vocabulary, Financial Times","https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md","Lámina para elegir el tipo de gráfica según lo que se quiere mostrar"],
 ["Same Stats, Different Graphs","https://www.research.autodesk.com/publications/same-stats-different-graphs/","Doce conjuntos con las mismas estadísticas y formas distintas, CHI 2017"],
 ["Storytelling with Data: comunidad","https://www.storytellingwithdata.com/community","Reto con un tema que cambia cada mes"]]
},
{
id:'simpson',t:R`La paradoja de Simpson`,tipo:'concepto',area:'datos',tags:["estadistica","sesgo","causalidad"],
r:R`Un grupo puede ganar en todas las partes y perder en el total, porque cambia la mezcla.`,
mods:["s1","x1"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Barras de retención: la versión A gana en PC y en móvil, y la versión B gana en el total"><rect x="20" y="24" width="86" height="146" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.35"/><rect x="32" y="46" width="28" height="104" rx="5" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="46" y="41" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">40%</text><rect x="66" y="59" width="28" height="91" rx="5" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><text x="80" y="54" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">35%</text><text x="63" y="165" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">PC</text><rect x="120" y="24" width="86" height="146" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.35"/><rect x="132" y="98" width="28" height="52" rx="5" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="146" y="93" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">20%</text><rect x="166" y="111" width="28" height="39" rx="5" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><text x="180" y="106" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">15%</text><text x="163" y="165" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Móvil</text><rect x="220" y="24" width="86" height="146" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.9"/><rect x="232" y="87.6" width="28" height="62.4" rx="5" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="246" y="82.6" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">24%</text><rect x="266" y="69.4" width="28" height="80.6" rx="5" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><text x="280" y="64.4" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">31%</text><text x="263" y="165" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Total</text><text x="63" y="16" fill="#8ec5ff" font-size="12.5" text-anchor="middle" font-weight="700">gana A</text><text x="163" y="16" fill="#8ec5ff" font-size="12.5" text-anchor="middle" font-weight="700">gana A</text><g class="late"><text x="263" y="16" fill="#ffd08a" font-size="12.5" text-anchor="middle" font-weight="700">gana B</text></g><circle cx="70" cy="186" r="5" fill="#8ec5ff"/><text x="80" y="190" fill="#fff" font-size="12">versión A</text><circle cx="180" cy="186" r="5" fill="#ffd08a"/><text x="190" y="190" fill="#fff" font-size="12">versión B</text></svg>`,
md:R`La versión A de un juego retiene más en PC y también en móvil. Aun así, en el total gana B. No hay error de cálculo.

| | A | B |
|---|---|---|
| PC | 40 de 100, **40%** | 140 de 400, 35% |
| Móvil | 80 de 400, **20%** | 15 de 100, 15% |
| Total | 120 de 500, 24% | 155 de 500, **31%** |

A recibió sobre todo jugadores de móvil, que retienen poco en cualquier versión. El total mezcla dos cosas: qué tan buena es la versión y **quién la probó**. Estos números son un ejemplo inventado para que lo rehagas a mano.

## El caso real

En 1973 Berkeley admitió a cerca del 44% de los hombres y 35% de las mujeres que solicitaron posgrado. Al mirar por departamento, el patrón casi desaparecía o se invertía: ellas solicitaban más en departamentos que rechazaban a más gente.

## Qué número usar

Depende de la causa, no de la aritmética.

- Si el grupo **existía antes** de la decisión (plataforma, país), compara dentro de cada grupo.
- Si el grupo es **consecuencia** de la decisión (minutos jugados), separar por él crea sesgo.
- Si asignaste las versiones al azar, los grupos quedan parecidos y el problema casi se va.

> [!pasos] Rutina de dos minutos
> 1. Antes de creer un promedio, pártelo por plataforma, país y fecha.
> 2. Revisa si cambió la **mezcla** o cambió la **tasa**.
> 3. Escribe cuál de las dos fue.

Para ir a fondo, *Causal Inference for the Brave and True* explica el sesgo con Python, gratis. Es el mismo tema de [[sesgo-omitido]], y [[the-effect]] lo cuenta desde la economía.

Úsalo al diagnosticar métricas en [[entrevista-datos]], al diseñar pruebas con [[mirar-antes]] y al revisar [[proyecto-datos]].`,
fuentes:[
 ["Simpson's Paradox, University of Illinois","https://discovery.cs.illinois.edu/learn/Basics-of-Data-Science-with-Python/Simpsons-Paradox/","Explica la paradoja con Python"],
 ["When average isn’t good enough, Brookings","https://www.brookings.edu/articles/when-average-isnt-good-enough-simpsons-paradox-in-education-and-earnings/","Berkeley 1973: 44% de admisión en hombres y 35% en mujeres, y la explicación por departamento"],
 ["Causal Inference for the Brave and True","https://www.github.com/matheusfacure/python-causality-handbook","Libro abierto en Python sobre sesgo y causalidad"]]
},
{
id:'mirar-antes',t:R`No mires la prueba A/B antes de tiempo`,tipo:'concepto',area:'datos',tags:["ab-testing","estadistica","experimentos"],
r:R`Revisar un experimento cada día y parar en la primera señal multiplica los falsos ganadores.`,
mods:["s5","x2","x9"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Curva del porcentaje de ganadores falsos según las miradas: 5 con una, 14 con cinco, 19 con diez y 25 con veinte"><rect x="8" y="8" width="304" height="184" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.35"/><path d="M44 112H300" stroke="#fff" stroke-opacity=".2"/><text x="38" y="116" fill="#fff" font-size="12" text-anchor="end" fill-opacity="0.8">10%</text><path d="M44 64H300" stroke="#fff" stroke-opacity=".2"/><text x="38" y="68" fill="#fff" font-size="12" text-anchor="end" fill-opacity="0.8">20%</text><path d="M44 136L57.2 120.6L70.4 109.1L96.8 92.3L162.8 66.9L228.8 50.1L294.8 40L294.8 136L44 136Z" fill="url(#g-rosa)"/><path d="M44 136L57.2 120.6L70.4 109.1L96.8 92.3L162.8 66.9L228.8 50.1L294.8 40" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 136L294.8 136" fill="none" stroke="#a8f0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5"/><circle cx="44" cy="136" r="4" fill="#fff"/><circle cx="57.2" cy="120.6" r="4" fill="#fff"/><circle cx="70.4" cy="109.1" r="4" fill="#fff"/><circle cx="96.8" cy="92.3" r="4" fill="#fff"/><circle cx="162.8" cy="66.9" r="4" fill="#fff"/><circle cx="228.8" cy="50.1" r="4" fill="#fff"/><circle cx="294.8" cy="40" r="6" fill="#fff"/><text x="44" y="176" fill="#fff" font-size="12" text-anchor="middle">1</text><text x="96.8" y="176" fill="#fff" font-size="12" text-anchor="middle">5</text><text x="162.8" y="176" fill="#fff" font-size="12" text-anchor="middle">10</text><text x="294.8" y="176" fill="#fff" font-size="12" text-anchor="middle">20</text><text x="200" y="152" fill="#a8f0c0" font-size="12.5" text-anchor="middle">lo que crees: 5%</text><text x="272" y="30" fill="#fff" font-size="15" text-anchor="middle" font-weight="700">25%</text><text x="96" y="30" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="600">falsos ganadores</text><text x="229" y="176" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">miradas</text></svg>`,
md:R`Lanzas una prueba A/B, miras cada día y paras en cuanto sale \(p<0.05\). Parece prudente y es una máquina de falsos ganadores.

Con una sola mirada final, el error es 5%. Si miras varias veces y paras a la primera señal, cada mirada es otra oportunidad de equivocarte. Lo simulé con dos versiones **idénticas**:

| Miradas | "Ganadores" falsos |
|---|---|
| 1 | 5% |
| 5 | 14% |
| 10 | 19% |
| 20 | 25% |

Evan Miller popularizó este problema. En su ejemplo, revisar tras cada una de 150 observaciones lleva el error a 26.1%.

## La solución aburrida

Decide el tamaño antes y no toques nada hasta llegar. La regla rápida que él da es

\(n = 16\,\sigma^2/\delta^2\) por grupo

donde \(\delta\) es el cambio mínimo que te importa. En una proporción, \(\sigma^2=p(1-p)\).

**Ejemplo.** Retención de 20% y quieres detectar una subida a 22%. Entonces \(n = 16 \cdot 0.16/0.02^2 = 6400\) jugadores por versión. Si tu juego recibe 100 al día, tardas más de cuatro meses. Conviene probar cambios grandes.

> [!ojo] Los métodos bayesianos no te salvan solos
> Alex Molas simuló que parar en cuanto la probabilidad cruza un umbral también dispara los falsos positivos.

> [!pasos] Antes de lanzar
> 1. Escribe una métrica principal, una sola.
> 2. Calcula \(n\) y pon fecha de cierre.
> 3. Mira a diario solo si algo se rompió.
> 4. Si necesitas parar antes, usa un diseño secuencial, que ya corrige las miradas.

La misma trampa aparece al probar cien estrategias y quedarte con la mejor: [[backtest-honesto]]. Para las métricas de un juego, [[roblox-retencion]]. Las bases, en [[think-stats]]. Suele salir en [[entrevista-datos]].`,
fuentes:[
 ["How Not To Run an A/B Test (Evan Miller)","https://www.evanmiller.org/how-not-to-run-an-ab-test.html","Error de 26.1% al revisar tras cada observación, y la regla n = 16σ²/δ²"],
 ["Simple Sequential A/B Testing (Evan Miller)","https://www.evanmiller.org/sequential-ab-testing.html","Un diseño secuencial como alternativa"],
 ["Bayesian A/B testing is not immune to peeking","https://www.alexmolas.com/2025/10/30/bayesian-ab-test-peeking.html","Simulación donde parar antes también infla los falsos positivos"]]
},
{
id:'islp',t:R`ISLP: Statistical Learning con Python`,tipo:'recurso',area:'datos',tags:["machine-learning","libro","curso"],
r:R`El mejor primer libro serio de machine learning, con PDF y curso gratis.`,
url:'https://www.statlearning.com/resources',precio:'Gratis con opción de pago',nivel:'Intermedio',
mods:["s6","x0","x7","x8"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="El error de entrenamiento baja siempre con la flexibilidad y el error de prueba forma una U con un mínimo"><rect x="8" y="8" width="304" height="184" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.35"/><rect x="144" y="22" width="44" height="140" rx="12" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/><path d="M36 22L36 162L300 162" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 38.4L44.7 50.3L53.3 61.1L62 70.8L70.7 79.6L79.3 87.5L88 94.6L96.7 101.1L105.3 106.9L114 112.1L122.7 116.9L131.3 121.2L140 125L148.7 128.6L157.3 131.8L166 134.7L174.7 137.3L183.3 139.7L192 141.8L200.7 143.8L209.3 145.6L218 147.3L226.7 148.8L235.3 150.2L244 151.5L252.7 152.6L261.3 153.7L270 154.7L278.7 155.6L287.3 156.5L296 157.3" fill="none" stroke="#8ec5ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 22L44.7 33.9L53.3 44.6L62 54.2L70.7 62.8L79.3 70.3L88 77L96.7 82.9L105.3 87.9L114 92.3L122.7 95.9L131.3 98.8L140 101.1L148.7 102.8L157.3 103.8L166 104.3L174.7 104.2L183.3 103.5L192 102.2L200.7 100.3L209.3 97.9L218 94.9L226.7 91.2L235.3 87L244 82.2L252.7 76.8L261.3 70.8L270 64.1L278.7 56.8L287.3 48.8L296 40.2" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g class="late"><circle cx="166" cy="104.3" r="6" fill="#fff"/></g><text x="258" y="112" fill="#ff9fb8" font-size="12.5" text-anchor="middle">datos nuevos</text><text x="252" y="136" fill="#8ec5ff" font-size="12.5" text-anchor="middle">ya vistos</text><text x="166" y="40" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">aquí</text><text x="168" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.9">modelo más flexible</text><text x="46" y="34" fill="#fff" font-size="12" fill-opacity="0.9">error</text></svg>`,
md:R`*An Introduction to Statistical Learning with Python* es el mejor primer libro serio de machine learning. El PDF es gratis en el sitio de los autores y hay un curso gratuito en edX con sus videos: 11 semanas, de 3 a 5 horas cada una.

## Qué leer y en qué orden

> [!pasos] Ruta de 10 semanas
> 1. **Cap. 2.** Sesgo y varianza. Léelo dos veces: todo lo demás depende de esto.
> 2. **Cap. 3.** Regresión lineal.
> 3. **Cap. 4.** Clasificación y logística.
> 4. **Cap. 5.** Validación cruzada y bootstrap.
> 5. **Cap. 6.** Regularización: ridge y lasso.
> 6. **Cap. 8.** Árboles, random forests y boosting.
>
> Salta el resto en la primera vuelta.

Por capítulo: video, lectura, laboratorio en Python y tres ejercicios conceptuales. Los conceptuales son los que de verdad enseñan.

## La idea del dibujo

Un modelo más flexible siempre baja el error en los datos que ya vio. El error en datos nuevos baja, toca fondo y vuelve a subir. Tu trabajo es encontrar ese fondo sin hacer trampa con los datos de prueba.

## Qué opina la gente

En el foro de Posit lo recomiendan como primer libro, y describen *Elements of Statistical Learning* como mucho más denso, con la teoría en detalle. Un aviso mío: enseña sobre todo a **predecir**, no a decidir qué causa qué. Para causas, [[the-effect]] en [[mapa-economia]].

**Para quién no:** si todavía no lees una regresión simple, pasa antes por [[think-stats]]. Si solo quieres ver un modelo funcionando hoy, haz el curso corto de [[kaggle]].

## Combínalo

Lee [[fuga-de-datos]] junto con el capítulo 5 y mira [[proyeccion-regresion]] para ver la regresión como geometría. En finanzas las series de tiempo rompen la validación al azar: eso sigue en [[backtest-honesto]].`,
fuentes:[
 ["Recursos de statlearning.com","https://www.statlearning.com/resources","Curso gratuito en edX de 11 semanas, de 3 a 5 horas por semana"],
 ["Hilo en el foro de Posit","https://forum.posit.co/t/books-on-machine-learning/2198","Libros de machine learning recomendados por usuarios, con ISLR como entrada"],
 ["ISLP, KDnuggets","https://www.kdnuggets.com/2023/07/introduction-statistical-learning-python-edition-free-book.html","La edición en Python es gratuita y cada capítulo tiene laboratorio"]]
},
{
id:'fuga-de-datos',t:R`Fuga de datos`,tipo:'concepto',area:'datos',tags:["machine-learning","validacion","errores"],
r:R`Cuando el modelo entrena con información que no tendrá al predecir, y por eso parece genial.`,
mods:["x7","x9"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Con puro ruido, elegir columnas antes de separar da 89 por ciento de acierto y separar primero da 50"><rect x="12" y="22" width="176" height="58" rx="10" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><rect x="22" y="48" width="90" height="22" rx="6" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".6"/><rect x="118" y="48" width="60" height="22" rx="6" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".8" stroke-dasharray="4 3"/><text x="67" y="63" fill="#fff" font-size="12" text-anchor="middle">entrena</text><text x="148" y="63" fill="#fff" font-size="12" text-anchor="middle">prueba</text><text x="100" y="39" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">elige y luego separa</text><rect x="12" y="104" width="176" height="58" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><rect x="22" y="130" width="90" height="22" rx="6" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".6"/><rect x="118" y="130" width="60" height="22" rx="6" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".8" stroke-dasharray="4 3"/><text x="67" y="145" fill="#fff" font-size="12" text-anchor="middle">entrena</text><text x="148" y="145" fill="#fff" font-size="12" text-anchor="middle">prueba</text><text x="100" y="121" fill="#fff" font-size="12" text-anchor="middle" font-weight="600">separa, luego elige</text><rect x="204" y="52" width="104" height="26" rx="8" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".3"/><rect x="204" y="52" width="92.6" height="26" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".7"/><text x="256" y="45" fill="#fff" font-size="16" text-anchor="middle" font-weight="700">89%</text><rect x="204" y="134" width="104" height="26" rx="8" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".3"/><rect x="204" y="134" width="52" height="26" rx="8" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/><text x="256" y="127" fill="#fff" font-size="16" text-anchor="middle" font-weight="700">50%</text><path d="M256 48L256 82" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="256" y="96" fill="#ff9fb8" font-size="12" text-anchor="middle">mentira</text><text x="256" y="178" fill="#a8f0c0" font-size="12" text-anchor="middle">verdad</text><text x="100" y="188" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">5000 columnas de ruido</text></svg>`,
md:[
"Hay **fuga de datos** (data leakage) cuando el modelo entrena con información que no tendrá en el momento de predecir. El resultado en pruebas sale precioso y en la vida real no sirve.",
"",
"## El experimento del dibujo",
"",
"Generé 5000 columnas de puro ruido para 100 filas, y una etiqueta sin relación con ellas. Lo correcto es acertar 50%.",
"",
"- Elegir las 20 mejores columnas con **todos** los datos y después separar la prueba: 89% de acierto.",
"- Separar primero y elegir columnas solo con entrenamiento: 50%.",
"",
"Mismo modelo, mismo ruido. La diferencia es una línea fuera de lugar.",
"",
"## No es un error de novatos",
"",
"Kapoor y Narayanan reunieron revisiones de 17 campos científicos donde este tipo de fallas afectaba a 294 artículos. En su caso sobre guerras civiles, al corregir la fuga los modelos complejos dejaron de ganarle a la regresión logística. La lista que mantienen en Princeton ya va por 30 campos y 648 artículos (visto en diciembre de 2026).",
"",
"## Las cuatro fugas que verás",
"",
"1. **Preparar antes de separar.** Escalar, rellenar huecos o elegir columnas con toda la tabla.",
"2. **Usar el futuro.** Mezclar fechas al azar en una serie de tiempo.",
"3. **La misma persona en ambos lados.** Separa por usuario, no por fila.",
"4. **Una columna que delata.** \"Fecha de cancelación\" para predecir cancelaciones.",
"",
"> [!pasos] Defensa",
"> 1. Separa la prueba el primer día y no la abras.",
"> 2. Mete todo el preparado en un `Pipeline` de scikit-learn.",
"> 3. Valida igual que vas a usar el modelo: el futuro después del pasado.",
"> 4. Compara contra algo tonto, como la media.",
"> 5. Si sale demasiado bien, busca la fuga antes de celebrar.",
"",
"Va junto al capítulo 5 de [[islp]]. En [[kaggle]] la verás en vivo cuando se destapa la tabla privada. Un backtest con datos del futuro es esta misma trampa, y cuesta dinero: [[backtest-honesto]]. Contarla bien suma en [[proyecto-datos]]. El Pipeline es un caso de código que evita el error por diseño: [[mapa-codigo]]."].join("\n"),
fuentes:[
 ["Common pitfalls, scikit-learn","https://scikit-learn.org/stable/common_pitfalls.html","Separar antes de cualquier preparación y usar Pipeline para evitar la fuga"],
 ["Leakage and the reproducibility crisis (Kapoor y Narayanan)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856","Errores en 17 campos que afectan en conjunto a 294 artículos"],
 ["Página del proyecto en Princeton","https://reproducible.cs.princeton.edu/","Lista ampliada de campos y artículos afectados"]]
},
{
id:'kaggle',t:R`Kaggle, con cabeza`,tipo:'comunidad',area:'datos',tags:["machine-learning","competencias","comunidad"],
r:R`Gimnasio de machine learning: cursos cortos, datos y competencias. Buen entrenamiento, mal portafolio.`,
url:'https://www.kaggle.com/learn',precio:'Gratis',nivel:'Desde cero',
mods:["x7","x8"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Líneas que cruzan de la tabla pública a la privada: quien validó bien sube y quien afinó contra la tabla cae"><rect x="20" y="28" width="92" height="144" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><rect x="208" y="28" width="92" height="144" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="66" y="20" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">pública</text><text x="254" y="20" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">privada</text><path d="M104 52C160 52 160 133 216 133" fill="none" stroke="#ff9fb8" stroke-width="3.5" stroke-opacity="1"/><circle cx="104" cy="52" r="4.5" fill="#ff9fb8"/><circle cx="216" cy="133" r="4.5" fill="#ff9fb8"/><text x="36" y="56" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">1</text><text x="284" y="137" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">4</text><path d="M104 79C160 79 160 160 216 160" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity="0.5"/><circle cx="104" cy="79" r="4.5" fill="#fff"/><circle cx="216" cy="160" r="4.5" fill="#fff"/><text x="36" y="83" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">2</text><text x="284" y="164" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">5</text><path d="M104 106C160 106 160 79 216 79" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity="0.5"/><circle cx="104" cy="106" r="4.5" fill="#fff"/><circle cx="216" cy="79" r="4.5" fill="#fff"/><text x="36" y="110" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">3</text><text x="284" y="83" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">2</text><path d="M104 133C160 133 160 106 216 106" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity="0.5"/><circle cx="104" cy="133" r="4.5" fill="#fff"/><circle cx="216" cy="106" r="4.5" fill="#fff"/><text x="36" y="137" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">4</text><text x="284" y="110" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">3</text><path d="M104 160C160 160 160 52 216 52" fill="none" stroke="#a8f0c0" stroke-width="3.5" stroke-opacity="1"/><circle cx="104" cy="160" r="4.5" fill="#a8f0c0"/><circle cx="216" cy="52" r="4.5" fill="#a8f0c0"/><text x="36" y="164" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">5</text><text x="284" y="56" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">1</text><text x="70" y="56" fill="#ff9fb8" font-size="12" text-anchor="middle">afinó</text><text x="70" y="164" fill="#a8f0c0" font-size="12" text-anchor="middle">validó</text><text x="160" y="190" fill="#fff" font-size="12.5" text-anchor="middle">el puesto final sale de datos ocultos</text></svg>`,
md:R`Kaggle junta tres cosas: cursos cortos, datos públicos y competencias de machine learning. También es una comunidad: la gente publica sus cuadernos y los discute.

## Lo que vale

- **Kaggle Learn.** Cursos gratis de unas horas. Haz Pandas e Intro to Machine Learning. Algunos, como Intermediate ML y Feature Engineering, llevan el aviso de que ya no se mantienen y pueden fallar con versiones nuevas.
- **Los cuadernos de los ganadores.** Ahí se aprende a crear variables y a validar.
- **El golpe de la tabla privada.** La tabla pública usa solo parte de los datos de prueba. Quien afinó contra ella puede caer al final. Eso es [[fuga-de-datos]] en vivo.

¿Pasa siempre? No: un análisis de unas 120 competencias encontró poco sobreajuste en general. Los sustos fuertes salen cuando las dos partes no se parecen o son pequeñas.

## Lo que no te da

Alguien ya eligió la pregunta, juntó los datos y fijó la métrica. En el trabajo eso es la mitad difícil. Los artículos de opinión que encontré coinciden: suma como práctica, y pesa en el currículum solo con un resultado muy alto. Titanic no le dice nada a nadie.

> [!pasos] Mi receta
> 1. Una competencia para principiantes, de principio a fin, en dos semanas.
> 2. Una competencia abierta durante un mes, con validación propia en la que confíes.
> 3. Lee tres soluciones ganadoras y escribe qué hicieron distinto, como en [[ejemplos-resueltos]].
> 4. Vuelve a tu proyecto en [[proyecto-datos]].

## Alternativa con acompañamiento

DataTalks.Club ofrece Zoomcamps gratis. El de machine learning dura unos cuatro meses y termina con un modelo desplegado. La edición 2026 cierra en enero de 2027, y el material queda abierto para ir por tu cuenta. Exige saber programar.

La teoría está en [[islp]]. Si te interesan las competencias de mercados, pasa antes por [[competencias-quant]].`,
fuentes:[
 ["Is Kaggle Worth It for Data Scientists? (Built In)","https://builtin.com/data-science/is-kaggle-worth-it-data-scientists","Sirve al empezar y a partir de cierto punto su artificialidad estorba"],
 ["Are Kaggle Competitions Useful for Real World Problems?","https://www.kdnuggets.com/are-kaggle-competitions-useful-for-real-world-problems","Complemento de otros proyectos, no único criterio"],
 ["A Meta-Analysis of Overfitting in Machine Learning","https://neurips.cc/virtual/2019/poster/14665","Análisis de unas 120 competencias de Kaggle, tabla pública contra privada"],
 ["ML Zoomcamp","https://datatalks.club/courses/ml-zoomcamp/","Curso gratis; la edición 2026 va del 14 de septiembre de 2026 al 25 de enero de 2027"]]
},
{
id:'datos-canada',t:R`Datos abiertos de Canadá y Vancouver`,tipo:'recurso',area:'datos',tags:["datos-abiertos","canada","vancouver"],
r:R`Las seis puertas de entrada a datos públicos de aquí, con sus trampas.`,
url:'https://statcan.gc.ca/eng/developers/wds',precio:'Gratis',nivel:'Desde cero',
mods:["s0","x4","x6","c5"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Capas de datos públicos, del país a la calle, atravesadas por una sola pregunta"><path d="M72 148H248L212 182H36Z" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".65" stroke-linejoin="round"/><text x="142" y="170" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">TransLink</text><text x="262" y="170" fill="#fff" font-size="12.5" fill-opacity="0.9">parada</text><path d="M72 112H248L212 146H36Z" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".65" stroke-linejoin="round"/><text x="142" y="134" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Vancouver</text><text x="262" y="134" fill="#fff" font-size="12.5" fill-opacity="0.9">ciudad</text><path d="M72 76H248L212 110H36Z" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".65" stroke-linejoin="round"/><text x="142" y="98" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Bank of Canada</text><text x="262" y="98" fill="#fff" font-size="12.5" fill-opacity="0.9">tasas</text><path d="M72 40H248L212 74H36Z" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".65" stroke-linejoin="round"/><text x="142" y="62" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">StatCan</text><text x="262" y="62" fill="#fff" font-size="12.5" fill-opacity="0.9">país</text><path d="M214 14L214 182" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 6"/><g class="late"><circle cx="214" cy="14" r="7" fill="#ffd08a"/><circle cx="214" cy="14" r="3" fill="#fff"/></g><text x="202" y="19" fill="#fff" font-size="13" text-anchor="end" font-weight="600">tu pregunta</text><circle cx="214" cy="186" r="4" fill="#ffd08a"/></svg>`,
md:[
"Un proyecto con datos de tu ciudad se distingue solo: nadie más en la pila tiene el mismo, y puedes ir a comprobarlo en persona.",
"",
"## Dónde buscar",
"",
"| Fuente | Qué hay | Cómo entrar |",
"|---|---|---|",
"| Statistics Canada | empleo, precios, población | API gratis, o paquete `stats-can` |",
"| Encuesta laboral (LFS), microdatos | respuestas individuales anónimas | descarga gratis en CSV |",
"| Bank of Canada, Valet | tipo de cambio, tasas | API sin costo |",
"| City of Vancouver | más de 160 conjuntos (cifra de 2019): licencias, multas, árboles | portal, CSV o API |",
"| TransLink GTFS | todos los horarios y paradas | archivo nuevo cada semana |",
"| Abacus | microdatos para universidades | tu cuenta de SFU |",
"",
"```",
"pip install stats-can",
"```",
"",
"```",
"import stats_can",
"df = stats_can.sc.vectors_to_df(",
"       \"v65201210\", periods=6)",
"```",
"",
"El código de arriba es solo un ejemplo: el `v...` de cada serie sale en la propia página de la tabla de StatCan.",
"",
"> [!ojo] Tres errores típicos",
"> 1. Comparar meses sin mirar si la serie está **ajustada por estación** (seasonally adjusted).",
"> 2. Olvidar los **pesos** de la encuesta en los microdatos: cada fila representa a un número distinto de personas.",
"> 3. Pedir la API cada vez que corres el código. Baja una vez, guarda el archivo original y no lo toques.",
"",
"## Preguntas para empezar",
"",
"- ¿Qué líneas de bus pierden más frecuencia después de las 9 de la noche?",
"- ¿Cómo cambió el empleo de 15 a 24 años en BC desde 2019?",
"- ¿En qué cuadras de Vancouver se concentran las multas, y por qué?",
"",
"Mira cómo se responde una así en [[mountainmath]]. Limpia con [[pandas-mckinney]], consulta con [[duckdb-dbt]] y publícalo según [[proyecto-datos]]. Para series económicas de otros países, [[datos-economicos]]. Si te enganchas, investigar con un profesor se hace con esto mismo: [[ra-economia]]."].join("\n"),
fuentes:[
 ["Web Data Service, Statistics Canada","https://statcan.gc.ca/eng/developers/wds","Acceso por programa a datos y metadatos publicados cada día hábil"],
 ["stats-can","https://stats-can.readthedocs.io/","Paquete de Python que baja tablas y series a DataFrames"],
 ["Labour Force Survey, microdatos","https://www150.statcan.gc.ca/n1/pub/71m0001x/71m0001x2021001-eng.htm","Archivo público con datos no agregados de la encuesta laboral"],
 ["Valet API, Bank of Canada","https://www.bankofcanada.ca/valet-api/","API sin costo; piden guardar la respuesta si el dato cambia una vez al día"],
 ["Open Data, City of Vancouver","https://opendata.vancouver.ca/signup","Portal de la ciudad; el registro da llave de API"],
 ["GTFS, TransLink","https://www.translink.ca/about-us/doing-business-with-translink/app-developer-resources/gtfs/gtfs-data","Archivo estático nuevo cada semana"],
 ["Abacus en la biblioteca de SFU","https://databases.lib.sfu.ca/record/61245148090003610","Repositorio con microdatos de Statistics Canada"]]
},
{
id:'mountainmath',t:R`Mountain Doodles`,tipo:'recurso',area:'datos',tags:["vancouver","vivienda","reproducible"],
r:R`Blog que analiza Vancouver con datos públicos y código abierto: el modelo a copiar.`,
url:'https://doodles.mountainmath.ca/posts/2022-02-18-vacancy-rates-and-rent-change-2021-update/',precio:'Gratis',nivel:'Intermedio',
mods:["s6","x0","e1"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Una entrada de blog en capas: la gráfica al frente, el código y los datos crudos detrás, todo enlazado"><rect x="150" y="14" width="150" height="104" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="290" y="33" fill="#fff" font-size="12.5" text-anchor="end" font-weight="600">datos</text><path d="M262 48H290" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><path d="M262 64H290" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><path d="M262 80H290" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><rect x="92" y="42" width="162" height="104" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="244" y="61" fill="#fff" font-size="12.5" text-anchor="end" font-weight="600">código</text><path d="M216 78h26" stroke="#ffd08a" stroke-width="3" stroke-linecap="round"/><path d="M216 94h18" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round"/><path d="M216 110h30" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g class="flota"><rect x="20" y="70" width="188" height="116" rx="12" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.8"/><path d="M36 82L36 164L196 164" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M45.4 79.4L175 147" fill="none" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><circle cx="53.5" cy="80.7" r="4" fill="#fff"/><circle cx="64.3" cy="89.8" r="4" fill="#fff"/><circle cx="72.4" cy="85.9" r="4" fill="#fff"/><circle cx="85.9" cy="100.2" r="4" fill="#fff"/><circle cx="99.4" cy="106.7" r="4" fill="#fff"/><circle cx="110.2" cy="102.8" r="4" fill="#fff"/><circle cx="123.7" cy="121" r="4" fill="#fff"/><circle cx="142.6" cy="126.2" r="4" fill="#fff"/><circle cx="158.8" cy="139.2" r="4" fill="#fff"/><text x="118" y="180" fill="#fff" font-size="12" text-anchor="middle">desocupación</text><text x="154" y="98" fill="#fff" font-size="12" text-anchor="middle">alza del alquiler</text></g><text x="262" y="156" fill="#fff" font-size="12.5" text-anchor="middle">pregunta local,</text><text x="262" y="173" fill="#fff" font-size="12.5" text-anchor="middle">código abierto</text></svg>`,
md:R`El blog de Jens von Bergmann analiza Vancouver con datos públicos: vivienda, zonificación, censo, elecciones y hasta multas de estacionamiento. Es el mejor modelo que encontré de cómo se ve un proyecto de datos hecho en serio con temas de aquí.

## Qué copiarle

- **La pregunta es local y concreta.** Por ejemplo, cómo se mueven los alquileres cuando cambia la desocupación.
- **El código está abierto.** Varias entradas enlazan el cuaderno o el repositorio que generó la página.
- **Construye herramientas.** Para bajar datos de la ciudad hizo el paquete VancouvR, y otro para CMHC, la agencia de vivienda.
- **Dice qué dato es flojo.** Una entrada de 2022 explica qué series de CMHC son peores y para qué sirven aun así.

## Cómo usarlo

> [!pasos] Una semana
> 1. Lee la entrada sobre multas de estacionamiento, que es corta y curiosa.
> 2. Lee la de desocupación y alquiler. Anota la pregunta, los datos, el supuesto y la duda que admite.
> 3. Rehaz **una** de sus gráficas en Python, sin mirar su código.
> 4. Compara. Donde no coincida es donde aprendes.
> 5. Actualízala con el dato más reciente o cámbiale la ciudad.

Replicar y extender es un primer proyecto legítimo si lo dices claro y enlazas el original.

> [!ojo] Dos avisos
> Usa R. No hace falta aprenderlo: se lee casi como pandas. Y es el blog de un analista con postura sobre vivienda, así que contrasta sus conclusiones con otras fuentes.

## Conecta con

Los datos de [[datos-canada]], las reglas de [[proyecto-datos]] y las gráficas de [[elegir-grafica]]. La oferta y demanda detrás del alquiler está en [[mapa-economia]], y cómo contar tu réplica, en [[escribir-en-publico]].`,
fuentes:[
 ["Vacancy rates and rent change, 2021 update","https://doodles.mountainmath.ca/posts/2022-02-18-vacancy-rates-and-rent-change-2021-update/","Relaciona desocupación y alquileres, con código en GitHub"],
 ["Fun with parking tickets","https://doodles.mountainmath.ca/posts/2019-12-09-fun-with-parking-tickets/","Multas de Vancouver con la API de la ciudad y el paquete VancouvR"],
 ["Ins and outs of CMHC data","https://doodles.mountainmath.ca/posts/2022-06-12-ins-and-outs-of-cmhc-data/","Qué series de CMHC son de menor calidad"],
 ["Zoning Constraints and Land Price Gradients","https://doodles.mountainmath.ca/posts/2026-08-19-zoning-constraints-and-land-price-gradients/","Entrada de agosto de 2026: el blog sigue activo"]]
},
{
id:'proyecto-datos',t:R`Un proyecto que alguien respete`,tipo:'metodo',area:'datos',tags:["portafolio","proyecto","comunicacion"],
r:R`Receta para un proyecto de datos que enseña cómo piensas y se entiende en un minuto.`,
mods:["q6","q8"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="README de un proyecto: primero el hallazgo, luego la gráfica, los límites y el comando para reproducir"><rect x="16" y="12" width="168" height="178" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.8"/><rect x="28" y="24" width="144" height="32" rx="8" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><text x="100" y="45" fill="#fff" font-size="14" text-anchor="middle" font-weight="700">Hallazgo</text><rect x="28" y="62" width="144" height="66" rx="8" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><path d="M38 112L62 104L86 107L110 88L134 82L162 70" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="162" cy="70" r="4.5" fill="#ffd08a"/><rect x="28" y="134" width="144" height="22" rx="8" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="100" y="150" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="600">Límites</text><rect x="28" y="162" width="144" height="20" rx="8" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="100" y="177" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="600">un comando</text><path d="M176 40L202 40" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="208" y="44" fill="#fff" font-size="12.5">qué harías tú</text><path d="M176 95L202 95" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="208" y="99" fill="#fff" font-size="12.5">una sola gráfica</text><path d="M176 145L202 145" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="208" y="149" fill="#fff" font-size="12.5">qué no se sabe</text><path d="M176 172L202 172" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="208" y="176" fill="#fff" font-size="12.5">otro lo repite</text></svg>`,
md:R`Quien contrata quiere ver **cómo piensas**. Un proyecto que ayuda contesta tres cosas en el primer minuto: qué preguntaste, qué encontraste y qué harías con eso.

## Lo que hunde un proyecto

En los hilos y guías que revisé se repite lo mismo: Titanic, iris y todo lo que huele a tutorial. También una carpeta de cuadernos sin explicación. Un comentario en Hacker News lo resume bien: evita lo que hace todo el mundo y consigue tus propios datos.

## La receta

> [!pasos] De la idea a la página
> 1. **Una pregunta con dueño.** ¿Quién decidiría algo con la respuesta? Si nadie, cámbiala.
> 2. **Datos sucios y reales**, con el archivo original intacto.
> 3. **Un modelo simple primero.** Muchas veces basta una tabla y una gráfica.
> 4. **Un intento de tumbar tu conclusión.** Pártela por grupos, cambia el periodo.
> 5. **Un README que abre con el resultado**, una gráfica y una línea de límites.
> 6. **Un comando que lo reconstruye todo.**

Dos o tres así valen más que diez.

## El que tú puedes hacer y casi nadie más

Tu propio juego de Roblox produce datos que controlas. El panel de analítica exporta CSV con retención y sesiones. Cambias algo, mides y cuentas qué pasó, también si no funcionó. Publica solo totales, nunca datos de jugadores.

## Publícalo

David Robinson aconseja a todo aspirante abrir un blog y escribir sus análisis: practicas el trabajo y dejas prueba. Para algo interactivo, Streamlit Community Cloud publica apps gratis desde GitHub, con límites que pueden cambiar.

- [ ] Se entiende sin abrir el código
- [ ] Dice qué **no** se puede concluir
- [ ] Alguien ajeno lo leyó y repitió la conclusión

Datos en [[datos-canada]], ejemplo en [[mountainmath]], orden en [[duckdb-dbt]]. Para escribirlo, [[escribir-en-publico]]. Las métricas del juego, en [[roblox-retencion]].`,
fuentes:[
 ["Ask HN: Data Science portfolio projects ideas","https://news.ycombinator.com/item?id=20075068","Evitar los proyectos de siempre y conseguir datos propios"],
 ["Advice to aspiring data scientists: start a blog","http://varianceexplained.org/r/start-blog/","David Robinson: escribir análisis practica el trabajo real"],
 ["Analytics dashboard, Roblox","https://create.roblox.com/docs/production/analytics/analytics-dashboard","El panel permite exportar las métricas en CSV"],
 ["Streamlit Community Cloud","https://docs.streamlit.io/deploy/streamlit-community-cloud","Publicar apps gratis conectando GitHub"]]
},
{
id:'duckdb-dbt',t:R`DuckDB y dbt en tu laptop`,tipo:'recurso',area:'datos',tags:["sql","dbt","herramientas"],
r:R`SQL sobre tus propios DataFrames y un mini almacén de datos con pruebas, sin servidor.`,
url:'https://docs.getdbt.com/guides/duckdb',precio:'Gratis',nivel:'Intermedio',
mods:["q6","q8"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Grafo de dbt: archivos crudos pasan a staging, luego a marts y a una gráfica, dentro de una laptop"><rect x="8" y="8" width="304" height="164" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".6"/><path d="M2 180H318L306 194H14Z" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/><path d="M82 72C97 72 97 72 112 72" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M82 122C97 122 97 122 112 122" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M182 72C199 72 199 97 216 97" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M182 122C199 122 199 97 216 97" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><rect x="18" y="57" width="66" height="30" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="51" y="77" fill="#fff" font-size="13" text-anchor="middle">ventas</text><rect x="18" y="107" width="66" height="30" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="51" y="127" fill="#fff" font-size="13" text-anchor="middle">clientes</text><rect x="112" y="57" width="72" height="30" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="148" y="77" fill="#fff" font-size="13" text-anchor="middle">limpia</text><rect x="112" y="107" width="72" height="30" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="148" y="127" fill="#fff" font-size="13" text-anchor="middle">limpia</text><g class="flota"><rect x="216" y="72" width="84" height="50" rx="10" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><rect x="231" y="101" width="10" height="14" rx="2" fill="#fff" fill-opacity=".85"/><rect x="246" y="91" width="10" height="24" rx="2" fill="#fff" fill-opacity=".85"/><rect x="261" y="96" width="10" height="19" rx="2" fill="#fff" fill-opacity=".85"/><rect x="276" y="81" width="10" height="34" rx="2" fill="#fff" fill-opacity=".85"/></g><text x="51" y="38" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">crudo</text><text x="148" y="38" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">staging</text><text x="258" y="38" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">marts</text><path d="M140 153l5 5l9 -10" fill="none" stroke="#a8f0c0" stroke-width="3" stroke-linecap="round"/><text x="164" y="157" fill="#fff" font-size="12">llave única, sin huecos</text></svg>`,
md:[
"**DuckDB** es una base de datos que vive dentro de tu programa de Python: sin servidor, sin cuenta. **dbt** ordena tus consultas en archivos que dependen unos de otros, con pruebas y documentación. Juntos dan un mini almacén de datos (data warehouse) en tu laptop.",
"",
"## Primero DuckDB, 20 minutos",
"",
"DuckDB reconoce tus DataFrames por el nombre de la variable:",
"",
"```",
"import duckdb, pandas as pd",
"ventas = pd.read_csv(\"ventas.csv\")",
"duckdb.sql(\"\"\"",
"  SELECT mes, SUM(total) AS total",
"  FROM ventas GROUP BY mes",
"\"\"\").df()",
"```",
"",
"Así practicas SQL con datos que te importan. Haz la misma pregunta en SQL y en pandas, y compara.",
"",
"## Luego dbt, un fin de semana",
"",
"> [!pasos] Ruta corta",
"> 1. Sigue el [quickstart oficial con DuckDB](https://docs.getdbt.com/guides/duckdb): clonas el proyecto de ejemplo y corres `dbt build`.",
"> 2. Abre la documentación que genera y mira el dibujo de dependencias.",
"> 3. Rehaz esa estructura con tus datos: `staging` limpia, `marts` responde.",
"> 4. Añade dos pruebas: `unique` y `not_null` en la llave.",
"",
"El proyecto de ejemplo carga los datos como *seeds*, y su propio README avisa que eso es una simplificación y no una buena práctica. dbt Labs también tiene un curso gratis de fundamentos, basado en su plataforma en la nube.",
"",
"## Mi postura",
"",
"Para un primer puesto de analista yo pondría dbt al final. Aprende SQL antes: dbt sin SQL es una carpeta vacía. Donde brilla es en tu portafolio, porque demuestra que tus números se pueden reconstruir con un comando. Eso encaja con [[proyecto-datos]].",
"",
"Antes: [[orden-sql]] y [[pgexercises]]. Para Git, [[git-instantaneas]]; para la terminal, [[missing-semester]]."].join("\n"),
fuentes:[
 ["SQL on Pandas, DuckDB","https://www.duckdb.org/docs/current/guides/python/sql_on_pandas","DuckDB consulta un DataFrame usando el nombre de su variable"],
 ["Quickstart de dbt con DuckDB","https://docs.getdbt.com/guides/duckdb","Guía oficial para correr el proyecto de ejemplo en local"],
 ["jaffle_shop_duckdb","https://github.com/dbt-labs/jaffle_shop_duckdb","README: usa seeds en vez de sources y avisa que es un antipatrón"],
 ["Nuevos cursos de dbt Learn","https://www.getdbt.com/blog/new-learn-courses","Curso gratuito de fundamentos"]]
},
{
id:'entrevista-datos',t:R`La entrevista de analista`,tipo:'metodo',area:'datos',tags:["entrevistas","sql","metricas"],
r:R`Tres pruebas que se repiten: SQL en vivo, un caso de métricas y estadística explicada en simple.`,
mods:["q6","q7","s5"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Árbol de diagnóstico: usuarios caen 10 por ciento, primero dudar del dato, luego partir hasta hallar el móvil nuevo"><path d="M160 42C160 57 62 57 62 72" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.6"/><path d="M160 42C160 57 236 57 236 72" fill="none" stroke="#ffd08a" stroke-opacity="1" stroke-width="3"/><path d="M236 100C236 114 184 114 184 128" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.6"/><path d="M236 100C236 114 276 114 276 128" fill="none" stroke="#ffd08a" stroke-opacity="1" stroke-width="3"/><rect x="88" y="12" width="144" height="30" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="160" y="32" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">activos: baja 10%</text><rect x="14" y="72" width="96" height="28" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.5"/><text x="62" y="91" fill="#fff" font-size="12.5" text-anchor="middle">¿falla el dato?</text><rect x="180" y="72" width="112" height="28" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="236" y="91" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="600">¿qué grupo?</text><rect x="144" y="128" width="80" height="28" rx="10" fill="url(#g-cristal)" stroke="#fff" stroke-opacity="0.5"/><text x="184" y="147" fill="#fff" font-size="12.5" text-anchor="middle">PC: igual</text><g class="late"><rect x="234" y="128" width="78" height="28" rx="10" fill="url(#g-rosa)" stroke="#fff" stroke-opacity="0.5"/><text x="273" y="147" fill="#fff" font-size="12.5" text-anchor="middle" font-weight="700">móvil: cae</text></g><text x="273" y="176" fill="#ffd08a" font-size="12.5" text-anchor="middle">versión nueva</text><text x="62" y="122" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.8">descártalo</text><text x="62" y="137" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.8">primero</text></svg>`,
md:[
"La mayoría de los procesos combina tres pruebas: SQL en vivo, un caso de métricas y preguntas de estadística. A veces hay una tarea para casa. Las guías coinciden en que se evalúa tu razonamiento, así que habla mientras escribes.",
"",
"## SQL: tres patrones",
"",
"1. **Lo mejor de cada grupo**: `ROW_NUMBER`.",
"2. **Cambio contra el periodo anterior**: `LAG`.",
"3. **Quién no hizo algo**: `LEFT JOIN` y `IS NULL`.",
"",
"Practica en DataLemur, orientado a entrevistas. Tiene tutorial y preguntas gratis, y el plan de pago costaba 15 USD al mes o 60 al año en octubre de 2026. Con [[pgexercises]] hecho y 30 preguntas gratuitas vas bien. Un puesto de analista no pide los problemas de algoritmos de [[neetcode]].",
"",
"## El caso: \"los usuarios activos cayeron 10%\"",
"",
"> [!pasos] El árbol",
"> 1. **Define.** ¿Qué es activo? ¿Contra qué fecha? ¿De golpe o poco a poco?",
"> 2. **Duda del dato.** ¿Cambió la medición? ¿Se rompió un evento?",
"> 3. **Parte.** Plataforma, país, versión, usuarios nuevos y antiguos.",
"> 4. **Hipótesis**, de la más probable a la menos. Internas: un lanzamiento. Externas: un feriado.",
"> 5. **Decide.** Qué revisarías primero y qué harías si se confirma.",
"",
"Ensáyalo con las métricas de tu propio juego. Es un caso real que nadie más trae.",
"",
"## Estadística",
"",
"Explica en palabras simples un valor p, un intervalo de confianza y por qué no se para una prueba antes: [[mirar-antes]]. Ten a mano [[simpson]], porque el paso 3 lo provoca.",
"",
"> [!ojo] Quién escribe las guías",
"> Casi todas son de empresas que venden preparación. Lo de arriba es lo que repiten varias; los porcentajes que dan, no los creas.",
"",
"Para ver qué piden de verdad, un profesor de SFU, Michael Brydon, publicó una [muestra de 29 ofertas de analítica, sobre todo de Vancouver,](https://www.sfu.ca/~mjbrydon/other/Business%20Analytics%20Skills%20Snapshot.html) fechada en septiembre de 2026. Para prácticas, [[coop-artes]]."].join("\n"),
fuentes:[
 ["How to Answer a Metrics Drop Question","https://www.interviewquery.com/p/metrics-drop-data-science-interview","Validar el dato, segmentar y formular hipótesis"],
 ["Precios de DataLemur","https://datalemur.com/pricing","Plan de pago con preguntas y soluciones"],
 ["DataLemur vs StrataScratch vs Interview Query","https://prachub.com/resources/datalemur-vs-stratascratch-vs-interview-query-which-one-is-best","Comparación con precios de octubre de 2026, hecha por un competidor"],
 ["Data Analyst Interview Questions, Dataquest","https://www.dataquest.io/blog/data-analyst-interview-questions-and-answers/","Formatos habituales, incluida la tarea para casa"],
 ["Business Analytics Skills Snapshot, SFU","https://www.sfu.ca/~mjbrydon/other/Business%20Analytics%20Skills%20Snapshot.html","29 ofertas de analítica en Vancouver, 22 de septiembre de 2026"]]
},
{
id:'plan-datos',t:R`Plan de 12 semanas`,tipo:'plan',area:'datos',tags:["plan","rutina","proyecto"],
r:R`Doce semanas a seis horas, con cuatro entregables que se pueden enseñar.`,
mods:["q6","s5","c5","x7"],
svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de doce semanas en cuatro bloques de tres, cada uno con su entregable"><rect x="10" y="92" width="72" height="44" rx="10" fill="url(#g-azul)" stroke="#fff" stroke-opacity="0.5"/><text x="46" y="119" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">SQL</text><circle cx="24" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="24" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">1</text><circle cx="46" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="46" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">2</text><circle cx="68" cy="160" r="5" fill="#fff"/><text x="68" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">3</text><path d="M68 155L68 138" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="46" y="83" fill="#8ec5ff" font-size="12" text-anchor="middle">10 consultas</text><rect x="86" y="76" width="72" height="44" rx="10" fill="url(#g-menta)" stroke="#fff" stroke-opacity="0.5"/><text x="122" y="103" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Tablas</text><circle cx="100" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="100" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">4</text><circle cx="122" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="122" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">5</text><circle cx="144" cy="160" r="5" fill="#fff"/><text x="144" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">6</text><path d="M144 155L144 122" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="122" y="67" fill="#a8f0c0" font-size="12" text-anchor="middle">1 gráfica</text><rect x="162" y="60" width="72" height="44" rx="10" fill="url(#g-ambar)" stroke="#fff" stroke-opacity="0.5"/><text x="198" y="87" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Proyecto</text><circle cx="176" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="176" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">7</text><circle cx="198" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="198" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">8</text><circle cx="220" cy="160" r="5" fill="#fff"/><text x="220" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">9</text><path d="M220 155L220 106" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="198" y="51" fill="#ffd08a" font-size="12" text-anchor="middle">publicado</text><rect x="238" y="44" width="72" height="44" rx="10" fill="url(#g-lila)" stroke="#fff" stroke-opacity="0.5"/><text x="274" y="71" fill="#fff" font-size="13" text-anchor="middle" font-weight="700">Modelo</text><circle cx="252" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="252" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">10</text><circle cx="274" cy="160" r="5" fill="#fff" fill-opacity="0.45"/><text x="274" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">11</text><circle cx="296" cy="160" r="5" fill="#fff"/><text x="296" y="180" fill="#fff" font-size="12" text-anchor="middle" fill-opacity="0.85">12</text><path d="M296 155L296 90" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="274" y="35" fill="#d3b5ff" font-size="12" text-anchor="middle">con límites</text><path d="M14 160L310 160" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="20" fill="#fff" font-size="13.5" font-weight="600">12 semanas, 4 entregables</text></svg>`,
md:R`Doce semanas, unas seis horas por semana, compatibles con clases. Cada bloque termina en algo que se puede enseñar. Si una semana se cae, corre el calendario y no te saltes el entregable.

## Semanas 1 a 3: SQL

- [ ] SQLBolt en dos o tres sesiones
- [ ] [[pgexercises]]: Basic, Joins, Aggregates
- [ ] Explicar [[orden-sql]] a alguien sin mirar

**Entregable:** diez consultas tuyas comentadas en GitHub.

## Semanas 4 a 6: tablas y gráficas

- [ ] [[pandas-mckinney]]: capítulos 5, 7, 8 y 10
- [ ] Bajar una fuente de [[datos-canada]]
- [ ] Rehacer una gráfica de [[mountainmath]]

**Entregable:** una gráfica con un título que sea una conclusión, según [[elegir-grafica]].

## Semanas 7 a 9: el proyecto

- [ ] Elegir la pregunta con dueño
- [ ] Análisis simple y prueba de [[simpson]]
- [ ] README que abre con el resultado

**Entregable:** proyecto publicado con las reglas de [[proyecto-datos]] y leído por dos personas.

## Semanas 10 a 12: inferencia y primer modelo

- [ ] [[think-stats]]: estimación y pruebas
- [ ] [[islp]]: capítulos 2 y 3
- [ ] Reproducir la simulación de [[fuga-de-datos]]

**Entregable:** una sección nueva del proyecto con un intervalo o un modelo, y sus límites.

> [!pasos] Una semana normal
> 1. Tres sesiones de 50 minutos entre semana, con lo nuevo.
> 2. Una sesión larga el sábado para el entregable.
> 3. Diez minutos el domingo: qué quedó, qué sigue.

> [!ojo] Cuándo parar un recurso
> Si dos sesiones seguidas no entiendes nada, baja un nivel. Si dos seguidas te aburren, sube uno.

## Después

El resto de [[islp]] con [[kaggle]], y [[entrevista-datos]] seis semanas antes de solicitar prácticas. Para que se quede en la memoria, [[repaso-espaciado]]; para encajarlo con las clases, [[plan-semanal]].`,
fuentes:[]
}
);
