// Habilidades que valen dinero y proyectos propios: Roblox, web, negociación, escritura e inversión básica.
NOTAS.push({
 id:'mapa-dinero',
 t:R`Mapa: habilidades y proyectos`,
 tipo:'mapa',area:'dinero',tags:['mapa','proyectos'],
 r:R`Qué construir, cómo saber si sirve, cómo cobrar por ello y qué hacer con lo que sobra.`,
 mods:['q2','q3','e2','e7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ciclo de cuatro estaciones: construir, medir, contar y cobrar, con una salida hacia ahorrar">
<circle cx="125" cy="100" r="66" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="14"/>
<circle cx="125" cy="100" r="66" fill="none" stroke="#8ec5ff" stroke-width="2" stroke-dasharray="6 7"/>
<circle cx="125" cy="34" r="29" fill="#1c2150"/><circle cx="125" cy="34" r="29" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".7"/><text x="125" y="38" fill="#fff" font-size="12" text-anchor="middle">contar</text>
<circle cx="191" cy="100" r="29" fill="#1c2150"/><circle cx="191" cy="100" r="29" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><text x="191" y="104" fill="#fff" font-size="12" text-anchor="middle">cobrar</text>
<circle cx="125" cy="166" r="29" fill="#1c2150"/><circle cx="125" cy="166" r="29" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="125" y="170" fill="#fff" font-size="12" text-anchor="middle">construir</text>
<circle cx="59" cy="100" r="29" fill="#1c2150"/><circle cx="59" cy="100" r="29" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/><text x="59" y="104" fill="#fff" font-size="12" text-anchor="middle">medir</text>
<text x="125" y="97" fill="#fff" font-size="13" text-anchor="middle">hablar con</text><text x="125" y="113" fill="#fff" font-size="13" text-anchor="middle">personas</text>
<path d="M223 100h20M235 93l8 7-8 7" fill="none" stroke="#ffd08a" stroke-width="2.5"/>
<g class="flota"><rect x="250" y="68" width="60" height="62" rx="14" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".7"/><rect x="260" y="106" width="9" height="14" rx="3" fill="url(#g-menta)"/><rect x="275" y="96" width="9" height="24" rx="3" fill="url(#g-menta)"/><rect x="290" y="80" width="9" height="40" rx="3" fill="url(#g-menta)"/></g>
<text x="280" y="150" fill="#fff" font-size="13" text-anchor="middle">invertir</text></svg>`,
 md:R`Esta área une cinco cosas: hacer algo que la gente use, medirlo, contarlo, cobrar bien por tu trabajo y no perder lo ahorrado en comisiones. El orden importa: hablar con usuarios va antes de construir, porque es lo más barato de corregir.

> [!pasos] Por dónde empezar
> 1. Lee [[mom-test]] y haz tres conversaciones esta semana.
> 2. Elige **un** proyecto: un juego o una web. Los dos a la vez es la forma lenta de no terminar ninguno.
> 3. Sigue [[plan-ocho-semanas]].

## Si haces juegos en Roblox

- [[roblox-retencion]]: el número que decide todo lo demás.
- [[roblox-embudo]]: cómo encontrar el paso exacto donde se van los jugadores nuevos.
- [[roblox-economia]]: monedas, precios y dónde se escapa el valor.
- [[roblox-descubrimiento]]: qué mira hoy el algoritmo de la página principal.
- [[roblox-devex]]: la cuenta honesta de Robux a dólares.
- [[roblox-devforum]]: dónde preguntar y cómo leer un caso de fracaso.

## Si haces una web o una herramienta

- [[startup-school]]: el curso gratuito de Y Combinator, y qué partes saltarte.
- [[primer-cliente]]: conseguir a los primeros a mano.

## Para tu carrera

- [[capital-profesional]]: qué habilidades se acumulan y cuáles se evaporan.
- [[escribir-en-publico]]: convertir lo que haces en algo que otros encuentren.
- [[mensaje-en-frio]]: pedir una conversación sin dar pena.
- [[negociar-oferta]]: los cinco minutos mejor pagados del año.
- [[oferta-quant]]: plazos, cláusulas y preguntas propias de las firmas de trading.

## Para lo que ahorres

- [[invertir-en-indices]]: comisiones, fondos indexados y lo mínimo que hay que saber en Canadá.

## Qué ignorar

- Cursos de pago que prometen ingresos con Roblox, dropshipping o trading. Lo esencial está gratis y en fuentes oficiales.
- Capturas de ganancias. No enseñan el gasto, el equipo ni los diez intentos anteriores.
- Comprar visitas para un juego que nadie repite.

Esta área se apoya en [[mapa-codigo]] para construir, en [[mapa-datos]] para medir, en [[mapa-economia]] para poner precios y en [[mapa-quant]] para decidir con incertidumbre.

> [!ojo] Cómo se revisó
> Las páginas se consultaron a través de los extractos de un buscador en diciembre de 2026, sin abrirlas completas. Los números de Roblox y de impuestos cambian: confírmalos en el enlace oficial antes de usarlos.`,
 fuentes:[]
},{
 id:'roblox-retencion',
 t:R`Retención: el número que manda`,
 tipo:'concepto',area:'dinero',tags:['roblox','retencion','metricas'],
 r:R`Qué parte de los jugadores nuevos vuelve al día siguiente, a la semana y al mes, y qué arreglar según dónde caiga.`,
 mods:['x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Dos curvas de retención de ejemplo entre el día 1 y el 28: empiezan iguales en 24 por ciento, una se aplana cerca del 9 y la otra cae a cero">
<rect x="22" y="14" width="284" height="164" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"/>
<path d="M40 24V165H292" fill="none" stroke="#fff" stroke-opacity=".6"/>
<path d="M40 35.4L50.4 81.1L60.8 95.2L71.3 102.1L81.7 106.1L92.1 108.8L102.5 110.7L112.9 112.1L133.8 114L165 115.8L206.7 117.3L248.3 118.1L290 118.7V165H40Z" fill="url(#g-menta)" opacity=".55"/>
<path d="M40 35.4L50.4 81.1L60.8 95.2L71.3 102.1L81.7 106.1L92.1 108.8L102.5 110.7L112.9 112.1L133.8 114L165 115.8L206.7 117.3L248.3 118.1L290 118.7" fill="none" stroke="#a8f0c0" stroke-width="3"/>
<path d="M40 35.4L50.4 112.5L60.8 133.5L71.3 142.9L81.7 148.2L92.1 151.6L112.9 155.6L133.8 157.8L165 159.8L206.7 161.2L248.3 162.1L290 162.6" fill="none" stroke="#ff9fb8" stroke-width="3"/>
<circle class="late" cx="40" cy="35.4" r="5" fill="#fff"/><text x="52" y="40" fill="#fff" font-size="13">24% el día 1</text>
<text x="284" y="108" fill="#fff" font-size="13" text-anchor="end">se aplana: hay público fiel</text>
<text x="284" y="152" fill="#fff" font-size="13" text-anchor="end">sigue cayendo: se vacía</text>
<text x="40" y="193" fill="#fff" font-size="12" text-anchor="middle">D1</text><text x="96" y="193" fill="#fff" font-size="12" text-anchor="middle">D7</text><text x="288" y="193" fill="#fff" font-size="12" text-anchor="middle">D28</text></svg>`,
 md:R`**Retención** (retention) de día 1, o D1, es el porcentaje de jugadores nuevos que vuelve al día siguiente de su primera visita. D7 y D30 miden lo mismo a la semana y al mes. Un juego que no retiene es un cubo con agujero: cada anuncio llena algo que se vacía.

## Qué arreglar según dónde caiga

| Si falla | La documentación de Roblox apunta a |
|---|---|
| D1 | bucle principal (core loop), primeros minutos y rendimiento |
| D7 | progresión, variedad de contenido y funciones sociales |
| D30 | contenido final y una meta de largo plazo |

Empieza siempre por D1. Mejorar el contenido de la semana cuatro cuando nadie pasa del minuto tres es trabajo tirado.

## Contra qué compararte

El panel de analíticas enseña el rango del percentil 50 al 90 de juegos parecidos al tuyo. En el ejemplo de la documentación, consultado en diciembre de 2026, la mitad de los juegos similares tiene un D1 de 12.11% o menos, y solo el 10% pasa de 18.73%. Son cifras de ejemplo: usa las de tu panel. Un número suelto de un blog no sirve, porque cada quien mide la retención a su manera.

> [!ojo] Muestras pequeñas
> Con 50 jugadores nuevos y D1 real de 12%, lo normal es ver entre 3% y 21% por puro azar: \( 1.96\sqrt{0.12\cdot 0.88/50}\approx 0.09 \). Con 1,000 el margen baja a unos 2 puntos. No celebres ni borres nada con 50 personas.

## Cómo usarla

- Compara **cohortes**: los que llegaron antes del cambio contra los que llegaron después.
- Mira la forma de la curva además del valor. Si se aplana, tienes un núcleo que se queda.
- Cambia una sola cosa por versión.

El paso siguiente es [[roblox-embudo]]. La razón comercial está en [[roblox-descubrimiento]], y las bases para no engañarte con porcentajes, en [[think-stats]] y [[simpson]].`,
 fuentes:[
 ['Retention, documentación de Roblox','https://create.roblox.com/docs/production/analytics/retention','Define D1 y D7 y dice qué revisar en cada tramo.'],['Analytics dashboard, documentación de Roblox','https://create.roblox.com/docs/production/analytics/analytics-dashboard','Ejemplo de comparación con juegos parecidos: 12.11% a 18.73%.'],
 ['Analytics, documentación de Roblox','https://create.roblox.com/docs/production/analytics','Recomienda empezar por D1 y duración de sesión.'],
 ['Get started with analytics','https://create.roblox.com/docs/production/analytics/get-started','Relaciona un D30 bajo con falta de contenido o meta final.']]
},{
 id:'roblox-embudo',
 t:R`Embudo de los primeros minutos`,
 tipo:'metodo',area:'dinero',tags:['roblox','retencion','luau'],
 r:R`Registrar cada paso de la entrada al juego para ver en cuál se pierde la gente, y arreglar solo ese.`,
 mods:['x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Embudo de ejemplo con cinco pasos: entran 100, se mueven 82, primera compra 45, primera mejora 38, segunda vuelta 33; la mayor fuga es de 82 a 45">
<rect x="96" y="14" width="200" height="28" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/>
<rect x="96" y="50" width="164" height="28" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/>
<rect x="96" y="86" width="90" height="28" rx="9" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".9"/>
<rect x="96" y="122" width="76" height="28" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/>
<rect x="96" y="158" width="66" height="28" rx="9" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/>
<rect class="late" x="190" y="86" width="70" height="28" rx="9" fill="none" stroke="#ff9fb8" stroke-width="2" stroke-dasharray="4 4"/>
<text x="88" y="33" fill="#fff" font-size="13" text-anchor="end">entra</text><text x="88" y="69" fill="#fff" font-size="13" text-anchor="end">se mueve</text><text x="88" y="105" fill="#fff" font-size="13" text-anchor="end">compra</text><text x="88" y="141" fill="#fff" font-size="13" text-anchor="end">mejora</text><text x="88" y="177" fill="#fff" font-size="13" text-anchor="end">repite</text>
<text x="108" y="33" fill="#fff" font-size="14" font-weight="700">100</text><text x="108" y="69" fill="#fff" font-size="14" font-weight="700">82</text><text x="108" y="105" fill="#fff" font-size="14" font-weight="700">45</text><text x="108" y="141" fill="#fff" font-size="14" font-weight="700">38</text><text x="108" y="177" fill="#fff" font-size="14" font-weight="700">33</text>
<text x="225" y="105" fill="#fff" font-size="13" text-anchor="middle">se van 37</text><text x="225" y="141" fill="#fff" font-size="13" text-anchor="middle">arregla esto</text><text x="225" y="157" fill="#fff" font-size="13" text-anchor="middle">primero</text></svg>`,
 md:R`Un **embudo** (funnel) es una lista de pasos con el número de jugadores que llega a cada uno. Te evita la discusión eterna sobre si falta contenido: te dice que 37 de cada 100 se fueron antes de comprar su primera semilla.

## Montarlo en una tarde

1. Escribe tu bucle principal en 5 a 8 pasos con verbos: aparece, camina, recoge, vende, mejora, repite.
2. En el servidor, registra cada paso la primera vez que ocurre:

${'```'}lua
local A = game:GetService("AnalyticsService")
A:LogOnboardingFunnelStepEvent(player, 3, "PrimeraVenta")
${'```'}

3. Publica. Los eventos solo salen del servidor y en juegos publicados, así que en Studio no verás nada.
4. Espera a tener unos cientos de jugadores nuevos y busca la **mayor caída porcentual**, sin quedarte en la última.
5. Cambia ese paso, publica y compara con los siguientes jugadores nuevos.

En el dibujo, el paso de moverse a comprar conserva 45 de 82, un 55%. Los demás conservan más del 80%. Ahí está tu semana de trabajo.

## Arreglos que suelen funcionar

- Enseñar la acción en el momento en que hace falta. La documentación da el ejemplo de un cartel en la línea de visión justo al recoger el primer objeto.
- Premiar claramente la primera vuelta del bucle y enseñar qué viene después.
- Evitar tutoriales largos.

> [!tip] La prueba más barata
> Sienta a una persona que no conozca el juego, no digas nada durante cinco minutos y anota dónde se queda quieta. Es [[mom-test]] aplicado a juegos.

El embudo dice **dónde**, y mirar a alguien jugar dice **por qué**. Necesitas los dos. Después comprueba si subió la [[roblox-retencion]] y revisa si el problema era de precios con [[roblox-economia]]. Para dibujar el embudo, [[elegir-grafica]]; para consultarlo con código, [[orden-sql]].`,
 fuentes:[
 ['Funnel events','https://create.roblox.com/docs/production/analytics/funnel-events','Explica los eventos de embudo, que se envían desde el servidor en juegos publicados y que el paso repetido cuenta una vez.'],
 ['Onboarding techniques','https://create.roblox.com/docs/en-us/production/game-design/onboarding-techniques','Describe tutoriales en contexto, con el ejemplo del cartel.'],
 ['Improving Onboarding through Funnel Events','https://devforum.roblox.com/t/improving-onboarding-through-funnel-events/3064458','Muestra cómo seguir el embudo después de cada cambio.']]
},{
 id:'roblox-economia',
 t:R`Economía del juego: grifos y desagües`,
 tipo:'concepto',area:'dinero',tags:['roblox','precios','diseño'],
 r:R`Si entra más moneda de la que sale, los premios dejan de valer; aquí está cómo medirlo y corregirlo.`,
 mods:['e2','e6','q2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tanque de monedas con dos grifos que aportan 120 por minuto y dos desagües que sacan 90, de modo que el nivel sube 30 por minuto">
<rect x="95" y="58" width="130" height="92" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".7"/>
<path d="M97 92Q113 84 129 92T161 92T193 92T223 92V136Q223 149 210 149H110Q97 149 97 136Z" fill="url(#g-ambar)" stroke="#ffd08a"/>
<rect x="104" y="14" width="26" height="30" rx="7" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/><rect x="190" y="14" width="26" height="30" rx="7" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/>
<path d="M117 46V84M203 46V84" stroke="#a8f0c0" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 10"/>
<path d="M117 152V182M203 152V182" stroke="#ff9fb8" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 10"/>
<text x="96" y="34" fill="#fff" font-size="13" text-anchor="end">misiones 80</text><text x="224" y="34" fill="#fff" font-size="13">ventas 40</text>
<text x="104" y="178" fill="#fff" font-size="13" text-anchor="end">mejoras 60</text><text x="216" y="178" fill="#fff" font-size="13">cosméticos 30</text>
<text x="160" y="124" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">+30</text><text x="160" y="140" fill="#fff" font-size="12" text-anchor="middle">por minuto</text>
<g class="flota"><path d="M247 124V76M239 86l8-11 8 11" fill="none" stroke="#ffd08a" stroke-width="3"/></g><text x="262" y="104" fill="#fff" font-size="12">sube</text></svg>`,
 md:R`Las **fuentes** (sources) crean moneda: misiones, ventas, premios diarios. Los **sumideros** (sinks) la destruyen: mejoras, consumibles, cosméticos. Es política monetaria en miniatura: si creas más de lo que retiras, hay inflación, y lo que costaba una tarde de juego se compra en un minuto.

## Medirlo

${'```'}lua
A:LogEconomyEvent(player, Enum.AnalyticsEconomyFlowType.Sink,
  "Coins", 80, 20, Enum.AnalyticsEconomyTransactionType.Shop.Name, "Salto")
${'```'}

Son 80 monedas gastadas y 20 que quedan en la cartera. La documentación sugiere que fuentes menos sumideros quede cerca de cero, y que añadas sumideros si el total crece sin parar.

## Diseñar el precio con tiempo

Trabaja en minutos y deja las monedas para el final. Si el jugador gana 30 por minuto y quieres que la mejora tarde 4 minutos, cuesta 120. Haz una tabla con las diez primeras mejoras y sus minutos: si dos seguidas tardan lo mismo, falta sensación de avance; si una tarda el triple, ahí se irán.

## Precio en Robux

- Subir el precio solo aumenta el ingreso si la demanda es inelástica. Repásalo en [[econgraphs]]; el caso de monedas de juego está en [[economia-virtual]].
- El optimizador de precios de Roblox hace pruebas A/B, pero pide en la mayoría de los casos unas 60,000 transacciones en 30 días. Con un juego pequeño, prueba tú dos precios en semanas distintas y desconfía del resultado.

> [!ojo] Objetos aleatorios de pago
> Hay que mostrar las probabilidades numéricas **antes** de la compra, también si se paga con moneda del juego comprada con Robux. Además, ${'`PolicyService`'} te dice qué jugadores no pueden acceder. Mi recomendación: no los uses. Un pase claro da menos problemas y trata mejor a un público joven.

Conecta con [[roblox-retencion]] y con la cuenta de [[roblox-devex]].`,
 fuentes:[
 ['Balance virtual economies','https://create.roblox.com/docs/production/game-design/balance-virtual-economies','Guía oficial sobre fuentes, sumideros y planificación de recursos.'],
 ['Economy events','https://create.roblox.com/docs/production/analytics/economy-events','Da el ejemplo de 80 monedas con saldo 20 y pide que el neto quede cerca de cero.'],
 ['Price optimization','https://create.roblox.com/docs/production/monetization/price-optimization','Requisito de unas 60,000 transacciones en 30 días en la mayoría de los casos.'],
 ['Paid random items','https://create.roblox.com/docs/production/monetization/paid-random-items','Exige mostrar probabilidades antes de comprar y consultar PolicyService.']]
},{
 id:'roblox-descubrimiento',
 t:R`Cómo te recomienda Roblox`,
 tipo:'recurso',area:'dinero',tags:['roblox','algoritmo','metricas'],
 r:R`La página oficial que explica qué señales decide la pestaña principal, con el cambio de junio de 2026 a 28 días.`,
 url:'https://create.roblox.com/docs/discovery',precio:'Gratis',nivel:'Intermedio',mods:['x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de 28 días dividida en tres tramos que se miden por separado: día 1, días 2 a 7 y días 8 a 28; antes la ventana terminaba en el día 7">
<text x="24" y="30" fill="#fff" font-size="13">antes: 7 días</text>
<rect x="24" y="38" width="68" height="22" rx="8" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".7"/>
<path d="M96 49H294" stroke="#fff" stroke-opacity=".4" stroke-dasharray="4 5"/>
<text x="24" y="88" fill="#fff" font-size="13">desde junio de 2026: 28 días</text>
<rect x="24" y="96" width="9.7" height="46" rx="4" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/>
<rect x="35.7" y="96" width="56.2" height="46" rx="8" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".8"/>
<rect x="94" y="96" width="202" height="46" rx="12" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/>
<text x="64" y="124" fill="#fff" font-size="13" text-anchor="middle">2 a 7</text><text x="195" y="124" fill="#fff" font-size="14" text-anchor="middle">días 8 a 28</text>
<path d="M29 144V160" stroke="#ffd08a" stroke-width="2"/><text x="24" y="175" fill="#fff" font-size="13">día 1</text>
<g class="late"><circle cx="118" cy="170" r="5" fill="#a8f0c0"/><circle cx="196" cy="170" r="5" fill="#8ec5ff"/><circle cx="256" cy="170" r="5" fill="#ffd08a"/></g>
<text x="128" y="174" fill="#fff" font-size="12">volver</text><text x="206" y="174" fill="#fff" font-size="12">jugar</text><text x="266" y="174" fill="#fff" font-size="12">gastar</text></svg>`,
 md:R`Roblox publica bastante sobre su recomendador (Recommended for You). Leerlo te ahorra semanas de teorías de YouTube.

## Lo que dice

- El sistema trabaja en **dos etapas**: recuperar candidatos (retrieval) y ordenarlos (ranking). Aparte, habla de fases de exploración y expansión: prueba tu juego con pocos y, si responden, lo enseña a más.
- Un anuncio del 15 de junio de 2026 amplió la ventana de **7 a 28 días** y separó día 1, días 2 a 7 y días 8 a 28. Mira tiempo de juego, días jugados, sesiones, días de juego con amigos y gasto.
- En ese cambio se retiró la tasa de juego cualificada (qualified play-through rate) y entraron la tasa de clic a juego y el rebote de la primera partida.
- Los jugadores que llegan primero por anuncios, amigos o búsqueda **no** cuentan al ordenar. Para entrar a la lista de candidatos sí se miran.
- Los percentiles de tu panel son para ti; el algoritmo no los usa.

## Cómo leerlo

Media hora: la página principal y luego la sección de preguntas frecuentes. Después abre en tu panel Analytics, Acquisition, pestaña Home Recommendations.

## Qué hacer con eso

1. **Miniatura honesta.** Si promete otra cosa, sube el clic y también el rebote.
2. **Razón para volver mañana**: ver [[roblox-retencion]].
3. **Jugar con amigos** con un beneficio real para ambos.
4. **Anuncios solo para probar.** Sirven para juntar jugadores y leer tu [[roblox-embudo]]. Comprar visitas no te sube en el orden.

> [!ojo] Para quién no
> Si tu juego tiene menos de unas decenas de jugadores nuevos al día, el algoritmo no es tu problema todavía. Termina el bucle.

La documentación pone entre lo más importante la tasa de clic a juego y el rebote de la primera partida; las webs que publican rankings exactos se contradicen. Quédate con la dirección: que la gente entre, se quede y vuelva durante un mes. Pregunta dudas en [[roblox-devforum]]. Es un mercado de dos lados ([[plataformas-dos-lados]]), y separar causa de coincidencia pide lo de [[the-effect]].`,
 fuentes:[
 ['Discovery','https://create.roblox.com/docs/discovery','Describe las etapas y las señales del recomendador.'],
 ['Discovery FAQ','https://create.roblox.com/docs/discovery-faq','Aclara que ser fuerte solo en retención o en monetización aún recibe impresiones.'],
 ['Recommended For You Algorithm Improvements That Better Value Long-Term Retention','https://devforum.roblox.com/t/recommended-for-you-algorithm-improvements-that-better-value-long-term-retention/4684575','Anuncio del cambio de 7 a 28 días.']]
},{
 id:'roblox-devex',
 t:R`De Robux a dólares: DevEx`,
 tipo:'recurso',area:'dinero',tags:['roblox','devex','oficial'],
 r:R`Las reglas oficiales para cambiar Robux ganados por dinero, con la cuenta hecha de principio a fin.`,
 url:'https://create.roblox.com/docs/production/monetization/developer-exchange',precio:'Gratis',nivel:'Desde cero',mods:['q2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="De 100 Robux gastados por jugadores quedan 70 para el creador, que a 0.0038 dólares equivalen a 27 centavos">
<text x="58" y="24" fill="#fff" font-size="13" text-anchor="middle">gastan</text><rect x="26" y="34" width="64" height="130" rx="14" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/>
<text x="58" y="106" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">100</text><text x="58" y="124" fill="#fff" font-size="12" text-anchor="middle">Robux</text>
<path d="M98 100h20M111 93l8 7-8 7" fill="none" stroke="#fff" stroke-width="2"/>
<text x="160" y="24" fill="#fff" font-size="13" text-anchor="middle">recibes</text><rect x="128" y="34" width="64" height="39" rx="12" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 4"/><text x="160" y="58" fill="#fff" font-size="12" text-anchor="middle">30 Roblox</text>
<rect x="128" y="77" width="64" height="87" rx="14" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".7"/><text x="160" y="122" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">70</text><text x="160" y="140" fill="#fff" font-size="12" text-anchor="middle">ganados</text>
<path d="M200 120h26M219 113l8 7-8 7" fill="none" stroke="#fff" stroke-width="2"/><text x="256" y="76" fill="#fff" font-size="13" text-anchor="middle">× 0.0038 USD</text>
<g class="flota"><circle cx="268" cy="122" r="35" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/><text x="268" y="128" fill="#fff" font-size="18" font-weight="700" text-anchor="middle">$0.27</text></g>
<text x="160" y="189" fill="#fff" font-size="13" text-anchor="middle">mínimo: 30,000 ganados = $114 USD</text></svg>`,
 md:R`**DevEx** (Developer Exchange) es el programa oficial con el que Roblox paga dólares por Robux **ganados**. Los comprados, los de suscripción y los que vienen de comerciar o revender objetos no cuentan.

## Datos oficiales, consultados en diciembre de 2026

| Dato | Valor |
|---|---|
| Tasa estándar | 0.0038 USD por Robux ganado |
| Mínimo | 30,000 Robux ganados, 114 USD |
| Edad mínima | 13 años, con cuenta en regla |
| Saldos anteriores al 5 de septiembre de 2025 | 0.0035, y salen primero |
| Compras elegibles, en juegos elegibles, de jugadores de EE. UU. mayores de 18 verificados | 0.0054 |
| Parte del creador en pases y productos | 70% |

Cada solicitud se revisa y la aprobación no está garantizada.

## La cuenta que casi nadie hace

De cada 100 Robux que gasta un jugador te quedan 70, unos 27 centavos de dólar. Para llegar al mínimo, tus jugadores tienen que gastar unos 42,900 Robux. Entonces:

\[ \text{ingreso} = \text{visitantes} \times \text{conversión} \times \text{gasto medio} \times 0.7 \times 0.0038 \]

Ejemplo inventado: 10,000 visitantes, 1% compra, 150 Robux cada uno. Son 15,000 Robux gastados y unos 40 dólares. Réstale anuncios, encargos y horas.

> [!idea] Qué se deduce
> Con esa fórmula ves que duplicar la conversión vale lo mismo que duplicar las visitas, y suele costar menos. Por eso va primero [[roblox-retencion]].

## Pases o productos

- Un **pase** (game pass) se compra una vez: ventajas permanentes.
- Un **producto** (developer product) se compra las veces que quieras: consumibles. Diseña su precio con [[roblox-economia]].

**Cambio en marcha:** en diciembre de 2026 empieza Roblox Wallet para creadores mayores de 18 en EE. UU., y allí DevEx se retira a mediados de 2027. En otras regiones seguirá más tiempo, sin fecha publicada.

Los pagos son ingresos y normalmente se declaran. En Canadá, la guía de la agencia tributaria sobre economía de plataformas explica cómo; más en [[primer-cliente]]. Para decidir cuánto tiempo arriesgar en un juego, piensa en valor esperado como en [[moneda-kelly]]. La moneda vista como economía está en [[economia-virtual]].`,
 fuentes:[
 ['Developer Exchange','https://create.roblox.com/docs/production/monetization/developer-exchange','Tasa de 0.0038, mínimo de 30,000, edad y revisión de solicitudes.'],
 ['U.S. 18+ exchange rate','https://create.roblox.com/docs/production/monetization/18-plus-devex-rate','Tasa de 0.0054 para compras elegibles en juegos elegibles.'],
 ['Roblox Wallet, documentación','https://create.roblox.com/docs/production/monetization/wallet','Quién puede usarla al inicio y qué pasa con DevEx por región.'],['RDC26: What We Announced','https://devforum.roblox.com/t/rdc26-what-we-announced/4865880','Anuncia el paso de DevEx a Wallet en EE. UU. a mediados de 2027.'],['Monetization','https://create.roblox.com/docs/get-started/monetization','Diferencia entre pases y productos, y 70% para el creador.']]
},{
 id:'roblox-devforum',
 t:R`DevForum`,
 tipo:'comunidad',area:'dinero',tags:['roblox','foro','oficial'],
 r:R`El foro oficial de desarrolladores: anuncios de la plataforma, respuestas técnicas y casos contados por sus autores.`,
 url:'https://devforum.roblox.com/',precio:'Gratis',nivel:'Desde cero',mods:[],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Escalera de confianza de un hilo: opinión abajo, caso con datos en medio y anuncio oficial arriba; de ahí sale una prueba en tu juego">
<rect x="22" y="132" width="172" height="44" rx="14" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".6"/><text x="38" y="159" fill="#fff" font-size="14">opinión suelta</text>
<rect x="38" y="80" width="156" height="44" rx="14" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".7"/><text x="54" y="107" fill="#fff" font-size="14">caso con cifras</text>
<rect x="54" y="28" width="140" height="44" rx="14" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/><text x="70" y="55" fill="#fff" font-size="14">anuncio oficial</text>
<path d="M200 154Q222 154 230 128M200 102H226M200 50Q222 50 230 76" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
<path d="M221 97l7 5-7 5" fill="none" stroke="#fff" stroke-width="2"/>
<g class="flota"><rect x="236" y="66" width="68" height="72" rx="16" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/><path d="M262 78h16M265 78v16l-11 26q-2 6 4 6h24q6 0 4-6l-11-26v-16" fill="none" stroke="#fff" stroke-width="2"/><circle cx="268" cy="114" r="3" fill="#fff"/><circle cx="275" cy="107" r="2" fill="#fff"/></g>
<text x="270" y="158" fill="#fff" font-size="13" text-anchor="middle">tu prueba</text></svg>`,
 md:R`El DevForum lo lleva Roblox. Tiene tres cosas mezcladas con valor muy distinto, y el truco es saber cuál estás leyendo.

## Qué vale la pena

1. **Anuncios** (Announcements). Los cambios de tasas, algoritmo y herramientas salen aquí. Revísalos una vez por semana, diez minutos.
2. **Hoja de ruta** (Creator Roadmap). Qué está construyendo la plataforma, para no pasar un mes programando algo que van a regalar.
3. **Casos de autores.** Los mejores son los de fracaso.

## Un caso para empezar

*Liftoff - A Case Study* lo escribió su propio desarrollador. Ingresó unos 570 mil Robux con 18 mil invertidos, pero el enganche y la retención eran pésimos: el D1 pasó de 10% a 15% tras una gran actualización, y el autor concluye que ninguna podía arreglar el juego de fondo. Es la mejor vacuna contra empezar por la tienda: confirma con un caso real lo que dice [[roblox-retencion]].

Otro hilo bueno es *Team Lava Escape, 2 Years On*, que repasa dos años de un juego con pausa larga y regreso.

## Cómo leer un consejo

- ¿Da número de jugadores y fechas? Si no, es opinión.
- ¿Es anterior al último cambio del algoritmo? Lo de [[roblox-descubrimiento]] cambió en junio de 2026, así que muchos trucos viejos ya no aplican.
- Conviértelo en una prueba pequeña dentro de tu juego.

## Cómo preguntar

Título con el problema concreto, qué esperabas, qué pasó, el fragmento mínimo de código y qué intentaste. Pide opinión sobre una cosa: "¿se entiende qué hacer en el primer minuto?" recibe mejores respuestas que "¿qué les parece mi juego?". Es la misma regla de [[mensaje-en-frio]].

> [!ojo] Límite
> Quien contesta son otros desarrolladores, que juegan distinto a tu público. Sirve para lo técnico; para saber si divierte, mira jugar a jugadores reales con [[roblox-embudo]]. Antes de publicar un error, [[depurar]]; para la forma de la pregunta, [[pedir-ayuda]].`,
 fuentes:[
 ['Liftoff - A Case Study','https://devforum.roblox.com/t/liftoff-a-case-study/468266','Caso de 2020 con cifras contadas por el autor.'],
 ['Team Lava Escape, 2 Years On! (Revealing Everything)','https://devforum.roblox.com/t/team-lava-escape-2-years-on-revealing-everything/4135561','Retrospectiva de dos años con una pausa de producción.'],
 ['Creator Roadmap: 2025 End of Year Recap','https://devforum.roblox.com/t/creator-roadmap-2025-end-of-year-recap/4156739','Resumen oficial de la hoja de ruta.']]
});
NOTAS.push({
 id:'startup-school',
 t:R`Startup School de Y Combinator`,
 tipo:'recurso',area:'dinero',tags:['startups','curso','gratis'],
 r:R`Curso gratuito en línea sobre cómo empezar algo: hablar con usuarios, construir poco y conseguir a los primeros.`,
 url:'https://www.startupschool.org/',precio:'Gratis',nivel:'Desde cero',mods:['e7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Bucle semanal de tres tareas, hablar, construir y publicar, frente a una pila de videos que se queda fuera">
<circle cx="116" cy="104" r="62" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="16"/>
<path d="M116 42A62 62 0 0 1 169.7 135" fill="none" stroke="#8ec5ff" stroke-width="5"/><path d="M169.7 135A62 62 0 0 1 62.3 135" fill="none" stroke="#a8f0c0" stroke-width="5"/><path d="M62.3 135A62 62 0 0 1 116 42" fill="none" stroke="#d3b5ff" stroke-width="5"/>
<circle cx="116" cy="42" r="28" fill="#1c2150"/><circle cx="116" cy="42" r="28" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".8"/><text x="116" y="46" fill="#fff" font-size="13" text-anchor="middle">hablar</text>
<circle cx="170" cy="135" r="30" fill="#1c2150"/><circle cx="170" cy="135" r="30" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/><text x="170" y="139" fill="#fff" font-size="12" text-anchor="middle">construir</text>
<circle cx="62" cy="135" r="30" fill="#1c2150"/><circle cx="62" cy="135" r="30" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".8"/><text x="62" y="139" fill="#fff" font-size="13" text-anchor="middle">publicar</text>
<text x="116" y="102" fill="#fff" font-size="13" text-anchor="middle">1 semana</text>
<g class="flota"><rect x="238" y="70" width="56" height="34" rx="8" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".4"/><rect x="232" y="82" width="56" height="34" rx="8" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/><rect x="226" y="94" width="56" height="34" rx="8" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".7"/><path d="M248 103l14 8-14 8z" fill="#fff"/></g>
<text x="258" y="148" fill="#fff" font-size="12" text-anchor="middle">2 videos</text><text x="258" y="163" fill="#fff" font-size="12" text-anchor="middle">y a trabajar</text></svg>`,
 md:R`Es el curso abierto de Y Combinator, la aceleradora. Empezó en 2017 como un programa anual de unas 10 semanas y hoy se puede seguir en cualquier momento del año. Hay también una versión para quien todavía no tiene idea ni equipo (Future Founders).

## Para quién sirve

Para quien ya tiene un proyecto y quiere saber qué hacer primero. Sirve menos si buscas aprender a programar, y puede despistar si quieres un proyecto pequeño y rentable: parte del material piensa en empresas que buscan inversión y crecer muy rápido. Un juego o una herramienta para cien personas puede ser un buen negocio sin nada de eso.

## Qué ver, en este orden

1. **How to Talk to Users**, de Eric Migicovsky, fundador de Pebble. Unos 25 minutos. Su propio autor dice que se basa en [[mom-test]].
2. **How to Get Your First Customers**, de Gustaf Alströmer. Unos 22 minutos. Se combina con [[primer-cliente]].
3. El ensayo **Do Things that Don't Scale**, de Paul Graham, de julio de 2013: recluta usuarios a mano porque no van a llegar solos.

Con eso basta para dos meses. Salta por ahora lo de captar inversión, valoración y contratación.

## Cómo usarlo

- [ ] Ver el video 1 y escribir cinco preguntas.
- [ ] Tener tres conversaciones antes de abrir el video 2.
- [ ] Cada domingo, anotar tres números: conversaciones, usuarios activos y qué publicaste.

> [!ojo] La trampa
> Ver veinte videos se siente como avanzar. Pon la regla de dos videos por mes y un cambio publicado por semana. Es práctica activa, la misma idea de [[recuperacion-activa]].

En la universidad tienes apoyo parecido y en persona: mira el programa de emprendimiento en [[primer-cliente]] y los [[hackathons-sfu]].`,
 fuentes:[
 ['Startup School','https://startupschool.org/','Sitio oficial del curso gratuito.'],
 ['Startup School for Aspiring Founders','https://www.startupschool.org/future-founders','Versión para quien aún no ha empezado.'],
 ['Eric Migicovsky, How to talk to users','https://ericmigi.com/blog/startup-school-how-to-talk-to-users','El autor explica que la charla se basa en The Mom Test.'],
 ['Do Things that Don\'t Scale','https://www.paulgraham.com/ds.htm','Ensayo sobre conseguir usuarios a mano.']]
},{
 id:'mom-test',
 t:R`The Mom Test`,
 tipo:'recurso',area:'dinero',tags:['usuarios','libro','entrevistas'],
 r:R`Libro corto de Rob Fitzpatrick para preguntar de forma que ni tu madre pueda mentirte por cariño.`,
 url:'https://news.ycombinator.com/item?id=28667439',precio:'De pago',nivel:'Desde cero',mods:[],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de tiempo: las preguntas sobre el pasado dan hechos y las preguntas sobre el futuro dan cortesía">
<path d="M20 120H300" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle class="late" cx="160" cy="120" r="7" fill="#fff"/><text x="160" y="146" fill="#fff" font-size="13" text-anchor="middle">hoy</text>
<path d="M36 28H134Q148 28 148 42V74Q148 88 134 88H100L88 102L82 88H36Q22 88 22 74V42Q22 28 36 28Z" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".8"/>
<text x="85" y="54" fill="#fff" font-size="13" text-anchor="middle">¿cuándo te pasó</text><text x="85" y="71" fill="#fff" font-size="13" text-anchor="middle">la última vez?</text>
<path d="M186 28H284Q298 28 298 42V74Q298 88 284 88H242L236 102L224 88H186Q172 88 172 74V42Q172 28 186 28Z" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".5" stroke-dasharray="5 4"/>
<text x="235" y="54" fill="#fff" font-size="13" text-anchor="middle">¿usarías una app</text><text x="235" y="71" fill="#fff" font-size="13" text-anchor="middle">que hiciera esto?</text>
<circle cx="50" cy="120" r="5" fill="#a8f0c0"/><circle cx="88" cy="120" r="5" fill="#a8f0c0"/><circle cx="122" cy="120" r="5" fill="#a8f0c0"/><path d="M200 120H292" stroke="#ff9fb8" stroke-width="3" stroke-dasharray="3 9"/>
<text x="85" y="172" fill="#fff" font-size="16" font-weight="700" text-anchor="middle">hechos</text><text x="235" y="172" fill="#fff" font-size="16" font-weight="700" text-anchor="middle">cortesía</text></svg>`,
 md:R`La idea: la gente te dirá que tu proyecto es bueno porque es amable. La solución es no preguntar por tu proyecto. Pregunta por su vida, por hechos que ya pasaron.

## Preguntas que sí

- ¿Qué es lo más difícil de hacer esto?
- Cuéntame la última vez que te pasó.
- ¿Por qué fue difícil?
- ¿Qué has probado para resolverlo? ¿Cuánto pagaste?

Las primeras son también las de la charla de YC en [[startup-school]].

## Preguntas que no

"¿Te gusta la idea?", "¿la usarías?", "¿cuánto pagarías?". Todas piden imaginar un futuro, y ahí la respuesta es gratis.

## Cómo usar el libro

Se lee en dos tardes. Lee primero los capítulos sobre malas preguntas y sobre compromiso, y sal a hablar con alguien antes de terminarlo. Después de cada charla, escribe en cinco minutos: qué dijo **literalmente**, qué hizo, qué creías antes y qué cambió.

> [!pasos] Señal de interés real
> Cuenta lo que la persona **entrega**: tiempo para otra reunión, presentarte a alguien, dinero. Un "me encanta" no cuenta.

## Qué opina la gente

En un hilo de Hacker News de 2021, el propio autor cuenta que lo escribió como fundador técnico e introvertido, porque no encontró libros de ventas para su caso. Michael Lynch lo recomienda por el proceso, con dos críticas que comparto: los ejemplos apenas incluyen mujeres y el libro sugiere conseguir entrevistas con pretextos falsos. No hagas eso; decir la verdad funciona.

## Para quién no

Si ya tienes cientos de usuarios, tus datos dicen más. Úsalo entonces para entender el **por qué**.

En juegos se traduce en mirar jugar sin hablar, como en [[roblox-embudo]]. Es también una lección de sesgo de respuesta, tema de [[mirar-antes]] y [[think-stats]].`,
 fuentes:[
 ['Hacker News: The Mom Test','https://news.ycombinator.com/item?id=28667439','Hilo de 2021 con comentario del autor sobre por qué lo escribió.'],
 ['Book report de Michael Lynch','https://mtlynch.io/book-reports/the-mom-test/','Reseña favorable con críticas concretas.'],
 ['The Mom Test, summary and thoughts','https://lesswrong.com/posts/fuktKYSvzFMTfPpeT/the-mom-test-summary-and-thoughts','Resumen y opinión de un lector.']]
},{
 id:'primer-cliente',
 t:R`Conseguir al primer cliente`,
 tipo:'metodo',area:'dinero',tags:['startups','ventas','usuarios'],
 r:R`Veinte mensajes personales, unas pocas conversaciones y un precio desde el principio.`,
 mods:['q2','e2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Ejemplo de embudo a mano: 20 mensajes, 5 conversaciones, 2 pruebas y 1 pago">
<rect x="16" y="20" width="92" height="124" rx="16" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/>
<path d="M32 42H94M32 62H94M32 82H94M32 102H94M32 122H94" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray=".1 20.5"/>
<path d="M112 82h16M121 75l7 7-7 7" fill="none" stroke="#fff" stroke-width="2"/>
<rect x="134" y="38" width="46" height="106" rx="14" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".6"/><path d="M157 54V130" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray=".1 18.4"/>
<path d="M184 90h14M191 83l7 7-7 7" fill="none" stroke="#fff" stroke-width="2"/>
<rect x="204" y="66" width="40" height="78" rx="13" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/><circle cx="224" cy="92" r="6" fill="#fff"/><circle cx="224" cy="116" r="6" fill="#fff"/>
<path d="M248 105h12M253 98l7 7-7 7" fill="none" stroke="#fff" stroke-width="2"/>
<g class="flota"><circle cx="286" cy="106" r="22" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".9"/><text x="286" y="114" fill="#fff" font-size="22" font-weight="700" text-anchor="middle">1</text></g>
<text x="62" y="164" fill="#fff" font-size="13" text-anchor="middle">20 mensajes</text><text x="157" y="164" fill="#fff" font-size="13" text-anchor="middle">5 charlas</text><text x="224" y="164" fill="#fff" font-size="13" text-anchor="middle">2 usan</text><text x="286" y="164" fill="#fff" font-size="13" text-anchor="middle">1 paga</text>
<text x="160" y="190" fill="#fff" font-size="12" text-anchor="middle">cifras de ejemplo: cuenta las tuyas</text></svg>`,
 md:R`Los primeros usuarios se consiguen uno por uno. Paul Graham lo llama hacer cosas que no escalan, y Gustaf Alströmer, de Y Combinator, añade que un buen producto no se vende solo: hay que buscar, enseñar, pedir el pago y ayudar.

> [!pasos] Dos semanas
> 1. Escribe a quién ayudas en una frase con un grupo pequeño: "estudiantes de Economics que preparan econometría".
> 2. Haz una lista de 20 personas reales a las que puedas llegar.
> 3. Manda 20 mensajes distintos, con la estructura de [[mensaje-en-frio]].
> 4. Conversa con quien conteste usando [[mom-test]]. No enseñes nada hasta el final.
> 5. Resuélvele el problema a mano, aunque sea con una hoja de cálculo.
> 6. Pon precio. Pequeño, pero que no sea cero.

## Por qué cobrar pronto

PostHog, que vende herramientas a programadores, cuenta que tardó meses en llegar a 10 clientes de pago tras cambiar varias veces de producto. También dice que quienes pagaban exigían más calidad, y eso mejoró el producto para todos. Un usuario gratis se va en silencio; uno que paga se queja, y su queja vale oro.

## Anuncios

Déjalos para después. Una recopilación de 70 fundadores que trabajan solos dice que ninguno consiguió su primer cliente con publicidad pagada. Son historias contadas por ellos mismos y quien las junta vende una herramienta de ventas: tómalo como pista.

## En SFU

El Charles Chang Institute lleva los programas de emprendimiento. Empieza por Mentor Meet: charlas gratuitas de 15 a 20 minutos con un mentor, hasta cuatro por semestre. Después están SPARK, para probar la idea por tu cuenta, el Idea Prize y una incubadora con selección. Más opciones en [[sociedades-sfu]] y [[hackathons-sfu]].

> [!ojo] Impuestos en Canadá
> Vender por plataformas puede contar como trabajo por cuenta propia, que se declara en el formulario T2125. El registro de GST/HST es obligatorio al pasar de 30,000 dólares de ventas en un trimestre o en cuatro seguidos. Guarda fecha, monto y plataforma de cada venta desde el día uno.

El marco completo está en [[startup-school]].`,
 fuentes:[
 ['How to get the first 10 paying customers','https://posthog.com/blog/first-10-paying-customers','PostHog tardó meses en llegar a 10 clientes de pago.'],
 ['Things I learned last year','https://posthog.com/blog/ceo-diary-5','Los clientes de pago tempranos exigieron más calidad.'],
 ['How 70 Solo Founders Got Their First 10 Paying Customers','https://lead-scorer.com/blog/how-founders-get-first-customers-2026','Recopilación de historias públicas: ningún primer cliente por anuncios.'],
 ['Venture Connection, SFU','https://www.sfu.ca/chang-institute/about/ventureconnection.html','Programas de emprendimiento dentro del Chang Institute.'],['Mentor Meet, SFU','https://www.sfu.ca/changinstitute/mentor-meet/','Sesiones gratuitas para la comunidad SFU.'],
 ['When to register for and start charging the GST/HST','https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge','Umbral de 30,000 dólares para registrarse.'],
 ['Gig economy, CRA','https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/gig-economy.html','Declaración de ingresos y formulario T2125.']]
},{
 id:'capital-profesional',
 t:R`Capital profesional`,
 tipo:'concepto',area:'dinero',tags:['carrera','habilidades'],
 r:R`Las habilidades raras y valiosas se acumulan y luego se cambian por mejores condiciones; la combinación pesa más que cada una.`,
 mods:['e7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Tres círculos translúcidos, economía, código y escribir claro, que se cruzan en una zona central pequeña y poco común">
<g stroke="#fff" stroke-opacity=".7"><circle cx="126" cy="76" r="56" fill="url(#g-azul)"/><circle cx="194" cy="76" r="56" fill="url(#g-menta)"/><circle cx="160" cy="132" r="56" fill="url(#g-lila)"/></g>
<circle class="late" cx="160" cy="95" r="13" fill="url(#g-ambar)" stroke="#fff"/>
<text x="106" y="66" fill="#fff" font-size="13" text-anchor="middle">economía</text><text x="214" y="66" fill="#fff" font-size="13" text-anchor="middle">código</text><text x="160" y="162" fill="#fff" font-size="13" text-anchor="middle">escribir claro</text>
<path d="M174 97Q240 108 256 140" fill="none" stroke="#ffd08a" stroke-width="2"/><text x="266" y="156" fill="#fff" font-size="13" text-anchor="middle">muy pocos</text><text x="266" y="172" fill="#fff" font-size="13" text-anchor="middle">están aquí</text></svg>`,
 md:R`Cal Newport llama **capital profesional** (career capital) a la suma de tus habilidades raras y valiosas. Su tesis en *So Good They Can't Ignore You*: conviene acumularlo primero y dejar que el gusto por el trabajo crezca con él, en vez de salir a buscar una pasión ya hecha. 80,000 Hours usa el mismo término para la etapa temprana de una carrera.

## Combinar vale más que apilar

Mucha gente sabe economía y mucha gente programa. Quien además explica bien por escrito es mucho más raro. Cuenta gruesa: si estás entre los mejores 10% en tres cosas independientes, solo una persona de cada mil comparte las tres, \( 0.1^3=0.001 \). En la vida real las habilidades van algo juntas, así que serán más; la dirección se mantiene.

## Qué se acumula y qué se evapora

| Se acumula | Se evapora |
|---|---|
| Matemática y estadística | El framework de moda |
| Proyectos terminados con usuarios | Certificados de un fin de semana |
| Textos públicos con tu nombre | Horas en tutoriales |
| Personas que te vieron trabajar | Contactos que nunca responden |

## Cómo decidir en qué meterte

Pregunta a cada oferta, curso o proyecto: **¿qué podré hacer en un año que hoy no puedo, y cómo lo demostraré?** Si no hay respuesta para la segunda parte, busca cómo producir evidencia: un repositorio, una nota pública, un juego con jugadores.

> [!ojo] Críticas razonables
> En el foro de Effective Altruism los lectores no se ponen de acuerdo sobre qué recomienda hoy 80,000 Hours: unos entienden que hay que pasar años acumulando capital y otros que lo desaconseja. Tampoco encontré un estudio que mida si seguir este consejo mejora la carrera. Es un buen lente, sin prueba detrás.

El capital se cobra en [[negociar-oferta]], se hace visible con [[escribir-en-publico]] y se construye con [[proyectos-propios]], [[escribir-economia]] y [[mapa-mate]].`,
 fuentes:[
 ['Job Search: So Good They Can\'t Ignore You, Chicago Booth','https://www.chicagobooth.edu/careercast/stories/2013/job-search-so-good-they-cant-ignore-you-cal-newport','Entrevista a Cal Newport sobre la idea.'],
 ['Entrevista de 80,000 Hours a Cal Newport','https://80000hours.org/2016/08/is-deep-work-the-most-underappreciated-skill-for-career-success-an-interview-with-cal-newport/','Conecta el capital profesional con el trabajo profundo.'],
 ['Thoughts on 80,000 Hours research','https://forum.effectivealtruism.org/posts/YHyvjYSEQtp3nfd6c/thoughts-on-80-000-hours-research-that-might-help-with-job','Críticas de lectores en el foro.']]
},{
 id:'escribir-en-publico',
 t:R`Escribir en público`,
 tipo:'metodo',area:'dinero',tags:['escritura','carrera','blog'],
 r:R`Un texto corto por cada cosa que terminas: tu trabajo se puede encontrar cuando no estás delante.`,
 mods:[],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Un proyecto sin texto lo ve una persona; el mismo proyecto con una nota escrita llega a muchas a lo largo del tiempo">
<rect x="20" y="22" width="280" height="62" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".3"/><rect x="20" y="96" width="280" height="84" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".5"/>
<rect x="34" y="36" width="42" height="34" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><path d="M48 46l-6 7 6 7M62 46l6 7-6 7" fill="none" stroke="#fff" stroke-width="2"/>
<path d="M82 53H108" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 4"/><circle cx="120" cy="53" r="6" fill="#8ec5ff"/><text x="142" y="58" fill="#fff" font-size="13">lo ve quien estaba</text>
<rect x="34" y="112" width="42" height="34" rx="9" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".6"/><g class="flota"><rect x="56" y="124" width="38" height="46" rx="8" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".9"/><path d="M63 136H87M63 145H87M63 154H79" stroke="#fff" stroke-width="2.5"/></g>
<path d="M100 146Q118 122 136 122M100 146H136M100 146Q118 166 136 166" fill="none" stroke="#a8f0c0" stroke-width="2"/>
<path d="M146 122H200M146 144H262M146 166H284" stroke="#a8f0c0" stroke-width="10" stroke-linecap="round" stroke-dasharray=".1 18"/>
<text x="214" y="126" fill="#fff" font-size="13">mes, año…</text></svg>`,
 md:R`Escribir ordena lo que sabes y deja prueba de que lo sabes. Para alguien que quiere trabajar con datos o en firmas cuantitativas, tres textos claros sobre proyectos propios dicen más que una lista de cursos.

## Qué escribir

Simon Willison propone dos formatos de poca presión:

- **Hoy aprendí** (Today I Learned, TIL). Una cosa concreta en 150 a 400 palabras. Nadie espera un descubrimiento.
- **Escribir sobre lo que construyes.** Sugiere que el texto forme parte de la definición de "terminado". Como el proyecto es tuyo, no tienes que ser original.

Julia Evans añade el mejor filtro de temas: escribe sobre algo que **te costó**. Si te costó a ti, a otros también. Avisa que a veces todavía no entiendes lo suficiente, y entonces toca esperar.

> [!pasos] Plantilla de 40 minutos
> 1. Qué intentaba hacer, en una frase.
> 2. Qué falló, con el error o el gráfico.
> 3. Qué lo arregló y por qué.
> 4. Qué haría distinto.
> 5. Enlace al código.

## Dónde

Un sitio propio gratuito, por ejemplo con GitHub Pages, y el enlace en tu perfil. Un repositorio de notas también vale: así publica Willison las suyas.

## Reglas para no arrepentirte

- No publiques datos de compañeros, soluciones de tareas vigentes ni material del curso: puede ser una falta académica.
- Si usas IA para corregir, que las ideas y los números sean tuyos y comprobados.
- Mide por textos publicados. Las visitas tardan.

## Para quién no

Willison y Evans disfrutan escribir, y Evans dice abiertamente que un blog no es para todos. Si lo odias, sustituye por un README excelente en cada proyecto.

Los textos dan material para [[mensaje-en-frio]], alimentan tu [[capital-profesional]] y ayudan a recordar, como se explica en [[recuperacion-activa]]. Para el estilo, [[escribir-economia]]; para publicar código, [[git-instantaneas]].`,
 fuentes:[
 ['What to blog about, Simon Willison','https://simonwillison.net/2022/Nov/6/what-to-blog-about/','Propone los TIL y escribir sobre tus proyectos.'],
 ['Blog about what you\'ve struggled with, Julia Evans','https://jvns.ca/blog/2021/05/24/blog-about-what-you-ve-struggled-with/','Elegir temas por lo que te costó aprender.'],
 ['Some blogging myths, Julia Evans','https://jvns.ca/blog/2023/06/05/some-blogging-myths/','No hace falta ser experto ni original.']]
},{
 id:'mensaje-en-frio',
 t:R`Mensaje en frío y charla de 20 minutos`,
 tipo:'metodo',area:'dinero',tags:['contactos','carrera','plantilla'],
 r:R`Cinco frases, una razón concreta y una petición pequeña para hablar con alguien que hace lo que quieres hacer.`,
 mods:[],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Anatomía de un mensaje: quién eres, por qué esa persona, tu prueba con enlace y una petición de 20 minutos">
<rect x="24" y="16" width="180" height="168" rx="18" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".7"/>
<rect x="38" y="32" width="96" height="14" rx="7" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".5"/>
<rect x="38" y="60" width="152" height="14" rx="7" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/><rect x="38" y="78" width="118" height="14" rx="7" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".8"/>
<rect x="38" y="106" width="138" height="14" rx="7" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".6"/>
<g class="flota"><rect x="38" y="136" width="122" height="30" rx="15" fill="url(#g-lila)" stroke="#fff"/><text x="99" y="156" fill="#fff" font-size="13" text-anchor="middle">¿20 minutos?</text></g>
<path d="M140 39H216M196 76H216M182 113H216M166 151H216" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 4"/>
<text x="222" y="43" fill="#fff" font-size="13">quién eres</text><text x="222" y="80" fill="#fff" font-size="13" font-weight="700">por qué ella</text><text x="222" y="117" fill="#fff" font-size="13">tu prueba</text><text x="222" y="155" fill="#fff" font-size="13">petición</text></svg>`,
 md:R`La mayoría de los mensajes en frío fallan por lo mismo: podrían haberse enviado a cualquiera. En una encuesta a 49 ingenieros, el 39% puso la personalización como lo más importante. Es una muestra pequeña y sobre reclutadores, pero apunta a donde duele.

## Plantilla

${'```'}
Hola, Ana:
Estudio Economics en SFU y programo en Python.
Vi tu charla sobre calibrar modelos de volatilidad y me sorprendió
que descartaras los datos de cierre.
Probé algo parecido aquí: [enlace].
¿Tendrías 20 minutos esta semana o la próxima? Llevo tres preguntas.
Si no es buen momento, gracias igual por publicarla.
${'```'}

La guía de Boston University recomienda de tres a cinco frases, y advierte que a una petición vaga es muy fácil decir que no. Escribe el tuyo desde cero cada vez; la segunda frase es la que importa y no se puede copiar.

## La charla

1. Lleva 5 a 7 preguntas escritas. Tú diriges la conversación.
2. Pregunta por hechos, como en [[mom-test]]: qué hizo ayer, qué parte del trabajo sorprende, qué aprendería antes.
3. No pidas trabajo. Pide la siguiente persona: "¿con quién más debería hablar?".
4. Termina a la hora prometida.
5. Agradece en 24 horas con una cosa concreta que vayas a hacer.
6. Un mes después, cuenta qué pasó con eso. Casi nadie lo hace y es lo que convierte un mensaje en una relación.

> [!tip] Ritmo
> Dos mensajes por semana durante el semestre son unos 26 intentos. Insiste una vez a los siete días y para.

## A quién

Exalumnos de tu programa, autores de algo que leíste, personas dos o tres años por delante. Los directores famosos reciben demasiado.

Para tener algo que enlazar, empieza por [[escribir-en-publico]]. Para firmas cuantitativas, prepara antes [[roles-quant]]; con profesores, [[ra-economia]] y [[office-hours]].`,
 fuentes:[
 ['How to Write a Cold Email, Boston University','https://www.bu.edu/eng/files/2022/07/How-to-Write-a-Cold-Email.pdf','Largo de tres a cinco frases y petición concreta.'],
 ['Increasing the ROI of cold outreach to engineers','https://www.ere.net/articles/increasing-the-roi-of-cold-outreach-to-engineers','Encuesta a 49 ingenieros sobre mensajes en frío.'],
 ['Cold contacting, MIT AeroAstro Communication Lab','https://mitcommlab.mit.edu/aeroastro/2025/07/23/cold-contacting','Guía universitaria sobre contactar en frío.'],
 ['Informational Interviews, Northwestern','https://www.northwestern.edu/careers/jobs-internships/informational-interviews.html','Guía de entrevistas informativas.']]
},{
 id:'negociar-oferta',
 t:R`Negociar una oferta`,
 tipo:'recurso',area:'dinero',tags:['negociacion','carrera','ensayo'],
 r:R`El ensayo de Patrick McKenzie, la guía de Haseeb Qureshi y un guion corto para tu primera oferta.`,
 url:'https://www.kalzumeus.com/2012/01/23/salary-negotiation/',precio:'Gratis',nivel:'Desde cero',mods:['e7'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Esquema: tu poder para negociar es bajo durante las entrevistas, sube cuando te hacen la oferta y vuelve a caer al aceptar">
<rect x="18" y="18" width="284" height="150" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"/>
<rect x="150" y="18" width="80" height="150" fill="url(#g-ambar)" opacity=".55"/>
<path d="M30 146C90 142 120 138 150 122Q152 50 172 46H214Q230 48 231 140L292 148V158H30Z" fill="url(#g-menta)" opacity=".6"/>
<path d="M30 146C90 142 120 138 150 122Q152 50 172 46H214Q230 48 231 140L292 148" fill="none" stroke="#a8f0c0" stroke-width="3"/>
<path d="M150 18V168M230 18V168" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4"/>
<g class="late"><circle cx="190" cy="46" r="6" fill="#fff"/></g><text x="190" y="36" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">aquí</text>
<text x="84" y="40" fill="#fff" font-size="13" text-anchor="middle">tu poder para</text><text x="84" y="56" fill="#fff" font-size="13" text-anchor="middle">negociar</text>
<text x="84" y="188" fill="#fff" font-size="13" text-anchor="middle">entrevistas</text><text x="190" y="188" fill="#fff" font-size="13" text-anchor="middle">oferta</text><text x="266" y="188" fill="#fff" font-size="13" text-anchor="middle">aceptada</text></svg>`,
 md:R`Entre que te hacen una oferta y la aceptas hay unos días en que la empresa ya decidió que te quiere. McKenzie señala que la conversación suele durar menos de cinco minutos y que la empresa llega mucho mejor preparada que tú. Eso se arregla leyendo una hora.

## Qué leer y en qué orden

1. **Salary Negotiation: Make More Money, Be More Valued**, de Patrick McKenzie, 2012. Una hora. Sus ideas centrales: no des el primer número, escucha, repite lo que te dicen e investiga.
2. **Ten Rules for Negotiating a Job Offer**, de Haseeb Qureshi. Reglas prácticas: todo por escrito, mantener la puerta abierta, no decidir en la llamada, tener alternativas. Él mismo dice que su caso, una oferta enorme de Airbnb, es una excepción.
3. Su segunda parte, solo cuando tengas la oferta delante.

## Guion para una primera oferta

> Muchas gracias, me hace mucha ilusión. ¿Me la pueden mandar por escrito? Quiero leerla con calma y les respondo el jueves.

Y después, una sola petición con razón:

> Tengo muchas ganas de aceptar. Tengo otra oferta con mejor salario base. ¿Hay margen para acercarse?

Di solo cosas ciertas. Inventar una oferta es mentir y se descubre.

## Lo que se discute

Hay quien critica lo de no dar el primer número: el **anclaje** (anchoring) es un efecto muy estudiado y a veces conviene decirlo tú. Mi regla: calla si no conoces el rango; si lo conoces bien, abre en la parte alta.

> [!ojo] Límites
> En prácticas y programas grandes el salario suele ser igual para todos. Ahí pide fecha de inicio, equipo o más plazo. Tu poder viene de tener alternativas, que es teoría de juegos pura, tema de [[teoria-juegos-yale]].

Para trading, sigue con [[oferta-quant]]. Las alternativas se construyen antes, con [[capital-profesional]], [[mensaje-en-frio]] y la preparación de [[entrevista-datos]].`,
 fuentes:[
 ['Salary Negotiation, Kalzumeus','https://www.kalzumeus.com/2012/01/23/salary-negotiation/','Ensayo original de Patrick McKenzie, 2012.'],
 ['How to negotiate your salary package, Complex Systems','https://www.complexsystemspodcast.com/how-to-negotiate-your-salary-package/','El autor repasa el ensayo: no dar el primer número, escuchar y repetir.'],
 ['Ten Rules for Negotiating a Job Offer','https://www.freecodecamp.org/news/ten-rules-for-negotiating-a-job-offer-ee17cccbdab6','Reglas de Haseeb Qureshi, primera parte.'],
 ['How not to bomb your offer negotiation','https://www.freecodecamp.org/news/how-not-to-bomb-your-offer-negotiation-c46bb9bc7dea/','Segunda parte.'],
 ['Salary negotiation: how much to ask for','https://www.asktheheadhunter.com/15499/salary-negotiation-how-much-to-ask-for','Opinión contraria sobre quién dice el primer número.']]
},{
 id:'oferta-quant',
 t:R`Leer una oferta de trading o quant`,
 tipo:'concepto',area:'dinero',tags:['negociacion','quant','carrera'],
 r:R`Dos cosas que casi no existen en otros sectores: ofertas con plazo agresivo y meses sin poder trabajar al salir.`,
 mods:['q2'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Línea de tiempo de una oferta: plazo para decidir, años de trabajo y periodo de no competencia después de salir, con la pregunta de si se paga">
<rect x="22" y="78" width="54" height="52" rx="13" fill="url(#g-rosa)" stroke="#fff" stroke-opacity=".8"/><rect x="82" y="78" width="118" height="52" rx="13" fill="url(#g-azul)" stroke="#fff" stroke-opacity=".8"/><rect x="206" y="78" width="92" height="52" rx="13" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".9" stroke-dasharray="6 4"/>
<text x="49" y="108" fill="#fff" font-size="13" text-anchor="middle">plazo</text><text x="141" y="108" fill="#fff" font-size="13" text-anchor="middle">trabajas</text><text x="252" y="101" fill="#fff" font-size="13" text-anchor="middle">sin poder</text><text x="252" y="117" fill="#fff" font-size="13" text-anchor="middle">competir</text>
<path d="M49 74V52M141 134V154M252 74V52" stroke="#fff" stroke-opacity=".7"/>
<text x="22" y="44" fill="#fff" font-size="13">¿se puede ampliar?</text><text x="141" y="171" fill="#fff" font-size="13" text-anchor="middle">¿cómo se calcula el bono?</text><text x="252" y="44" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">¿se paga?</text></svg>`,
 md:R`## Ofertas que explotan

Una oferta con plazo muy corto (exploding offer) te obliga a decidir sin ver las demás. Jane Street publica que no las hace y las critica en su blog como un fallo de mercado: si todos adelantan el plazo, nadie puede comparar. Su consejo a candidatos es útil para cualquiera:

- Lleva todos los procesos al mismo ritmo.
- Si una firma es conocida por presionar, programa su entrevista lo más tarde posible.

Si te toca una, pide tiempo por escrito y con una fecha concreta. El centro de carreras de Dartmouth recomienda explicar con educación que quieres considerarla bien.

## No competencia

Una cláusula de **no competencia** (non-compete) te impide ir a otra firma durante un tiempo. En trading es común porque las ideas se van con la persona. Lo que encontré:

| Fuente | Dice |
|---|---|
| Un cazatalentos citado en eFinancialCareers | 18 a 24 meses ya es habitual para quants |
| Hilos anónimos de Blind | de 6 a 18 meses; 6 y 12 se ven como normales |

Son testimonios sueltos. Tu contrato manda, y si se puede exigir depende de dónde firmes.

## Preguntas antes de firmar

- [ ] ¿Cuánto dura la no competencia y **se paga** mientras dura? ¿Salario base o completo?
- [ ] ¿Se activa también si me despiden?
- [ ] ¿El bono del primer año está garantizado? ¿Qué pasa si me voy antes de cobrarlo?
- [ ] ¿Qué pasa con mis proyectos propios y mi código?
- [ ] ¿Quién forma a los nuevos y cuánto dura?

> [!idea] Compara con números
> Escribe cada oferta como valor esperado: base más bono por su probabilidad, menos meses parados. La herramienta es la misma de [[moneda-kelly]]; las firmas y sus puestos están en [[roles-quant]]. Al principio, además, pesa lo que vas a aprender: es [[capital-profesional]].

Para la conversación en sí, usa [[negociar-oferta]]. Y si el contrato es largo o raro, págale una hora a un abogado laboral.`,
 fuentes:[
 ['Exploding offers, Jane Street','https://www.janestreet.com/join-jane-street/exploding-offers','Declara que no usa ofertas con plazo agresivo y da consejos a candidatos.'],
 ['Unraveling, blog de Jane Street','https://blog.janestreet.com/unraveling/','Explica el adelanto de plazos como fallo de mercado.'],
 ['Non-competes, eFinancialCareers','https://www.efinancialcareers.com/news/non-compete-career','Recoge duraciones citadas por gente del sector.'],
 ['Noncompete lengths at trading firms, Blind','https://www.teamblind.com/post/noncompete-lengths-at-trading-firms-z7sbwqv0','Hilo anónimo sobre duraciones.'],
 ['Evaluating and negotiating a job offer, Dartmouth','https://careerdesign.dartmouth.edu/resources/evaluating-and-negotiating-a-job-offer/','Qué responder a un plazo muy corto.']]
},{
 id:'invertir-en-indices',
 t:R`Fondos indexados y comisiones en Canadá`,
 tipo:'concepto',area:'dinero',tags:['inversion','comisiones','canada'],
 r:R`Comprar todo el mercado, pagar poco y no tocarlo: por qué la comisión importa más que elegir bien.`,
 mods:['x9','q3'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Crecimiento de 1 dólar durante 40 años al 6 por ciento bruto: con comisión de 0.2 por ciento llega a 9.5, con 2 por ciento llega a 4.8">
<rect x="18" y="14" width="288" height="168" rx="16" fill="url(#g-cristal)" stroke="#fff" stroke-opacity=".35"/>
<path d="M40 154L54.4 151.9L68.8 149.4L83.1 146.6L97.5 143.4L111.9 139.7L126.3 135.4L140.6 130.4L155 124.8L169.4 118.2L183.8 110.7L198.1 102L212.5 92L226.9 80.5L241.3 67.3L255.6 52L270 34.5V100.8L255.6 107.1L241.3 112.8L226.9 117.9L212.5 122.6L198.1 126.8L183.8 130.7L169.4 134.2L155 137.3L140.6 140.2L126.3 142.8L111.9 145.1L97.5 147.3L83.1 149.2L68.8 151L54.4 152.6Z" fill="url(#g-rosa)" opacity=".75"/>
<path d="M40 154L54.4 151.9L68.8 149.4L83.1 146.6L97.5 143.4L111.9 139.7L126.3 135.4L140.6 130.4L155 124.8L169.4 118.2L183.8 110.7L198.1 102L212.5 92L226.9 80.5L241.3 67.3L255.6 52L270 34.5" fill="none" stroke="#a8f0c0" stroke-width="3"/>
<path d="M40 154L68.8 151L97.5 147.3L126.3 142.8L155 137.3L183.8 130.7L212.5 122.6L241.3 112.8L270 100.8" fill="none" stroke="#ffd08a" stroke-width="3"/>
<path d="M40 26V168H280" fill="none" stroke="#fff" stroke-opacity=".6"/>
<circle class="late" cx="270" cy="34.5" r="5" fill="#a8f0c0"/><circle cx="270" cy="100.8" r="5" fill="#ffd08a"/>
<text x="279" y="39" fill="#fff" font-size="13" font-weight="700">9.5</text><text x="279" y="105" fill="#fff" font-size="13" font-weight="700">4.8</text>
<text x="222" y="62" fill="#fff" font-size="13" text-anchor="end">comisión 0.2%</text><text x="196" y="148" fill="#fff" font-size="13">comisión 2%</text>
<text x="48" y="194" fill="#fff" font-size="12">hoy</text><text x="270" y="194" fill="#fff" font-size="12" text-anchor="middle">40 años</text></svg>`,
 md:R`> [!ojo] Información general
> Esto explica cómo funciona. No es consejo para tu caso, y las inversiones pueden perder valor.

Un **fondo indexado** compra todo un índice en vez de elegir acciones. Un **ETF** es un fondo que se negocia en bolsa. La **MER** es la comisión anual, y ya viene descontada del rendimiento que ves.

## La cuenta

1 dólar al 6% anual bruto durante 40 años se convierte en \(1.058^{40}\approx 9.5\) con comisión de 0.2%, y en \(1.04^{40}\approx 4.8\) con 2%. El 6% es un supuesto. Prueba otros en la calculadora de GetSmarterAboutMoney.

## Por qué no elegir ganadores

En el informe SPIVA de mediados de 2026, el 98.8% de los fondos de acciones canadienses quedó por debajo de su índice a 10 años, y el 93.3% a un año. S&P, que lo publica, vende índices, así que tiene interés en el tema: léelo sabiendo eso.

## Orden habitual

1. Fondo de emergencia.
2. Deuda cara, como tarjetas.
3. Dinero que no necesites en muchos años, repartido y con comisión baja.

Canadian Couch Potato, de Dan Bortolotti, enseña carteras con un solo ETF que ya mezcla acciones y bonos (VBAL, XBAL, VGRO). Bastante gente se queda ahí.

## Cuentas

La **TFSA** deja crecer la inversión sin impuestos. La agencia tributaria pide ser residente a efectos fiscales, tener 18 años o la mayoría de edad de la provincia, y SIN válido. El límite nuevo para 2027 es de 7,500 dólares. Lee las condiciones oficiales antes de abrir una y no superes tu cupo: el exceso paga impuesto.

> [!tip] Antes de dar dinero a alguien
> Busca su registro en la National Registration Search. Rendimiento alto sin riesgo, prisa y soplos son señales de fraude.

Para ver por qué tus reglas para ganarle al mercado suelen ser espejismos, ve a [[backtest-honesto]]. Los intereses, en [[leer-banco-central]]. Tu mayor inversión ahora es [[capital-profesional]].`,
 fuentes:[
 ['Calculadora de MER, GetSmarterAboutMoney','https://www.getsmarteraboutmoney.ca/app/plugins/gsam-third-party-tools/tools/mer/en/index.html','La comisión va incluida en el resultado del fondo; la herramienta no predice.'],
 ['SPIVA Canada Mid-Year 2026','https://www.spglobal.com/spdji/en/documents/spiva/spiva-canada-mid-year-2026.pdf','Informe original de S&P: 93.3% a 1 año y 98.8% a 10.'],
 ['Active managers struggle again, Wealth Professional','https://www.wealthprofessional.ca/investments/etfs/active-managers-struggle-again-as-spiva-canada-data-shows-benchmarks-still-winning/391795','Cierre de 2025: 93.4% a un año.'],
 ['The order of financial priorities for Canadians, Greenline','https://usegreenline.com/en-ca/articles/order-of-financial-priorities-canada','Propone fondo de emergencia, deuda cara y después cuentas de inversión.'],
 ['Model Portfolios, Canadian Couch Potato','https://canadiancouchpotato.com/model-portfolios/','Carteras modelo con ETF de asignación.'],
 ['Opening a TFSA, CRA','https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/opening.html','Condiciones oficiales para abrirla.'],
 ['TFSA dollar limit rises to $7,500 in 2027','https://www.investmentexecutive.com/news/tfsa-dollar-limit-rises-to-7500-in-2027-cra/','Límite de 2027, citando a la CRA.'],
 ['Check before you invest, OSC','https://osc.ca/investors/check-before-you-invest','Revisar registro y señales de fraude.']]
},{
 id:'plan-ocho-semanas',
 t:R`Plan: un proyecto en ocho semanas`,
 tipo:'plan',area:'dinero',tags:['plan','proyectos'],
 r:R`Cinco horas por semana, un solo proyecto y tres puertas donde decides seguir, cambiar o parar.`,
 mods:['q3','x9'],
 svg:R`<svg viewBox="0 0 320 200" role="img" aria-label="Camino de ocho semanas con tres puertas de decisión en las semanas 2, 5 y 8">
<path d="M24 154C70 154 72 70 118 70S166 142 206 142S250 48 296 48" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="22" stroke-linecap="round"/>
<path d="M24 154C70 154 72 70 118 70S166 142 206 142S250 48 296 48" fill="none" stroke="#8ec5ff" stroke-width="2.5" stroke-dasharray="7 7"/>
<g><circle cx="118" cy="70" r="23" fill="#1c2150"/><circle cx="118" cy="70" r="23" fill="url(#g-ambar)" stroke="#fff" stroke-opacity=".9"/><text x="118" y="76" fill="#fff" font-size="17" font-weight="700" text-anchor="middle">2</text></g>
<g><circle cx="206" cy="142" r="23" fill="#1c2150"/><circle cx="206" cy="142" r="23" fill="url(#g-lila)" stroke="#fff" stroke-opacity=".9"/><text x="206" y="148" fill="#fff" font-size="17" font-weight="700" text-anchor="middle">5</text></g>
<g class="flota"><circle cx="286" cy="50" r="23" fill="#1c2150"/><circle cx="286" cy="50" r="23" fill="url(#g-menta)" stroke="#fff" stroke-opacity=".9"/><text x="286" y="56" fill="#fff" font-size="17" font-weight="700" text-anchor="middle">8</text></g>
<circle cx="24" cy="154" r="9" fill="#8ec5ff" stroke="#fff"/>
<text x="118" y="34" fill="#fff" font-size="13" text-anchor="middle">¿hay problema?</text><text x="206" y="184" fill="#fff" font-size="13" text-anchor="middle">¿vuelven?</text><text x="254" y="38" fill="#fff" font-size="13" text-anchor="end">¿sigo?</text><text x="24" y="184" fill="#fff" font-size="13" text-anchor="middle">hoy</text></svg>`,
 md:R`Pensado para cinco horas por semana sin tocar los estudios. En exámenes se congela y se retoma. Decide las puertas **antes** de empezar: cuando le tienes cariño al proyecto ya no eres buen juez.

## Semanas 1 y 2: escuchar

- [ ] Elegir una idea y un grupo concreto de personas.
- [ ] Cinco conversaciones con [[mom-test]], o cinco personas jugando juegos parecidos mientras miras.
- [ ] Una página: problema, para quién, qué usan hoy.

**Puerta 1.** ¿Tres de cinco cuentan el mismo problema sin que lo menciones? Si no, cambia de idea. Has gastado diez horas.

## Semanas 3 a 5: lo mínimo

- [ ] Una versión que haga una sola cosa. En un juego, el bucle completo de cinco minutos.
- [ ] Eventos de [[roblox-embudo]] o su equivalente web desde el primer día.
- [ ] Publicar en la semana 4 y conseguir usuarios a mano con [[primer-cliente]].

**Puerta 2.** ¿Alguien que no te conoce vuelve sin que se lo pidas? Compara con el panel, como en [[roblox-retencion]].

## Semanas 6 a 8: mejorar una cosa

- [ ] Arreglar solo la mayor fuga.
- [ ] Poner un precio.
- [ ] Escribir qué aprendiste con [[escribir-en-publico]].

**Puerta 3.** Seguir otras ocho semanas, dejarlo funcionando solo o cerrarlo. Las tres respuestas son válidas.

## Límites

| Recurso | Tope |
|---|---|
| Tiempo | 5 horas por semana |
| Dinero | una cantidad que no te importe perder |
| Proyectos a la vez | 1 |

> [!idea] Apostar por tamaño
> El criterio de Kelly ([[moneda-kelly]]) dice que con ventaja incierta conviene apostar poco y repetir. Ocho semanas es una apuesta pequeña: la primera quizá falle, y el texto, el código y las conversaciones se quedan en tu [[capital-profesional]].

Encaja las cinco horas en tu [[plan-semanal]]; si el proyecto es de código, mira [[proyectos-propios]].`,
 fuentes:[]
});
