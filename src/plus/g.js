// CMPT 225: material a fondo por módulo (g0 a g5)
PLUS.g0={
d:R`<h3>Qué se cuenta y qué se tira</h3>
<p>Analizar un algoritmo es contar cuántos pasos simples hace (comparar, sumar, asignar, leer una casilla) en función del tamaño de la entrada, \(n\). De esa cuenta solo te quedas con el término que manda cuando \(n\) es grande, sin su constante: \(3n^2+100n+5\) pasa a ser "del orden de \(n^2\)". La constante depende de la máquina y del lenguaje; la forma del crecimiento depende solo del algoritmo, y es la que decide si un programa termina. Con unas \(10^8\) operaciones simples por segundo, esto es lo que cabe en un segundo:</p>
<table><thead><tr><th>Costo</th><th>\(n\) máximo en 1 s</th><th>Ejemplo típico</th></tr></thead><tbody>
<tr><td>\(\log n\)</td><td>cualquiera</td><td>búsqueda binaria</td></tr>
<tr><td>\(n\)</td><td>\(10^8\)</td><td>recorrer un arreglo</td></tr>
<tr><td>\(n\log n\)</td><td>unos \(4\cdot10^6\)</td><td>merge sort, heapsort</td></tr>
<tr><td>\(n^2\)</td><td>\(10^4\)</td><td>comparar todos los pares</td></tr>
<tr><td>\(n^3\)</td><td>unos 460</td><td>tres bucles anidados</td></tr>
<tr><td>\(2^n\)</td><td>26</td><td>probar todos los subconjuntos</td></tr></tbody></table>
<h3>O, Ω y Θ con su definición</h3>
<p>\(f(n)\) es \(O(g(n))\) si existen constantes \(c\gt0\) y \(n_0\) tales que \(f(n)\le c\cdot g(n)\) para todo \(n\ge n_0\). Es una cota por arriba. \(\Omega\) es lo mismo con \(\ge\) (cota por abajo) y \(\Theta\) pide las dos a la vez: crecen igual.</p>
<p>Una demostración "por definición" consiste en dar \(c\) y \(n_0\) y comprobar la desigualdad. Para \(3n^2+100n+5\): si \(n\ge1\), entonces \(100n\le100n^2\) y \(5\le5n^2\), así que \(f(n)\le108n^2\). Sirven \(c=108\), \(n_0=1\). También sirven \(c=4\), \(n_0=101\); cualquier par válido recibe todos los puntos.</p>
<p>Como \(O\) solo acota por arriba, decir que una búsqueda lineal es \(O(n^3)\) es verdad y no informa nada. Por eso los exámenes piden "the tightest bound" o directamente \(\Theta\).</p>
<p>Peor caso y mejor caso son otra cosa: hablan de <i>qué entrada</i> recibes. La búsqueda lineal tiene mejor caso \(\Theta(1)\) (el dato está primero) y peor caso \(\Theta(n)\). Cada caso es una función, y a cada una le puedes poner \(O\), \(\Omega\) o \(\Theta\).</p>
<h3>Bucles: escribe la suma</h3>
<p>Para cada bucle pregunta cuántas vueltas da, y suma el trabajo de adentro sobre las vueltas de afuera. Estos patrones cubren casi todo:</p>
<table><thead><tr><th>Bucle</th><th>Vueltas</th></tr></thead><tbody>
<tr><td><code>for (i = 0; i &lt; n; i++)</code></td><td>\(n\)</td></tr>
<tr><td><code>for (i = 1; i &lt; n; i *= 2)</code></td><td>\(\log_2 n\)</td></tr>
<tr><td><code>for (i = 1; i * i &lt;= n; i++)</code></td><td>\(\sqrt n\)</td></tr>
<tr><td>dentro de <code>i</code> de 0 a n: <code>j &lt; i</code></td><td>\(0+1+\dots+(n-1)=\frac{n(n-1)}2\), o sea \(\Theta(n^2)\)</td></tr>
<tr><td>dentro de <code>i *= 2</code>: <code>j &lt; i</code></td><td>\(1+2+4+\dots+n\lt2n\), o sea \(\Theta(n)\)</td></tr>
<tr><td>dentro de <code>i</code> de 1 a n: <code>j += i</code></td><td>\(n+\frac n2+\frac n3+\dots\approx n\ln n\)</td></tr></tbody></table>
<p>La quinta fila es la trampa clásica: hay dos bucles y uno multiplica por 2, pero el total es lineal, porque una suma geométrica vale menos que el doble de su último término. "Anidados: multiplica" solo vale cuando el bucle de adentro no depende del de afuera.</p>
<h3>Recursión: escribe la recurrencia</h3>
<p>Para una función recursiva, \(T(n)\) = (número de llamadas) × \(T\)(tamaño de cada una) + trabajo fuera de las llamadas. Después la desenrollas o dibujas el árbol de llamadas.</p>
<table><thead><tr><th>Recurrencia</th><th>Resultado</th><th>Dónde aparece</th></tr></thead><tbody>
<tr><td>\(T(n)=T(n-1)+1\)</td><td>\(\Theta(n)\)</td><td>sumar una lista con recursión</td></tr>
<tr><td>\(T(n)=T(n-1)+n\)</td><td>\(\Theta(n^2)\)</td><td>selection sort</td></tr>
<tr><td>\(T(n)=T(n/2)+1\)</td><td>\(\Theta(\log n)\)</td><td>búsqueda binaria</td></tr>
<tr><td>\(T(n)=T(n/2)+n\)</td><td>\(\Theta(n)\)</td><td>\(n+\frac n2+\frac n4+\dots\lt2n\)</td></tr>
<tr><td>\(T(n)=2T(n/2)+1\)</td><td>\(\Theta(n)\)</td><td>visitar todos los nodos de un árbol</td></tr>
<tr><td>\(T(n)=2T(n/2)+n\)</td><td>\(\Theta(n\log n)\)</td><td>merge sort</td></tr>
<tr><td>\(T(n)=2T(n-1)+1\)</td><td>\(\Theta(2^n)\)</td><td>Fibonacci ingenuo, torres de Hanoi</td></tr></tbody></table>
<svg viewBox="0 0 360 196" role="img" aria-label="Árbol de recursión de T(n) = 2T(n/2) + n: un problema de tamaño n se parte en dos de n/2 y luego en cuatro de n/4; cada nivel suma n de trabajo y hay log en base 2 de n niveles">
<path d="M150.0 35.0 L84.0 59.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M150.0 35.0 L216.0 59.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M84.0 85.0 L48.0 109.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M84.0 85.0 L120.0 109.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M216.0 85.0 L180.0 109.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M216.0 85.0 L252.0 109.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="128" y="9" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="150" y="27" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n</text>
<text x="322" y="27" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">suma n</text>
<rect x="62" y="59" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="84" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/2</text>
<rect x="194" y="59" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="216" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/2</text>
<text x="322" y="77" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">suma n</text>
<rect x="26" y="109" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="48" y="127" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<rect x="98" y="109" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="120" y="127" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<rect x="158" y="109" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="127" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<rect x="230" y="109" width="44" height="26" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="127" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<text x="322" y="127" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">suma n</text>
<text x="150" y="160" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">...</text>
<text x="322" y="160" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">...</text>
<text x="180" y="186" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">log₂ n niveles, cada uno suma n</text>
</svg>
<p>El dibujo explica el \(n\log n\) de merge sort: en cada nivel los pedazos suman \(n\), y partiendo a la mitad se llega a tamaño 1 en \(\log_2 n\) niveles. La memoria también cuenta: cada llamada abierta ocupa un marco en la pila, así que el espacio extra es la <i>profundidad</i> de la recursión. Sumar una lista con recursión usa \(\Theta(n)\) de pila; la búsqueda binaria recursiva, \(\Theta(\log n)\).</p>
<h3>Costo amortizado: el arreglo que se duplica</h3>
<p><code>std::vector</code> en C++ y <code>list</code> en Python guardan los datos en un arreglo con espacio de sobra. Cuando se llena, piden uno más grande, copian todo y liberan el viejo. Ese <code>push_back</code> cuesta \(\Theta(n)\). Los demás cuestan 1.</p>
<svg viewBox="0 0 360 194" role="img" aria-label="Costo de cada push_back en un arreglo que duplica su capacidad: casi todos cuestan 1, y los que llenan la capacidad 1, 2, 4 y 8 cuestan 2, 3, 5 y 9 porque copian todo; el total de 16 inserciones es 31">
<rect x="22" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="42" y="124" width="14" height="26" rx="2" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="49" y="118" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<rect x="62" y="111" width="14" height="39" rx="2" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="69" y="105" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<rect x="82" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="102" y="85" width="14" height="65" rx="2" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="109" y="79" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<rect x="122" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="142" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="162" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="182" y="33" width="14" height="117" rx="2" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="189" y="27" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">9</text>
<rect x="202" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="222" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="242" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="262" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="282" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="302" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="322" y="137" width="14" height="13" rx="2" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="29" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<text x="49" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="69" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<text x="109" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<text x="189" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<text x="329" y="167" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">16</text>
<path d="M14.0 150.0 L346.0 150.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="180" y="186" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">número de push_back</text>
<text x="280" y="84" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">costo total de 16: 31</text>
</svg>
<p>Si la capacidad se <b>duplica</b>, las copias de \(n\) inserciones suman \(1+2+4+\dots\lt2n\). Con las \(n\) escrituras, el total queda por debajo de \(3n\): cada inserción cuesta \(O(1)\) <b>amortizado</b>. Si en cambio la capacidad creciera de a 100 casillas, las copias sumarían \(100+200+300+\dots\approx\frac{n^2}{200}\), que es \(\Theta(n^2)\).</p>
<p>Amortizado es una garantía sobre el total de cualquier secuencia de operaciones, sin probabilidad de por medio. "Caso promedio" es otra idea: promedia sobre entradas al azar.</p>
<h3>Cómo se reconoce en un examen</h3>
<ul><li>"Give the tightest bound" o "running time in Θ": escribe la suma o la recurrencia y una línea de justificación. La respuesta sola suele valer la mitad.</li>
<li>"Prove from the definition": da \(c\) y \(n_0\) explícitos.</li>
<li>Si el enunciado da límites, úsalos al revés: \(n\le20\) admite \(2^n\); \(n\le5000\), \(n^2\); \(n\le10^6\) pide \(n\log n\) o menos.</li>
<li>Dos variables no se funden: recorrer una matriz de \(r\) filas y \(c\) columnas es \(\Theta(rc)\).</li></ul>`,
ex:[
[R`Dos bucles independientes`,
R`Give the tightest bound for the running time as a function of \(n\).${code(R`int count = 0;
for (int i = 1; i < n; i *= 3)
    for (int j = 0; j < n; j += 2)
        count++;`)}`,
R`<p><b>Bucle de afuera.</b> <code>i</code> vale 1, 3, 9, 27, ... y para cuando llega a \(n\): da \(\log_3 n\) vueltas.</p>
<p><b>Bucle de adentro.</b> <code>j</code> avanza de 2 en 2 hasta \(n\): \(n/2\) vueltas, y no depende de <code>i</code>.</p>
<p><b>Total.</b> Como son independientes, se multiplican: \(\frac n2\log_3 n\). Las constantes \(\frac12\) y la base del logaritmo se van (cambiar de base es multiplicar por una constante): \(\Theta(n\log n)\).</p>
<p><b>Comprobación.</b> Con \(n=729=3^6\) el de afuera da 6 vueltas y el de adentro 365: <code>count</code> termina en 2190.</p>`],
[R`Demostrar con c y n₀`,
R`Prove from the definition that \(2n^2+7n+10\) is \(O(n^2)\), and that it is not \(O(n)\).`,
R`<p><b>Es \(O(n^2)\).</b> Hay que encontrar \(c\) y \(n_0\) con \(2n^2+7n+10\le c\,n^2\) para todo \(n\ge n_0\). Camino corto: para \(n\ge1\) se cumple \(7n\le7n^2\) y \(10\le10n^2\), así que</p>
\[2n^2+7n+10\le2n^2+7n^2+10n^2=19n^2.\]
<p>Sirven \(c=19\) y \(n_0=1\). (Con \(c=3\) también se puede, pero recién desde \(n_0=9\), porque hace falta \(7n+10\le n^2\).)</p>
<p><b>No es \(O(n)\).</b> Por contradicción. Si lo fuera, habría \(c\) y \(n_0\) con \(2n^2+7n+10\le c\,n\) para todo \(n\ge n_0\). Como \(2n^2\le2n^2+7n+10\), tendríamos \(2n^2\le c\,n\), es decir \(n\le c/2\). Eso falla para cualquier \(n\) mayor que \(c/2\) y que \(n_0\). No existe tal \(c\).</p>
<p>En el examen la estructura vale tanto como la cuenta: nombra las constantes, escribe la desigualdad y di para qué \(n\) vale.</p>`],
[R`El bucle que parece n log n`,
R`Give the tightest bound for each fragment.${code(R`// (A)
for (int i = 1; i <= n; i *= 2)
    for (int j = 0; j < i; j++)
        x++;

// (B)
for (int i = 1; i <= n; i *= 2)
    for (int j = 0; j < n; j++)
        x++;`)}`,
R`<p>En los dos, el bucle de afuera da unas \(\log_2 n\) vueltas. La diferencia está en el de adentro.</p>
<p><b>(B)</b> El de adentro siempre da \(n\) vueltas: \(n\cdot\log_2 n\), o sea \(\Theta(n\log n)\).</p>
<p><b>(A)</b> El de adentro da <code>i</code> vueltas, y <code>i</code> vale 1, 2, 4, 8, ... El total es la suma</p>
\[1+2+4+\dots+2^k=2^{k+1}-1,\qquad 2^k\le n,\]
<p>que es menor que \(2n\). Resultado: \(\Theta(n)\).</p>
<p><b>Comprobación con \(n=1000\).</b> (A) hace \(1+2+\dots+512=1023\) incrementos. (B) hace \(10\times1000=10\,000\).</p>
<p>Regla para llevarte: si el bucle de adentro depende del de afuera, escribe la suma término a término antes de responder.</p>`],
[R`Dos llamadas a la mitad`,
R`The function below returns the sum of <code>a[lo..hi)</code>. For an array of \(n\) elements, give (a) the recurrence, (b) the running time, (c) the extra space used.${code(R`int f(const vector<int>& a, int lo, int hi) {
    if (hi - lo == 1) return a[lo];
    int mid = (lo + hi) / 2;
    return f(a, lo, mid) + f(a, mid, hi);
}`)}`,
R`<p><b>(a)</b> Cada llamada hace dos llamadas de tamaño \(n/2\) y, fuera de ellas, un trabajo constante (una resta, una división, una suma): \(T(n)=2T(n/2)+1\), con \(T(1)=1\).</p>
<p><b>(b)</b> Desenrolla por niveles: el nivel 0 tiene 1 llamada, el nivel 1 tiene 2, el nivel 2 tiene 4, ..., el último tiene \(n\) (las hojas, una por elemento). Cada llamada cuesta 1, así que</p>
\[T(n)=1+2+4+\dots+n=2n-1=\Theta(n).\]
<p>Con \(n=1024\) son exactamente 2047 llamadas. Tiene sentido: para sumar \(n\) números hay que mirarlos todos, y partir a la mitad no ahorra nada si igual visitas las dos mitades.</p>
<p><b>(c)</b> En cada momento solo está abierta una rama del árbol de llamadas, de la raíz a una hoja. La profundidad es \(\log_2 n\), así que el espacio extra es \(\Theta(\log n)\).</p>
<p>Los dos errores típicos: responder \(\Theta(\log n)\) "porque parte a la mitad" (eso vale cuando sigues por <i>una</i> sola mitad, como la búsqueda binaria) o \(\Theta(n\log n)\) "porque se parece a merge sort" (merge sort además hace un trabajo de \(n\) en cada llamada para mezclar).</p>`],
[R`Mil push_back, contados`,
R`A dynamic array starts with capacity 1 and doubles its capacity whenever a <code>push_back</code> finds it full, copying every element to the new block. (a) How many element copies happen during 1000 <code>push_back</code> calls? (b) What is the amortized cost per call, counting one unit per copy and one per write? (c) Repeat (a) for an array that starts with capacity 10 and grows by 10 slots each time.`,
R`<p><b>(a)</b> Hay copia cuando el arreglo está lleno con 1, 2, 4, ..., 512 elementos (el siguiente lleno sería a los 1024, y no se llega). Copias:</p>
\[1+2+4+\dots+512=2^{10}-1=1023.\]
<p>La capacidad final es 1024.</p>
<p><b>(b)</b> Total: 1000 escrituras + 1023 copias = 2023 unidades. Por llamada: \(2023/1000\approx2.02\). En general queda por debajo de 3 para cualquier \(n\): \(O(1)\) amortizado.</p>
<p><b>(c)</b> Ahora hay copia cuando está lleno con 10, 20, 30, ..., 990 elementos:</p>
\[10+20+\dots+990=10\,(1+2+\dots+99)=10\cdot\frac{99\cdot100}{2}=49\,500.\]
<p>Casi 50 veces más copias para las mismas 1000 inserciones, y la diferencia crece con \(n\): con 10,000 inserciones son 4,995,000 copias contra 16,383. Crecer sumando da \(\Theta(n^2)\) en total; crecer multiplicando da \(\Theta(n)\).</p>`]],
mist:[
[R`"\(O\) es el peor caso y \(\Omega\) es el mejor caso."`,
R`Son dos ejes distintos. El caso (peor, mejor, promedio) dice qué entrada estás mirando; \(O\), \(\Omega\) y \(\Theta\) dicen cómo acotas una función. El peor caso de la búsqueda lineal es \(\Theta(n)\), y por lo tanto también es \(O(n)\) y \(\Omega(n)\). Cuando respondas, nombra primero el caso y después la cota: "worst case \(\Theta(n)\)".`],
[R`"Dos bucles anidados son \(n^2\)" (o "un bucle con <code>i *= 2</code> adentro de otro es \(n\log n\)"), sin mirar los límites.`,
R`Multiplicar solo vale si el bucle de adentro da las mismas vueltas en cada pasada. Si su límite depende de la variable de afuera, escribe la suma: con <code>j &lt; i</code> e <code>i</code> duplicándose sale \(1+2+4+\dots\lt2n\), que es lineal. Lo mismo si el bucle de adentro solo corre en algunas pasadas por un <code>if</code>.`],
[R`"Parte el problema a la mitad, así que es \(\log n\)."`,
R`Es \(\log n\) cuando descartas una mitad y sigues solo por la otra: \(T(n)=T(n/2)+1\). Si llamas a las <i>dos</i> mitades, visitas todo: \(T(n)=2T(n/2)+1=\Theta(n)\), y con un trabajo de \(n\) por llamada, \(\Theta(n\log n)\). Antes de responder cuenta dos cosas: cuántas llamadas recursivas hace cada llamada y cuánto trabajo hace fuera de ellas.`],
[R`Confundir costo amortizado con caso promedio.`,
R`El promedio supone entradas al azar y puede fallar con una entrada mala. El amortizado no supone nada: es el costo total de la peor secuencia posible, dividido entre el número de operaciones. Un <code>push_back</code> aislado puede costar \(\Theta(n)\), pero \(n\) seguidos nunca pasan de \(3n\). Si te preguntan por una sola operación en tiempo real (un sistema que no puede pausar), el dato que importa es el peor caso de cada operación.`],
[R`Tirar constantes donde no se puede: "\(4^n\) es \(O(2^n)\)" o "\(n^{2.1}\) es \(O(n^2)\)".`,
R`Se descartan constantes que <i>multiplican</i> a la función (\(5n^2\)) y bases de logaritmos (\(\log_2 n\) y \(\log_{10}n\) difieren en un factor fijo). Una constante en el exponente cambia la función: \(4^n=2^n\cdot2^n\), y ese segundo factor crece sin límite. En cambio \(2^{n+1}=2\cdot2^n\) sí es \(O(2^n)\).`]],
fr:[
[R`For each fragment, give the running time in \(\Theta\) notation as a function of \(n\) and justify it with a sum.${code(R`// (a)
for (int i = 0; i < n; i++)
    for (int j = 0; j < i * i; j++)
        x++;

// (b)
for (int i = n; i >= 1; i /= 2)
    for (int j = 0; j < i; j++)
        x++;

// (c)
for (int i = 1; i * i <= n; i++)
    for (int j = 1; j < n; j *= 2)
        x++;

// (d)
for (int i = 0; i < n; i++)
    if (i == 0)
        for (int j = 0; j < n; j++)
            x++;`)}`,10,
R`<p><b>(a) 3 puntos.</b> El de adentro da \(i^2\) vueltas: \(\sum_{i=0}^{n-1}i^2=\frac{(n-1)n(2n-1)}6\approx\frac{n^3}3\). Respuesta: \(\Theta(n^3)\). (1 punto por la suma, 2 por el resultado. Con \(n=100\) son 328,350.)</p>
<p><b>(b) 3 puntos.</b> <code>i</code> vale \(n,\frac n2,\frac n4,\dots,1\) y el de adentro da <code>i</code> vueltas: \(n+\frac n2+\frac n4+\dots\lt2n\). Respuesta: \(\Theta(n)\). Responder \(n\log n\) vale 1 punto si la suma está bien planteada. (Con \(n=1000\) son 1994.)</p>
<p><b>(c) 2 puntos.</b> Afuera \(\sqrt n\) vueltas, adentro \(\log_2 n\), independientes: \(\Theta(\sqrt n\,\log n)\). (Con \(n=10\,000\): \(100\times14=1400\).)</p>
<p><b>(d) 2 puntos.</b> El bucle de adentro corre una sola vez (cuando <code>i</code> es 0) y cuesta \(n\); las otras \(n-1\) pasadas cuestan 1 cada una. Total \(n+(n-1)\): \(\Theta(n)\). Responder \(n^2\) vale 0: el <code>if</code> es parte del análisis.</p>`],
[R`(a) Prove from the definition that \(4n^2+20n+7\) is \(O(n^2)\). (b) Prove that \(n^2\) is not \(O(n)\). (c) For each claim say true or false and justify in one line: (i) if \(f\) is \(O(g)\) then \(g\) is \(O(f)\); (ii) \(n\log n\) is \(O(n^2)\); (iii) \(2^{n+1}\) is \(\Theta(2^n)\).`,10,
R`<p><b>(a) 4 puntos.</b> Para \(n\ge1\): \(20n\le20n^2\) y \(7\le7n^2\). Entonces \(4n^2+20n+7\le31n^2\). Constantes: \(c=31\), \(n_0=1\). (2 puntos por dar constantes concretas, 2 por justificar la desigualdad. Otro par válido: \(c=5\), \(n_0=21\).)</p>
<p><b>(b) 3 puntos.</b> Supón que existen \(c\) y \(n_0\) con \(n^2\le c\,n\) para todo \(n\ge n_0\). Dividiendo entre \(n\): \(n\le c\) para todo \(n\ge n_0\). Falso para \(n=\max(n_0,c)+1\). Contradicción. (1 punto por plantear la negación, 2 por exhibir el \(n\) que la rompe.)</p>
<p><b>(c) 3 puntos, 1 cada una.</b></p>
<ul><li>(i) Falso. \(n\) es \(O(n^2)\), pero \(n^2\) no es \(O(n)\) por la parte (b).</li>
<li>(ii) Verdadero. \(\log n\le n\) para \(n\ge1\), así que \(n\log n\le n^2\): \(c=1\), \(n_0=1\). No es la cota más ajustada, pero la afirmación es cierta.</li>
<li>(iii) Verdadero. \(2^{n+1}=2\cdot2^n\): una constante que multiplica.</li></ul>`],
[R`A stack is stored in a dynamic array. <code>push</code> writes at the end; if the array is full, it first allocates a new array of twice the capacity and copies every element. The array starts with capacity 1. (a) What is the worst-case cost of a single <code>push</code> when the stack holds \(n\) elements? (b) Show that \(n=2^k\) consecutive pushes cost \(O(n)\) in total and state the amortized cost. (c) Suppose instead the capacity grows by a constant 100 slots. Give the total cost of \(n\) pushes in \(\Theta\) notation. (d) To save memory, someone adds: "after a <code>pop</code>, if the array is half full, shrink it to half its capacity (copying)". Describe a sequence of operations that makes this version slow, and fix the rule.`,12,
R`<p><b>(a) 2 puntos.</b> \(\Theta(n)\): si está lleno, copia los \(n\) elementos.</p>
<p><b>(b) 4 puntos.</b> Las copias ocurren con el arreglo lleno en tamaños \(1,2,4,\dots,2^{k-1}\) (2 puntos por identificarlos). Suman \(2^k-1=n-1\). Más las \(n\) escrituras: \(2n-1\) en total, \(O(n)\) (1 punto). Amortizado: \(\frac{2n-1}n\lt2\), es decir \(O(1)\) por <code>push</code> (1 punto).</p>
<p><b>(c) 3 puntos.</b> Hay una copia cada 100 inserciones, de tamaños \(100,200,300,\dots\) hasta cerca de \(n\). Son \(\frac n{100}\) copias con promedio \(\frac n2\): total \(\approx\frac{n^2}{200}\), o sea \(\Theta(n^2)\), y \(\Theta(n)\) amortizado por <code>push</code>. (2 puntos por la suma, 1 por la conclusión.)</p>
<p><b>(d) 3 puntos.</b> Llena el arreglo hasta capacidad 8 con 8 elementos. Un <code>push</code> lo agranda a 16 (8 copias) y quedan 9. Un <code>pop</code> deja 8, justo la mitad de 16: se achica a 8 (8 copias). Otro <code>push</code> lo vuelve a agrandar. Alternando <code>push</code> y <code>pop</code> en esa frontera, cada operación cuesta \(\Theta(n)\) (2 puntos). Arreglo: achicar a la mitad recién cuando quede lleno a un <b>cuarto</b>. Después de cualquier cambio de tamaño el arreglo queda medio lleno, y hacen falta muchas operaciones baratas antes del próximo cambio (1 punto).</p>`],
[R`Consider these two functions.${code(R`void g(int n) {
    if (n <= 1) return;
    g(n / 2);
    g(n / 2);
    for (int i = 0; i < n; i++) work();   // work() is O(1)
}

int h(int n) {
    if (n <= 0) return 1;
    return h(n - 1) + h(n - 1);
}`)}(a) Write the recurrence for <code>g</code>, solve it, and give the maximum depth of the call stack. (b) Do the same for <code>h</code>, say what <code>h(n)</code> returns, and rewrite it to run in \(\Theta(n)\). (c) An iterative binary search and a recursive one both take \(\Theta(\log n)\) time. How do they differ in space?`,10,
R`<p><b>(a) 4 puntos.</b> \(T(n)=2T(n/2)+n\) (1 punto). Por niveles: el nivel \(k\) tiene \(2^k\) llamadas de tamaño \(n/2^k\), y entre todas hacen \(n\) de trabajo en sus bucles. Hay \(\log_2 n\) niveles con trabajo: \(T(n)=\Theta(n\log n)\) (2 puntos). Con \(n=1024\), <code>work()</code> se llama \(1024\times10=10\,240\) veces. Profundidad de pila: \(\Theta(\log n)\) (1 punto).</p>
<p><b>(b) 4 puntos.</b> \(T(n)=2T(n-1)+1\) (1 punto). Las llamadas se duplican en cada nivel: \(1+2+4+\dots+2^n=2^{n+1}-1\), o sea \(\Theta(2^n)\) (1 punto). <code>h(10)</code> hace 2047 llamadas. Devuelve \(2^n\). La pila llega a profundidad \(n+1\): espacio \(\Theta(n)\), aunque el tiempo sea exponencial (1 punto). Versión lineal (1 punto):</p>
${code(R`int h(int n) {
    if (n <= 0) return 1;
    return 2 * h(n - 1);     // una sola llamada: T(n) = T(n-1) + 1
}`)}
<p><b>(c) 2 puntos.</b> La iterativa usa tres variables: \(\Theta(1)\) de espacio. La recursiva abre una llamada por cada mitad descartada: \(\Theta(\log n)\) de pila.</p>`]],
cards:[
[R`Definición: \(f(n)\) es \(O(g(n))\)`,R`Existen \(c\gt0\) y \(n_0\) tales que \(f(n)\le c\cdot g(n)\) para todo \(n\ge n_0\). Para demostrarlo, da un \(c\) y un \(n_0\) concretos.`],
[R`Diferencia entre \(O\), \(\Omega\) y \(\Theta\)`,R`\(O\): cota por arriba. \(\Omega\): cota por abajo. \(\Theta\): las dos a la vez (crecen igual). "Tightest bound" pide \(\Theta\).`],
[R`\(1+2+3+\dots+n\)`,R`\(\frac{n(n+1)}2\), que es \(\Theta(n^2)\). Aparece cuando el bucle de adentro va hasta <code>i</code>.`],
[R`\(1+2+4+\dots+2^k\)`,R`\(2^{k+1}-1\): menos del doble del último término. Por eso duplicar cuesta lineal en total.`],
[R`\(T(n)=2T(n/2)+n\)`,R`\(\Theta(n\log n)\): \(\log_2 n\) niveles y cada uno suma \(n\). Merge sort.`],
[R`\(T(n)=T(n/2)+1\) contra \(T(n)=2T(n/2)+1\)`,R`La primera es \(\Theta(\log n)\) (sigues por una mitad: búsqueda binaria). La segunda es \(\Theta(n)\) (visitas las dos mitades: todo).`],
[R`Costo amortizado`,R`Costo total de la peor secuencia de \(n\) operaciones, dividido entre \(n\). Es una garantía, sin probabilidad.`],
[R`<code>push_back</code> en un arreglo dinámico`,R`\(\Theta(n)\) en el peor caso (cuando copia), \(O(1)\) amortizado si la capacidad se duplica. Si creciera de a una constante, \(\Theta(n)\) amortizado.`],
[R`Espacio extra de una función recursiva`,R`Profundidad máxima de la pila de llamadas por el tamaño de cada marco. Recursión lineal: \(\Theta(n)\). Partiendo a la mitad: \(\Theta(\log n)\).`],
[R`\(n\) máximo en un segundo (unas \(10^8\) operaciones)`,R`\(n^2\): 10,000. \(n\log n\): unos 4 millones. \(2^n\): 26. \(n^3\): unos 460.`]],
q:[
[R`Tightest bound for${code(R`for (int i = 1; i <= n; i *= 2)
    for (int j = 0; j < i; j++)
        x++;`)}`,[R`\(\Theta(n)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(\log n)\)`],R`El de adentro da <code>i</code> vueltas con <code>i</code> = 1, 2, 4, ..., hasta \(n\): la suma es menor que \(2n\). Multiplicar \(n\) por \(\log n\) sería correcto si el de adentro fuera hasta \(n\).`],
[R`Which function is <b>not</b> \(O(n^2)\)?`,[R`\(n^2\log n\)`,R`\(100n^2+n\)`,R`\(n\log n\)`,R`\(n\sqrt n\)`],R`\(n^2\log n\) dividido entre \(n^2\) da \(\log n\), que no se queda bajo ninguna constante. Las otras crecen como \(n^2\) o menos.`],
[R`\(T(n)=T(n/2)+n\), \(T(1)=1\). Then \(T(n)\) is`,[R`\(\Theta(n)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(\log n)\)`,R`\(\Theta(n^2)\)`],R`\(n+\frac n2+\frac n4+\dots\lt2n\). Hay \(\log n\) niveles, pero el trabajo se achica a la mitad en cada uno; \(n\log n\) sale cuando cada nivel cuesta \(n\) (dos llamadas).`],
[R`"\(f(n)\) is \(O(g(n))\)" means`,[R`\(f(n)\le c\,g(n)\) for some constant \(c\) and all large \(n\)`,R`\(f(n)\le g(n)\) for every \(n\ge1\)`,R`\(f(n)\ge c\,g(n)\) for some constant \(c\) and all large \(n\)`,R`\(f(n)\le c\,g(n)\) for every constant \(c\gt0\) and all large \(n\)`],R`Basta <i>una</i> constante y que valga desde algún \(n_0\). Con \(\ge\) sería \(\Omega\). Pedirlo para toda constante es una condición mucho más fuerte (\(f\) crece estrictamente menos).`],
[R`Starting from an empty <code>std::vector</code>, the total time of \(n\) calls to <code>push_back</code> is`,[R`\(\Theta(n)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(\log n)\)`],R`La capacidad crece multiplicando, así que las copias suman menos de \(2n\). \(n^2\) saldría si copiara en cada inserción; \(n\log n\), si cada una de las \(\log n\) ampliaciones costara \(n\), pero las primeras son mucho más chicas.`],
[R`Tightest bound for${code(R`for (int i = 1; i * i <= n; i++)
    x++;`)}`,[R`\(\Theta(\sqrt n)\)`,R`\(\Theta(n)\)`,R`\(\Theta(\log n)\)`,R`\(\Theta(n^2)\)`],R`Para cuando \(i^2\gt n\), es decir cuando \(i\gt\sqrt n\). Con \(n=10^6\) da 1000 vueltas.`],
[R`Binary search on a sorted array of 1,000,000 elements examines, in the worst case, about how many elements?`,[R`20`,R`1,000`,R`500,000`,R`1,000,000`],R`Cada comparación descarta la mitad: \(\lfloor\log_2 10^6\rfloor+1=20\). 1000 es \(\sqrt n\) y 500,000 es el promedio de una búsqueda lineal.`],
[R`Tightest bound for${code(R`for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i)
        x++;`)}`,[R`\(\Theta(n\log n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(n)\)`,R`\(\Theta(n\sqrt n)\)`],R`Para cada <code>i</code> el de adentro da \(n/i\) vueltas: \(n\left(1+\frac12+\frac13+\dots+\frac1n\right)\approx n\ln n\). Con \(n=1000\) son 7069, cerca de \(1000\ln1000\approx6908\).`],
[R`How many calls does <code>f(n)</code> make in total?${code(R`int f(int n) {
    if (n <= 0) return 1;
    return f(n - 1) + f(n - 1);
}`)}`,[R`\(\Theta(2^n)\)`,R`\(\Theta(n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(n\log n)\)`],R`Cada llamada hace dos de tamaño \(n-1\): \(1+2+4+\dots+2^n=2^{n+1}-1\). La profundidad sí es \(n\), y por eso el <i>espacio</i> es lineal, pero las llamadas son exponenciales.`],
[R`A \(\Theta(n^2)\) algorithm takes 2 seconds on \(n=10{,}000\). About how long on \(n=40{,}000\)?`,[R`32 s`,R`8 s`,R`16 s`,R`64 s`],R`\(n\) se multiplica por 4, el tiempo por \(4^2=16\): \(2\times16=32\). 8 s sería un algoritmo lineal.`],
[R`Linear search in an unsorted array has best case \(\Theta(1)\) and worst case \(\Theta(n)\). Which statement is true?`,[R`Its running time is \(O(n)\) on every input`,R`Its running time is \(\Theta(n)\) on every input`,R`Its running time is \(\Omega(n)\) on every input`,R`Its amortized running time is \(\Theta(1)\)`],R`\(O(n)\) es una cota por arriba que vale siempre. \(\Theta(n)\) y \(\Omega(n)\) fallan cuando el dato está primero. Amortizado no aplica: una secuencia de búsquedas malas cuesta \(n\) cada una.`],
[R`How much extra memory does <code>sum(a, 0)</code> use for a vector of \(n\) elements?${code(R`int sum(const vector<int>& a, int i) {
    if (i == (int)a.size()) return 0;
    return a[i] + sum(a, i + 1);
}`)}`,[R`\(\Theta(n)\)`,R`\(\Theta(1)\)`,R`\(\Theta(\log n)\)`,R`\(\Theta(n^2)\)`],R`No crea arreglos (el vector pasa por referencia), pero abre \(n+1\) llamadas antes de empezar a regresar, y cada una ocupa un marco en la pila.`]]
};
PLUS.g1={
d:R`<h3>La regla que ordena todo</h3>
<p>Un árbol binario de búsqueda (binary search tree, BST) cumple esto en <b>cada</b> nodo: todas las claves de su subárbol izquierdo son menores que la suya y todas las del derecho son mayores. La palabra que importa es "todas": la regla abarca subárboles completos, y no alcanza con mirar a los dos hijos.</p>
<svg viewBox="0 0 360 186" role="img" aria-label="Árbol binario de búsqueda con raíz 50; hijos 30 y 70; debajo 20 y 40, 60 y 80; y 35 como hijo izquierdo de 40. El camino para buscar 35 pasa por 50, 30, 40 y 35">
<path d="M183.9 31.2 L92.1 64.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M67.9 81.1 L48.1 102.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M91.1 77.2 L144.9 106.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M147.9 125.1 L128.1 146.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M211.1 33.2 L264.9 62.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M267.9 81.1 L248.1 102.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M288.1 81.1 L307.9 102.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="198" cy="26" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="198" y="31" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">50</text>
<circle cx="78" cy="70" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="78" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="38" cy="114" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="38" y="119" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="158" cy="114" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="158" y="119" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">40</text>
<circle cx="118" cy="158" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="118" y="163" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">35</text>
<circle cx="278" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="278" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">70</text>
<circle cx="238" cy="114" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="238" y="119" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">60</text>
<circle cx="318" cy="114" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="318" y="119" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">80</text>
<text x="268" y="22" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">buscar 35</text>
</svg>
<p>Buscar es bajar comparando: en cada nodo una comparación descarta un subárbol entero. Para el 35 del dibujo: menor que 50, a la izquierda; mayor que 30, a la derecha; menor que 40, a la izquierda. El costo es el largo del camino, que como mucho es la <b>altura</b> \(h\) del árbol.</p>
<p>Convención de este curso: la altura es el número de aristas del camino más largo de la raíz a una hoja. Un solo nodo tiene altura 0 y el árbol vacío, −1. Fíjate cuál usa tu examen antes de responder con un número.</p>
<h3>Insertar y recorrer</h3>
<p>Insertar es buscar la clave y colgar el nodo nuevo justo donde la búsqueda se cayó del árbol. Un nodo nuevo siempre entra como hoja.</p>
${code(R`struct Node {
    int key;
    Node* left = nullptr;
    Node* right = nullptr;
    Node(int k) : key(k) {}
};

Node* insert(Node* t, int k) {
    if (t == nullptr) return new Node(k);      // aquí terminó la búsqueda
    if (k < t->key)      t->left  = insert(t->left, k);
    else if (k > t->key) t->right = insert(t->right, k);
    return t;                                  // repetido: no se inserta
}`)}
<p>Los cuatro recorridos visitan todos los nodos en \(\Theta(n)\) y solo cambia el momento en que se procesa cada uno. Para el árbol del dibujo:</p>
<table><thead><tr><th>Recorrido</th><th>Orden</th><th>Resultado</th><th>Uso típico</th></tr></thead><tbody>
<tr><td>preorder</td><td>nodo, izq, der</td><td>50 30 20 40 35 70 60 80</td><td>copiar o guardar el árbol</td></tr>
<tr><td>inorder</td><td>izq, nodo, der</td><td>20 30 35 40 50 60 70 80</td><td>listar ordenado</td></tr>
<tr><td>postorder</td><td>izq, der, nodo</td><td>20 35 40 30 60 80 70 50</td><td>liberar memoria, calcular alturas</td></tr>
<tr><td>level order</td><td>por niveles, con una cola</td><td>50 30 70 20 40 60 80 35</td><td>imprimir por pisos</td></tr></tbody></table>
<p>Si reinsertas las claves en el orden del preorder, reconstruyes exactamente el mismo árbol: cada padre entra antes que sus descendientes.</p>
<h3>Borrar: tres casos</h3>
<ul><li><b>Hoja:</b> se quita y listo.</li>
<li><b>Un hijo:</b> el hijo sube a ocupar su lugar.</li>
<li><b>Dos hijos:</b> copia en el nodo la clave de su <b>sucesor</b> (el mínimo del subárbol derecho: un paso a la derecha y luego todo a la izquierda) y borra ese sucesor de abajo. El sucesor no tiene hijo izquierdo, así que su borrado cae en uno de los dos casos fáciles.</li></ul>
<p>El sucesor sirve porque es la clave que sigue en orden: es mayor que todo el subárbol izquierdo y menor que el resto del derecho, y la regla se mantiene. El predecesor (el máximo del subárbol izquierdo) sirve igual; usa el que pida el enunciado.</p>
<h3>La altura lo decide todo</h3>
<p>Buscar, insertar y borrar cuestan \(O(h)\). Con \(n\) nodos, \(h\) va desde \(\lfloor\log_2 n\rfloor\) (árbol lleno por niveles) hasta \(n-1\) (una cadena, que es lo que sale al insertar claves ya ordenadas). Con un millón de claves, eso es 19 contra 999,999. La forma depende del orden de inserción, y no puedes contar con que llegue bien mezclado.</p>
<h3>AVL: medir y rotar</h3>
<p>Un árbol AVL es un BST que además exige, en cada nodo, que las alturas de sus dos subárboles difieran en 1 como máximo. El <b>factor de balance</b> es altura(izquierdo) − altura(derecho) y solo puede valer −1, 0 o +1.</p>
<p>Una inserción solo cambia las alturas de los ancestros del nodo nuevo. Sube desde él hacia la raíz recalculando factores; el <b>primer</b> nodo que encuentres con ±2 (llámalo \(z\)) es donde se arregla, con una <b>rotación</b>:</p>
<svg viewBox="0 0 360 178" role="img" aria-label="Rotación a la derecha en z: antes z es la raíz con hijo izquierdo y, que tiene subárboles A y B, y con subárbol derecho C. Después y es la raíz, con A a la izquierda y z a la derecha; z queda con B y C. El subárbol B cambia de padre">
<path d="M93.6 34.8 L70.4 59.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M114.0 35.0 L142.0 66.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M51.0 82.0 L30.0 112.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M69.0 82.0 L90.0 112.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="104" cy="24" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="104" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">z</text>
<circle cx="60" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="60" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">y</text>
<path d="M30 112 L13 144 L47 144 Z" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="30" y="139" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<path d="M90 112 L73 144 L107 144 Z" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="90" y="139" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<path d="M142 66 L125 98 L159 98 Z" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="142" y="93" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<path d="M166.0 60.0 L200.0 60.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.0 64.4 L200.0 60.0 L192.0 55.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M262.4 34.8 L285.6 59.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M242.0 35.0 L214.0 66.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M287.0 82.0 L266.0 112.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M305.0 82.0 L326.0 112.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="252" cy="24" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">y</text>
<circle cx="296" cy="70" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="296" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">z</text>
<path d="M214 66 L197 98 L231 98 Z" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="214" y="93" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<path d="M266 112 L249 144 L283 144 Z" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="266" y="139" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<path d="M326 112 L309 144 L343 144 Z" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="326" y="139" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<text x="180" y="168" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">A &lt; y &lt; B &lt; z &lt; C, antes y después</text>
</svg>
<p>La rotación cambia tres punteros, cuesta \(O(1)\) y respeta el orden del BST: lo único que cambia de padre es el subárbol \(B\), que sigue estando entre \(y\) y \(z\).</p>
${code(R`Node* rotateRight(Node* z) {
    Node* y = z->left;
    z->left = y->right;     // B cambia de padre
    y->right = z;
    return y;               // nueva raíz de este subárbol
}`)}
<p>Qué rotación toca depende de los dos primeros pasos del camino desde \(z\) hacia el nodo insertado:</p>
<table><thead><tr><th>Camino desde \(z\)</th><th>Caso</th><th>Arreglo</th></tr></thead><tbody>
<tr><td>izquierda, izquierda</td><td>LL</td><td>rotación derecha en \(z\)</td></tr>
<tr><td>derecha, derecha</td><td>RR</td><td>rotación izquierda en \(z\)</td></tr>
<tr><td>izquierda, derecha</td><td>LR</td><td>rotación izquierda en el hijo, luego derecha en \(z\)</td></tr>
<tr><td>derecha, izquierda</td><td>RL</td><td>rotación derecha en el hijo, luego izquierda en \(z\)</td></tr></tbody></table>
<p>En los casos en zigzag (LR y RL) una sola rotación no sirve: deja el mismo desbalance del otro lado. La primera rotación endereza el zigzag y la segunda lo arregla.</p>
<svg viewBox="0 0 360 162" role="img" aria-label="Rotación doble al insertar 30, 10, 20: primero el árbol hace zigzag, 30 con hijo izquierdo 10 y este con hijo derecho 20; una rotación a la izquierda en 10 lo deja en línea recta, 30, 20, 10; una rotación a la derecha en 30 deja 20 como raíz con hijos 10 y 30">
<path d="M61.1 34.8 L42.9 57.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M42.9 78.8 L61.1 101.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="70" cy="24" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="70" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="34" cy="68" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="70" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="70" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<path d="M100.0 68.0 L132.0 68.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M124.0 72.4 L132.0 68.0 L124.0 63.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M188.1 35.6 L173.9 56.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M158.9 80.1 L147.1 99.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="196" cy="24" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="196" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="166" cy="68" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="166" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="140" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="140" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<path d="M226.0 68.0 L258.0 68.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M250.0 72.4 L258.0 68.0 L250.0 63.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M292.5 51.8 L275.5 78.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M307.5 51.8 L324.5 78.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="300" cy="40" r="14" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="300" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="268" cy="90" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="268" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="332" cy="90" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<text x="70" y="150" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">zigzag</text>
<text x="170" y="150" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">rotL(10)</text>
<text x="300" y="150" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">rotR(30)</text>
</svg>
<p>Después de una inserción basta <b>un</b> arreglo (simple o doble): el subárbol rotado recupera la altura que tenía antes de insertar. Un borrado puede necesitar arreglos en varios ancestros, hasta \(O(\log n)\).</p>
<h3>Por qué queda en log n</h3>
<p>El AVL más flaco de altura \(h\) tiene una raíz, un subárbol mínimo de altura \(h-1\) y otro de altura \(h-2\): \(N(h)=N(h-1)+N(h-2)+1\), que da 1, 2, 4, 7, 12, 20, 33, ... Crece como Fibonacci, o sea exponencialmente, y por eso \(h\le1.44\log_2 n\) aproximadamente. Con un millón de claves la altura de un AVL nunca pasa de 27.</p>
<h3>En código y en el examen</h3>
<p><code>std::set</code> y <code>std::map</code> de C++ son árboles balanceados (en la práctica red-black, parientes del AVL): buscar, insertar y borrar en \(O(\log n)\), y además recorren las claves en orden. Eso es lo que una tabla hash no hace.</p>
<p>En el examen dibuja el árbol después de <i>cada</i> inserción, anota los factores de balance en el camino que sube y escribe el nombre de la rotación y el nodo donde la haces. Un árbol final sin pasos casi no recibe puntos parciales.</p>`,
ex:[
[R`Construir y recorrer`,
R`Insert 15, 6, 23, 4, 7, 71, 5, 50 (in that order) into an empty BST. Give its height and its preorder, inorder, postorder and level-order traversals.`,
R`<p><b>Construcción.</b> Cada clave baja desde la raíz comparando.</p>
<ul><li>15 es la raíz. 6 &lt; 15: hijo izquierdo. 23 &gt; 15: hijo derecho.</li>
<li>4: menor que 15, menor que 6: hijo izquierdo de 6. 7: menor que 15, mayor que 6: hijo derecho de 6.</li>
<li>71: mayor que 15, mayor que 23: hijo derecho de 23.</li>
<li>5: 15, 6, 4 y es mayor que 4: hijo derecho de 4. 50: 15, 23, 71 y es menor que 71: hijo izquierdo de 71.</li></ul>
<p>Queda: 15 con hijos 6 y 23; 6 con hijos 4 y 7; 4 con hijo derecho 5; 23 con hijo derecho 71; 71 con hijo izquierdo 50.</p>
<p><b>Altura.</b> El camino más largo es 15, 6, 4, 5 (o 15, 23, 71, 50): 3 aristas. Altura 3.</p>
<p><b>Recorridos.</b></p>
<ul><li>Preorder: 15 6 4 5 7 23 71 50</li>
<li>Inorder: 4 5 6 7 15 23 50 71</li>
<li>Postorder: 5 4 7 6 50 71 23 15</li>
<li>Level order: 15 6 23 4 7 71 5 50</li></ul>
<p><b>Dos comprobaciones gratis.</b> El inorder tiene que salir ordenado; si no, el árbol está mal. Y el postorder termina siempre en la raíz, igual que el preorder empieza en ella.</p>`],
[R`Borrar con cero, uno y dos hijos`,
R`Start from the BST built by inserting 50, 30, 70, 20, 40, 60, 80, 35. Describe the tree after each of these deletions, each one applied to the <b>original</b> tree: (a) delete 20, (b) delete 40, (c) delete 30 (use the in-order successor).`,
R`<p>El árbol original: 50 con hijos 30 y 70; 30 con hijos 20 y 40; 40 con hijo izquierdo 35; 70 con hijos 60 y 80.</p>
<p><b>(a) 20 es hoja.</b> Se quita. 30 queda solo con hijo derecho 40.</p>
<p><b>(b) 40 tiene un hijo (35).</b> El hijo sube: 30 queda con hijos 20 y 35.</p>
<p><b>(c) 30 tiene dos hijos.</b> Su sucesor es el mínimo del subárbol derecho: un paso a la derecha (40) y todo a la izquierda (35). Copia 35 en el lugar de 30 y borra el 35 de abajo, que era hoja.</p>
<svg viewBox="0 0 360 138" role="img" aria-label="El árbol después de borrar 30: la raíz es 50, su hijo izquierdo ahora es 35 con hijos 20 y 40, y su hijo derecho es 70 con hijos 60 y 80">
<path d="M162.7 32.9 L101.3 65.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M77.6 82.8 L54.4 107.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M98.4 82.8 L121.6 107.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.3 32.9 L250.7 65.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M253.6 82.8 L230.4 107.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M274.4 82.8 L297.6 107.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="176" cy="26" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="31" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">50</text>
<circle cx="88" cy="72" r="15" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="88" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">35</text>
<circle cx="44" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="44" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="132" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="132" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">40</text>
<circle cx="264" cy="72" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="264" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">70</text>
<circle cx="220" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="220" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">60</text>
<circle cx="308" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="308" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">80</text>
</svg>
<p>Comprueba el orden: 35 es mayor que 20 y menor que 40, así que la regla del BST se mantiene. Inorder del resultado: 20 35 40 50 60 70 80, ordenado y sin el 30.</p>
<p>Si el enunciado pidiera el predecesor, el reemplazo sería el máximo del subárbol izquierdo: 20.</p>`],
[R`AVL: una inserción en zigzag`,
R`Insert 40, 20, 60, 10, 30, 25 into an empty AVL tree. Show the tree before and after each rotation.`,
R`<p><b>40, 20, 60, 10, 30:</b> ninguna desbalancea. El árbol es 40 con hijos 20 y 60, y 20 con hijos 10 y 30. Factores: 40 tiene +1 (izquierda de altura 1, derecha de altura 0).</p>
<p><b>25:</b> baja por 40, 20, 30 y queda como hijo izquierdo de 30. Sube recalculando:</p>
<ul><li>30: +1. Bien.</li>
<li>20: izquierda altura 0 (el 10), derecha altura 1 (30 con 25): −1. Bien.</li>
<li>40: izquierda altura 2, derecha altura 0: <b>+2</b>. Aquí se arregla: \(z=40\).</li></ul>
<p><b>Qué caso es.</b> Desde 40 el camino hacia 25 empieza izquierda (20) y luego derecha (30): caso LR. Rotación izquierda en 20 (sube 30, y 20 pasa a ser su hijo izquierdo, llevándose al 25 como hijo derecho), luego rotación derecha en 40 (sube 30 a la raíz; 40 baja a la derecha).</p>
<svg viewBox="0 0 360 160" role="img" aria-label="Antes: raíz 40 con factor más 2, hijo izquierdo 20 con factor menos 1, y el 25 recién insertado debajo de 30. Después de la rotación doble: raíz 30, hijo izquierdo 20 con hijos 10 y 25, hijo derecho 40 con hijo derecho 60">
<path d="M108.5 30.1 L56.5 57.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M38.1 75.0 L26.9 93.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M55.2 72.1 L84.8 95.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M88.1 115.0 L76.9 133.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M126.9 35.0 L138.1 53.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="120" cy="24" r="13" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="120" y="29" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">40</text>
<circle cx="45" cy="64" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="45" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="20" cy="104" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="20" y="109" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="95" cy="104" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="95" y="109" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="70" cy="144" r="13" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="70" y="149" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">25</text>
<circle cx="145" cy="64" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="145" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">60</text>
<text x="148" y="18" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">+2</text>
<text x="21" y="56" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">−1</text>
<path d="M166.0 84.0 L194.0 84.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M186.0 88.4 L194.0 84.0 L186.0 79.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M278.8 32.1 L249.2 55.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M232.1 75.0 L220.9 93.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M245.9 75.0 L257.1 93.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M295.9 35.0 L307.1 53.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M320.9 75.0 L332.1 93.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="289" cy="24" r="13" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="289" y="29" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="239" cy="64" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="239" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="214" cy="104" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="109" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="264" cy="104" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="264" y="109" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">25</text>
<circle cx="314" cy="64" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="314" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">40</text>
<circle cx="339" cy="104" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="339" y="109" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">60</text>
</svg>
<p><b>Resultado.</b> Raíz 30; izquierda 20 con hijos 10 y 25; derecha 40 con hijo derecho 60. Altura 2. Inorder: 10 20 25 30 40 60, ordenado.</p>
<p>En una rotación doble el nodo que termina arriba es siempre el <b>nieto</b> en zigzag (aquí 30), y sus dos subárboles se reparten: el izquierdo va al hijo (20) y el derecho a \(z\) (40).</p>`],
[R`Reconstruir un BST desde su preorder`,
R`The preorder traversal of a BST is 20 9 5 12 15 30 25 40. Reconstruct the tree and give its postorder traversal and its height.`,
R`<p><b>Idea.</b> En preorder el primer número es la raíz. Lo que sigue se parte en dos bloques: primero todas las claves menores que la raíz (subárbol izquierdo) y después todas las mayores (derecho). Se repite en cada bloque.</p>
<ul><li>Raíz 20. Menores: 9 5 12 15. Mayores: 30 25 40.</li>
<li>Bloque 9 5 12 15: raíz 9. Menores: 5. Mayores: 12 15.</li>
<li>Bloque 12 15: raíz 12, y 15 es su hijo derecho.</li>
<li>Bloque 30 25 40: raíz 30, hijo izquierdo 25, hijo derecho 40.</li></ul>
<p>Árbol: 20 con hijos 9 y 30; 9 con hijos 5 y 12; 12 con hijo derecho 15; 30 con hijos 25 y 40.</p>
<p><b>Postorder</b> (izquierda, derecha, nodo): 5 15 12 9 25 40 30 20.</p>
<p><b>Altura:</b> el camino 20, 9, 12, 15 tiene 3 aristas. Altura 3.</p>
<p>Atajo equivalente: insertar las claves en el orden del preorder da el mismo árbol. Con un árbol binario cualquiera el preorder solo no alcanza para reconstruirlo; con un BST sí, porque el inorder ya lo conoces (son las claves ordenadas).</p>`],
[R`El AVL más flaco`,
R`(a) What is the minimum number of nodes of an AVL tree of height 5? (b) What is the maximum height of an AVL tree with 19 nodes? (Height of a single node is 0.)`,
R`<p><b>(a)</b> Sea \(N(h)\) el mínimo de nodos de un AVL de altura \(h\). Para gastar pocos nodos, uno de los subárboles de la raíz tiene altura \(h-1\) (hace falta, para llegar a altura \(h\)) y el otro lo más bajo que la regla permite, \(h-2\). Los dos son, a su vez, mínimos:</p>
\[N(h)=N(h-1)+N(h-2)+1,\qquad N(0)=1,\ N(1)=2.\]
<table><thead><tr><th>\(h\)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
<tr><td>\(N(h)\)</td><td>1</td><td>2</td><td>4</td><td>7</td><td>12</td><td>20</td></tr></tbody></table>
<p>\(N(5)=12+7+1=20\). Este es el de altura 3, con 7 nodos:</p>
<svg viewBox="0 0 360 170" role="img" aria-label="Árbol AVL de altura 3 con el mínimo de nodos, 7: raíz 5; a la izquierda 3 con hijos 2 y 4, y 1 debajo de 2; a la derecha 6 con hijo derecho 7">
<path d="M212.5 30.5 L151.5 59.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M127.1 76.4 L104.9 97.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M83.1 118.4 L60.9 139.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M148.9 76.4 L171.1 97.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M236.9 34.4 L259.1 55.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M280.9 76.4 L303.1 97.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="226" cy="24" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="226" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="138" cy="66" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="138" y="71" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="94" cy="108" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="94" y="113" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="50" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="50" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="182" cy="108" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="182" y="113" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="270" cy="66" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="270" y="71" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="314" cy="108" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="314" y="113" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
</svg>
<p><b>(b)</b> Un AVL de altura 5 necesita al menos 20 nodos, y 19 no alcanzan. De altura 4 sí puede ser (necesita 12 o más). La altura máxima con 19 nodos es 4.</p>
<p>Compara: un BST común con 19 nodos puede tener altura 18, y la mínima posible es \(\lfloor\log_2 19\rfloor=4\). El AVL garantiza estar cerca del mínimo.</p>`]],
mist:[
[R`Comprobar que un árbol es BST mirando solo que cada nodo sea mayor que su hijo izquierdo y menor que su hijo derecho.`,
R`La regla es sobre subárboles enteros. En un árbol con raíz 10, hijo izquierdo 5 y, debajo de 5, hijo derecho 12, cada nodo cumple con sus hijos, pero 12 está a la izquierda de 10. Comprueba con rangos (cada nodo hereda un mínimo y un máximo permitidos) o saca el inorder y mira que salga ordenado.`],
[R`Al borrar un nodo con dos hijos, subir al hijo derecho (o al izquierdo) en vez del sucesor.`,
R`El hijo derecho puede tener su propio subárbol izquierdo, con claves menores que él, y quedarían mal colocadas o sin lugar. El reemplazo es el mínimo del subárbol derecho: baja un paso a la derecha y luego todo lo que puedas a la izquierda. Después hay que borrar ese nodo de su posición original; si lo olvidas, la clave queda duplicada.`],
[R`En un AVL, rotar en la raíz o en el padre del nodo nuevo sin haber calculado factores.`,
R`La rotación va en el primer nodo con factor ±2 que encuentras subiendo desde el nodo insertado, y puede estar en cualquier nivel. Escribe los factores de balance de todos los ancestros, de abajo hacia arriba, y para en el primero que falle.`],
[R`Arreglar un zigzag (caso LR o RL) con una sola rotación.`,
R`Prueba con 30, 10, 20: una rotación derecha en 30 deja a 10 de raíz con 30 a la derecha y 20 debajo de 30, otra vez con factor ±2. El nodo del medio en orden (20) tiene que terminar arriba, y para eso hacen falta dos rotaciones: primero en el hijo, para enderezar, y luego en \(z\). Decide el caso mirando los dos primeros pasos del camino desde \(z\) hacia el nodo insertado.`],
[R`Contar la altura unas veces en nodos y otras en aristas.`,
R`Los dos convenios existen y difieren en 1, lo que cambia respuestas como "mínimo de nodos de un AVL de altura 4" (12 con aristas, 7 con nodos). Lee cómo la define el enunciado; si no lo dice, escribe tu convenio en la respuesta: "height of a single node = 0".`]],
fr:[
[R`(a) Draw the BST obtained by inserting 45, 20, 70, 10, 30, 60, 90, 25, 35, 65 in that order. (b) Give its height, its inorder traversal and its postorder traversal. (c) Delete 70 and then delete 20 from the result, using the in-order successor when a node has two children. Describe the tree after each deletion.`,10,
R`<p><b>(a) 3 puntos.</b></p>
<svg viewBox="0 0 360 180" role="img" aria-label="Árbol binario de búsqueda: raíz 45; a la izquierda 20 con hijos 10 y 30, y 30 con hijos 25 y 35; a la derecha 70 con hijos 60 y 90, y 60 con hijo derecho 65">
<path d="M182.2 28.6 L72.8 63.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M49.2 79.8 L33.3 100.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M71.1 76.1 L114.9 103.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M118.2 123.8 L102.3 144.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M136.8 123.8 L152.7 144.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M210.3 29.9 L286.2 62.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M287.4 76.1 L243.6 103.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M240.3 123.8 L256.2 144.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M309.3 79.8 L325.2 100.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="196.5" cy="24" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="196.5" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">45</text>
<circle cx="58.5" cy="68" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="58.5" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="24" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="24" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="127.5" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="127.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<circle cx="93" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="93" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">25</text>
<circle cx="162" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="162" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">35</text>
<circle cx="300" cy="68" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="300" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">70</text>
<circle cx="231" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="231" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">60</text>
<circle cx="265.5" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="265.5" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">65</text>
<circle cx="334.5" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="334.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">90</text>
</svg>
<p>45 con hijos 20 y 70; 20 con hijos 10 y 30; 30 con hijos 25 y 35; 70 con hijos 60 y 90; 60 con hijo derecho 65. (Resta 1 punto por cada clave mal colocada.)</p>
<p><b>(b) 3 puntos, 1 cada uno.</b> Altura 3 (camino 45, 20, 30, 25). Inorder: 10 20 25 30 35 45 60 65 70 90. Postorder: 10 25 35 30 20 65 60 90 70 45.</p>
<p><b>(c) 4 puntos, 2 por borrado.</b></p>
<ul><li><b>Borrar 70</b> (dos hijos). Sucesor: mínimo del subárbol derecho, que es solo el 90. El 90 ocupa el lugar de 70 y queda con hijo izquierdo 60 (que conserva su 65) y sin hijo derecho.</li>
<li><b>Borrar 20</b> (dos hijos). Sucesor: desde 30, todo a la izquierda: 25. El 25 ocupa el lugar de 20, con hijo izquierdo 10 e hijo derecho 30; 30 queda solo con hijo derecho 35.</li></ul>
<p>Preorder final para comparar: 45 25 10 30 35 90 60 65.</p>`],
[R`Insert 15, 10, 20, 5, 12, 11, 25, 30, 28 into an empty AVL tree, in that order. For every rotation, name the node where the imbalance is detected, the case (LL, RR, LR, RL) and draw the tree after the fix. Give the height of the final tree.`,12,
R`<p><b>15, 10, 20, 5, 12:</b> sin rotaciones. Árbol: 15 con hijos 10 y 20; 10 con hijos 5 y 12.</p>
<p><b>Insertar 11, 3 puntos.</b> Queda como hijo izquierdo de 12. Subiendo: 12 tiene +1, 10 tiene −1, 15 tiene +2. Desbalance en 15; el camino es izquierda (10), derecha (12): caso <b>LR</b>. Rotación izquierda en 10 y derecha en 15. Resultado: raíz 12; izquierda 10 con hijos 5 y 11; derecha 15 con hijo derecho 20.</p>
<p><b>Insertar 25, 3 puntos.</b> Queda como hijo derecho de 20. Subiendo: 20 tiene −1, 15 tiene −2 (sin hijo izquierdo, derecha de altura 1). Desbalance en 15, camino derecha, derecha: caso <b>RR</b>. Rotación izquierda en 15: 20 sube y queda con hijos 15 y 25. La raíz 12 queda con factor 0.</p>
<p><b>Insertar 30:</b> hijo derecho de 25. Factores: 25 tiene −1, 20 tiene −1, 12 tiene −1. Sin rotación.</p>
<p><b>Insertar 28, 3 puntos.</b> Queda como hijo izquierdo de 30. Subiendo: 30 tiene +1, 25 tiene −2. Desbalance en 25, camino derecha (30), izquierda (28): caso <b>RL</b>. Rotación derecha en 30 y luego izquierda en 25: 28 sube y queda con hijos 25 y 30.</p>
<p><b>Árbol final y altura, 3 puntos.</b></p>
<svg viewBox="0 0 360 180" role="img" aria-label="Árbol AVL final: raíz 12; a la izquierda 10 con hijos 5 y 11; a la derecha 20 con hijos 15 y 28, y 28 con hijos 25 y 30">
<path d="M129.0 31.5 L79.0 60.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M56.2 79.4 L37.8 100.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M75.8 79.4 L94.2 100.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M155.0 31.5 L205.0 60.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M208.2 79.4 L189.8 100.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M231.0 75.5 L281.0 104.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M284.2 123.4 L265.8 144.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M303.8 123.4 L322.2 144.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="142" cy="24" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="142" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">12</text>
<circle cx="66" cy="68" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="66" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="28" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="28" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="104" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="104" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">11</text>
<circle cx="218" cy="68" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="218" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<circle cx="180" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">15</text>
<circle cx="294" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="294" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">28</text>
<circle cx="256" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="256" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">25</text>
<circle cx="332" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">30</text>
</svg>
<p>Altura 3. Inorder: 5 10 11 12 15 20 25 28 30. (2 puntos por el árbol, 1 por la altura. Si una rotación temprana está mal pero las siguientes son coherentes con tu árbol, esas cuentan.)</p>`],
[R`Using the <code>Node</code> struct from the lecture (fields <code>key</code>, <code>left</code>, <code>right</code>), write a C++ function <code>Node* floorNode(Node* root, int x)</code> that returns the node with the largest key that is less than or equal to <code>x</code>, or <code>nullptr</code> if there is none. It must run in \(O(h)\) time and \(O(1)\) extra space. (a) Write the function. (b) Justify the running time. (c) Trace it for <code>x = 45</code> on the BST built by inserting 50, 30, 70, 20, 40, 60, 80, 35.`,10,
R`<p><b>(a) 6 puntos.</b></p>
${code(R`Node* floorNode(Node* t, int x) {
    Node* best = nullptr;
    while (t != nullptr) {
        if (t->key == x) return t;
        if (t->key < x) { best = t; t = t->right; }   // sirve; busca uno más grande
        else t = t->left;                             // se pasó: baja a los menores
    }
    return best;
}`)}
<p>Reparto: 2 puntos por bajar por el lado correcto en cada comparación, 2 por recordar el mejor candidato al ir a la derecha, 1 por el caso de igualdad, 1 por devolver <code>nullptr</code> cuando no hay candidato. Una versión recursiva correcta pierde 1 punto por usar \(O(h)\) de pila.</p>
<p><b>(b) 2 puntos.</b> Cada vuelta del <code>while</code> baja un nivel y hace trabajo constante. El camino más largo tiene \(h+1\) nodos: \(O(h)\). Solo usa dos punteros: \(O(1)\) de espacio.</p>
<p><b>(c) 2 puntos.</b> En 50: es mayor que 45, baja a la izquierda. En 30: es menor que 45, <code>best</code> = 30 y baja a la derecha. En 40: es menor que 45, <code>best</code> = 40 y baja a la derecha, que es <code>nullptr</code>. Devuelve el nodo 40.</p>`],
[R`Let \(N(h)\) be the minimum number of nodes of an AVL tree of height \(h\) (a single node has height 0). (a) Explain why \(N(h)=N(h-1)+N(h-2)+1\). (b) Compute \(N(h)\) for \(h=0,\dots,6\). (c) Prove that \(N(h)\gt2^{h/2}\) for \(h\ge1\), and conclude that an AVL tree with \(n\) nodes has height less than \(2\log_2 n\). (d) What does (c) guarantee for a search in an AVL tree with 1,000,000 keys, compared with a plain BST?`,10,
R`<p><b>(a) 3 puntos.</b> Un AVL de altura \(h\) tiene una raíz (el +1) y al menos un subárbol de altura \(h-1\) (1 punto). El otro puede tener altura \(h-1\) o \(h-2\) por la regla AVL; con menos nodos, \(h-2\) (1 punto). Cada subárbol es un AVL y para minimizar el total debe ser mínimo para su altura (1 punto).</p>
<p><b>(b) 2 puntos.</b> \(N(0)=1\), \(N(1)=2\), y luego 4, 7, 12, 20, 33.</p>
<p><b>(c) 3 puntos.</b> Como \(N(h-1)\gt N(h-2)\), la recurrencia da \(N(h)\gt2N(h-2)\) (1 punto). Aplicándolo varias veces, cada dos niveles de altura el mínimo de nodos se duplica: para \(h\) par, \(N(h)\gt2^{h/2}N(0)=2^{h/2}\); para \(h\) impar, \(N(h)\gt2^{(h-1)/2}N(1)=2^{(h+1)/2}\gt2^{h/2}\) (1 punto). Un AVL de altura \(h\) con \(n\) nodos cumple \(n\ge N(h)\gt2^{h/2}\); tomando logaritmos, \(h\lt2\log_2 n\) (1 punto).</p>
<p><b>(d) 2 puntos.</b> \(2\log_2 10^6\approx39.9\): la altura es menor que 40, así que una búsqueda visita como mucho 40 nodos. (La cota fina, usando la tabla de \(N(h)\) completa, es altura 27.) Un BST común con las mismas claves insertadas en orden tiene altura 999,999.</p>`]],
cards:[
[R`Propiedad de un BST`,R`En cada nodo, <b>todo</b> el subárbol izquierdo es menor y <b>todo</b> el derecho es mayor. No basta comparar con los hijos.`],
[R`Costo de buscar, insertar y borrar en un BST`,R`\(O(h)\), con \(h\) la altura. \(h\) va de \(\lfloor\log_2 n\rfloor\) a \(n-1\).`],
[R`Preorder, inorder, postorder`,R`Nodo-izq-der; izq-nodo-der (sale ordenado); izq-der-nodo (la raíz al final; se usa para liberar memoria).`],
[R`Sucesor inorder de un nodo con subárbol derecho`,R`El mínimo de ese subárbol: un paso a la derecha y después todo a la izquierda.`],
[R`Borrar un nodo con dos hijos`,R`Copia la clave del sucesor en el nodo y borra el sucesor de su lugar original (que tiene a lo más un hijo).`],
[R`Factor de balance en un AVL`,R`altura(izquierdo) − altura(derecho). Debe ser −1, 0 o +1 en todos los nodos. Árbol vacío: altura −1.`],
[R`Los cuatro casos de rotación`,R`LL: derecha en \(z\). RR: izquierda en \(z\). LR: izquierda en el hijo y derecha en \(z\). RL: derecha en el hijo e izquierda en \(z\). El caso lo dan los dos primeros pasos del camino desde \(z\) al nodo insertado.`],
[R`Dónde se rota tras insertar en un AVL`,R`En el primer ancestro con factor ±2, subiendo desde el nodo nuevo. Un solo arreglo alcanza. Al borrar pueden hacer falta varios.`],
[R`Mínimo de nodos de un AVL de altura \(h\)`,R`\(N(h)=N(h-1)+N(h-2)+1\): 1, 2, 4, 7, 12, 20, 33. Por eso \(h=O(\log n)\).`],
[R`<code>std::map</code> contra <code>std::unordered_map</code>`,R`<code>map</code>: árbol balanceado, \(O(\log n)\), claves en orden. <code>unordered_map</code>: tabla hash, \(O(1)\) promedio, sin orden.`]],
q:[
[R`In a BST, the in-order successor of a node that has a right subtree is`,[R`the leftmost node of its right subtree`,R`its right child`,R`the rightmost node of its left subtree`,R`its parent`],R`Un paso a la derecha y después todo a la izquierda: el mínimo de las claves mayores. El hijo derecho solo es el sucesor cuando no tiene hijo izquierdo. El máximo del subárbol izquierdo es el predecesor.`],
[R`A destructor must delete both subtrees of a node before deleting the node itself. That order is a`,[R`postorder traversal`,R`preorder traversal`,R`inorder traversal`,R`level-order traversal`],R`Izquierda, derecha, nodo. En los otros tres el nodo se procesa antes de terminar con sus dos subárboles; si lo borras ahí, pierdes los punteros hacia lo que falta.`],
[R`What is the minimum possible height of a BST with 1000 nodes? (A single node has height 0.)`,[R`9`,R`10`,R`999`,R`500`],R`Un árbol de altura \(h\) tiene a lo más \(2^{h+1}-1\) nodos. Con \(h=8\) caben 511; con \(h=9\), 1023. Es \(\lfloor\log_2 1000\rfloor=9\). 999 es la altura máxima.`],
[R`A BST is built by inserting 50, 30, 70, 20, 40, 60, 80, 65. Then 50 is deleted using the in-order successor. Which key is at the root?`,[R`60`,R`70`,R`65`,R`40`],R`El sucesor de 50 es el mínimo del subárbol derecho: desde 70, todo a la izquierda, 60. Su hijo 65 sube a ser hijo izquierdo de 70. 40 sería la respuesta usando el predecesor.`],
[R`Inserting 30, 10, 20 into an empty AVL tree unbalances node 30. Which fix is correct?`,[R`left rotation at 10, then right rotation at 30`,R`a single right rotation at 30`,R`right rotation at 10, then left rotation at 30`,R`a single left rotation at 10`],R`Camino desde 30: izquierda (10), derecha (20). Caso LR: primero se endereza el zigzag rotando a la izquierda en el hijo, luego rotación derecha en 30. Queda 20 de raíz.`],
[R`The preorder traversal of a BST is 8 3 1 6 4 7 10 14 13. What is its postorder traversal?`,[R`1 4 7 6 3 13 14 10 8`,R`1 3 4 6 7 8 10 13 14`,R`8 3 10 1 6 14 4 7 13`,R`1 3 4 7 6 13 14 10 8`],R`Reconstruye: 8 con hijos 3 y 10; 3 con hijos 1 y 6; 6 con hijos 4 y 7; 10 con hijo derecho 14; 14 con hijo izquierdo 13. 1 3 4 6 7 8 10 13 14 es el inorder y 8 3 10 1 6 14 4 7 13 es el recorrido por niveles.`],
[R`How many structurally different BSTs can store the keys 1, 2, 3?`,[R`5`,R`6`,R`3`,R`8`],R`Raíz 1: dos formas (2 y 3 a la derecha, en cadena o en zigzag). Raíz 2: una. Raíz 3: dos. Total 5. Hay \(3!=6\) órdenes de inserción, pero 2, 1, 3 y 2, 3, 1 dan el mismo árbol.`],
[R`What is the minimum number of nodes of an AVL tree of height 4? (A single node has height 0.)`,[R`12`,R`5`,R`16`,R`31`],R`\(N(h)=N(h-1)+N(h-2)+1\): 1, 2, 4, 7, 12. Cinco nodos alcanzan para un BST en cadena, que no es AVL; 31 es el máximo de nodos con altura 4.`],
[R`Insert 1, 2, 3, 4, 5, 6, 7, in that order, into an empty AVL tree. The final tree has`,[R`root 4 and height 2`,R`root 1 and height 6`,R`root 2 and height 3`,R`root 4 and height 3`],R`Cada inserción que desbalancea es un caso RR y se arregla con una rotación izquierda (al insertar 3, 5, 6 y 7). Termina como el árbol perfecto: 4 arriba, 2 y 6, y hojas 1, 3, 5, 7.`],
[R`After one insertion into an AVL tree with \(n\) nodes, how many rebalancing fixes (each a single or a double rotation) can be needed?`,[R`at most 1`,R`up to 2`,R`up to \(\Theta(\log n)\)`,R`up to \(\Theta(n)\)`],R`El arreglo en el primer nodo desbalanceado devuelve a ese subárbol la altura que tenía antes de insertar, así que los ancestros de más arriba vuelven a estar bien. \(\Theta(\log n)\) arreglos pueden hacer falta al <i>borrar</i>.`],
[R`Which insertion order produces a BST of height 2 with the keys 1 to 7?`,[R`4, 2, 6, 1, 3, 5, 7`,R`1, 2, 3, 4, 5, 6, 7`,R`4, 1, 2, 3, 5, 6, 7`,R`2, 1, 4, 3, 6, 5, 7`],R`Para altura 2 con 7 nodos el árbol debe ser perfecto: raíz 4 (la mediana), luego 2 y 6 antes que sus hijos. Insertar del 1 al 7 en orden da una cadena de altura 6; empezar con 4, 1, 2, 3 o con 2, 1, 4 da altura 3.`],
[R`In a BST with \(n\) nodes and height \(h\), how do you find the smallest key?`,[R`follow left children from the root: \(O(h)\)`,R`read the root: \(O(1)\)`,R`follow left children from the root: always \(O(\log n)\)`,R`it requires a full inorder traversal: \(\Theta(n)\)`],R`El mínimo es el nodo más a la izquierda. Cuesta la altura, que solo es \(O(\log n)\) si el árbol está balanceado. Leer la raíz da el mínimo en un heap, no en un BST.`]]
};
PLUS.g2={
d:R`<h3>Dos reglas y nada más</h3>
<p>Un heap binario (binary heap) es un árbol binario con dos propiedades:</p>
<ul><li><b>Forma:</b> es un árbol <b>completo</b>. Todos los niveles están llenos salvo quizá el último, que se llena de izquierda a derecha sin huecos.</li>
<li><b>Orden:</b> en un min-heap cada padre es menor o igual que sus hijos. En un max-heap, mayor o igual.</li></ul>
<p>De la segunda regla sale que el mínimo está en la raíz. No sale nada más: entre hermanos no hay orden, y un valor del nivel 3 puede ser menor que uno del nivel 1 si están en ramas distintas. Un heap <b>no</b> es un arreglo ordenado ni un BST. Sabe menos, y por eso mantenerlo cuesta menos.</p>
<svg viewBox="0 0 360 206" role="img" aria-label="Min-heap de 7 elementos dibujado como árbol y como arreglo. Raíz 2 en el índice 0; sus hijos 5 y 3 en los índices 1 y 2; debajo 9 y 6, hijos de 5, y 8 y 4, hijos de 3, en los índices 3 a 6. El arreglo es 2, 5, 3, 9, 6, 8, 4">
<path d="M167.0 33.5 L113.0 64.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M193.0 33.5 L247.0 64.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M90.2 83.3 L69.8 106.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M109.8 83.3 L130.2 106.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M250.2 83.3 L229.8 106.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M269.8 83.3 L290.2 106.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="180" cy="26" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="31" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="100" cy="72" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="260" cy="72" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="260" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="60" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="60" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="140" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="140" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="220" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="220" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="300" cy="118" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="300" y="123" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<text x="204" y="16" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">0</text>
<text x="76" y="62" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">1</text>
<text x="284" y="62" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">2</text>
<text x="36" y="108" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">3</text>
<text x="164" y="108" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">4</text>
<text x="196" y="108" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">5</text>
<text x="324" y="108" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">6</text>
<rect x="54" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="72" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="72" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">0</text>
<rect x="90" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="108" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<text x="108" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">1</text>
<rect x="126" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="144" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<text x="144" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">2</text>
<rect x="162" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="180" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<text x="180" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">3</text>
<rect x="198" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="216" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<text x="216" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">4</text>
<rect x="234" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="252" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<text x="252" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">5</text>
<rect x="270" y="150" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="288" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<text x="288" y="195" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">6</text>
<text x="30" y="170" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">a =</text>
</svg>
<h3>El arreglo es el árbol</h3>
<p>Como la forma no tiene huecos, puedes escribir los nodos nivel por nivel en un arreglo y no hacen falta punteros. Con índices desde 0, el nodo \(i\) tiene hijos en \(2i+1\) y \(2i+2\), y su padre está en \(\lfloor(i-1)/2\rfloor\). De ahí salen tres datos que los exámenes preguntan: la altura es \(\lfloor\log_2 n\rfloor\), las hojas ocupan los índices desde \(\lfloor n/2\rfloor\) hasta \(n-1\) (más o menos la mitad de los nodos), y el último nodo con hijos es el \(\lfloor n/2\rfloor-1\).</p>
<h3>Insertar: el nuevo sube</h3>
<p>Para no romper la forma, el elemento nuevo entra en la primera casilla libre, al final del arreglo. Si es menor que su padre, se intercambian, y se repite hasta que el padre sea menor o hasta llegar a la raíz. Eso es <i>sift up</i>. Al insertar 1 en el heap del dibujo:</p>
<svg viewBox="0 0 360 178" role="img" aria-label="El heap después de insertar 1: entró en el índice 7, al final, y subió cambiando con 9, con 5 y con 2 hasta la raíz. Queda 1 en la raíz, 2 y 3 debajo, luego 5, 6, 8, 4, y 9 en el último nivel">
<path d="M166.9 31.2 L113.1 60.8" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M193.1 31.2 L246.9 60.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M89.9 79.1 L70.1 100.9" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M110.1 79.1 L129.9 100.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M249.9 79.1 L230.1 100.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M270.1 79.1 L289.9 100.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M53.8 125.7 L46.2 142.3" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<circle cx="180" cy="24" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="180" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="100" cy="68" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="100" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="260" cy="68" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="260" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="60" cy="112" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="60" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="140" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="140" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="220" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="220" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="300" cy="112" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="300" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="40" cy="156" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="40" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<text x="250" y="150" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">el 1 subió 3 niveles</text>
</svg>
<p>Solo se compara con su padre, nunca con el hermano: si el padre baja, sigue siendo menor que el otro hijo, que ya era su hijo. Como mucho hay un intercambio por nivel: \(O(\log n)\).</p>
<h3>Sacar el mínimo: el último baja</h3>
<p>El mínimo es la raíz, pero la casilla que puede desaparecer sin romper la forma es la última. Entonces: guarda la raíz, pon el último elemento en su lugar, achica el arreglo y deja que ese elemento baje (<i>sift down</i>), intercambiándolo con el <b>menor</b> de sus hijos mientras sea mayor que él.</p>
<svg viewBox="0 0 360 160" role="img" aria-label="Sacar el mínimo en dos pasos. Primero el último elemento, 4, pasa a la raíz en lugar del 2 que se sacó. Después baja: se cambia con el menor de sus hijos, 3, y se detiene porque su único hijo ahora es 8">
<path d="M78.3 50.1 L55.7 73.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M97.7 50.1 L120.3 73.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M40.0 96.6 L31.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M52.0 96.6 L61.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M124.0 96.6 L115.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="88" cy="40" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="88" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="46" cy="84" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="46" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="130" cy="84" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="25" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="25" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="67" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="67" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="109" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="109" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<path d="M262.3 50.1 L239.7 73.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M281.7 50.1 L304.3 73.9" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M224.0 96.6 L215.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M236.0 96.6 L245.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M308.0 96.6 L299.0 115.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="272" cy="40" r="14" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="272" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="230" cy="84" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="230" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="314" cy="84" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="314" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="209" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="209" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="251" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="251" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="293" cy="128" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="293" y="133" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<text x="88" y="16" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1. el último (4) sube a la raíz</text>
<text x="272" y="16" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2. baja por el hijo menor</text>
<path d="M180.0 30.0 L180.0 150.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 5"/>
</svg>
<p>Tiene que ser el hijo menor: el que sube queda como padre del otro hijo, y debe ser menor o igual que él.</p>
${code(R`void siftDown(vector<int>& a, int i, int n) {
    while (2 * i + 1 < n) {                       // mientras tenga hijo izquierdo
        int c = 2 * i + 1;
        if (c + 1 < n && a[c + 1] < a[c]) c++;    // c = el menor de los hijos
        if (a[i] <= a[c]) break;                  // ya está en su lugar
        swap(a[i], a[c]);
        i = c;
    }
}

int removeMin(vector<int>& a) {
    int m = a[0];
    a[0] = a.back();                              // el último sube a la raíz
    a.pop_back();
    siftDown(a, 0, a.size());
    return m;
}`)}
<h3>Construir de golpe en O(n)</h3>
<p>Insertar \(n\) elementos uno por uno cuesta \(O(n\log n)\) en el peor caso. Hay algo mejor (<i>buildHeap</i> o <i>heapify</i>): toma el arreglo tal como viene y aplica <code>siftDown</code> a cada nodo con hijos, <b>desde el último hacia la raíz</b>.</p>
${code(R`void buildHeap(vector<int>& a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--)          // del último padre hacia la raíz
        siftDown(a, i, n);
}`)}
<p>El orden importa: <code>siftDown(i)</code> supone que los dos subárboles de \(i\) ya son heaps, y yendo de atrás hacia adelante eso siempre se cumple (las hojas son heaps de un elemento).</p>
<p>Por qué es lineal: un nodo baja como mucho su altura, y casi todos los nodos están cerca del fondo. La mitad son hojas y no se mueven; un cuarto baja a lo más 1 nivel; un octavo, 2; y así.</p>
\[\frac n4\cdot1+\frac n8\cdot2+\frac n{16}\cdot3+\dots\lt n\]
<p>Al insertar uno por uno pasa lo contrario: la mitad de los elementos entra al fondo de un árbol ya alto y puede subir \(\log n\) niveles.</p>
<h3>Heapsort</h3>
<p>Construye un <b>max</b>-heap. Intercambia la raíz (el máximo) con la última casilla, da por terminada esa casilla, y aplica <code>siftDown</code> a la raíz sobre el resto. Repite. Cuesta \(O(n\log n)\) en el peor caso, no usa memoria extra y no es estable (puede invertir el orden de dos claves iguales).</p>
<h3>Cola de prioridad: cuándo elegir un heap</h3>
<p>Una cola de prioridad (priority queue) es el tipo abstracto: insertar y sacar el de mayor prioridad. El heap es la forma habitual de implementarla.</p>
<table><thead><tr><th>Estructura</th><th>insertar</th><th>ver mínimo</th><th>sacar mínimo</th></tr></thead><tbody>
<tr><td>arreglo sin ordenar</td><td>\(O(1)\)</td><td>\(O(n)\)</td><td>\(O(n)\)</td></tr>
<tr><td>arreglo ordenado</td><td>\(O(n)\)</td><td>\(O(1)\)</td><td>\(O(1)\)</td></tr>
<tr><td>heap</td><td>\(O(\log n)\)</td><td>\(O(1)\)</td><td>\(O(\log n)\)</td></tr>
<tr><td>AVL</td><td>\(O(\log n)\)</td><td>\(O(\log n)\)</td><td>\(O(\log n)\)</td></tr></tbody></table>
<p>El heap gana cuando se mezclan inserciones y extracciones: simular eventos por hora de llegada, elegir el siguiente vértice en Dijkstra, quedarte con los \(k\) mejores de un flujo de datos, mezclar \(k\) listas ordenadas. Lo que no hace: buscar una clave cualquiera cuesta \(\Theta(n)\) y no puede listar en orden sin vaciarse.</p>
<p>En C++, <code>priority_queue&lt;int&gt;</code> es un <b>max</b>-heap; para mínimos se declara <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code>. En Python, <code>heapq</code> es min-heap. Confundir cuál es cuál es un error clásico.</p>`,
ex:[
[R`Insertar con sift up`,
R`Insert 1 into the min-heap <code>[2, 5, 3, 9, 6, 8]</code>. Show the array after each swap.`,
R`<p><b>Entra al final.</b> El arreglo pasa a tener 7 elementos y el 1 queda en el índice 6: <code>[2, 5, 3, 9, 6, 8, 1]</code>.</p>
<p><b>Primer intercambio.</b> Padre del índice 6: \(\lfloor(6-1)/2\rfloor=2\), que guarda 3. Como \(1\lt3\), se intercambian: <code>[2, 5, 1, 9, 6, 8, 3]</code>.</p>
<p><b>Segundo intercambio.</b> Ahora el 1 está en el índice 2. Su padre es el índice 0, que guarda 2. Como \(1\lt2\), se intercambian: <code>[1, 5, 2, 9, 6, 8, 3]</code>.</p>
<p><b>Fin.</b> Llegó a la raíz. Resultado: <code>[1, 5, 2, 9, 6, 8, 3]</code>.</p>
<p><b>Comprobación.</b> Recorre los padres: 1 con hijos 5 y 2; 5 con hijos 9 y 6; 2 con hijos 8 y 3. Todos cumplen. Fíjate que el 5 no se movió: sift up solo toca el camino entre la casilla nueva y la raíz.</p>`],
[R`Dos removeMin seguidos`,
R`Starting from the min-heap <code>[1, 5, 2, 9, 6, 8, 3]</code>, call <code>removeMin</code> twice. Give the value returned and the array after each call.`,
R`<p><b>Primera llamada.</b> Devuelve 1. El último (3) pasa a la raíz y el arreglo se achica: <code>[3, 5, 2, 9, 6, 8]</code>. Hijos de la raíz: 5 y 2; el menor es 2 y \(3\gt2\), así que se intercambian: <code>[2, 5, 3, 9, 6, 8]</code>. El 3 está ahora en el índice 2, cuyo único hijo es el índice 5 (un 8). Como \(3\lt8\), se detiene.</p>
<p><b>Segunda llamada.</b> Devuelve 2. El último (8) pasa a la raíz: <code>[8, 5, 3, 9, 6]</code>. Hijos: 5 y 3; el menor es 3: <code>[3, 5, 8, 9, 6]</code>. El 8 queda en el índice 2, cuyos hijos estarían en los índices 5 y 6, que ya no existen. Se detiene.</p>
<p><b>Resultado.</b> Salieron 1 y 2, y queda <code>[3, 5, 8, 9, 6]</code>.</p>
<p>Dos detalles que quitan puntos: comparar con el hijo izquierdo sin mirar el derecho (hay que elegir el menor), y olvidar comprobar que el índice del hijo sea menor que el tamaño actual.</p>`],
[R`buildHeap de abajo hacia arriba`,
R`Run the bottom-up <code>buildHeap</code> algorithm (min-heap) on <code>[9, 4, 7, 1, 8, 2, 6, 3, 5]</code>. Show the array after each <code>siftDown</code> and count the swaps.`,
R`<p>Hay \(n=9\) elementos. El último nodo con hijos es el \(\lfloor9/2\rfloor-1=3\). Se procesan los índices 3, 2, 1, 0.</p>
<svg viewBox="0 0 360 184" role="img" aria-label="El arreglo 9, 4, 7, 1, 8, 2, 6, 3, 5 dibujado como árbol completo. Los nodos con hijos se procesan del último al primero: primero el 1 del índice 3, después el 7 del índice 2, después el 4 del índice 1 y al final la raíz 9">
<path d="M167.6 30.6 L109.4 61.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.4 30.6 L250.6 61.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M87.4 78.2 L65.1 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M106.6 78.2 L128.9 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M253.4 78.2 L231.1 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M272.6 78.2 L294.9 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M49.5 124.7 L40.7 143.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M61.5 124.7 L70.3 143.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="180" cy="24" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="180" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="97" cy="68" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="97" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="263" cy="68" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="263" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<circle cx="55.5" cy="112" r="14" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="55.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="138.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="138.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="221.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="221.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="304.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="304.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="34.75" cy="156" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34.75" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="76.25" cy="156" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="76.25" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<text x="81.5" y="104" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">1º</text>
<text x="289" y="60" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2º</text>
<text x="71" y="60" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">3º</text>
<text x="206" y="16" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">4º</text>
<text x="240" y="170" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">orden de los siftDown</text>
</svg>
<ul><li><b>i = 3</b> (valor 1, hijos 3 y 5): ya es menor que los dos. Sin cambios.</li>
<li><b>i = 2</b> (valor 7, hijos 2 y 6): el menor es 2. Intercambio. <code>[9, 4, 2, 1, 8, 7, 6, 3, 5]</code>.</li>
<li><b>i = 1</b> (valor 4, hijos 1 y 8): intercambio con 1. El 4 cae al índice 3, donde sus hijos son 3 y 5: intercambio con 3. <code>[9, 1, 2, 3, 8, 7, 6, 4, 5]</code>.</li>
<li><b>i = 0</b> (valor 9, hijos 1 y 2): intercambio con 1. En el índice 1 sus hijos son 3 y 8: intercambio con 3. En el índice 3 sus hijos son 4 y 5: intercambio con 4. <code>[1, 3, 2, 4, 8, 7, 6, 9, 5]</code>.</li></ul>
<p><b>Total: 6 intercambios.</b> Resultado: <code>[1, 3, 2, 4, 8, 7, 6, 9, 5]</code>.</p>
<p>Un mismo conjunto de claves admite muchos heaps válidos, y cada algoritmo llega a uno distinto. Si el enunciado dice "bottom-up" o "heapify", insertar uno por uno puede darte otro arreglo, que sería un heap pero no la respuesta pedida.</p>`],
[R`Heapsort paso a paso`,
R`Sort <code>[5, 3, 8, 1, 9, 2]</code> in increasing order with heapsort. Show the max-heap after the build phase and the array after each extraction.`,
R`<p><b>Fase 1: construir un max-heap</b> (ahora cada padre es <i>mayor</i> que sus hijos y se baja por el hijo mayor). Índices 2, 1, 0:</p>
<ul><li>i = 2 (valor 8, único hijo 2): bien.</li>
<li>i = 1 (valor 3, hijos 1 y 9): intercambio con 9. <code>[5, 9, 8, 1, 3, 2]</code>.</li>
<li>i = 0 (valor 5, hijos 9 y 8): intercambio con 9; en el índice 1 sus hijos son 1 y 3, menores. <code>[9, 5, 8, 1, 3, 2]</code>.</li></ul>
<p><b>Fase 2: extraer.</b> En cada paso la raíz se intercambia con la última casilla del heap, el heap pierde esa casilla, y la raíz nueva baja. La barra separa el heap de la parte ya ordenada:</p>
<table><thead><tr><th>Paso</th><th>Arreglo</th></tr></thead><tbody>
<tr><td>1</td><td><code>8 5 2 1 3 | 9</code></td></tr>
<tr><td>2</td><td><code>5 3 2 1 | 8 9</code></td></tr>
<tr><td>3</td><td><code>3 1 2 | 5 8 9</code></td></tr>
<tr><td>4</td><td><code>2 1 | 3 5 8 9</code></td></tr>
<tr><td>5</td><td><code>1 | 2 3 5 8 9</code></td></tr></tbody></table>
<p>Detalle del paso 1: se intercambian 9 y 2, queda <code>2 5 8 1 3 | 9</code>; el 2 baja cambiando con su hijo mayor, 8, y queda <code>8 5 2 1 3 | 9</code>.</p>
<p><b>Por qué max-heap para ordenar de menor a mayor:</b> el máximo sale primero y su lugar final es el <i>último</i> índice, justo la casilla que el heap libera. Así todo ocurre dentro del mismo arreglo.</p>`],
[R`¿Dónde puede estar cada clave?`,
R`A min-heap stores 15 distinct keys in a 0-based array. At which indices can each of these be? (a) the second smallest key, (b) the third smallest key, (c) the largest key.`,
R`<p>Con 15 claves el árbol es perfecto: índice 0 en el nivel 0, índices 1 y 2 en el nivel 1, 3 a 6 en el nivel 2, 7 a 14 en el nivel 3 (hojas).</p>
<svg viewBox="0 0 360 204" role="img" aria-label="Árbol completo de 15 nodos con sus índices. La raíz, índice 0, guarda el mínimo. El segundo menor solo puede estar en los índices 1 o 2. El tercero menor, en los índices 1 a 6. El máximo, en alguna hoja: índices 7 a 14">
<path d="M170.1 26.8 L102.9 59.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.9 26.8 L257.1 59.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M85.1 71.6 L57.4 98.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M100.9 71.6 L128.6 98.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M259.1 71.6 L231.4 98.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M274.9 71.6 L302.6 98.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M44.4 115.8 L32.8 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M54.6 115.8 L66.2 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M131.4 115.8 L119.8 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M141.6 115.8 L153.2 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M218.4 115.8 L206.8 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M228.6 115.8 L240.2 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M305.4 115.8 L293.8 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M315.6 115.8 L327.2 138.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="180" cy="22" r="11" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="180" y="27" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">0</text>
<circle cx="93" cy="64" r="11" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="93" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="267" cy="64" r="11" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="267" y="69" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="49.5" cy="106" r="11" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="49.5" y="111" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="136.5" cy="106" r="11" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="136.5" y="111" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="223.5" cy="106" r="11" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="223.5" y="111" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="310.5" cy="106" r="11" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="310.5" y="111" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="27.75" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="27.75" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<circle cx="71.25" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="71.25" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="114.75" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="114.75" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="158.25" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="158.25" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="201.75" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="201.75" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">11</text>
<circle cx="245.25" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="245.25" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">12</text>
<circle cx="288.75" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="288.75" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">13</text>
<circle cx="332.25" cy="148" r="11" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332.25" y="153" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">14</text>
<text x="180" y="178" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">índices: 1 y 2 para el 2º menor; 1 a 6 para el 3º</text>
<text x="180" y="196" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">7 a 14 (hojas) para el máximo</text>
</svg>
<p><b>(a) Segundo menor: índices 1 o 2.</b> Su padre tiene que ser menor que él, y la única clave menor es el mínimo, que está en la raíz. Es hijo de la raíz.</p>
<p><b>(b) Tercero menor: índices 1 a 6.</b> Sus ancestros son todos menores que él, y solo hay dos claves menores, así que tiene como mucho dos ancestros: nivel 1 o nivel 2. Las dos opciones ocurren: puede ser el otro hijo de la raíz, o un hijo del segundo menor.</p>
<p><b>(c) Máximo: índices 7 a 14.</b> Si tuviera un hijo, ese hijo sería mayor que él, y no existe una clave mayor. Tiene que ser una hoja, y cualquiera de las ocho sirve.</p>
<p><b>Regla general.</b> La clave que ocupa el puesto \(k\) de menor a mayor está en profundidad \(k-1\) como máximo. Por eso encontrar el máximo en un min-heap obliga a revisar las \(\lceil n/2\rceil\) hojas: \(\Theta(n)\).</p>`]],
mist:[
[R`Tratar el arreglo de un heap como si estuviera ordenado ("el segundo elemento es el segundo menor", "el último es el máximo").`,
R`El orden del heap solo relaciona a cada padre con sus hijos. En <code>[1, 5, 2, 9, 6, 8, 3]</code> el segundo menor (2) está en el índice 2 y el máximo (9) en el índice 3. Lo único garantizado es <code>a[0]</code>. Para el segundo menor mira los índices 1 y 2; para el máximo, todas las hojas.`],
[R`En sift down, intercambiar con el hijo izquierdo sin comparar los dos hijos (o con el mayor, en un min-heap).`,
R`El hijo que sube pasa a ser padre de su hermano. Si subes el mayor, queda un padre mayor que su hijo y el heap se rompe. Elige siempre el <b>menor</b> de los hijos en un min-heap (el mayor en un max-heap) y comprueba antes que el hijo derecho exista: <code>c + 1 &lt; n</code>.`],
[R`Usar las fórmulas de índices del convenio equivocado.`,
R`Con índices desde 0: hijos \(2i+1\) y \(2i+2\), padre \(\lfloor(i-1)/2\rfloor\). Con índices desde 1 (muchos libros dejan la casilla 0 vacía): hijos \(2i\) y \(2i+1\), padre \(\lfloor i/2\rfloor\). Mezclarlos desplaza todo el árbol. Mira en el enunciado dónde está la raíz y escribe las fórmulas antes de empezar.`],
[R`Construir el heap aplicando <code>siftDown</code> desde el índice 0 hacia adelante.`,
R`<code>siftDown</code> en \(i\) solo funciona si los subárboles de \(i\) ya son heaps. Con <code>[5, 3, 8, 1, 2]</code>, yendo hacia adelante queda <code>[3, 1, 8, 5, 2]</code>, con un 1 debajo de un 3. El bucle va de \(\lfloor n/2\rfloor-1\) hacia 0, para que cada nodo se procese después que sus descendientes.`],
[R`Suponer que <code>priority_queue</code> de C++ entrega el mínimo, como <code>heapq</code> de Python.`,
R`<code>priority_queue&lt;int&gt;</code> es un max-heap: <code>top()</code> da el mayor. Para Dijkstra o cualquier "saca el menor" hay que declararla con <code>greater&lt;int&gt;</code>. En Python pasa al revés: <code>heapq</code> es min-heap y para máximos se guardan los valores con signo cambiado.`]],
fr:[
[R`Consider the array <code>[3, 8, 5, 12, 10, 7, 6, 15]</code>. (a) Draw it as a complete binary tree and verify that it is a min-heap. (b) Insert 4 and then insert 1. Give the array after each insertion. (c) On the result, call <code>removeMin</code> twice. Give the array after each call.`,10,
R`<p><b>(a) 2 puntos.</b></p>
<svg viewBox="0 0 360 176" role="img" aria-label="El arreglo 3, 8, 5, 12, 10, 7, 6, 15 como árbol: raíz 3; hijos 8 y 5; debajo 12 y 10, hijos de 8, y 7 y 6, hijos de 5; y 15 como hijo izquierdo de 12">
<path d="M167.6 30.6 L109.4 61.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.4 30.6 L250.6 61.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M87.4 78.2 L65.1 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M106.6 78.2 L128.9 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M253.4 78.2 L231.1 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M272.6 78.2 L294.9 101.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M49.5 124.7 L40.7 143.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="180" cy="24" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="97" cy="68" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="97" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="263" cy="68" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="263" y="73" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="55.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="55.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">12</text>
<circle cx="138.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="138.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<circle cx="221.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="221.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<circle cx="304.5" cy="112" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="304.5" y="117" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="34.75" cy="156" r="14" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34.75" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">15</text>
</svg>
<p>Cada padre es menor que sus hijos: 3 con 8 y 5; 8 con 12 y 10; 5 con 7 y 6; 12 con 15. (1 punto por el árbol, 1 por comprobar todos los padres.)</p>
<p><b>(b) 4 puntos, 2 por inserción.</b></p>
<ul><li>Insertar 4: entra en el índice 8 (padre: índice 3, un 12). Sube: cambia con 12, luego con 8 (índice 1); su padre ahora es 3, menor, y para. <code>[3, 4, 5, 8, 10, 7, 6, 15, 12]</code>.</li>
<li>Insertar 1: entra en el índice 9 (padre: índice 4, un 10). Sube: cambia con 10, con 4 y con 3. <code>[1, 3, 5, 8, 4, 7, 6, 15, 12, 10]</code>.</li></ul>
<p><b>(c) 4 puntos, 2 por extracción.</b></p>
<ul><li>Primer <code>removeMin</code> (sale 1): el 10 pasa a la raíz. Baja cambiando con 3 (el menor entre 3 y 5), luego con 4 (el menor entre 8 y 4), y queda en el índice 4, sin hijos. <code>[3, 4, 5, 8, 10, 7, 6, 15, 12]</code>.</li>
<li>Segundo <code>removeMin</code> (sale 3): el 12 pasa a la raíz. Baja cambiando con 4, luego con 8 (el menor entre 8 y 10), y en el índice 3 su único hijo es 15. <code>[4, 8, 5, 12, 10, 7, 6, 15]</code>.</li></ul>
<p>Por cada operación: 1 punto por el arreglo final y 1 por mostrar los intercambios.</p>`],
[R`(a) Run bottom-up <code>buildHeap</code> (min-heap) on <code>[12, 7, 9, 3, 10, 1, 5]</code>, showing the array after each <code>siftDown</code>. (b) For a heap with \(n=15\) elements, what is the maximum total number of swaps that <code>buildHeap</code> can perform? (c) Explain why <code>buildHeap</code> runs in \(O(n)\) for any \(n\), while inserting the \(n\) elements one at a time can take \(\Theta(n\log n)\).`,10,
R`<p><b>(a) 4 puntos.</b> \(n=7\): se procesan los índices 2, 1, 0.</p>
<ul><li>i = 2 (valor 9, hijos 1 y 5): intercambio con 1. <code>[12, 7, 1, 3, 10, 9, 5]</code>.</li>
<li>i = 1 (valor 7, hijos 3 y 10): intercambio con 3. <code>[12, 3, 1, 7, 10, 9, 5]</code>.</li>
<li>i = 0 (valor 12, hijos 3 y 1): intercambio con 1; en el índice 2 sus hijos son 9 y 5: intercambio con 5. <code>[1, 3, 5, 7, 10, 9, 12]</code>.</li></ul>
<p>(1 punto por el orden correcto de los índices, 1 por cada paso.)</p>
<p><b>(b) 3 puntos.</b> Un árbol de 15 nodos es perfecto: 8 hojas (bajan 0), 4 nodos de altura 1, 2 de altura 2 y la raíz, de altura 3. Cada nodo baja como mucho su altura:</p>
\[4\cdot1+2\cdot2+1\cdot3=11.\]
<p><b>(c) 3 puntos.</b> En general hay a lo más \(\lceil n/2^{h+1}\rceil\) nodos de altura \(h\), y cada uno baja a lo más \(h\) niveles. El total es del orden de \(n\left(\frac14+\frac28+\frac3{16}+\dots\right)\), y esa serie suma 1: \(O(n)\) (2 puntos). Insertando uno por uno, cada elemento puede subir toda la altura del árbol que ya existe; si llegan en orden decreciente, cada uno sube hasta la raíz y el total es \(\log1+\log2+\dots+\log n=\Theta(n\log n)\) (1 punto).</p>`],
[R`A min-heap of integers is stored in a <code>vector&lt;int&gt;</code> with the root at index 0. (a) Write <code>void insert(vector&lt;int&gt;&amp; a, int x)</code>. (b) Give its best-case and worst-case running time. (c) Why is the new element placed at the end of the array and not at the root? (d) Give an order in which to insert the keys 1 to \(n\) so that every insertion takes the worst-case time.`,10,
R`<p><b>(a) 5 puntos.</b></p>
${code(R`void insert(vector<int>& a, int x) {
    a.push_back(x);                               // al final: la forma no se rompe
    int i = a.size() - 1;
    while (i > 0 && a[i] < a[(i - 1) / 2]) {      // menor que su padre: sube
        swap(a[i], a[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}`)}
<p>Reparto: 1 punto por agregar al final, 2 por la condición del bucle (incluido <code>i &gt; 0</code>), 1 por la fórmula del padre, 1 por actualizar <code>i</code>.</p>
<p><b>(b) 2 puntos.</b> Mejor caso \(\Theta(1)\): el nuevo es mayor que su padre y no se mueve. Peor caso \(\Theta(\log n)\): es menor que todos y sube hasta la raíz. (El <code>push_back</code> es \(O(1)\) amortizado.)</p>
<p><b>(c) 1 punto.</b> Al final del arreglo el árbol sigue siendo completo y solo hay que reparar el orden. Ponerlo en la raíz obligaría a correr todos los elementos una casilla, \(\Theta(n)\), y rompería las relaciones padre-hijo.</p>
<p><b>(d) 2 puntos.</b> En orden decreciente: \(n,n-1,\dots,2,1\). Cada clave nueva es menor que todas las anteriores y sube hasta la raíz.</p>`],
[R`You are given \(k\) sorted arrays with \(N\) integers in total. (a) Describe an algorithm that merges them into one sorted array in \(O(N\log k)\) time using a heap. (b) Write it in C++ or clear pseudocode. (c) Justify the running time and the extra space of the heap. (d) Why is this better than concatenating the arrays and sorting?`,10,
R`<p><b>(a) 3 puntos.</b> El siguiente elemento de la salida es siempre el menor entre los "frentes" de las \(k\) listas. Guarda esos frentes en un min-heap. Repite: saca el mínimo, escríbelo en la salida y mete al heap el elemento que le sigue en su misma lista (si queda alguno). Para saber de qué lista vino, cada entrada del heap lleva el valor, el número de lista y la posición.</p>
<p><b>(b) 4 puntos.</b></p>
${code(R`vector<int> mergeK(const vector<vector<int>>& lists) {
    // (valor, lista, posición); greater<> convierte la cola en min-heap
    priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> pq;
    for (int i = 0; i < (int)lists.size(); i++)
        if (!lists[i].empty()) pq.push({lists[i][0], i, 0});
    vector<int> out;
    while (!pq.empty()) {
        auto [v, i, j] = pq.top();
        pq.pop();
        out.push_back(v);
        if (j + 1 < (int)lists[i].size()) pq.push({lists[i][j + 1], i, j + 1});
    }
    return out;
}`)}
<p>Con <code>{1, 4, 9}</code>, <code>{2, 3, 10}</code> y <code>{5, 6, 7}</code> devuelve <code>1 2 3 4 5 6 7 9 10</code>. Reparto: 1 punto por inicializar con el primero de cada lista, 2 por el ciclo sacar-escribir-reponer, 1 por no leer fuera de una lista agotada.</p>
<p><b>(c) 2 puntos.</b> El heap nunca tiene más de \(k\) entradas, una por lista: espacio \(O(k)\). Cada uno de los \(N\) elementos entra una vez y sale una vez, y cada operación cuesta \(O(\log k)\): total \(O(N\log k)\).</p>
<p><b>(d) 1 punto.</b> Concatenar y ordenar cuesta \(O(N\log N)\) e ignora que las listas ya vienen ordenadas. Con \(k\) mucho menor que \(N\) (por ejemplo 10 listas de un millón), \(\log k\) es unas 3 comparaciones por elemento contra unas 23.</p>`]],
cards:[
[R`Las dos propiedades de un min-heap`,R`Forma: árbol completo (niveles llenos, el último de izquierda a derecha). Orden: cada padre es menor o igual que sus hijos.`],
[R`Índices con la raíz en 0`,R`Hijos de \(i\): \(2i+1\) y \(2i+2\). Padre: \(\lfloor(i-1)/2\rfloor\). Con la raíz en 1: \(2i\), \(2i+1\) y \(\lfloor i/2\rfloor\).`],
[R`Insertar en un heap`,R`Agrega al final y sube (sift up): intercambia con el padre mientras sea menor. \(O(\log n)\).`],
[R`Sacar el mínimo`,R`Guarda la raíz, pon el último en la raíz, achica, y baja (sift down) cambiando con el <b>menor</b> de los hijos. \(O(\log n)\).`],
[R`buildHeap`,R`<code>siftDown</code> desde el índice \(\lfloor n/2\rfloor-1\) hasta 0. Cuesta \(O(n)\), porque casi todos los nodos están cerca del fondo.`],
[R`Altura y hojas de un heap de \(n\) elementos`,R`Altura \(\lfloor\log_2 n\rfloor\). Hojas: índices \(\lfloor n/2\rfloor\) a \(n-1\), o sea \(\lceil n/2\rceil\) hojas.`],
[R`Heapsort`,R`Max-heap, luego intercambia la raíz con la última casilla y baja la raíz, \(n-1\) veces. \(O(n\log n)\) en el peor caso, en el mismo arreglo, no estable.`],
[R`Lo que un heap no hace bien`,R`Buscar una clave cualquiera o el máximo de un min-heap: \(\Theta(n)\). Tampoco lista en orden sin vaciarse.`],
[R`<code>priority_queue&lt;int&gt;</code> en C++ y <code>heapq</code> en Python`,R`C++: max-heap por defecto (<code>greater&lt;int&gt;</code> para mínimos). Python: min-heap (guarda negativos para máximos).`],
[R`Señales de que un problema pide un heap`,R`"Saca el menor o el mayor muchas veces mientras llegan datos", "los \(k\) mejores", "mezcla \(k\) listas ordenadas", "el siguiente evento por tiempo".`]],
q:[
[R`A min-heap is stored in a 0-based array with 20 elements. What is the index of the last node that has at least one child?`,[R`9`,R`10`,R`8`,R`19`],R`\(\lfloor20/2\rfloor-1=9\). Su hijo izquierdo está en \(2\cdot9+1=19\), el último índice. El nodo 10 tendría su primer hijo en 21, que no existe.`],
[R`In a min-heap with distinct keys, the largest key is always`,[R`in some leaf`,R`at the last index of the array`,R`on the bottom level`,R`in the root's right subtree`],R`Si tuviera un hijo, el hijo sería mayor. Puede ser cualquier hoja, y cuando el último nivel está incompleto también hay hojas en el nivel anterior.`],
[R`What does this C++ fragment print?${code(R`priority_queue<int> pq;
pq.push(3); pq.push(8); pq.push(5);
cout << pq.top();`)}`,[R`8`,R`3`,R`5`,R`3 8 5`],R`<code>priority_queue</code> es un max-heap por defecto: <code>top()</code> es el mayor. Daría 3 si se declarara con <code>greater&lt;int&gt;</code>.`],
[R`Insert 2 into the min-heap <code>[3, 5, 4, 9, 6, 8]</code>. The resulting array is`,[R`<code>[2, 5, 3, 9, 6, 8, 4]</code>`,R`<code>[2, 3, 5, 4, 9, 6, 8]</code>`,R`<code>[3, 5, 2, 9, 6, 8, 4]</code>`,R`<code>[2, 3, 4, 5, 6, 8, 9]</code>`],R`Entra en el índice 6; su padre (índice 2) es 4: intercambio. Luego su padre (índice 0) es 3: intercambio. <code>[3, 5, 2, 9, 6, 8, 4]</code> se queda a medio camino. Poner el 2 adelante y correr todo el arreglo no es lo que hace un heap.`],
[R`Call <code>removeMin</code> on the min-heap <code>[1, 4, 2, 7, 5, 3, 6]</code>. The resulting array is`,[R`<code>[2, 4, 3, 7, 5, 6]</code>`,R`<code>[4, 2, 7, 5, 3, 6]</code>`,R`<code>[2, 4, 6, 7, 5, 3]</code>`,R`<code>[6, 4, 2, 7, 5, 3]</code>`],R`El 6 pasa a la raíz. Hijos 4 y 2: cambia con 2. En el índice 2 su hijo es 3: cambia con 3. <code>[2, 4, 6, 7, 5, 3]</code> se detiene un paso antes y deja un 6 sobre un 3.`],
[R`A binary heap has 100 elements. What is its height (number of edges from the root to the deepest leaf)?`,[R`6`,R`7`,R`50`,R`99`],R`\(\lfloor\log_2 100\rfloor=6\), porque \(2^6=64\le100\lt128\). Un árbol completo nunca degenera en cadena.`],
[R`Bottom-up <code>buildHeap</code> (min-heap) on <code>[5, 3, 8, 1, 2]</code> produces`,[R`<code>[1, 2, 8, 3, 5]</code>`,R`<code>[1, 2, 8, 5, 3]</code>`,R`<code>[1, 5, 8, 3, 2]</code>`,R`<code>[1, 2, 3, 5, 8]</code>`],R`i = 1: el 3 cambia con 1. i = 0: el 5 cambia con 1 y luego con 2 (el menor entre 3 y 2). <code>[1, 2, 8, 5, 3]</code> es lo que sale insertando uno por uno; <code>[1, 5, 8, 3, 2]</code> olvida seguir bajando el 5.`],
[R`Which statement about heapsort is true?`,[R`It sorts in place in \(O(n\log n)\) worst case but is not stable`,R`It is stable and runs in \(O(n\log n)\) in the worst case`,R`Its worst case is \(\Theta(n^2)\), like quicksort`,R`It needs \(\Theta(n)\) extra memory, like merge sort`],R`Trabaja dentro del mismo arreglo y su peor caso es \(n\log n\). Los intercambios a larga distancia pueden invertir dos claves iguales, así que no es estable.`],
[R`Checking whether a given key is stored in a min-heap of \(n\) elements takes, in the worst case,`,[R`\(\Theta(n)\)`,R`\(\Theta(\log n)\)`,R`\(\Theta(1)\)`,R`\(\Theta(n\log n)\)`],R`El orden del heap no dice en qué subárbol está una clave, así que no se puede descartar la mitad como en un BST. Hay que revisar el arreglo.`],
[R`A heap has 50 elements. How many of them are leaves?`,[R`25`,R`24`,R`32`,R`19`],R`Los nodos con hijos son los índices 0 a \(\lfloor50/2\rfloor-1=24\): 25 nodos. Los otros 25 son hojas. 19 son solo las del último nivel (\(50-31\)); también son hojas 6 nodos del nivel anterior.`],
[R`To find the \(k\) smallest of \(n\) unsorted numbers you call <code>buildHeap</code> once and then <code>removeMin</code> \(k\) times. The total cost is`,[R`\(O(n+k\log n)\)`,R`\(O(n\log n+k)\)`,R`\(O(k\log n)\)`,R`\(O(nk)\)`],R`Construir cuesta \(O(n)\) y cada extracción \(O(\log n)\). \(O(n\log n+k)\) cruza los dos costos; \(O(k\log n)\) olvida que hay que construir el heap.`],
[R`Why does bottom-up <code>buildHeap</code> process indices from \(\lfloor n/2\rfloor-1\) down to 0?`,[R`<code>siftDown(i)</code> needs both subtrees of \(i\) to be heaps already`,R`going from 0 upward would take \(\Theta(n^2)\) time`,R`the leaves have to be sifted down before the root`,R`the array has to be sorted from the back first`],R`Al ir hacia atrás, los descendientes de cada nodo ya están arreglados cuando le toca. Yendo hacia adelante el costo sería parecido, pero el resultado puede no ser un heap. Las hojas no se procesan nunca.`]]
};
PLUS.g3={
d:R`<h3>De la clave al índice</h3>
<p>Si las claves fueran los enteros de 0 a \(m-1\), bastaría un arreglo: la clave sería el índice y todo costaría \(O(1)\). Una tabla hash (hash table) extiende ese truco a cualquier clave con una <b>función hash</b>, que la convierte en un índice entre 0 y \(m-1\). Lo hace en dos pasos: de la clave a un entero (el código hash) y del entero al índice, normalmente con <code>% m</code>.</p>
<p>Una buena función hash es determinista (la misma clave da siempre el mismo índice), rápida, y reparte las claves de forma pareja. Para texto, sumar los códigos de las letras es mala idea: "abc", "cab" y "bca" suman lo mismo y chocan siempre. La versión estándar hace que la posición de cada letra cuente:</p>
${code(R`int hashString(const string& s, int m) {
    long long h = 0;
    for (char c : s) h = (h * 31 + c) % m;     // la posición de cada letra pesa
    return h;
}`)}
<p>Con \(m=101\), "abc" va a la casilla 0, "cab" a la 72 y "bca" a la 81.</p>
<h3>Las colisiones son inevitables</h3>
<p>Hay muchas más claves posibles que casillas, así que dos claves distintas pueden recibir el mismo índice: una <b>colisión</b>. Y llegan pronto: con 23 claves repartidas al azar en 365 casillas ya es más probable que haya alguna colisión que ninguna. Toda tabla hash necesita un plan para resolverlas, y hay dos familias.</p>
<h3>Encadenamiento</h3>
<p>En el encadenamiento (separate chaining) cada casilla guarda una lista con todas las claves que cayeron ahí. Insertar 20, 15, 8, 26, 12, 33 con \(h(k)=k\bmod7\):</p>
<svg viewBox="0 0 360 202" role="img" aria-label="Tabla hash con encadenamiento, 7 casillas y función k mod 7. La casilla 1 tiene la lista 15, 8; la casilla 5 tiene la lista 26, 12, 33; la casilla 6 tiene 20; las demás están vacías">
<rect x="40" y="10" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="28" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">0</text>
<path d="M46.0 31.0 L68.0 15.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="36" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="54" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">1</text>
<path d="M64.0 49.0 L104.0 49.0" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M96.0 53.4 L104.0 49.0 L96.0 44.6" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<rect x="104" y="39" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="124" y="54" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">15</text>
<path d="M144.0 49.0 L174.0 49.0" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M166.0 53.4 L174.0 49.0 L166.0 44.6" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<rect x="174" y="39" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="194" y="54" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<rect x="40" y="62" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="80" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">2</text>
<path d="M46.0 83.0 L68.0 67.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="88" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="106" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">3</text>
<path d="M46.0 109.0 L68.0 93.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="114" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="132" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">4</text>
<path d="M46.0 135.0 L68.0 119.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="140" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="158" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">5</text>
<path d="M64.0 153.0 L104.0 153.0" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M96.0 157.4 L104.0 153.0 L96.0 148.6" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<rect x="104" y="143" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="124" y="158" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">26</text>
<path d="M144.0 153.0 L174.0 153.0" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M166.0 157.4 L174.0 153.0 L166.0 148.6" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<rect x="174" y="143" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="194" y="158" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">12</text>
<path d="M214.0 153.0 L244.0 153.0" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M236.0 157.4 L244.0 153.0 L236.0 148.6" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<rect x="244" y="143" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="264" y="158" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">33</text>
<rect x="40" y="166" width="34" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="26" y="184" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">6</text>
<path d="M64.0 179.0 L104.0 179.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M96.0 183.4 L104.0 179.0 L96.0 174.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="104" y="169" width="40" height="20" rx="5" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="124" y="184" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<text x="300" y="60" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">h(k) = k mod 7</text>
<text x="300" y="84" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n = 6, m = 7</text>
<text x="300" y="108" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">α ≈ 0.86</text>
</svg>
<p>Buscar una clave es calcular su casilla y recorrer esa lista. El <b>factor de carga</b> (load factor) \(\alpha=n/m\) es el largo promedio de las listas, así que una búsqueda cuesta \(O(1+\alpha)\) en promedio. Aquí \(\alpha\) puede pasar de 1.</p>
<h3>Direccionamiento abierto</h3>
<p>En el direccionamiento abierto (open addressing) todo vive dentro del arreglo, una clave por casilla, y por eso \(\alpha\le1\). Si la casilla está ocupada se prueba otra, siguiendo una secuencia fija (\(i=0,1,2,\dots\) es el número de intento):</p>
<table><thead><tr><th>Método</th><th>Casilla en el intento \(i\)</th><th>Problema</th></tr></thead><tbody>
<tr><td>linear probing</td><td>\((h(k)+i)\bmod m\)</td><td>forma rachas largas</td></tr>
<tr><td>quadratic probing</td><td>\((h(k)+i^2)\bmod m\)</td><td>puede no visitar todas las casillas</td></tr>
<tr><td>double hashing</td><td>\((h(k)+i\cdot h_2(k))\bmod m\)</td><td>calcula dos funciones</td></tr></tbody></table>
<svg viewBox="0 0 360 158" role="img" aria-label="La misma tabla con linear probing: casilla 0 con 12, casilla 1 con 15, casilla 2 con 8, casilla 3 con 33, casilla 4 vacía, casilla 5 con 26 y casilla 6 con 20. Para insertar 33, cuya casilla es la 5, se prueban las casillas 5, 6, 0, 1 y 2, todas ocupadas, y entra en la 3">
<rect x="40" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="60" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">12</text>
<text x="60" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">0</text>
<rect x="80" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="100" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">15</text>
<text x="100" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">1</text>
<rect x="120" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="140" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<text x="140" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">2</text>
<rect x="160" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="180" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">33</text>
<text x="180" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">3</text>
<rect x="200" y="56" width="40" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="220" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">4</text>
<rect x="240" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="260" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">26</text>
<text x="260" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">5</text>
<rect x="280" y="56" width="40" height="32" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="300" y="77" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<text x="300" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">6</text>
<path d="M260.0 50 Q280.0 30 300.0 50" fill="none" stroke="#d09bff" stroke-width="1.5"/>
<path d="M300.0 50 Q334.0 14 220.0 16 L70.0 16 Q54.0 18 60.0 48" fill="none" stroke="#d09bff" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M60.0 50 Q80.0 30 100.0 50" fill="none" stroke="#d09bff" stroke-width="1.5"/>
<path d="M100.0 50 Q120.0 30 140.0 50" fill="none" stroke="#d09bff" stroke-width="1.5"/>
<path d="M140.0 50 Q160.0 30 180.0 50" fill="none" stroke="#d09bff" stroke-width="1.5"/>
<path d="M174.0 42 L180.0 51 L187.0 43" fill="none" stroke="#d09bff" stroke-width="1.5"/>
<text x="180" y="128" font-size="13" text-anchor="middle" fill="#d09bff" stroke="none">33 prueba 5, 6, 0, 1, 2 y entra en la 3</text>
<text x="180" y="148" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">una sola racha ocupa 6 de las 7 casillas</text>
</svg>
<p>El dibujo muestra el defecto del linear probing: las claves ocupadas se pegan en rachas (clustering), y una racha larga atrapa cada vez más claves, porque cualquiera que caiga dentro de ella termina al final. El costo se dispara cuando la tabla se llena. El análisis clásico (Knuth) da, para una búsqueda sin éxito, unas 2.5 casillas revisadas con \(\alpha=0.5\) y unas 50 con \(\alpha=0.9\).</p>
<p>Dos reglas que se olvidan. La búsqueda sigue la misma secuencia que la inserción y solo se detiene al encontrar la clave o una casilla <b>vacía</b>. Y por eso mismo no se puede borrar vaciando: la casilla se marca como "borrada" (una lápida, tombstone), que las búsquedas saltan y las inserciones pueden reutilizar.</p>
<svg viewBox="0 0 360 196" role="img" aria-label="Tres estados de una tabla de 7 casillas con linear probing. Al inicio las casillas 3, 4 y 5 guardan 10, 17 y 24. Si se borra 17 vaciando la casilla 4, la búsqueda de 24 se detiene en ese hueco. Si la casilla 4 se marca como borrada, la búsqueda sigue de largo y encuentra el 24 en la casilla 5">
<text x="8" y="28" font-size="13" text-anchor="start" fill="currentColor" stroke="none">inicio</text>
<rect x="96" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="132" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="168" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="204" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="222" y="28" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<rect x="240" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="258" y="28" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">17</text>
<rect x="276" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="28" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">24</text>
<rect x="312" y="8" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="8" y="72" font-size="13" text-anchor="start" fill="currentColor" stroke="none">vaciar</text>
<rect x="96" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="132" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="168" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="204" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="222" y="72" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<rect x="240" y="52" width="36" height="30" rx="4" fill="none" stroke="#d09bff" stroke-width="2"/>
<rect x="276" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="72" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">24</text>
<rect x="312" y="52" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="222" y="100" font-size="13" text-anchor="middle" fill="#d09bff" stroke="none">buscar 24: para en el hueco, falla</text>
<text x="8" y="136" font-size="13" text-anchor="start" fill="currentColor" stroke="none">marcar</text>
<rect x="96" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="132" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="168" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="204" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="222" y="136" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<rect x="240" y="116" width="36" height="30" rx="4" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="258" y="136" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">DEL</text>
<rect x="276" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="136" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">24</text>
<rect x="312" y="116" width="36" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="222" y="164" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">buscar 24: sigue de largo, lo halla</text>
<text x="114" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">0</text>
<text x="150" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">1</text>
<text x="186" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">2</text>
<text x="222" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">3</text>
<text x="258" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">4</text>
<text x="294" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">5</text>
<text x="330" y="186" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">6</text>
</svg>
<h3>Factor de carga y rehash</h3>
<p>Para que el costo siga siendo constante, la tabla crece cuando \(\alpha\) pasa un umbral (cerca de 1 con encadenamiento; entre 0.5 y 0.75 con direccionamiento abierto). Crecer se llama <b>rehash</b>: se crea un arreglo de más o menos el doble de tamaño (conviene un número primo) y se <b>reinserta cada clave</b> con la función nueva. No se pueden copiar a los mismos índices, porque <code>k % m</code> cambia cuando cambia \(m\). Un rehash cuesta \(\Theta(n)\), pero ocurre cada vez menos seguido: es el mismo argumento del arreglo que se duplica, y la inserción queda en \(O(1)\) amortizado.</p>
<h3>Lo que cuesta y lo que no hace</h3>
<table><thead><tr><th></th><th>Promedio</th><th>Peor caso</th></tr></thead><tbody>
<tr><td>buscar, insertar, borrar</td><td>\(O(1)\)</td><td>\(\Theta(n)\)</td></tr>
<tr><td>mínimo, máximo, listar en orden, rango</td><td>\(\Theta(n)\) o más</td><td>\(\Theta(n)\) o más</td></tr></tbody></table>
<p>El peor caso aparece cuando muchas claves chocan: una función hash mala o datos elegidos con mala intención. Y la tabla no sabe nada del orden de las claves. Si necesitas el menor, el siguiente o todo lo que hay entre dos valores, la estructura correcta es un árbol balanceado.</p>
<p>En C++: <code>unordered_set</code> y <code>unordered_map</code> son tablas hash; <code>set</code> y <code>map</code> son árboles. En Python: <code>set</code> y <code>dict</code>. Una clave guardada no debe cambiar: si cambia, su hash cambia y la tabla la busca en otra casilla.</p>
<h3>En el examen y en entrevistas</h3>
<p>Antes de trazar cualquier tabla, escribe \(h(k)\) de todas las claves en una fila. Después inserta una por una anotando las casillas probadas; casi siempre te piden contarlas. En problemas de programación, tres señales: "¿ya vi esto antes?" pide un set; "¿cuántas veces aparece?" pide un mapa de contadores; "agrupa los que comparten algo" pide un mapa de firma a lista.</p>`,
ex:[
[R`Encadenamiento y factor de carga`,
R`A hash table with \(m=7\) slots uses separate chaining and \(h(k)=k\bmod7\). Insert 19, 26, 13, 48, 17, 5, 33 (new keys go at the end of the chain). (a) Draw the table. (b) What is the load factor? (c) How many key comparisons does a search for 33 make? And a search for 12? And for 21?`,
R`<p><b>Primero, todos los hash en una fila.</b></p>
<table><thead><tr><th>\(k\)</th><th>19</th><th>26</th><th>13</th><th>48</th><th>17</th><th>5</th><th>33</th></tr></thead><tbody>
<tr><td>\(k\bmod7\)</td><td>5</td><td>5</td><td>6</td><td>6</td><td>3</td><td>5</td><td>5</td></tr></tbody></table>
<p><b>(a)</b> Casilla 3: 17. Casilla 5: 19, 26, 5, 33. Casilla 6: 13, 48. Las casillas 0, 1, 2 y 4 quedan vacías.</p>
<p><b>(b)</b> \(\alpha=n/m=7/7=1\). El promedio es una clave por casilla, pero el reparto real es desigual: una lista tiene 4.</p>
<p><b>(c)</b></p>
<ul><li>33: casilla 5, y es la cuarta de la lista. 4 comparaciones.</li>
<li>12: \(12\bmod7=5\). No está, pero para saberlo hay que recorrer la lista entera: 4 comparaciones.</li>
<li>21: \(21\bmod7=0\). La lista está vacía: 0 comparaciones.</li></ul>
<p>Con solo siete claves no se puede juzgar la función, pero el patrón es el del peor caso: si casi todo cae en una casilla, la tabla se comporta como una lista enlazada.</p>`],
[R`Linear probing con vuelta al inicio`,
R`A table with \(m=11\) slots uses linear probing and \(h(k)=k\bmod11\). Insert 20, 31, 7, 42, 18, 9, 29 in that order. (a) Give the final table and the number of slots probed by each insertion. (b) How many slots does a search for 53 probe?`,
R`<p><b>Hash de cada clave.</b> 20, 31, 42 y 9 dan 9; 7, 18 y 29 dan 7.</p>
<p><b>(a)</b> Inserciones (casillas probadas, la última es donde queda):</p>
<ul><li>20: 9. (1)</li>
<li>31: 9 ocupada, 10. (2)</li>
<li>7: 7. (1)</li>
<li>42: 9, 10 ocupadas; después de la 10 se vuelve a la 0. (3)</li>
<li>18: 7 ocupada, 8. (2)</li>
<li>9: 9, 10, 0 ocupadas, 1. (4)</li>
<li>29: 7, 8, 9, 10, 0, 1 ocupadas, 2. (7)</li></ul>
<table><thead><tr><th>índice</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody>
<tr><td>clave</td><td>42</td><td>9</td><td>29</td><td></td><td></td><td></td><td></td><td>7</td><td>18</td><td>20</td><td>31</td></tr></tbody></table>
<p>Total: \(1+2+1+3+2+4+7=20\) casillas probadas.</p>
<p><b>(b)</b> \(53\bmod11=9\). Prueba 9, 10, 0, 1, 2 (ocupadas, ninguna es 53) y 3 (vacía): 6 casillas para concluir que no está.</p>
<p><b>Qué mirar.</b> Las claves con hash 7 y las de hash 9 empezaron como dos grupos separados y terminaron fundidas en una sola racha de 7 casillas. La última inserción pagó por las dos. Eso es el clustering del linear probing.</p>`],
[R`La misma secuencia con otros dos métodos`,
R`Repeat the previous example (\(m=11\), keys 20, 31, 7, 42, 18, 9, 29) with (a) quadratic probing, slot \((h(k)+i^2)\bmod11\), and (b) double hashing with \(h_2(k)=7-(k\bmod7)\), slot \((h(k)+i\cdot h_2(k))\bmod11\). Compare the total number of probes with linear probing.`,
R`<p><b>(a) Quadratic probing.</b> Los saltos desde la casilla inicial son 0, 1, 4, 9, 16, ...</p>
<ul><li>20: 9. 31: 9, 10. 7: 7. 18: 7, 8.</li>
<li>42: 9, 10, luego \(9+4=13\), que es la casilla 2.</li>
<li>9: 9, 10, 2 (ocupada por 42), \(9+9=18\to7\) (ocupada), \(9+16=25\to3\). Queda en 3, con 5 casillas probadas.</li>
<li>29: 7, 8, luego \(7+4=11\to0\). Queda en 0.</li></ul>
<p>Tabla: 0: 29, 2: 42, 3: 9, 7: 7, 8: 18, 9: 20, 10: 31. Total \(1+2+1+3+2+5+3=17\).</p>
<p><b>(b) Double hashing.</b> Cada clave salta con su propio paso \(h_2(k)\).</p>
<ul><li>20: 9. 7: 7.</li>
<li>31: paso \(7-3=4\). Prueba 9, luego \(13\to2\).</li>
<li>42: paso \(7-0=7\). Prueba 9, luego \(16\to5\).</li>
<li>18: paso \(7-4=3\). Prueba 7, luego 10.</li>
<li>9: paso \(7-2=5\). Prueba 9, luego \(14\to3\).</li>
<li>29: paso \(7-1=6\). Prueba 7, \(13\to2\) (ocupada por 31), \(19\to8\).</li></ul>
<p>Tabla: 2: 31, 3: 9, 5: 42, 7: 7, 8: 29, 9: 20, 10: 18. Total \(1+2+1+2+2+2+3=13\).</p>
<p><b>Comparación.</b> Linear 20, quadratic 17, double hashing 13. En quadratic las claves con el mismo hash siguen recorriendo exactamente la misma secuencia; en double hashing cada una se va por su lado. La fórmula \(7-(k\bmod7)\) nunca da 0, y eso es obligatorio: con paso 0 la clave probaría siempre la misma casilla.</p>`],
[R`Borrar sin romper las búsquedas`,
R`A table with \(m=7\) slots uses linear probing and \(h(k)=k\bmod7\). Insert 10, 17, 24, 4. Then delete 17, search for 24, insert 31 and search for 17. Use lazy deletion and give the slots probed by each operation.`,
R`<p><b>Inserciones.</b> 10, 17 y 24 tienen hash 3 y ocupan 3, 4 y 5. El 4 tiene hash 4: prueba 4, 5 y queda en 6.</p>
<p><b>Borrar 17.</b> Se busca (casillas 3, 4) y la casilla 4 se marca como borrada (DEL). No se deja vacía.</p>
<p><b>Buscar 24.</b> Casilla 3: un 10. Casilla 4: DEL, no detiene la búsqueda. Casilla 5: 24, encontrado. 3 casillas. Si la 4 estuviera vacía, la búsqueda habría parado ahí y respondido "no está", con el 24 una casilla más allá.</p>
<p><b>Insertar 31</b> (hash 3). Casilla 3 ocupada; casilla 4 es DEL: es candidata, pero antes hay que asegurarse de que 31 no esté más adelante. Sigue: 5 (un 24), 6 (un 4), 0 (vacía). No estaba. Se guarda en la primera lápida, la casilla 4.</p>
<p><b>Buscar 17.</b> Casillas 3 (10), 4 (31), 5 (24), 6 (4), 0 (vacía): no está. 5 casillas.</p>
<p>La búsqueda completa, con los dos estados especiales:</p>
${code(R`const int EMPTY = -1, DELETED = -2;      // valores reservados: ninguna clave los usa

int find(const vector<int>& t, int k) {
    int m = t.size();
    int i = k % m;
    for (int probes = 0; probes < m; probes++) {
        if (t[i] == k) return i;
        if (t[i] == EMPTY) return -1;    // hueco de verdad: la clave no está
        i = (i + 1) % m;                 // DELETED u otra clave: sigue
    }
    return -1;
}`)}
<p>El contador <code>probes</code> hace falta: en una tabla sin ninguna casilla vacía (todas ocupadas o con lápida) el bucle no terminaría nunca.</p>`],
[R`Rehash paso a paso`,
R`A chaining table with \(m=5\) and \(h(k)=k\bmod5\) holds 12, 7, 22, 3, 14, inserted in that order. Its policy is to rehash to \(m=11\) when the load factor reaches 1. (a) Show the table before the rehash. (b) Show it after. (c) By how much did the longest chain shrink?`,
R`<p><b>(a) Antes</b> (\(m=5\)). Hash: 12 da 2, 7 da 2, 22 da 2, 3 da 3, 14 da 4. Casilla 2: 12, 7, 22. Casilla 3: 3. Casilla 4: 14. Con 5 claves, \(\alpha=5/5=1\): toca rehash.</p>
<p><b>(b) Después</b> (\(m=11\)). Se recalcula cada clave con <code>% 11</code>, recorriendo la tabla vieja casilla por casilla:</p>
<table><thead><tr><th>\(k\)</th><th>12</th><th>7</th><th>22</th><th>3</th><th>14</th></tr></thead><tbody>
<tr><td>\(k\bmod11\)</td><td>1</td><td>7</td><td>0</td><td>3</td><td>3</td></tr></tbody></table>
<p>Casilla 0: 22. Casilla 1: 12. Casilla 3: 3, 14. Casilla 7: 7. Ahora \(\alpha=5/11\approx0.45\).</p>
<p><b>(c)</b> La lista más larga pasó de 3 a 2. Las tres claves que chocaban en la casilla 2 se separaron, y apareció un choque nuevo (3 y 14) que antes no existía. Un rehash baraja todo otra vez: por eso hay que reinsertar clave por clave y no sirve copiar las listas enteras a los mismos índices.</p>`]],
mist:[
[R`Afirmar que una tabla hash busca en \(O(1)\), sin más.`,
R`\(O(1)\) es el caso <b>promedio</b> y supone una función hash que reparte bien y un factor de carga acotado. El peor caso es \(\Theta(n)\): todas las claves en la misma casilla. En un examen escribe las dos: "\(O(1)\) average, \(\Theta(n)\) worst case". Si hace falta una garantía en el peor caso, un árbol balanceado da \(O(\log n)\) siempre.`],
[R`En direccionamiento abierto, borrar una clave dejando la casilla vacía.`,
R`Las búsquedas se detienen en la primera casilla vacía. Si vacías una casilla en medio de una racha, las claves que se insertaron pasando por ella quedan inalcanzables aunque sigan en la tabla. Marca la casilla como borrada: las búsquedas la saltan, las inserciones la pueden reutilizar, y un rehash limpia todas las marcas.`],
[R`Al agrandar la tabla, copiar cada clave al mismo índice que tenía.`,
R`El índice es <code>h(k) % m</code>, y \(m\) acaba de cambiar. La clave 24 está en la casilla 3 con \(m=7\) y le toca la 7 con \(m=17\). Si la copias a la 3, ninguna búsqueda la va a encontrar. Hay que reinsertar todas las claves con la función nueva.`],
[R`En linear probing, parar la búsqueda en la primera casilla ocupada por otra clave, o no volver al índice 0 después del último.`,
R`Una casilla ocupada por otra clave solo significa "sigue probando". La búsqueda termina cuando encuentras la clave, cuando llegas a una casilla vacía o cuando ya probaste las \(m\). Y la secuencia es circular: después de la casilla \(m-1\) viene la 0. Eso es el <code>% m</code> de <code>(i + 1) % m</code>.`],
[R`Usar una tabla hash cuando el problema necesita orden.`,
R`"El menor", "el mayor", "el siguiente después de x", "todos entre a y b", "imprime ordenado": nada de eso lo resuelve una tabla hash sin recorrer todo. Antes de elegir estructura, lista las operaciones que pide el enunciado. Si alguna depende del orden de las claves, va <code>map</code> o <code>set</code> (árbol), con \(O(\log n)\) por operación.`]],
fr:[
[R`A hash table has \(m=11\) slots and \(h(k)=k\bmod11\). The keys 12, 23, 34, 7, 18, 45, 2 are inserted in that order. Show the final table for (a) separate chaining, (b) linear probing, giving the total number of slots probed, and (c) quadratic probing with slot \((h(k)+i^2)\bmod11\), giving the total number of slots probed. (d) In the table from (b), how many slots does an unsuccessful search for 56 probe?`,12,
R`<p>Hash de cada clave: 12, 23, 34 y 45 dan 1; 7 y 18 dan 7; 2 da 2.</p>
<p><b>(a) 3 puntos.</b> Casilla 1: 12, 23, 34, 45. Casilla 2: 2. Casilla 7: 7, 18. Las demás vacías. (1 punto por cada lista correcta.)</p>
<p><b>(b) 4 puntos.</b></p>
<ul><li>12: 1. 23: 1, 2. 34: 1, 2, 3. 7: 7. 18: 7, 8.</li>
<li>45: 1, 2, 3, 4.</li>
<li>2: su casilla (la 2) la ocupa 23; prueba 2, 3, 4, 5.</li></ul>
<p>Tabla: 1: 12, 2: 23, 3: 34, 4: 45, 5: 2, 7: 7, 8: 18. Total \(1+2+3+1+2+4+4=17\). (3 puntos por la tabla, 1 por el total.)</p>
<p><b>(c) 3 puntos.</b></p>
<ul><li>12: 1. 23: 1, 2. 34: 1, 2, luego \(1+4=5\). 7: 7. 18: 7, 8.</li>
<li>45: 1, 2, 5, luego \(1+9=10\).</li>
<li>2: 2 (ocupada), 3.</li></ul>
<p>Tabla: 1: 12, 2: 23, 3: 2, 5: 34, 7: 7, 8: 18, 10: 45. Total \(1+2+3+1+2+4+2=15\). (2 puntos por la tabla, 1 por el total.)</p>
<p><b>(d) 2 puntos.</b> \(56\bmod11=1\). Prueba 1, 2, 3, 4, 5 (ocupadas) y 6 (vacía): 6 casillas.</p>`],
[R`An open-addressing table with linear probing has \(m=7\) slots, \(h(k)=k\bmod m\), and holds 10, 22, 31, 4, 15, inserted in that order. Its policy: before an insertion that would push the load factor above 0.75, rehash into a table of \(m=17\) slots. (a) Draw the table and give its load factor. (b) Insert 28. Show the table afterwards and the new load factor. (c) Why can the old contents not simply be copied to the same indices of the new array? (d) A rehash costs \(\Theta(n)\). Explain why insertion is still \(O(1)\) amortized when the table size at least doubles each time.`,10,
R`<p><b>(a) 3 puntos.</b> 10 va a la 3; 22 a la 1; 31 tiene hash 3 (ocupada) y queda en la 4; 4 tiene hash 4 (ocupada) y queda en la 5; 15 tiene hash 1 (ocupada) y queda en la 2.</p>
<table><thead><tr><th>índice</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody>
<tr><td>clave</td><td></td><td>22</td><td>15</td><td>10</td><td>31</td><td>4</td><td></td></tr></tbody></table>
<p>\(\alpha=5/7\approx0.71\). (2 puntos por la tabla, 1 por \(\alpha\).)</p>
<p><b>(b) 4 puntos.</b> Con 28 serían 6 claves: \(6/7\approx0.86\gt0.75\). Primero rehash a \(m=17\) (1 punto por detectarlo). Nuevos índices con <code>% 17</code>: 22 va a la 5, 15 a la 15, 10 a la 10, 31 a la 14, 4 a la 4. Luego 28 va a la 11. No hay ninguna colisión (2 puntos). Nueva carga: \(6/17\approx0.35\) (1 punto).</p>
<p><b>(c) 1 punto.</b> La casilla de cada clave depende de \(m\). 31 estaba en la 4 y con \(m=17\) su secuencia de búsqueda empieza en la 14: copiada a la 4, nadie la encontraría.</p>
<p><b>(d) 2 puntos.</b> Después de un rehash la tabla queda a menos de la mitad de su umbral, así que antes del siguiente hacen falta tantas inserciones baratas como claves hay. El costo \(\Theta(n)\) del rehash se reparte entre esas \(\Theta(n)\) inserciones: una constante extra por cada una. En total, \(n\) inserciones copian \(n+\frac n2+\frac n4+\dots\lt2n\) claves.</p>`],
[R`A table with \(m=7\) slots uses linear probing with \(h(k)=k\bmod7\). (a) Insert 9, 16, 2, 23 and draw the table. (b) Now 16 is deleted by setting its slot to "empty". Show, by tracing a search, that this breaks the table. (c) Repeat the deletion with a "deleted" mark instead, and then trace: search 23, insert 30, search 16. (d) Give one disadvantage of the "deleted" marks and how a table gets rid of them.`,10,
R`<p><b>(a) 2 puntos.</b> 9, 16, 2 y 23 tienen todos hash 2. Quedan en las casillas 2, 3, 4 y 5.</p>
<p><b>(b) 2 puntos.</b> Con la casilla 3 vacía, buscar 2: empieza en la casilla 2 (un 9), pasa a la 3, la ve vacía y responde "no está". Pero el 2 sigue en la casilla 4. Lo mismo le pasa al 23.</p>
<p><b>(c) 4 puntos.</b> La casilla 3 queda con la marca DEL.</p>
<ul><li>Buscar 23: casillas 2 (9), 3 (DEL, sigue), 4 (2), 5 (23). Encontrado en 4 pruebas. (1 punto)</li>
<li>Insertar 30 (hash 2): casilla 2 ocupada; 3 es DEL, candidata; sigue para comprobar que 30 no esté: 4 (2), 5 (23), 6 (vacía). Se guarda en la casilla 3. (2 puntos; 1 si lo guardas en la 3 sin terminar la comprobación)</li>
<li>Buscar 16: casillas 2 (9), 3 (30), 4 (2), 5 (23), 6 (vacía). No está. (1 punto)</li></ul>
<p><b>(d) 2 puntos.</b> Las marcas siguen alargando las búsquedas como si fueran claves: una tabla con pocas claves y muchas marcas es lenta, y el factor de carga que importa para el costo debe contarlas. Se eliminan en el rehash: al reinsertar solo las claves vivas en un arreglo nuevo, las marcas desaparecen.</p>`],
[R`(a) For each task, choose between a hash table (<code>unordered_map</code> / <code>unordered_set</code>) and a balanced search tree (<code>map</code> / <code>set</code>), and justify in one line: (i) count how many times each word appears in a text of a million words; (ii) print those words in alphabetical order; (iii) given a set of prices, report all prices between 10 and 20; (iv) a lookup that must never take more than \(O(\log n)\) time. (b) Write a C++ function <code>int firstRepeated(const vector&lt;int&gt;&amp; a)</code> that returns the first value that appears for a second time when reading <code>a</code> from left to right, or −1 if all values are distinct. Give its running time.`,10,
R`<p><b>(a) 6 puntos, 1.5 cada una.</b></p>
<ul><li>(i) Tabla hash: solo hay búsquedas e inserciones por clave exacta, \(O(1)\) promedio cada una.</li>
<li>(ii) Árbol: recorrerlo en inorder entrega las claves ordenadas. Con la tabla hash habría que sacar todas las claves y ordenarlas aparte.</li>
<li>(iii) Árbol: baja hasta el 10 y avanza en orden hasta pasar el 20, \(O(\log n+k)\) con \(k\) resultados. La tabla hash tendría que revisar todas las claves.</li>
<li>(iv) Árbol: garantiza \(O(\log n)\) en el peor caso. La tabla hash puede degradarse a \(\Theta(n)\).</li></ul>
<p><b>(b) 4 puntos.</b></p>
${code(R`int firstRepeated(const vector<int>& a) {
    unordered_set<int> seen;
    for (int x : a) {
        if (seen.count(x)) return x;     // ya lo había visto
        seen.insert(x);
    }
    return -1;                           // no hay repetidos
}`)}
<p>Para <code>{4, 7, 1, 7, 4}</code> devuelve 7: es el primero que se repite al leer de izquierda a derecha. Tiempo \(O(n)\) en promedio, porque cada <code>count</code> e <code>insert</code> es \(O(1)\) promedio; \(O(n^2)\) en el peor caso teórico. Memoria extra \(O(n)\). (2 puntos por el set de vistos, 1 por el orden comprobar-insertar, 1 por la complejidad con la palabra "average".)</p>`]],
cards:[
[R`Factor de carga`,R`\(\alpha=n/m\): claves entre casillas. Con encadenamiento es el largo promedio de las listas y puede pasar de 1. Con direccionamiento abierto, \(\alpha\le1\).`],
[R`Costo de buscar en una tabla hash`,R`\(O(1)\) en promedio (con buena función y \(\alpha\) acotado). \(\Theta(n)\) en el peor caso: todas las claves chocan.`],
[R`Encadenamiento contra direccionamiento abierto`,R`Encadenamiento: cada casilla guarda una lista. Abierto: una clave por casilla y, si está ocupada, se prueba otra según una secuencia fija.`],
[R`Secuencias de prueba`,R`Linear: \(h+i\). Quadratic: \(h+i^2\). Double hashing: \(h+i\cdot h_2(k)\), con \(h_2\) nunca 0. Todo módulo \(m\).`],
[R`Clustering`,R`En linear probing las casillas ocupadas forman rachas, y las rachas largas crecen más rápido. Por eso se mantiene \(\alpha\) por debajo de 0.5 a 0.75.`],
[R`Cuándo se detiene una búsqueda con probing`,R`Al encontrar la clave, al llegar a una casilla <b>vacía</b>, o tras probar las \(m\) casillas. Una casilla ocupada por otra clave o marcada como borrada no la detiene.`],
[R`Borrar en direccionamiento abierto`,R`Marca la casilla como borrada (lápida). Vaciarla cortaría las búsquedas de las claves que quedaron después.`],
[R`Rehash`,R`Arreglo nuevo de más o menos el doble (primo) y reinsertar <b>todas</b> las claves con el nuevo \(m\). \(\Theta(n)\) esa vez, \(O(1)\) amortizado por inserción.`],
[R`Lo que una tabla hash no hace`,R`Nada que dependa del orden: mínimo, máximo, sucesor, rangos, listar ordenado. Para eso, un árbol balanceado (<code>map</code>, <code>set</code>).`],
[R`Por qué sumar letras es un mal hash para texto`,R`Los anagramas chocan siempre ("abc", "cab"). Se usa <code>h = h * 31 + c</code>, donde la posición de cada letra cuenta.`]],
q:[
[R`A hash table has 50 slots and stores 40 keys. Its load factor is`,[R`0.8`,R`1.25`,R`10`,R`40`],R`\(\alpha=n/m=40/50\). Es claves entre casillas; 1.25 es la división al revés.`],
[R`A program must print all its keys in sorted order and answer "which keys lie between a and b?". The best choice is`,[R`a balanced search tree`,R`a hash table with chaining`,R`a hash table with double hashing`,R`a binary min-heap`],R`Las dos operaciones dependen del orden de las claves. Una tabla hash, con cualquier método de colisiones, no guarda orden. Un heap solo conoce el mínimo.`],
[R`Separate chaining with \(h(k)=k\bmod5\). After inserting 7, 12, 22, 3, 10, the longest chain has length`,[R`3`,R`2`,R`1`,R`5`],R`7, 12 y 22 dan 2. El 3 va a la casilla 3 y el 10 a la 0.`],
[R`Linear probing, \(m=7\), \(h(k)=k\bmod7\). Insert 10, 4, 17, 11, 24. In which slot does 24 end up?`,[R`0`,R`3`,R`6`,R`it cannot be inserted`],R`10 va a la 3, 4 a la 4, 17 a la 5 y 11 a la 6. El 24 tiene hash 3 y prueba 3, 4, 5, 6, todas ocupadas; después de la 6 viene la 0, que está libre.`],
[R`Quadratic probing with slot \((h(k)+i^2)\bmod11\) and \(h(k)=k\bmod11\). Insert 5, 16, 27, 38. In which slot does 38 end up?`,[R`3`,R`8`,R`9`,R`7`],R`Todas tienen hash 5. 5 queda en la 5; 16 en la 6; 27 en \(5+4=9\); 38 prueba 5, 6, 9 y luego \(5+9=14\to3\). La casilla 8 sería la respuesta con linear probing.`],
[R`In a table with linear probing, why is a removed key's slot marked "deleted" instead of being set to "empty"?`,[R`a search for a key stored past it would stop too early`,R`empty slots cannot be reused by later insertions`,R`the load factor must never decrease`,R`the hash function would start returning other indices`],R`La búsqueda para en la primera casilla vacía. Una casilla vaciada en medio de una racha esconde todo lo que se insertó pasando por ella.`],
[R`With \(m=7\) and \(h(k)=k\bmod m\), key 24 sits in slot 3. The table is rehashed to \(m=17\) (no collisions). Where is 24 now?`,[R`slot 7`,R`slot 3`,R`slot 6`,R`slot 10`],R`\(24\bmod17=7\). El índice se recalcula con el nuevo \(m\); no se copia ni se escala.`],
[R`Double hashing with \(h(k)=k\bmod11\) and \(h_2(k)=7-(k\bmod7)\). Slots 3 and 10 are occupied; every other slot is empty. Where does key 14 go?`,[R`slot 6`,R`slot 4`,R`slot 0`,R`slot 10`],R`\(h(14)=3\), ocupada. El paso es \(7-0=7\): prueba \(3+7=10\), ocupada, y luego \(3+14=17\to6\), libre. La casilla 4 sería linear probing.`],
[R`Every key is a multiple of 4 and \(h(k)=k\bmod8\). How many of the 8 slots can ever receive a key?`,[R`2`,R`4`,R`8`,R`1`],R`Un múltiplo de 4 dividido entre 8 deja resto 0 o 4. Si \(m\) comparte factores con el patrón de las claves, se desperdician casillas; con \(m=7\) se usarían las 7. Por eso se prefiere \(m\) primo.`],
[R`A chaining table stores 1000 keys in 250 buckets, with a hash function that spreads keys uniformly. On average, how many keys does an unsuccessful search examine?`,[R`4`,R`2`,R`250`,R`1`],R`Recorre una lista completa, y el largo promedio es \(\alpha=1000/250=4\). El 2 sería recorrer media lista, pero una búsqueda sin éxito la recorre entera.`],
[R`A bad hash function sends every key to bucket 0 of a chaining table. Each insertion first scans the chain to reject duplicates. Inserting \(n\) distinct keys takes in total`,[R`\(\Theta(n^2)\)`,R`\(\Theta(n)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(n\log^2 n)\)`],R`La inserción número \(i\) recorre una lista de \(i-1\) claves: \(0+1+\dots+(n-1)=\frac{n(n-1)}2\). La tabla degeneró en una lista enlazada.`],
[R`A string hash is defined as (sum of the character codes) mod \(m\). Its main weakness is that`,[R`strings with the same letters in a different order always collide`,R`the same string can hash to different slots on different calls`,R`it takes time quadratic in the length of the string`,R`it can never produce slot 0`],R`"abc", "cab" y "bca" suman lo mismo. Sigue siendo determinista y lineal en el largo; lo que falla es el reparto. La versión con <code>h * 31 + c</code> hace que la posición cuente.`]]
};
PLUS.g4={
d:R`<h3>Qué es un grafo y cómo se guarda</h3>
<p>Un grafo (graph) es un conjunto de \(V\) vértices y \(E\) aristas que unen pares de vértices. Si las aristas tienen sentido (de \(u\) hacia \(v\)), es <b>dirigido</b>; si no, no dirigido. Un árbol es un caso particular: un grafo conectado y sin ciclos, con exactamente \(V-1\) aristas. Dos formas de guardarlo:</p>
<table><thead><tr><th></th><th>Lista de adyacencia</th><th>Matriz de adyacencia</th></tr></thead><tbody>
<tr><td>Qué es</td><td>por cada vértice, la lista de sus vecinos</td><td>tabla \(V\times V\) de ceros y unos</td></tr>
<tr><td>Espacio</td><td>\(\Theta(V+E)\)</td><td>\(\Theta(V^2)\)</td></tr>
<tr><td>¿Existe la arista \(u\)–\(v\)?</td><td>\(O(\text{grado de }u)\)</td><td>\(O(1)\)</td></tr>
<tr><td>Recorrer los vecinos de \(u\)</td><td>\(\Theta(\text{grado de }u)\)</td><td>\(\Theta(V)\)</td></tr></tbody></table>
<p>La lista gana casi siempre, porque los grafos reales tienen pocas aristas comparadas con el máximo posible, \(\frac{V(V-1)}2\). En C++ es un <code>vector&lt;vector&lt;int&gt;&gt; adj</code>, donde <code>adj[u]</code> son los vecinos de <code>u</code>. Un dato que se usa en todos los análisis: en un grafo no dirigido cada arista aparece en dos listas, así que la suma de los grados es \(2E\).</p>
<h3>BFS: por capas</h3>
<p>La búsqueda en anchura (breadth-first search) visita primero el origen, después todos sus vecinos, después los vecinos de esos, y así. Una <b>cola</b> mantiene ese orden: lo que se descubre primero se procesa primero.</p>
${code(R`vector<int> bfs(const vector<vector<int>>& adj, int s) {
    vector<int> dist(adj.size(), -1);      // -1 = sin visitar
    queue<int> q;
    dist[s] = 0;
    q.push(s);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (dist[v] == -1) {           // primera vez que se ve
                dist[v] = dist[u] + 1;     // se marca al encolar
                q.push(v);
            }
    }
    return dist;
}`)}
<svg viewBox="0 0 360 218" role="img" aria-label="Grafo no dirigido con vértices A a G y aristas A-B, A-C, B-D, B-E, C-F, E-F y F-G, dibujado por capas de BFS desde A: A a distancia 0; B y C a distancia 1; D, E y F a distancia 2; G a distancia 3. La arista E-F no pertenece al árbol de BFS">
<path d="M47.4 77.2 L110.6 44.8" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M47.4 90.8 L110.6 123.2" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M138.8 35.4 L199.2 24.6" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M137.4 44.8 L200.6 77.2" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M138.8 132.6 L199.2 143.4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M214.0 99.0 L214.0 131.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M229.0 146.0 L295.0 146.0" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<circle cx="34" cy="84" r="15" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="34" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="124" cy="38" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="43" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="124" cy="130" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="135" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="214" cy="22" r="15" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="214" y="27" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="214" cy="84" r="15" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="214" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="214" cy="146" r="15" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="214" y="151" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="310" cy="146" r="15" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="310" y="151" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
<text x="34" y="192" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">0</text>
<text x="124" y="192" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<text x="214" y="192" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<text x="310" y="192" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<text x="170" y="210" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">distancia desde A (número de aristas)</text>
</svg>
<p>Los vértices salen de la cola en orden de distancia: A; B, C; D, E, F; G. Por eso, cuando BFS descubre un vértice, lo hace por un camino con el mínimo número de aristas, y <code>dist</code> es la distancia más corta en un grafo sin pesos. Si además guardas quién descubrió a cada vértice (<code>parent[v] = u</code>), reconstruyes el camino caminando hacia atrás desde el destino.</p>
<h3>DFS: hasta el fondo</h3>
<p>La búsqueda en profundidad (depth-first search) avanza por un vecino sin visitar mientras exista, y solo retrocede cuando se queda sin salida. La pila de llamadas hace el trabajo:</p>
${code(R`void dfs(const vector<vector<int>>& adj, int u, vector<bool>& seen) {
    seen[u] = true;
    for (int v : adj[u])
        if (!seen[v]) dfs(adj, v, seen);
}`)}
<svg viewBox="0 0 360 196" role="img" aria-label="El mismo grafo con el orden de visita de DFS desde A: A primero, B segundo, D tercero, E cuarto, F quinto, C sexto y G séptimo. Las aristas del árbol de DFS son A-B, B-D, B-E, E-F, F-C y F-G; la arista A-C queda fuera">
<path d="M47.4 77.2 L110.6 44.8" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M47.4 90.8 L110.6 123.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M138.8 35.4 L199.2 24.6" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M137.4 44.8 L200.6 77.2" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M138.8 132.6 L199.2 143.4" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M214.0 99.0 L214.0 131.0" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<path d="M229.0 146.0 L295.0 146.0" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<circle cx="34" cy="84" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="124" cy="38" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="43" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="124" cy="130" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="135" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="214" cy="22" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="27" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="214" cy="84" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="89" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="214" cy="146" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="151" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="310" cy="146" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="310" y="151" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
<text x="34" y="62" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">1º</text>
<text x="124" y="16" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2º</text>
<text x="240" y="26" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">3º</text>
<text x="240" y="88" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">4º</text>
<text x="214" y="180" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">5º</text>
<text x="124" y="164" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">6º</text>
<text x="310" y="180" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">7º</text>
</svg>
<p>En el mismo grafo, tomando vecinos en orden alfabético, DFS visita A, B, D, E, F, C, G. Llega a C por el camino largo A, B, E, F, C, de cuatro aristas, aunque C es vecino directo de A: DFS encuentra <i>un</i> camino, no el más corto.</p>
<h3>Por qué cuestan O(V + E)</h3>
<p>Cada vértice se marca una sola vez, así que entra a la cola (o se llama) una sola vez: \(V\). Al procesarlo se recorre su lista de vecinos completa, y la suma de todas las listas es \(2E\) (o \(E\) si es dirigido). Total \(\Theta(V+E)\). Con matriz, encontrar los vecinos de cada vértice cuesta \(V\), y el total sube a \(\Theta(V^2)\).</p>
<h3>Qué problema resuelve cada uno</h3>
<table><thead><tr><th>Problema</th><th>Herramienta</th></tr></thead><tbody>
<tr><td>Camino con menos aristas</td><td>BFS</td></tr>
<tr><td>¿Está conectado? ¿Cuántas componentes?</td><td>cualquiera, lanzado desde cada vértice aún sin visitar</td></tr>
<tr><td>Ciclo en grafo no dirigido</td><td>DFS: un vecino ya visitado que no es el padre</td></tr>
<tr><td>Ciclo en grafo dirigido</td><td>DFS: una arista hacia un vértice todavía abierto</td></tr>
<tr><td>Orden topológico</td><td>Kahn (grados de entrada) o DFS (orden de salida invertido)</td></tr>
<tr><td>¿Es bipartito?</td><td>BFS pintando capas con dos colores</td></tr></tbody></table>
<p>La segunda fila esconde el error más común: un solo BFS o DFS solo alcanza la componente del origen. Para cubrir todo el grafo hace falta un bucle externo sobre todos los vértices.</p>
<h3>Orden topológico</h3>
<p>En un grafo dirigido sin ciclos (DAG), un orden topológico pone los vértices en fila de modo que toda arista apunte hacia adelante: prerrequisitos antes que cursos, dependencias antes que el programa que las usa. El algoritmo de Kahn sale de una observación: un vértice al que no le entra ninguna arista puede ir primero. Lo escribes, borras sus aristas de salida (bajando en 1 el grado de entrada de sus vecinos) y repites con los que queden en 0. Si al terminar faltan vértices, los que faltan están en un ciclo o detrás de uno, y el orden no existe.</p>
<h3>Reconocer un grafo escondido</h3>
<p>Muchos problemas no dicen "grafo". Una cuadrícula lo es: cada celda es un vértice y sus vecinas, aristas. También un rompecabezas (cada configuración es un vértice y cada jugada una arista) y cualquier red de "A depende de B". Las pistas: "mínimo número de pasos" pide BFS; "¿se puede llegar?", "¿cuántas regiones?" piden cualquiera de los dos; "¿en qué orden?" con dependencias pide orden topológico.</p>
<p>En el examen te van a pedir el orden de visita. Fija la regla de desempate (casi siempre orden alfabético o numérico de los vecinos) y escribe el estado de la cola o de la pila en cada paso: ahí están los puntos.</p>`,
ex:[
[R`Lista, matriz y grados`,
R`For the graph below, (a) write its adjacency lists, (b) give the degree of every vertex and check the sum, and (c) say how many entries its adjacency matrix has and how many of them are 1.<svg viewBox="0 0 360 186" role="img" aria-label="Grafo no dirigido con vértices 1 a 8 y aristas 1-2, 1-3, 2-4, 3-4, 3-5, 4-6, 5-6, 6-7 y 5-8">
<path d="M40.0 81.0 L88.0 45.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M40.0 99.0 L88.0 135.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 36.0 L161.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M108.6 131.7 L167.4 48.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 144.0 L161.0 144.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.7 42.1 L238.3 63.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M186.7 133.5 L241.3 80.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M267.0 70.0 L313.0 70.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M190.7 147.1 L237.3 156.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="28" cy="90" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="28" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="100" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="100" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="176" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="176" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="252" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="252" cy="160" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="165" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="328" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="328" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
</svg>`,
R`<p><b>(a)</b> Vecinos en orden numérico:</p>
<pre>1: 2, 3
2: 1, 4
3: 1, 4, 5
4: 2, 3, 6
5: 3, 6, 8
6: 4, 5, 7
7: 6
8: 5</pre>
<p><b>(b)</b> Grados: 2, 2, 3, 3, 3, 3, 1, 1. Suma: 18. El grafo tiene 9 aristas y \(2\cdot9=18\): cada arista aporta 1 al grado de cada uno de sus dos extremos.</p>
<p><b>(c)</b> La matriz es de \(8\times8=64\) casillas. Cada arista \(u\)–\(v\) pone un 1 en la fila \(u\), columna \(v\), y otro en la fila \(v\), columna \(u\): 18 unos y 46 ceros. La matriz es simétrica porque el grafo no es dirigido.</p>
<p><b>Lectura.</b> La lista guarda 18 números; la matriz, 64, y la diferencia crece rápido: con 10,000 vértices y 30,000 aristas, la lista guarda 60,000 números y la matriz 100 millones de casillas.</p>`],
[R`BFS con la cola a la vista`,
R`Run BFS from vertex 1 on the graph below, visiting neighbours in increasing order. Give the queue after each step, the visiting order, the distance of every vertex and the shortest path from 1 to 7.<svg viewBox="0 0 360 186" role="img" aria-label="Grafo no dirigido con vértices 1 a 8 y aristas 1-2, 1-3, 2-4, 3-4, 3-5, 4-6, 5-6, 6-7 y 5-8">
<path d="M40.0 81.0 L88.0 45.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M40.0 99.0 L88.0 135.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 36.0 L161.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M108.6 131.7 L167.4 48.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 144.0 L161.0 144.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.7 42.1 L238.3 63.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M186.7 133.5 L241.3 80.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M267.0 70.0 L313.0 70.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M190.7 147.1 L237.3 156.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="28" cy="90" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="28" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="100" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="100" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="176" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="176" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="252" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="252" cy="160" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="165" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="328" cy="70" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="328" y="75" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
</svg>`,
R`<p>Cada fila: el vértice que sale de la cola, los que descubre (con su distancia) y cómo queda la cola.</p>
<table><thead><tr><th>Sale</th><th>Descubre</th><th>Cola después</th></tr></thead><tbody>
<tr><td>1</td><td>2, 3 (dist. 1)</td><td>2, 3</td></tr>
<tr><td>2</td><td>4 (dist. 2)</td><td>3, 4</td></tr>
<tr><td>3</td><td>5 (dist. 2)</td><td>4, 5</td></tr>
<tr><td>4</td><td>6 (dist. 3)</td><td>5, 6</td></tr>
<tr><td>5</td><td>8 (dist. 3)</td><td>6, 8</td></tr>
<tr><td>6</td><td>7 (dist. 4)</td><td>8, 7</td></tr>
<tr><td>8</td><td>nada</td><td>7</td></tr>
<tr><td>7</td><td>nada</td><td>vacía</td></tr></tbody></table>
<p><b>Orden de visita:</b> 1 2 3 4 5 6 8 7.</p>
<p><b>Distancias:</b> 1 tiene 0; 2 y 3 tienen 1; 4 y 5 tienen 2; 6 y 8 tienen 3; 7 tiene 4.</p>
<p><b>Camino a 7.</b> Quién descubrió a quién: 7 por 6, 6 por 4, 4 por 2, 2 por 1. Leído al revés: 1, 2, 4, 6, 7, con 4 aristas. (1, 3, 4, 6, 7 y 1, 3, 5, 6, 7 también miden 4; BFS reporta el que encontró primero.)</p>
<p><b>Detalles que cuestan puntos.</b> Cuando sale el 3, su vecino 4 ya está en la cola: no se vuelve a encolar, porque se marcó al entrar. Y el 8 sale antes que el 7 aunque sea "mayor": el orden lo da la cola, no el número.</p>`],
[R`DFS con tiempos y un ciclo`,
R`Run DFS on the directed graph below, starting at A and taking neighbours in alphabetical order. Record the discovery and finish time of each vertex. Does the graph have a cycle? If the edge E→B is removed, give a topological order.<svg viewBox="0 0 360 196" role="img" aria-label="Grafo dirigido con aristas A a B, A a C, B a D, C a D, D a E, C a F y E a B. Cada vértice lleva sus tiempos de entrada y salida de DFS: A 1 y 12, B 2 y 7, D 3 y 6, E 4 y 5, C 8 y 11, F 9 y 10. La arista de E a B apunta a un vértice todavía abierto y cierra un ciclo">
<path d="M47.4 89.2 L108.9 57.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M103.7 65.3 L108.9 57.7 L99.7 57.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M46.9 103.7 L109.4 141.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M100.3 140.9 L109.4 141.3 L104.8 133.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M139.0 50.0 L197.0 50.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.0 54.4 L197.0 50.0 L189.0 45.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M134.0 138.9 L202.6 62.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M200.5 71.5 L202.6 62.6 L194.0 65.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M229.0 50.0 L293.0 50.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M285.0 54.4 L293.0 50.0 L285.0 45.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M139.0 150.0 L197.0 150.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M189.0 154.4 L197.0 150.0 L189.0 145.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="34" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="124" cy="50" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="55" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="124" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="124" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="214" cy="50" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="55" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="310" cy="50" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="310" y="55" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="214" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="214" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<path d="M303 36 Q217 -22 134 36" fill="none" stroke="#ffc07a" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M144.3 35 L134 36 L138.5 26.8" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="34" y="130" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">1/12</text>
<text x="120" y="84" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">2/7</text>
<text x="214" y="84" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">3/6</text>
<text x="318" y="84" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">4/5</text>
<text x="124" y="184" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">8/11</text>
<text x="214" y="184" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">9/10</text>
<text x="300" y="128" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">entrada/salida</text>
<text x="300" y="148" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">E→B: arista</text>
<text x="300" y="166" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">hacia atrás</text>
</svg>`,
R`<p>Un reloj avanza 1 cada vez que se <b>entra</b> a un vértice y cada vez que se <b>sale</b> de él (cuando ya no le quedan vecinos por explorar).</p>
<ul><li>Entra A (1). Primer vecino: B. Entra B (2). Entra D (3). Entra E (4).</li>
<li>E tiene una arista hacia B, y B está <b>abierto</b>: se entró en él y todavía no se salió. Eso es una arista hacia atrás: hay un camino de B hasta E (por D) y ahora una arista de E a B. Ciclo: B, D, E, B.</li>
<li>Sale E (5), sale D (6), sale B (7).</li>
<li>De vuelta en A, siguiente vecino: C. Entra C (8). Su vecino D ya está <b>cerrado</b> (se salió de él): esa arista no forma ciclo. Entra F (9), sale F (10), sale C (11), sale A (12).</li></ul>
<p><b>¿Hay ciclo?</b> Sí, por la arista E→B. La regla: en un grafo dirigido hay ciclo exactamente cuando DFS encuentra una arista hacia un vértice abierto. Una arista hacia un vértice cerrado, como C→D, no es un ciclo.</p>
<p><b>Sin E→B.</b> Los tiempos no cambian (esa arista no llevó a ningún vértice nuevo). Orden topológico: los vértices de mayor a menor tiempo de salida: A (12), C (11), F (10), B (7), D (6), E (5).</p>
<p><b>Comprobación:</b> en A, C, F, B, D, E todas las aristas apuntan hacia la derecha: A→B, A→C, B→D, C→D, D→E, C→F.</p>`],
[R`Orden topológico con Kahn`,
R`Find a topological order of the DAG below with Kahn's algorithm. Use a queue and break ties alphabetically.<svg viewBox="0 0 360 196" role="img" aria-label="Grafo dirigido sin ciclos con aristas A a C, B a C, B a D, C a E, D a E, D a F, E a G y F a G. Grados de entrada: A 0, B 0, C 2, D 1, E 2, F 1, G 2">
<path d="M49.0 40.0 L109.0 40.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M101.0 44.4 L109.0 40.0 L101.0 35.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M44.5 123.3 L114.1 52.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M111.7 60.9 L114.1 52.1 L105.4 54.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M49.0 134.0 L109.0 134.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M101.0 138.4 L109.0 134.0 L101.0 129.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M141.0 40.0 L201.0 40.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M193.0 44.4 L201.0 40.0 L193.0 35.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M136.5 123.3 L206.1 52.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M203.7 60.9 L206.1 52.1 L197.4 54.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M141.0 134.0 L201.0 134.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M193.0 138.4 L201.0 134.0 L193.0 129.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M231.5 46.5 L300.7 79.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M291.6 80.2 L300.7 79.6 L295.4 72.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M231.5 127.5 L300.7 94.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M295.4 101.8 L300.7 94.4 L291.6 93.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="34" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="34" cy="134" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="139" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="126" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="126" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="126" cy="134" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="126" y="139" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="218" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="218" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="218" cy="134" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="218" y="139" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="316" cy="87" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="316" y="92" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
<text x="34" y="18" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">0</text>
<text x="34" y="168" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">0</text>
<text x="126" y="18" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<text x="126" y="168" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<text x="218" y="18" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<text x="218" y="168" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<text x="316" y="65" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<text x="180" y="186" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">en naranja: aristas que entran a cada vértice</text>
</svg>`,
R`<p><b>Grados de entrada:</b> A 0, B 0, C 2, D 1, E 2, F 1, G 2. La cola empieza con los que tienen 0: A, B.</p>
<table><thead><tr><th>Sale</th><th>Baja el grado de</th><th>Cola después</th></tr></thead><tbody>
<tr><td>A</td><td>C (queda en 1)</td><td>B</td></tr>
<tr><td>B</td><td>C (0), D (0)</td><td>C, D</td></tr>
<tr><td>C</td><td>E (1)</td><td>D</td></tr>
<tr><td>D</td><td>E (0), F (0)</td><td>E, F</td></tr>
<tr><td>E</td><td>G (1)</td><td>F</td></tr>
<tr><td>F</td><td>G (0)</td><td>G</td></tr>
<tr><td>G</td><td>nadie</td><td>vacía</td></tr></tbody></table>
<p><b>Orden:</b> A B C D E F G.</p>
<p><b>Comprobación.</b> Salieron los 7 vértices, así que no hay ciclos, y cada arista va de un vértice a otro que aparece después.</p>
<p>El orden topológico casi nunca es único. B D F A C E G también es válido (es el que da DFS empezando por A). Si el examen pide "a topological order", cualquiera correcto vale; si pide el de un algoritmo y un desempate concretos, hay que seguirlos.</p>
<p>El costo es \(\Theta(V+E)\): calcular los grados recorre todas las aristas una vez, y el bucle principal las recorre otra vez.</p>`],
[R`Camino más corto en una cuadrícula`,
R`In the grid below, <code>#</code> is a wall. You may move up, down, left or right, one cell per step. What is the minimum number of steps from S to T?<pre>S . # .
. # # .
. . . .
# . # T</pre>`,
R`<p><b>Modelo.</b> Cada celda libre es un vértice; dos celdas vecinas (arriba, abajo, izquierda, derecha) y libres están unidas por una arista. Todas las aristas "cuestan" un paso, así que el mínimo número de pasos es una distancia de BFS.</p>
<p><b>BFS desde S.</b> Se etiqueta cada celda con su distancia, capa por capa:</p>
<svg viewBox="0 0 360 208" role="img" aria-label="Cuadrícula de 4 por 4 con paredes. Cada celda libre muestra su distancia a la celda de salida S, arriba a la izquierda. El camino más corto baja dos celdas, avanza tres a la derecha por la tercera fila y baja una hasta la meta T, abajo a la derecha: 6 pasos">
<rect x="102" y="12" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="121" y="36" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">0</text>
<rect x="144" y="12" width="38" height="38" rx="4" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<text x="163" y="36" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<rect x="186" y="12" width="38" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.0 18.0 L218.0 44.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M218.0 18.0 L192.0 44.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="228" y="12" width="38" height="38" rx="4" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<text x="247" y="36" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<rect x="102" y="54" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="121" y="78" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<rect x="144" y="54" width="38" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M150.0 60.0 L176.0 86.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M176.0 60.0 L150.0 86.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="186" y="54" width="38" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.0 60.0 L218.0 86.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M218.0 60.0 L192.0 86.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="228" y="54" width="38" height="38" rx="4" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<text x="247" y="78" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<rect x="102" y="96" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="121" y="120" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<rect x="144" y="96" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="163" y="120" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<rect x="186" y="96" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="205" y="120" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<rect x="228" y="96" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="247" y="120" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<rect x="102" y="138" width="38" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M108.0 144.0 L134.0 170.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M134.0 144.0 L108.0 170.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="144" y="138" width="38" height="38" rx="4" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<text x="163" y="162" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<rect x="186" y="138" width="38" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M192.0 144.0 L218.0 170.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M218.0 144.0 L192.0 170.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="228" y="138" width="38" height="38" rx="4" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<text x="247" y="162" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<text x="84" y="37" font-size="16" text-anchor="middle" fill="#a2e8a6" stroke="none">S</text>
<text x="284" y="163" font-size="16" text-anchor="middle" fill="#a2e8a6" stroke="none">T</text>
<text x="180" y="198" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">cada número: distancia desde S; X: pared</text>
</svg>
<ul><li>Distancia 1: la celda de la derecha y la de abajo de S.</li>
<li>Distancia 2: solo se puede seguir hacia abajo (la otra rama choca con paredes).</li>
<li>Distancias 3, 4, 5: avanza por la tercera fila hacia la derecha.</li>
<li>Distancia 6: desde el final de la tercera fila, T está justo abajo.</li></ul>
<p><b>Respuesta: 6 pasos.</b> Abajo, abajo, derecha, derecha, derecha, abajo.</p>
<p>Sin paredes, la distancia sería la suma de las diferencias de fila y columna, \(3+3=6\). Aquí coincide, porque existe un camino que nunca retrocede. Con otras paredes no coincidiría, y BFS es lo que da la respuesta correcta en todos los casos.</p>
<p><b>Costo.</b> Con \(R\) filas y \(C\) columnas hay hasta \(RC\) vértices y unas \(2RC\) aristas: \(\Theta(RC)\). No hace falta construir listas de adyacencia; los vecinos se calculan sumando \((\pm1,0)\) y \((0,\pm1)\) a la posición.</p>`]],
mist:[
[R`Lanzar un solo BFS o DFS y dar por recorrido todo el grafo.`,
R`Un recorrido solo alcanza lo que está conectado con el origen. Si el grafo tiene varias componentes (o es dirigido y hay vértices a los que el origen no llega), el resto queda sin visitar. Para contar componentes, detectar ciclos u ordenar topológicamente, envuelve el recorrido en un bucle: para cada vértice, si no está visitado, lánzalo desde ahí.`],
[R`En BFS, marcar el vértice como visitado al sacarlo de la cola.`,
R`Entre que se encola y se saca, otros vecinos pueden volver a descubrirlo y encolarlo otra vez. La cola crece hasta el orden de \(E\) y, si calculas distancias, puedes sobrescribir la correcta. Marca en el momento de encolar: así cada vértice entra exactamente una vez.`],
[R`Usar DFS para el camino más corto.`,
R`DFS encuentra algún camino, y cuál encuentre depende del orden de los vecinos. En el grafo de la lección llega de A a C en 4 aristas cuando existe la arista directa. El camino con menos aristas lo da BFS, porque procesa los vértices en orden de distancia.`],
[R`En un grafo no dirigido, anunciar un ciclo en cuanto DFS ve un vecino ya visitado.`,
R`En un grafo no dirigido cada arista aparece en las dos listas, así que desde \(v\) siempre vas a ver a tu padre \(u\) como "ya visitado". Eso es la misma arista de regreso, no un ciclo. Hay ciclo cuando el vecino visitado <b>no</b> es el padre. En grafos dirigidos el criterio es otro: una arista hacia un vértice que sigue abierto en la recursión.`],
[R`Dar como orden topológico el orden en que DFS <i>entra</i> a los vértices.`,
R`El orden de entrada puede poner un vértice antes que uno de sus prerrequisitos, cuando DFS llega a él por otro camino. Lo correcto es el orden de <b>salida invertido</b>: un vértice sale después de todos los que dependen de él, así que al invertir queda antes. Y antes de todo, comprueba que no haya ciclos; con un ciclo no existe ningún orden.`]],
fr:[
[R`Use the graph below and take neighbours in alphabetical order. (a) Run BFS from A, showing the queue after each step, and give the visiting order. (b) Give the distance from A to every vertex and the shortest path from A to H found by BFS. (c) Give the order in which a recursive DFS from A visits the vertices. (d) Is the graph bipartite? Justify using the BFS distances.<svg viewBox="0 0 360 176" role="img" aria-label="Grafo no dirigido con vértices A a H y aristas A-B, A-D, B-C, B-E, C-F, D-E, E-G, F-G y G-H">
<path d="M42.1 81.2 L91.9 44.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M42.0 99.1 L92.0 136.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M118.8 33.3 L165.2 24.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.2 46.0 L168.8 94.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M194.8 24.7 L241.2 33.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M117.1 138.7 L166.9 111.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M194.2 108.9 L241.8 125.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M256.0 51.0 L256.0 115.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M271.0 130.0 L315.0 130.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="30" cy="90" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="104" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="104" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="104" cy="146" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="104" y="151" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="180" cy="22" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="27" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="180" cy="104" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="109" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="256" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="256" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="256" cy="130" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="256" y="135" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
<circle cx="330" cy="130" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="330" y="135" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">H</text>
</svg>`,10,
R`<p><b>(a) 4 puntos.</b></p>
<table><thead><tr><th>Sale</th><th>Descubre</th><th>Cola después</th></tr></thead><tbody>
<tr><td>A</td><td>B, D</td><td>B, D</td></tr>
<tr><td>B</td><td>C, E</td><td>D, C, E</td></tr>
<tr><td>D</td><td>nada (E ya está en la cola)</td><td>C, E</td></tr>
<tr><td>C</td><td>F</td><td>E, F</td></tr>
<tr><td>E</td><td>G</td><td>F, G</td></tr>
<tr><td>F</td><td>nada</td><td>G</td></tr>
<tr><td>G</td><td>H</td><td>H</td></tr>
<tr><td>H</td><td>nada</td><td>vacía</td></tr></tbody></table>
<p>Orden: A B D C E F G H. (3 puntos por la traza, 1 por el orden. El error típico es A B C D ...: C se descubre desde B, después de D.)</p>
<p><b>(b) 2 puntos.</b> A: 0. B, D: 1. C, E: 2. F, G: 3. H: 4. Camino: H fue descubierto por G, G por E, E por B, B por A: A, B, E, G, H.</p>
<p><b>(c) 2 puntos.</b> A, B, C, F, G, E, D, H. (Desde A baja a B, C, F, G; desde G su primer vecino sin visitar es E; desde E, D; D no tiene salida; al regresar a G queda H.)</p>
<p><b>(d) 2 puntos.</b> No. F y G están los dos a distancia 3 y son vecinos. En un grafo bipartito, pintando las capas pares de un color y las impares de otro, toda arista une colores distintos; una arista dentro de una misma capa lo impide. El ciclo impar que la causa: B, C, F, G, E, B, de 5 aristas.</p>`],
[R`The directed graph below shows dependencies between eight tasks: an edge X→Y means X must be finished before Y starts. (a) Run Kahn's algorithm with a queue, breaking ties alphabetically. Give the initial in-degrees, the queue after each step and the resulting order. (b) The edge H→F is added. What does Kahn's algorithm output now, and what does that tell you? (c) On the original graph, give the topological order obtained from DFS (vertices and neighbours in alphabetical order), showing the finish order.<svg viewBox="0 0 360 186" role="img" aria-label="Grafo dirigido con aristas C a A, C a F, A a B, F a B, F a E, B a D, E a D, E a G, D a H y G a H">
<path d="M40.0 81.0 L86.4 46.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M82.6 54.5 L86.4 46.2 L77.4 47.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M40.0 99.0 L86.4 133.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M77.4 132.5 L86.4 133.8 L82.6 125.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 36.0 L159.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M151.0 40.4 L159.0 36.0 L151.0 31.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M108.6 131.7 L166.2 49.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M165.2 59.0 L166.2 49.9 L158.0 53.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M115.0 144.0 L159.0 144.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M151.0 148.4 L159.0 144.0 L151.0 139.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M190.3 40.5 L235.8 54.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M226.8 56.7 L235.8 54.9 L229.5 48.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M186.1 132.9 L240.6 72.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M238.5 81.5 L240.6 72.6 L232.0 75.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M190.7 147.1 L235.4 156.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M226.6 159.2 L235.4 156.5 L228.4 150.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M264.6 68.1 L315.7 100.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M306.6 100.2 L315.7 100.8 L311.3 92.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M264.6 151.9 L315.7 119.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M311.3 127.2 L315.7 119.2 L306.6 119.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="28" cy="90" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="28" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="100" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="100" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="100" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="176" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="176" cy="144" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="176" y="149" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="252" cy="60" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="65" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="252" cy="160" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="252" y="165" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
<circle cx="330" cy="110" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="330" y="115" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">H</text>
</svg>`,10,
R`<p><b>(a) 5 puntos.</b> Grados de entrada: A 1, B 2, C 0, D 2, E 1, F 1, G 1, H 2 (1 punto).</p>
<table><thead><tr><th>Sale</th><th>Baja el grado de</th><th>Cola después</th></tr></thead><tbody>
<tr><td>C</td><td>A (0), F (0)</td><td>A, F</td></tr>
<tr><td>A</td><td>B (1)</td><td>F</td></tr>
<tr><td>F</td><td>B (0), E (0)</td><td>B, E</td></tr>
<tr><td>B</td><td>D (1)</td><td>E</td></tr>
<tr><td>E</td><td>D (0), G (0)</td><td>D, G</td></tr>
<tr><td>D</td><td>H (1)</td><td>G</td></tr>
<tr><td>G</td><td>H (0)</td><td>H</td></tr>
<tr><td>H</td><td>nadie</td><td>vacía</td></tr></tbody></table>
<p>Orden: C A F B E D G H (3 puntos por la traza, 1 por el orden).</p>
<p><b>(b) 2 puntos.</b> Ahora F tiene grado de entrada 2. Sale C (A queda en 0, F en 1), sale A (B queda en 1) y la cola se vacía. Salida: C, A, solo 2 de 8 vértices. Los otros seis están en un ciclo o dependen de uno: por ejemplo F, B, D, H, F. No existe un orden válido para las tareas.</p>
<p><b>(c) 3 puntos.</b> DFS desde A: entra A, B, D, H; salen H, D, B, A. El siguiente sin visitar es C: entra C, F (su vecino B ya está cerrado), E (D cerrado), G (H cerrado); salen G, E, F, C. Orden de salida: H D B A G E F C (2 puntos). Invertido: C F E G A B D H (1 punto). Es distinto del de Kahn y los dos son válidos.</p>`],
[R`An undirected graph with vertices <code>0</code> to <code>n-1</code> is given as <code>vector&lt;vector&lt;int&gt;&gt; adj</code>. (a) Write a C++ function <code>int countComponents(const vector&lt;vector&lt;int&gt;&gt;&amp; adj)</code> that returns the number of connected components. (b) Give its running time and justify it. (c) What does your function return for a graph with 10 vertices and the edges 0–1, 1–2, 3–4, 5–6, 6–7, 7–5? (d) For very large graphs a recursive DFS can crash. Why, and what are two ways to avoid it?`,10,
R`<p><b>(a) 5 puntos.</b></p>
${code(R`void dfs(const vector<vector<int>>& adj, int u, vector<bool>& seen) {
    seen[u] = true;
    for (int v : adj[u])
        if (!seen[v]) dfs(adj, v, seen);
}

int countComponents(const vector<vector<int>>& adj) {
    int n = adj.size(), comps = 0;
    vector<bool> seen(n, false);
    for (int s = 0; s < n; s++)
        if (!seen[s]) {          // ningún recorrido anterior llegó hasta s
            comps++;
            dfs(adj, s, seen);
        }
    return comps;
}`)}
<p>Reparto: 2 puntos por un recorrido correcto (DFS o BFS) que marca visitados, 2 por el bucle externo que lanza un recorrido por cada vértice sin visitar, 1 por contar en el lugar correcto.</p>
<p><b>(b) 2 puntos.</b> \(\Theta(V+E)\). El arreglo <code>seen</code> es compartido, así que entre todos los recorridos cada vértice se visita una vez y cada lista de adyacencia se recorre una vez. El bucle externo agrega \(V\).</p>
<p><b>(c) 1 punto.</b> 5: las componentes son {0, 1, 2}, {3, 4}, {5, 6, 7}, {8} y {9}. Los vértices sin aristas cuentan.</p>
<p><b>(d) 2 puntos.</b> La recursión abre una llamada por cada vértice del camino actual; en un grafo con forma de cadena larga la profundidad llega a \(V\) y se desborda la pila de llamadas (stack overflow). Soluciones: usar BFS con una cola, o un DFS iterativo con una pila propia (<code>stack&lt;int&gt;</code>), que vive en el heap de memoria y puede crecer mucho más.</p>`],
[R`A maze is given as <code>vector&lt;string&gt; g</code> with \(R\) rows and \(C\) columns, where <code>'#'</code> is a wall. Moves go one cell up, down, left or right. (a) Write a C++ function <code>int shortestPath(const vector&lt;string&gt;&amp; g, int sr, int sc, int tr, int tc)</code> that returns the minimum number of moves from <code>(sr, sc)</code> to <code>(tr, tc)</code>, or −1 if the target cannot be reached. (b) Give its running time and extra space. (c) Explain, with a small example, why replacing the queue with a stack gives wrong answers.`,10,
R`<p><b>(a) 6 puntos.</b></p>
${code(R`int shortestPath(const vector<string>& g, int sr, int sc, int tr, int tc) {
    int R = g.size(), C = g[0].size();
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int,int>> q;
    dist[sr][sc] = 0;
    q.push({sr, sc});
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        if (r == tr && c == tc) return dist[r][c];
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;   // fuera del tablero
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;   // pared o ya visto
            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    return -1;      // no hay camino
}`)}
<p>Reparto: 2 puntos por la cola y la matriz de distancias (que también sirve de "visitado"), 2 por generar los cuatro vecinos y descartar los que salen del tablero o son pared, 1 por marcar al encolar, 1 por devolver −1 cuando la cola se vacía.</p>
<p><b>(b) 2 puntos.</b> Cada celda entra a la cola a lo más una vez y revisa 4 vecinas: tiempo \(\Theta(RC)\) en el peor caso. Espacio extra \(\Theta(RC)\) por la matriz <code>dist</code>.</p>
<p><b>(c) 2 puntos.</b> Con una pila el recorrido es DFS: sigue un camino hasta el fondo antes de probar otro, y la primera vez que llega a una celda puede ser por un camino largo. En una cuadrícula de \(2\times2\) sin paredes, de la esquina superior izquierda a la celda de su derecha hay 1 paso; un DFS que prueba primero "abajo" llega dando la vuelta (abajo, derecha, arriba) y reporta 3.</p>`]],
cards:[
[R`Lista contra matriz de adyacencia`,R`Lista: espacio \(\Theta(V+E)\), vecinos de \(u\) en tiempo proporcional a su grado. Matriz: espacio \(\Theta(V^2)\), "¿existe \(u\)–\(v\)?" en \(O(1)\).`],
[R`Suma de los grados en un grafo no dirigido`,R`\(2E\): cada arista cuenta en sus dos extremos. Máximo de aristas: \(\frac{V(V-1)}2\).`],
[R`BFS: estructura y garantía`,R`Cola. Visita por capas de distancia; da el camino con menos aristas desde el origen. Se marca al encolar.`],
[R`DFS: estructura y usos`,R`Pila o recursión. Sirve para componentes, ciclos y orden topológico. No da caminos más cortos.`],
[R`Costo de BFS y DFS`,R`\(\Theta(V+E)\) con listas de adyacencia; \(\Theta(V^2)\) con matriz.`],
[R`Contar componentes conectadas`,R`Bucle sobre todos los vértices; por cada uno sin visitar, suma 1 y lanza un BFS o DFS desde él.`],
[R`Ciclo en un grafo dirigido`,R`DFS encuentra una arista hacia un vértice abierto (se entró y aún no se salió). Hacia uno cerrado no es ciclo.`],
[R`Ciclo en un grafo no dirigido`,R`DFS encuentra un vecino ya visitado que no es su padre. Además: conectado con \(V-1\) aristas equivale a no tener ciclos (árbol).`],
[R`Algoritmo de Kahn`,R`Cola con los vértices de grado de entrada 0. Saca uno, escríbelo, resta 1 a sus vecinos y encola los que lleguen a 0. Si salen menos de \(V\), hay un ciclo.`],
[R`Orden topológico con DFS`,R`Los vértices en orden de salida, invertido. Solo existe si el grafo es un DAG.`]],
q:[
[R`An adjacency matrix for a graph with \(V\) vertices and \(E\) edges uses space`,[R`\(\Theta(V^2)\)`,R`\(\Theta(V+E)\)`,R`\(\Theta(E)\)`,R`\(\Theta(VE)\)`],R`Tiene una casilla por cada par de vértices, existan o no las aristas. \(\Theta(V+E)\) es la lista de adyacencia.`],
[R`An undirected graph has 12 edges. The sum of the degrees of all its vertices is`,[R`24`,R`12`,R`6`,R`144`],R`Cada arista suma 1 al grado de cada uno de sus dos extremos: \(2E=24\).`],
[R`Which representation answers "is there an edge between \(u\) and \(v\)?" in \(O(1)\) time?`,[R`adjacency matrix`,R`adjacency list`,R`unsorted list of edges`,R`BFS tree`],R`La matriz mira una casilla. Con listas hay que recorrer los vecinos de \(u\); con una lista de aristas, todas.`],
[R`Adjacency lists: <code>P: Q, R</code>; <code>Q: P, S</code>; <code>R: P, S, T</code>; <code>S: Q, R, U</code>; <code>T: R</code>; <code>U: S</code>. BFS from P, neighbours in the listed order, visits the vertices in the order`,[R`P Q R S T U`,R`P Q S R T U`,R`P Q R T S U`,R`P R Q T S U`],R`Capa 1: Q, R. Luego sale Q y descubre S; sale R y descubre T; sale S y descubre U. P Q S R T U es el orden de DFS. En P Q R T S U se procesó R antes que Q al armar la capa 2.`],
[R`For the same graph (<code>P: Q, R</code>; <code>Q: P, S</code>; <code>R: P, S, T</code>; <code>S: Q, R, U</code>; <code>T: R</code>; <code>U: S</code>), a recursive DFS from P, neighbours in the listed order, visits`,[R`P Q S R T U`,R`P Q R S T U`,R`P Q S U R T`,R`P Q S R U T`],R`P baja a Q, Q a S, y el primer vecino sin visitar de S es R. Desde R se visita T. Al regresar a S queda U. P Q S U R T salta a U antes que a R, contra el orden de la lista.`],
[R`An undirected graph has vertices 1 to 10 and edges 1–2, 2–3, 4–5, 6–7, 7–8, 8–6. How many connected components does it have?`,[R`5`,R`3`,R`4`,R`7`],R`{1, 2, 3}, {4, 5}, {6, 7, 8}, y los vértices 9 y 10, que no tienen aristas y son una componente cada uno. Responder 3 olvida los vértices aislados.`],
[R`A DAG has edges A→C, B→C, C→D, B→E, E→D. Which is a valid topological order?`,[R`B A E C D`,R`A C B E D`,R`A B C D E`,R`B E D A C`],R`Toda arista debe apuntar hacia la derecha. En A C B E D, C va antes que B. En A B C D E (el orden alfabético), D va antes que E. En B E D A C, D va antes que C.`],
[R`A connected undirected graph has 10 vertices and 9 edges. Then it`,[R`has no cycles`,R`has exactly one cycle`,R`has a vertex of degree 9`,R`is not bipartite`],R`Conectado con \(V-1\) aristas es un árbol: agregar cualquier arista más cerraría un ciclo, y con menos no estaría conectado. Todo árbol es bipartito, y solo la estrella tiene un vértice de grado 9.`],
[R`In this grid <code>#</code> is a wall and moves are up, down, left, right. What is the minimum number of moves from S to T?<pre>S # . . .
. # . # .
. # . # T
. . . # .</pre>`,[R`12`,R`6`,R`10`,R`14`],R`Las paredes obligan a bajar 3, ir 2 a la derecha, subir 3, ir 2 a la derecha y bajar 2: \(3+2+3+2+2=12\). El 6 es la distancia sin paredes.`],
[R`Kahn's algorithm stops with an empty queue after outputting only 4 of the 6 vertices. This means that`,[R`the graph has a directed cycle`,R`the graph is not connected`,R`two vertices had in-degree 0`,R`some vertex has no outgoing edges`],R`Los vértices de un ciclo nunca llegan a grado de entrada 0, porque cada uno espera a otro del ciclo. Un grafo desconectado o con varios vértices de grado 0 se ordena sin problema.`],
[R`What is the maximum number of edges of a simple undirected graph with 10 vertices?`,[R`45`,R`90`,R`100`,R`20`],R`Un par por cada dos vértices: \(\frac{10\cdot9}2=45\). 90 cuenta cada par dos veces (sería el máximo de un grafo dirigido). Por eso \(E\) es \(O(V^2)\).`],
[R`During BFS on an undirected graph you find an edge joining two vertices at the same distance from the source. You can conclude that the graph`,[R`is not bipartite`,R`is a tree`,R`is not connected`,R`has no cycles`],R`Esa arista cierra un ciclo de largo impar (los dos caminos hasta el ancestro común miden lo mismo, más la arista). Un grafo con un ciclo impar no se puede pintar con dos colores.`]]
};
PLUS.g5={
d:R`<h3>Cuando las aristas pesan</h3>
<p>Si cada arista tiene un <b>peso</b> (distancia, tiempo, costo), el camino más corto es el de menor <i>suma</i> de pesos, y puede tener más aristas que otro. BFS ya no sirve, porque cuenta aristas. La operación básica de todos los algoritmos de este módulo es <b>relajar</b> una arista \(u\to v\) de peso \(w\): si llegar a \(v\) pasando por \(u\) mejora lo que se conocía, se actualiza.</p>
<pre>if (dist[u] + w &lt; dist[v]) { dist[v] = dist[u] + w; parent[v] = u; }</pre>
<h3>Dijkstra</h3>
<p>Empieza con <code>dist</code> en 0 para el origen e infinito para el resto. Repite: de los vértices que aún no están fijos, toma el de menor <code>dist</code>, <b>fíjalo</b> (su distancia ya es definitiva) y relaja sus aristas. Desde A en este grafo:</p>
<svg viewBox="0 0 360 214" role="img" aria-label="Grafo con pesos: A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 4, E-F 3. Distancias más cortas desde A: B 3, C 2, D 8, E 10, F 12. Los caminos más cortos usan las aristas A-C, C-B, B-D, D-E y D-F">
<path d="M46.7 87.9 L109.3 48.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="68" y="63" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M46.7 104.1 L109.3 143.9" fill="none" stroke="#a2e8a6" stroke-width="3"/>
<text x="68" y="139" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M122.0 55.0 L122.0 137.0" fill="none" stroke="#a2e8a6" stroke-width="3"/>
<text x="111" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<path d="M137.0 40.0 L207.0 40.0" fill="none" stroke="#a2e8a6" stroke-width="3"/>
<text x="172" y="33" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<path d="M132.0 140.8 L212.0 51.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="160" y="95" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M137.0 152.0 L207.0 152.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="172" y="169" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">10</text>
<path d="M222.0 55.0 L222.0 137.0" fill="none" stroke="#a2e8a6" stroke-width="3"/>
<text x="233" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M235.0 47.6 L305.0 88.4" fill="none" stroke="#a2e8a6" stroke-width="3"/>
<text x="280" y="63" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M235.0 144.4 L305.0 103.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="280" y="139" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<circle cx="34" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="122" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="122" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="122" cy="152" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="122" y="157" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="222" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="222" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="222" cy="152" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="222" y="157" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="318" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="318" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<text x="34" y="72" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">0</text>
<text x="122" y="16" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">3</text>
<text x="122" y="186" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">2</text>
<text x="222" y="16" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">8</text>
<text x="222" y="186" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">10</text>
<text x="318" y="72" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">12</text>
<text x="180" y="204" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">verde: distancia desde A y aristas usadas</text>
</svg>
<table><thead><tr><th>Se fija</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody>
<tr><td>A (0)</td><td>4</td><td>2</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>C (2)</td><td>3</td><td>fijo</td><td>10</td><td>12</td><td>∞</td></tr>
<tr><td>B (3)</td><td>fijo</td><td></td><td>8</td><td>12</td><td>∞</td></tr>
<tr><td>D (8)</td><td></td><td></td><td>fijo</td><td>10</td><td>12</td></tr>
<tr><td>E (10)</td><td></td><td></td><td></td><td>fijo</td><td>12</td></tr>
<tr><td>F (12)</td><td></td><td></td><td></td><td></td><td>fijo</td></tr></tbody></table>
<p>B empezó en 4 (arista directa) y bajó a 3 al pasar por C. Esa tabla, fila por fila, es lo que pide un examen. Con un min-heap de pares (distancia, vértice):</p>
${code(R`vector<int> dijkstra(const vector<vector<pair<int,int>>>& adj, int s) {
    const int INF = 1e9;
    vector<int> dist(adj.size(), INF);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;   // (distancia, vértice)
    dist[s] = 0;
    pq.push({0, s});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;             // entrada vieja: u ya salió con menos
        for (auto [v, w] : adj[u])
            if (dist[u] + w < dist[v]) {       // relajar la arista u-v
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
    }
    return dist;
}`)}
<p>Cada arista puede meter una entrada al heap, y cada operación del heap cuesta un logaritmo: \(O((V+E)\log V)\).</p>
<h3>Por qué funciona, y cuándo deja de funcionar</h3>
<p>Cuando Dijkstra fija el vértice \(u\) con el menor <code>dist</code>, cualquier otro camino hacia \(u\) tendría que salir de la zona fija por algún vértice pendiente, que ya está igual o más lejos, y luego sumar más aristas. Si los pesos no son negativos, sumar aristas nunca acorta, así que ningún camino mejora a \(u\).</p>
<p>Con una arista negativa ese argumento se cae: un camino que hoy parece más largo puede terminar más corto. Dijkstra ya fijó el vértice y no lo corrige. Sumar una constante a todos los pesos para volverlos positivos tampoco sirve, porque castiga más a los caminos con más aristas y cambia cuál es el mejor.</p>
<p><b>Bellman-Ford</b> sí acepta pesos negativos: relaja <i>todas</i> las aristas, \(V-1\) veces. Un camino más corto tiene como mucho \(V-1\) aristas, y cada ronda deja correcta al menos una arista más de cada camino. Cuesta \(O(VE)\). Si en una ronda extra todavía mejora algo, hay un <b>ciclo negativo</b> y el "camino más corto" no existe.</p>
<h3>Árbol de expansión mínima</h3>
<p>Otro problema: conectar <i>todos</i> los vértices con el menor peso total. La solución es un árbol (un ciclo siempre tiene una arista que sobra) y usa exactamente \(V-1\) aristas: el árbol de expansión mínima (minimum spanning tree, MST).</p>
<p><b>Kruskal:</b> ordena las aristas de menor a mayor peso y recórrelas. Agrega cada una que una dos componentes distintas; descarta la que cerraría un ciclo. Termina cuando tengas \(V-1\). Cuesta \(O(E\log E)\), dominado por ordenar.</p>
<svg viewBox="0 0 360 214" role="img" aria-label="El mismo grafo con su árbol de expansión mínima resaltado: aristas B-C 1, A-C 2, D-E 2, E-F 3 y B-D 5, con peso total 13. Las aristas A-B, D-F, C-D y C-E quedan fuera">
<path d="M46.7 87.9 L109.3 48.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="68" y="63" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<path d="M46.7 104.1 L109.3 143.9" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="68" y="139" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<path d="M122.0 55.0 L122.0 137.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="111" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<path d="M137.0 40.0 L207.0 40.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="172" y="33" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M132.0 140.8 L212.0 51.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="160" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<path d="M137.0 152.0 L207.0 152.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="172" y="169" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<path d="M222.0 55.0 L222.0 137.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="233" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<path d="M235.0 47.6 L305.0 88.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="280" y="63" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<path d="M235.0 144.4 L305.0 103.6" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="280" y="139" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="34" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="34" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="122" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="122" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="122" cy="152" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="122" y="157" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="222" cy="40" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="222" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="222" cy="152" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="222" y="157" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="318" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="318" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<text x="180" y="204" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">árbol mínimo: 1 + 2 + 2 + 3 + 5 = 13</text>
</svg>
<p>Orden: B–C (1), A–C (2), D–E (2), E–F (3) entran. A–B (4) se descarta porque A y B ya están conectados por C; D–F (4), lo mismo. B–D (5) une los dos grupos y cierra el árbol con peso 13.</p>
<p>Elegir siempre la arista más barata funciona por la <b>propiedad del corte</b>: si partes los vértices en dos grupos, la arista más barata que cruza de un grupo al otro pertenece a algún MST. Cada arista que Kruskal acepta es la más barata entre dos componentes.</p>
<p><b>Prim</b> llega al mismo peso haciendo crecer un solo árbol: desde un vértice inicial, agrega cada vez la arista más barata que sale del árbol. El código es casi el de Dijkstra, con una diferencia: la prioridad de un vértice es el peso de <i>una</i> arista hacia el árbol, no la distancia acumulada desde el origen.</p>
<h3>Union-find</h3>
<p>Kruskal necesita responder rápido "¿están \(u\) y \(v\) en la misma componente?". Union-find guarda cada componente como un árbol donde cada elemento apunta a su padre y la raíz se apunta a sí misma. <code>find(x)</code> sube hasta la raíz; <code>union</code> cuelga una raíz de la otra. Dos mejoras lo vuelven casi constante por operación: colgar el árbol chico del grande, y la <b>compresión de caminos</b> (al hacer <code>find</code>, todos los nodos visitados pasan a apuntar directo a la raíz).</p>
<svg viewBox="0 0 360 186" role="img" aria-label="Bosque de union-find antes y después de find(6) con compresión de caminos. Antes: la raíz 0 tiene hijos 1, 2, 3 y 4, y el 4 tiene hijos 5 y 6. Después: el 6 apunta directamente a la raíz 0; el 5 sigue debajo del 4">
<path d="M25.8 75.4 L68.7 37.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M65.6 46.5 L68.7 37.9 L59.8 39.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M59.5 72.2 L73.7 41.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M74.3 50.7 L73.7 41.6 L66.3 47.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M89.3 71.3 L83.1 42.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M89.1 49.6 L83.1 42.7 L80.5 51.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M126.8 74.8 L90.6 38.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M99.4 41.2 L90.6 38.6 L93.2 47.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M118.8 127.9 L130.5 98.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M131.7 107.0 L130.5 98.0 L123.5 103.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M153.2 127.9 L141.5 98.0" fill="none" stroke="#ffc07a" stroke-width="2"/>
<path d="M148.5 103.8 L141.5 98.0 L140.3 107.0" fill="none" stroke="#ffc07a" stroke-width="2"/>
<circle cx="80" cy="28" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="80" y="33" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">0</text>
<circle cx="16" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="16" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="54" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="54" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="92" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="92" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="136" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="136" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="114" cy="140" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="114" y="145" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="158" cy="140" r="13" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="158" y="145" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<path d="M206.3 76.0 L256.2 37.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M252.5 45.6 L256.2 37.2 L247.1 38.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M239.0 73.1 L259.9 40.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M259.3 49.7 L259.9 40.6 L251.9 45.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M268.0 71.0 L268.0 43.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M272.4 51.0 L268.0 43.0 L263.6 51.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M297.0 73.1 L276.1 40.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M284.1 45.0 L276.1 40.6 L276.7 49.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M304.0 127.0 L304.0 99.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M308.4 107.0 L304.0 99.0 L299.6 107.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M329.7 76.0 L279.8 37.2" fill="none" stroke="#ffc07a" stroke-width="2"/>
<path d="M288.9 38.6 L279.8 37.2 L283.5 45.6" fill="none" stroke="#ffc07a" stroke-width="2"/>
<circle cx="268" cy="28" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="268" y="33" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">0</text>
<circle cx="196" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="196" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="232" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="232" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="268" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="268" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="304" cy="84" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="304" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="340" cy="84" r="13" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="340" y="89" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<circle cx="304" cy="140" r="13" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="304" y="145" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M180.0 10.0 L180.0 150.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 5"/>
<text x="80" y="176" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">antes de find(6)</text>
<text x="268" y="176" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">después: 6 cuelga de la raíz</text>
</svg>
<h3>MST y caminos más cortos son problemas distintos</h3>
<p>Compara los dos dibujos del grafo: el camino más corto de A a F usa D–F (4), y el MST usa E–F (3). Dentro del árbol, ir de A a F cuesta 13; el camino más corto del grafo cuesta 12. El MST minimiza el total para conectar todo, y eso no garantiza el camino más corto entre cada par.</p>
<table><thead><tr><th>Situación</th><th>Algoritmo</th><th>Costo</th></tr></thead><tbody>
<tr><td>Camino más corto, sin pesos</td><td>BFS</td><td>\(O(V+E)\)</td></tr>
<tr><td>Pesos no negativos</td><td>Dijkstra</td><td>\(O((V+E)\log V)\)</td></tr>
<tr><td>Hay pesos negativos</td><td>Bellman-Ford</td><td>\(O(VE)\)</td></tr>
<tr><td>Conectar todo al menor costo</td><td>Kruskal o Prim</td><td>\(O(E\log E)\)</td></tr></tbody></table>`,
ex:[
[R`Dijkstra en un grafo pequeño`,
R`Run Dijkstra's algorithm from S on the graph below. Give the order in which vertices are finalized, the shortest distance to each vertex and the shortest path from S to T.<svg viewBox="0 0 360 192" role="img" aria-label="Grafo con pesos: S-A 7, S-B 2, B-A 3, A-C 1, B-C 8, C-T 4, B-T 12">
<path d="M42.9 88.3 L117.1 43.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">7</text>
<path d="M42.9 103.7 L117.1 148.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M130.0 141.0 L130.0 51.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="119" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M145.0 36.0 L221.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="183" y="29" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<path d="M139.9 144.8 L226.1 47.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="195" y="107" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M248.6 44.1 L317.4 87.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="293" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M144.4 151.7 L315.6 100.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="240" y="145" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">12</text>
<circle cx="30" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">S</text>
<circle cx="130" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="130" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="236" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="330" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="330" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">T</text>
</svg>`,
R`<p>Cada fila muestra el vértice que se fija (el pendiente con menor distancia) y las distancias de los demás después de relajar sus aristas.</p>
<table><thead><tr><th>Se fija</th><th>A</th><th>B</th><th>C</th><th>T</th></tr></thead><tbody>
<tr><td>S (0)</td><td>7</td><td>2</td><td>∞</td><td>∞</td></tr>
<tr><td>B (2)</td><td>5</td><td>fijo</td><td>10</td><td>14</td></tr>
<tr><td>A (5)</td><td>fijo</td><td></td><td>6</td><td>14</td></tr>
<tr><td>C (6)</td><td></td><td></td><td>fijo</td><td>10</td></tr>
<tr><td>T (10)</td><td></td><td></td><td></td><td>fijo</td></tr></tbody></table>
<p><b>Las cuentas.</b> Desde B (2): A baja a \(2+3=5\), C queda en \(2+8=10\), T en \(2+12=14\). Desde A (5): C baja a \(5+1=6\). Desde C (6): T baja a \(6+4=10\).</p>
<p><b>Orden:</b> S, B, A, C, T. <b>Distancias:</b> B 2, A 5, C 6, T 10.</p>
<p><b>Camino a T.</b> Quién mejoró a quién por última vez: T por C, C por A, A por B, B por S. El camino es S, B, A, C, T, con \(2+3+1+4=10\).</p>
<p>La arista directa S–A (7) y la arista B–T (12) parecían atajos y no se usan: el camino con más aristas resultó más barato. Eso es justo lo que BFS no puede ver.</p>`],
[R`Dijkstra en un grafo dirigido, con tabla`,
R`Run Dijkstra's algorithm from vertex 1 on the directed graph below. Show the table of tentative distances after each vertex is finalized and give the shortest path from 1 to 6.<svg viewBox="0 0 360 192" role="img" aria-label="Grafo dirigido con pesos: 1 a 2 pesa 6, 1 a 3 pesa 2, 3 a 2 pesa 3, 2 a 4 pesa 2, 3 a 4 pesa 7, 3 a 5 pesa 9, 4 a 5 pesa 1, 4 a 6 pesa 8, 5 a 6 pesa 4">
<path d="M42.9 88.3 L115.4 44.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M110.8 52.6 L115.4 44.7 L106.3 45.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">6</text>
<path d="M42.9 103.7 L115.4 147.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M106.3 146.9 L115.4 147.3 L110.8 139.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M130.0 141.0 L130.0 53.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M134.4 61.0 L130.0 53.0 L125.6 61.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="119" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M145.0 36.0 L219.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M211.0 40.4 L219.0 36.0 L211.0 31.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="183" y="29" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M139.9 144.8 L224.7 48.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M222.7 57.6 L224.7 48.7 L216.2 51.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="169" y="93" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">7</text>
<path d="M145.0 156.0 L219.0 156.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M211.0 160.4 L219.0 156.0 L211.0 151.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="183" y="173" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">9</text>
<path d="M236.0 51.0 L236.0 139.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M231.6 131.0 L236.0 139.0 L240.4 131.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="247" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<path d="M248.7 43.9 L317.6 87.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M308.5 86.5 L317.6 87.0 L313.1 79.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M248.7 148.1 L317.6 105.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M313.1 113.0 L317.6 105.0 L308.5 105.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<circle cx="30" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="130" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="130" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="236" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="236" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="332" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
</svg>`,
R`<table><thead><tr><th>Se fija</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody>
<tr><td>1 (0)</td><td>6</td><td>2</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>3 (2)</td><td>5</td><td>fijo</td><td>9</td><td>11</td><td>∞</td></tr>
<tr><td>2 (5)</td><td>fijo</td><td></td><td>7</td><td>11</td><td>∞</td></tr>
<tr><td>4 (7)</td><td></td><td></td><td>fijo</td><td>8</td><td>15</td></tr>
<tr><td>5 (8)</td><td></td><td></td><td></td><td>fijo</td><td>12</td></tr>
<tr><td>6 (12)</td><td></td><td></td><td></td><td></td><td>fijo</td></tr></tbody></table>
<p><b>Fila por fila.</b></p>
<ul><li>Desde 1: el 2 queda en 6 y el 3 en 2.</li>
<li>Desde 3 (2): el 2 baja a \(2+3=5\); el 4 queda en \(2+7=9\); el 5 en \(2+9=11\).</li>
<li>Desde 2 (5): el 4 baja a \(5+2=7\).</li>
<li>Desde 4 (7): el 5 baja a \(7+1=8\); el 6 queda en \(7+8=15\).</li>
<li>Desde 5 (8): el 6 baja a \(8+4=12\).</li></ul>
<p><b>Camino a 6.</b> Padres: 6 por 5, 5 por 4, 4 por 2, 2 por 3, 3 por 1. Camino: 1, 3, 2, 4, 5, 6, con \(2+3+2+1+4=12\).</p>
<p><b>Cómo evitar el error típico.</b> En cada fila fija el menor de los <i>pendientes</i>, aunque no sea vecino del que acabas de fijar. Y un vértice fijo no se vuelve a tocar: tacha su columna.</p>`],
[R`Kruskal con las componentes a la vista`,
R`Find a minimum spanning tree of the graph below with Kruskal's algorithm. List the edges in the order considered, say whether each is accepted, and give the total weight.<svg viewBox="0 0 360 192" role="img" aria-label="Grafo con pesos: 1-2 pesa 4, 1-3 pesa 1, 2-3 pesa 3, 2-4 pesa 6, 3-4 pesa 5, 3-5 pesa 7, 4-5 pesa 2, 4-6 pesa 8, 5-6 pesa 9">
<path d="M42.9 88.3 L117.1 43.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M42.9 103.7 L117.1 148.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<path d="M130.0 51.0 L130.0 141.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="119" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M145.0 36.0 L221.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="183" y="29" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">6</text>
<path d="M139.9 144.8 L226.1 47.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="169" y="93" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<path d="M145.0 156.0 L221.0 156.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="183" y="173" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">7</text>
<path d="M236.0 51.0 L236.0 141.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="247" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M248.7 43.9 L319.3 88.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M248.7 148.1 L319.3 103.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">9</text>
<circle cx="30" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="130" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="130" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="236" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="236" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="332" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
</svg>`,
R`<p>Aristas ordenadas por peso, con las componentes después de cada decisión:</p>
<table><thead><tr><th>Arista</th><th>Peso</th><th>Decisión</th><th>Componentes</th></tr></thead><tbody>
<tr><td>1–3</td><td>1</td><td>entra</td><td>{1, 3} {2} {4} {5} {6}</td></tr>
<tr><td>4–5</td><td>2</td><td>entra</td><td>{1, 3} {2} {4, 5} {6}</td></tr>
<tr><td>2–3</td><td>3</td><td>entra</td><td>{1, 2, 3} {4, 5} {6}</td></tr>
<tr><td>1–2</td><td>4</td><td>fuera: 1 y 2 ya están juntos</td><td>igual</td></tr>
<tr><td>3–4</td><td>5</td><td>entra</td><td>{1, 2, 3, 4, 5} {6}</td></tr>
<tr><td>2–4</td><td>6</td><td>fuera</td><td>igual</td></tr>
<tr><td>3–5</td><td>7</td><td>fuera</td><td>igual</td></tr>
<tr><td>4–6</td><td>8</td><td>entra</td><td>{1, 2, 3, 4, 5, 6}</td></tr></tbody></table>
<p>Ya hay \(V-1=5\) aristas: se termina sin mirar la 5–6 (9).</p>
<svg viewBox="0 0 360 192" role="img" aria-label="El árbol de expansión mínima: aristas 1-3, 4-5, 2-3, 3-4 y 4-6, con peso total 19">
<path d="M42.9 88.3 L117.1 43.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="70" y="61" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<path d="M42.9 103.7 L117.1 148.3" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="70" y="141" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<path d="M130.0 51.0 L130.0 141.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="119" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<path d="M145.0 36.0 L221.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="183" y="29" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<path d="M139.9 144.8 L226.1 47.2" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="169" y="93" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M145.0 156.0 L221.0 156.0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="183" y="173" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<path d="M236.0 51.0 L236.0 141.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="247" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<path d="M248.7 43.9 L319.3 88.1" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="294" y="61" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<path d="M248.7 148.1 L319.3 103.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="294" y="141" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<circle cx="30" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<circle cx="130" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<circle cx="130" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="130" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="236" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<circle cx="236" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<circle cx="332" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">6</text>
</svg>
<p><b>Peso total:</b> \(1+2+3+5+8=19\).</p>
<p>Fíjate en la 4–6: es cara, pero es la más barata que llega al vértice 6, así que cualquier árbol que conecte todo tiene que pagar al menos eso. Y la 4–5 entró en segundo lugar aunque no tocaba nada de lo ya elegido: Kruskal arma varios pedazos sueltos que después se unen. Prim, en cambio, mantiene siempre un solo árbol.</p>`],
[R`Una arista negativa rompe Dijkstra`,
R`For the directed graph below, (a) run Dijkstra's algorithm from A (the version that never updates a finalized vertex) and give the distances it reports, (b) give the true shortest distances, (c) run Bellman-Ford relaxing the edges in the order A→B, A→C, B→D, C→B.<svg viewBox="0 0 360 186" role="img" aria-label="Grafo dirigido con aristas A a B de peso 2, A a C de peso 5, C a B de peso menos 4 y B a D de peso 1">
<path d="M54.0 84.6 L164.1 42.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M158.3 49.1 L164.1 42.1 L155.1 40.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="102" y="56" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M53.8 95.9 L164.4 143.3" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M155.3 144.2 L164.4 143.3 L158.8 136.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="102" y="139" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<path d="M180.0 135.0 L180.0 53.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<path d="M184.4 61.0 L180.0 53.0 L175.6 61.0" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="198" y="98" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">−4</text>
<path d="M195.0 36.0 L303.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M295.0 40.4 L303.0 36.0 L295.0 31.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="250" y="29" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<circle cx="40" cy="90" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="40" y="95" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="180" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="180" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="180" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="320" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="320" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
</svg>`,
R`<p><b>(a) Dijkstra.</b></p>
<ul><li>Fija A (0): B queda en 2, C en 5.</li>
<li>Fija B (2): D queda en \(2+1=3\).</li>
<li>Fija D (3).</li>
<li>Fija C (5): la arista C→B daría \(5-4=1\), menor que 2, pero B ya está fijo y no se toca.</li></ul>
<p>Reporta B = 2, C = 5, D = 3.</p>
<p><b>(b) La verdad.</b> El camino A, C, B cuesta \(5+(-4)=1\), y siguiendo a D, 2. Distancias reales: B = 1, C = 5, D = 2. Dijkstra falló en B y en D.</p>
<p><b>Qué salió mal.</b> Al fijar B con 2, Dijkstra supuso que ningún camino por un vértice más lejano (C, a distancia 5) podía mejorar. Con pesos no negativos eso es cierto. La arista de −4 lo desmiente.</p>
<p><b>(c) Bellman-Ford.</b> Hay 4 vértices: como mucho 3 rondas.</p>
<table><thead><tr><th>Ronda</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr><td>inicio</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>1</td><td>1</td><td>5</td><td>3</td></tr>
<tr><td>2</td><td>1</td><td>5</td><td>2</td></tr>
<tr><td>3</td><td>1</td><td>5</td><td>2</td></tr></tbody></table>
<p>En la ronda 1: A→B deja B en 2; A→C deja C en 5; B→D deja D en 3; C→B baja B a 1. En la ronda 2, B→D baja D a \(1+1=2\). En la ronda 3 nada cambia: se puede parar, y no hay ciclo negativo.</p>
<p><b>Por qué no sirve sumar 4 a todo.</b> Los pesos pasarían a 6, 9, 0 y 5. El camino A, C, B costaría \(9+0=9\) y el directo A, B, 6: ahora "gana" el directo, que no era el mejor. El camino de dos aristas recibió +8 y el de una, +4.</p>`],
[R`Union-find paso a paso`,
R`A union-find structure over the elements 0 to 7 uses union by size (when sizes are equal, the root of the first argument stays as root) and path compression. Give the <code>parent</code> array after each operation: <code>unite(0,1)</code>, <code>unite(2,3)</code>, <code>unite(4,5)</code>, <code>unite(1,3)</code>, <code>unite(6,5)</code>, <code>unite(3,5)</code>, <code>find(6)</code>. Then say what <code>unite(2,6)</code> returns.`,
R`<p>Al inicio cada elemento es su propia raíz: <code>parent = [0, 1, 2, 3, 4, 5, 6, 7]</code>.</p>
<table><thead><tr><th>Operación</th><th>Qué pasa</th><th><code>parent</code></th></tr></thead><tbody>
<tr><td><code>unite(0,1)</code></td><td>tamaños iguales: 1 cuelga de 0</td><td><code>0 0 2 3 4 5 6 7</code></td></tr>
<tr><td><code>unite(2,3)</code></td><td>3 cuelga de 2</td><td><code>0 0 2 2 4 5 6 7</code></td></tr>
<tr><td><code>unite(4,5)</code></td><td>5 cuelga de 4</td><td><code>0 0 2 2 4 4 6 7</code></td></tr>
<tr><td><code>unite(1,3)</code></td><td>raíces 0 y 2, ambas de tamaño 2: 2 cuelga de 0</td><td><code>0 0 0 2 4 4 6 7</code></td></tr>
<tr><td><code>unite(6,5)</code></td><td>raíces 6 (tamaño 1) y 4 (tamaño 2): 6 cuelga de 4</td><td><code>0 0 0 2 4 4 4 7</code></td></tr>
<tr><td><code>unite(3,5)</code></td><td><code>find(3)</code> sube 3, 2, 0 y comprime: 3 apunta a 0. Raíces 0 (tamaño 4) y 4 (tamaño 3): 4 cuelga de 0</td><td><code>0 0 0 0 0 4 4 7</code></td></tr>
<tr><td><code>find(6)</code></td><td>sube 6, 4, 0; devuelve 0 y comprime: 6 apunta a 0</td><td><code>0 0 0 0 0 4 0 7</code></td></tr></tbody></table>
<p><b><code>unite(2,6)</code></b> devuelve <code>false</code>: <code>find(2)</code> y <code>find(6)</code> dan la misma raíz, 0. En Kruskal eso significa que la arista 2–6 cerraría un ciclo y se descarta.</p>
<p><b>Lo que hay que notar.</b> Se unen <i>raíces</i>, no los elementos que aparecen en la llamada: en <code>unite(1,3)</code> el cambio fue en <code>parent[2]</code>. El 7 nunca se unió a nadie y sigue siendo su propia raíz: hay dos componentes.</p>`]],
mist:[
[R`Usar Dijkstra con pesos negativos, o "arreglarlo" sumando una constante a todas las aristas.`,
R`Dijkstra da por definitiva la distancia de un vértice en cuanto lo saca del heap, y una arista negativa puede mejorarla después. Sumar una constante \(c\) cambia el problema: un camino de \(k\) aristas sube \(k\cdot c\), así que los caminos con más aristas quedan castigados y el ganador puede cambiar. Con pesos negativos, usa Bellman-Ford.`],
[R`En la traza de Dijkstra, fijar el vecino más cercano del último vértice fijado.`,
R`El siguiente en fijarse es el de menor distancia tentativa entre <b>todos</b> los pendientes, aunque esté al otro lado del grafo. Lleva la tabla completa: una columna por vértice, y en cada fila marca el mínimo de las columnas que siguen abiertas. Seguir "al vecino más cercano" es otro algoritmo, y no da caminos más cortos.`],
[R`En Kruskal, descartar una arista porque sus dos extremos ya están en el árbol.`,
R`Kruskal arma varios pedazos sueltos. Dos vértices pueden estar cada uno en un pedazo distinto, y la arista entre ellos es justamente la que hace falta para unirlos. La arista se descarta solo si los dos extremos están en la <b>misma</b> componente, y eso es lo que responde <code>find(u) == find(v)</code>.`],
[R`Usar la distancia acumulada como prioridad en Prim (o el peso de una arista en Dijkstra).`,
R`Los dos algoritmos tienen el mismo esqueleto y cambian en una línea. Dijkstra compara <code>dist[u] + w</code> (camino completo desde el origen). Prim compara solo <code>w</code> (la arista que conecta al árbol). Si los mezclas obtienes un árbol que no es mínimo o distancias que no son las más cortas.`],
[R`Creer que el camino entre dos vértices dentro del MST es el camino más corto entre ellos.`,
R`Triángulo A–B (3), B–C (3), A–C (5): el MST es A–B y B–C, con peso 6, y dentro del árbol ir de A a C cuesta 6. La arista directa cuesta 5. El MST minimiza el costo total de conectar todo, que es otra pregunta. Para distancias, Dijkstra.`]],
fr:[
[R`(a) Run Dijkstra's algorithm from S on the graph below, showing the table of tentative distances after each vertex is finalized. (b) Give the shortest path from S to T and explain how you recover it. (c) State the running time with a binary heap and explain where the algorithm relies on the weights being non-negative.<svg viewBox="0 0 360 192" role="img" aria-label="Grafo con pesos: S-A 3, S-B 7, A-B 2, A-C 8, B-C 6, B-D 3, C-D 2, C-T 9, D-T 5">
<path d="M42.7 88.1 L113.3 43.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="68" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M42.7 103.9 L113.3 148.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="68" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">7</text>
<path d="M126.0 51.0 L126.0 141.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="115" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M141.0 36.0 L221.0 36.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="181" y="29" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M136.1 144.9 L225.9 47.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="167" y="93" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">6</text>
<path d="M141.0 156.0 L221.0 156.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="181" y="173" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M236.0 51.0 L236.0 141.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="247" y="101" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M248.7 43.9 L319.3 88.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="61" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">9</text>
<path d="M248.7 148.1 L319.3 103.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="141" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<circle cx="30" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="30" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">S</text>
<circle cx="126" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="126" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="126" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="126" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="236" cy="36" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="41" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="236" cy="156" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="236" y="161" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="332" cy="96" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="332" y="101" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">T</text>
</svg>`,12,
R`<p><b>(a) 7 puntos.</b></p>
<table><thead><tr><th>Se fija</th><th>A</th><th>B</th><th>C</th><th>D</th><th>T</th></tr></thead><tbody>
<tr><td>S (0)</td><td>3</td><td>7</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>A (3)</td><td>fijo</td><td>5</td><td>11</td><td>∞</td><td>∞</td></tr>
<tr><td>B (5)</td><td></td><td>fijo</td><td>11</td><td>8</td><td>∞</td></tr>
<tr><td>D (8)</td><td></td><td></td><td>10</td><td>fijo</td><td>13</td></tr>
<tr><td>C (10)</td><td></td><td></td><td>fijo</td><td></td><td>13</td></tr>
<tr><td>T (13)</td><td></td><td></td><td></td><td></td><td>fijo</td></tr></tbody></table>
<p>Detalles: desde A, B baja a \(3+2=5\). Desde B, C no mejora (\(5+6=11\)) y D queda en \(5+3=8\). Desde D, C baja a \(8+2=10\) y T queda en \(8+5=13\). Desde C, T no mejora (\(10+9=19\)). Reparto: 1 punto por fila correcta (6) y 1 por el orden S, A, B, D, C, T.</p>
<p><b>(b) 2 puntos.</b> Se guarda, para cada vértice, quién lo mejoró por última vez. T por D, D por B, B por A, A por S. Camino: S, A, B, D, T, con \(3+2+3+5=13\).</p>
<p><b>(c) 3 puntos.</b> \(O((V+E)\log V)\): cada vértice sale del heap una vez y cada arista puede provocar una inserción o actualización, a \(O(\log V)\) cada una (1 punto). El supuesto está en el momento de fijar: se da por definitiva la menor distancia pendiente porque cualquier otro camino pasa por un vértice igual o más lejano y luego suma pesos que no restan (1 punto). Con un peso negativo, esa suma puede bajar y el vértice ya fijado quedaría mal (1 punto).</p>`],
[R`(a) Run Kruskal's algorithm on the graph below. List every edge in the order considered, with the decision for each, and give the total weight of the minimum spanning tree. (b) Run Prim's algorithm from A and list the edges in the order they are added. (c) If 10 is added to the weight of every edge, does the minimum spanning tree change? What is its new weight?<svg viewBox="0 0 360 190" role="img" aria-label="Grafo con pesos: A-B 2, A-C 6, B-C 3, A-D 8, C-D 4, C-E 7, D-E 1, D-F 9, E-F 5, E-G 4, F-G 6">
<path d="M26.0 59.0 L26.0 135.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="15" y="102" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">2</text>
<path d="M38.7 52.0 L97.3 89.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="58" y="85.5" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">6</text>
<path d="M38.7 142.0 L97.3 105.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="60" y="117.5" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">3</text>
<path d="M41.0 44.0 L181.0 44.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="111" y="36" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">8</text>
<path d="M122.8 89.1 L183.2 51.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="163" y="85.5" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M122.8 104.9 L183.2 142.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="163" y="118.5" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">7</text>
<path d="M196.0 59.0 L196.0 135.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="207" y="102" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<path d="M211.0 44.0 L275.0 44.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="243" y="36" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">9</text>
<path d="M206.0 138.8 L280.0 55.2" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="257" y="110" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">5</text>
<path d="M211.0 150.0 L319.0 150.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="265" y="168" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">4</text>
<path d="M295.8 57.9 L328.2 136.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="325" y="102" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">6</text>
<circle cx="26" cy="44" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="26" y="49" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">A</text>
<circle cx="26" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="26" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">B</text>
<circle cx="110" cy="97" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="110" y="102" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">C</text>
<circle cx="196" cy="44" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="196" y="49" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">D</text>
<circle cx="196" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="196" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">E</text>
<circle cx="290" cy="44" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="290" y="49" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">F</text>
<circle cx="334" cy="150" r="15" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="334" y="155" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">G</text>
</svg>`,10,
R`<p><b>(a) 6 puntos.</b> Orden por peso (los empates, en orden alfabético):</p>
<table><thead><tr><th>Arista</th><th>Peso</th><th>Decisión</th></tr></thead><tbody>
<tr><td>D–E</td><td>1</td><td>entra</td></tr>
<tr><td>A–B</td><td>2</td><td>entra</td></tr>
<tr><td>B–C</td><td>3</td><td>entra</td></tr>
<tr><td>C–D</td><td>4</td><td>entra: une {A, B, C} con {D, E}</td></tr>
<tr><td>E–G</td><td>4</td><td>entra</td></tr>
<tr><td>E–F</td><td>5</td><td>entra: sexta arista, árbol completo</td></tr></tbody></table>
<p>Con 7 vértices bastan 6 aristas. Las que siguen (A–C 6, F–G 6, C–E 7, A–D 8, D–F 9) cerrarían ciclos. Peso: \(1+2+3+4+4+5=19\). (4 puntos por las decisiones, 1 por detenerse en \(V-1\), 1 por el total.)</p>
<p><b>(b) 2 puntos.</b> Desde A: A–B (2), B–C (3), C–D (4), D–E (1), E–G (4), E–F (5). En cada paso, la más barata que sale del árbol actual. Mismo árbol, mismo peso, otro orden.</p>
<p><b>(c) 2 puntos.</b> No cambia. Todo árbol de expansión tiene exactamente 6 aristas, así que todos suben lo mismo, 60, y el mejor sigue siendo el mejor. Además el orden de las aristas por peso es el mismo, y Kruskal toma las mismas decisiones. Nuevo peso: \(19+60=79\).</p>`],
[R`(a) Implement a union-find structure in C++ with <code>int find(int x)</code>, using path compression, and <code>bool unite(int a, int b)</code>, using union by size, which returns <code>false</code> when <code>a</code> and <code>b</code> were already in the same set. (b) Use it to write <code>int kruskal(int n, vector&lt;array&lt;int,3&gt;&gt; edges)</code>, where each edge is <code>{weight, u, v}</code>, returning the weight of a minimum spanning tree of a connected graph. (c) Give the running time of <code>kruskal</code> and say which step dominates.`,10,
R`<p><b>(a) 5 puntos.</b></p>
${code(R`struct UnionFind {
    vector<int> parent, size;
    UnionFind(int n) : parent(n), size(n, 1) {
        for (int i = 0; i < n; i++) parent[i] = i;         // cada uno es su propia raíz
    }
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);   // compresión de caminos
        return parent[x];
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;          // ya estaban juntos
        if (size[a] < size[b]) swap(a, b);
        parent[b] = a;                     // el árbol chico cuelga del grande
        size[a] += size[b];
        return true;
    }
};`)}
<p>Reparto: 1 punto por inicializar cada elemento como raíz, 2 por <code>find</code> con compresión, 2 por <code>unite</code> (trabajar con las raíces, comparar tamaños, actualizar el tamaño).</p>
<p><b>(b) 3 puntos.</b></p>
${code(R`int kruskal(int n, vector<array<int,3>> edges) {      // cada arista: {peso, u, v}
    sort(edges.begin(), edges.end());
    UnionFind uf(n);
    int total = 0;
    for (auto [w, u, v] : edges)
        if (uf.unite(u, v)) total += w;    // une dos componentes: se acepta
    return total;
}`)}
<p>Como el peso va primero, <code>sort</code> ordena por peso. (1 punto por ordenar, 2 por el ciclo que acepta solo cuando <code>unite</code> devuelve <code>true</code>.)</p>
<p><b>(c) 2 puntos.</b> Ordenar cuesta \(O(E\log E)\). Las \(E\) llamadas a <code>unite</code> son casi constantes cada una gracias a las dos mejoras. Domina el ordenamiento: \(O(E\log E)\), que es lo mismo que \(O(E\log V)\) porque \(E\le V^2\).</p>`],
[R`(a) Give a graph with three vertices in which the path between two vertices inside the minimum spanning tree is not a shortest path between them. (b) A directed graph has edges A→B (2), A→C (5), C→B (−4). Explain what Dijkstra's algorithm from A reports for B, what the correct answer is, and why adding 4 to every weight does not fix the problem. (c) Choose the algorithm for each task and justify in one line: (i) fewest flight connections between two airports; (ii) cheapest total fare between two airports; (iii) cheapest set of cables that connects all the buildings of a campus; (iv) shortest paths when some edge weights are negative.`,10,
R`<p><b>(a) 3 puntos.</b> Triángulo con A–B (3), B–C (3), A–C (5). Kruskal toma A–B y B–C (peso 6). Dentro del árbol, de A a C hay que pasar por B: 6. El camino más corto es la arista directa: 5. (2 puntos por el ejemplo, 1 por comparar los dos valores.)</p>
<p><b>(b) 4 puntos.</b> Dijkstra fija A, luego B con distancia 2 (el menor pendiente), luego C con 5. Al relajar C→B obtendría \(5-4=1\), pero B ya está fijo: reporta 2 (1 punto). La respuesta correcta es 1, por A, C, B (1 punto). Sumando 4: A→B pasa a 6, A→C a 9 y C→B a 0. El camino directo cuesta 6 y el otro 9: ahora el directo es "el más corto", aunque en el grafo original no lo era. El camino de dos aristas recibió 8 de recargo y el de una, 4 (2 puntos).</p>
<p><b>(c) 3 puntos (0.75 cada una).</b></p>
<ul><li>(i) BFS: todas las aristas cuentan igual, se minimiza el número de aristas.</li>
<li>(ii) Dijkstra: pesos (tarifas) no negativos, un origen.</li>
<li>(iii) Árbol de expansión mínima, con Kruskal o Prim: hay que conectar todo, no ir de un punto a otro.</li>
<li>(iv) Bellman-Ford: tolera pesos negativos y detecta ciclos negativos.</li></ul>`]],
cards:[
[R`Relajar una arista \(u\to v\) de peso \(w\)`,R`Si <code>dist[u] + w &lt; dist[v]</code>, actualiza <code>dist[v]</code> y anota <code>parent[v] = u</code>.`],
[R`Dijkstra en una frase`,R`Fija el vértice pendiente de menor distancia tentativa y relaja sus aristas; repite. Requiere pesos no negativos. \(O((V+E)\log V)\) con heap.`],
[R`Por qué Dijkstra falla con pesos negativos`,R`Da por definitiva una distancia al fijar el vértice, y una arista negativa posterior podría mejorarla. Sumar una constante a todo no lo arregla.`],
[R`Bellman-Ford`,R`Relaja todas las aristas \(V-1\) veces: \(O(VE)\). Acepta pesos negativos. Si una ronda más todavía mejora algo, hay un ciclo negativo.`],
[R`Árbol de expansión mínima (MST)`,R`Subconjunto de aristas que conecta todos los vértices con el menor peso total. Tiene \(V-1\) aristas y ningún ciclo.`],
[R`Kruskal`,R`Ordena las aristas por peso; agrega cada una que una dos componentes distintas (union-find). \(O(E\log E)\).`],
[R`Prim contra Dijkstra`,R`Mismo esqueleto. Prim prioriza por el peso de la arista hacia el árbol; Dijkstra, por la distancia acumulada desde el origen.`],
[R`Union-find: operaciones y mejoras`,R`<code>find(x)</code>: raíz del conjunto. <code>union</code>: cuelga una raíz de otra. Con unión por tamaño y compresión de caminos, casi \(O(1)\) por operación.`],
[R`Propiedad del corte`,R`Para cualquier partición de los vértices en dos grupos, la arista más barata que cruza pertenece a algún MST. Y la más cara de un ciclo sobra.`],
[R`¿El MST da caminos más cortos?`,R`No. Minimiza el total para conectar todo. El camino entre dos vértices dentro del árbol puede ser más largo que el más corto del grafo.`]],
q:[
[R`A connected weighted graph has 12 vertices and 30 edges. How many edges does its minimum spanning tree have?`,[R`11`,R`12`,R`29`,R`30`],R`Un árbol con \(V\) vértices tiene \(V-1\) aristas, sin importar cuántas tenga el grafo.`],
[R`In Prim's algorithm, the priority of a vertex that is not yet in the tree is`,[R`the weight of the cheapest edge joining it to the tree`,R`its total distance from the start vertex`,R`the number of edges from the start vertex`,R`the sum of the weights of all its edges`],R`Prim solo mira cuánto cuesta conectar el vértice al árbol. La distancia acumulada desde el origen es la prioridad de Dijkstra.`],
[R`In a graph with \(V\) vertices and no negative cycles, how many rounds (each relaxing every edge once) does Bellman-Ford need in the worst case?`,[R`\(V-1\)`,R`\(V\)`,R`\(E\)`,R`\(\log V\)`],R`Un camino más corto no repite vértices, así que tiene como mucho \(V-1\) aristas, y cada ronda asegura una arista más del camino.`],
[R`An undirected graph has edges A–B 5, A–C 2, C–B 1, B–D 4, C–D 6, D–E 3, C–E 12. What is the shortest distance from A to E?`,[R`10`,R`11`,R`12`,R`14`],R`A, C, B, D, E: \(2+1+4+3=10\). El 14 es A, C, E (menos aristas); el 12 es A, B, D, E con la arista directa A–B; el 11 es A, C, D, E, que se salta el desvío por B.`],
[R`An undirected graph has edges S–A 4, S–B 1, B–A 2, A–C 1, B–C 5. In which order does Dijkstra from S finalize the vertices?`,[R`S, B, A, C`,R`S, A, B, C`,R`S, B, C, A`,R`S, A, C, B`],R`Tras fijar S: A = 4, B = 1. Se fija B: A baja a 3, C queda en 6. Se fija A (3): C baja a 4. Por último C.`],
[R`Kruskal's algorithm runs on a graph with edges A–B 4, A–C 1, B–C 2, B–D 5, C–D 8, D–E 3, C–E 9. Which is the first edge it rejects?`,[R`A–B`,R`B–D`,R`C–D`,R`D–E`],R`Orden: A–C (1), B–C (2), D–E (3) entran. A–B (4) se descarta porque A y B ya están unidos por C. B–D (5) entra y une los dos grupos. D–E no tocaba a los anteriores, pero unía dos componentes distintas.`],
[R`A union-find structure has <code>parent = [0, 0, 1, 3, 3, 4]</code> (indices 0 to 5). What does <code>find(5)</code> with path compression do?`,[R`returns 3 and sets <code>parent[5]</code> to 3`,R`returns 4 and leaves <code>parent[5]</code> as 4`,R`returns 3 and leaves <code>parent[5]</code> as 4`,R`returns 0 and sets <code>parent[5]</code> to 0`],R`Sube 5, 4, 3, y 3 es raíz (se apunta a sí mismo). La compresión hace que 5 apunte directo a 3. El 0 es la raíz del otro conjunto, {0, 1, 2}.`],
[R`The same constant \(c\gt0\) is added to the weight of every edge of a connected graph. Which statement is true?`,[R`the MST stays the same; shortest paths may change`,R`the MST and all shortest paths stay the same`,R`the MST may change; shortest paths stay the same`,R`both the MST and the shortest paths may change`],R`Todos los árboles de expansión tienen \(V-1\) aristas y suben lo mismo. Los caminos tienen distinto número de aristas: uno de 3 aristas sube \(3c\) y uno de 1 sube \(c\), y el ganador puede cambiar.`],
[R`In a connected graph with distinct edge weights, the heaviest edge of a cycle`,[R`belongs to no minimum spanning tree`,R`belongs to every minimum spanning tree`,R`belongs to the MST if the cycle has odd length`,R`belongs to the MST found by Prim but not by Kruskal`],R`Si estuviera en un árbol, quitarla lo parte en dos y otra arista del mismo ciclo, más barata, lo vuelve a unir: el árbol no era mínimo. Con pesos distintos el MST es único, así que Prim y Kruskal encuentran el mismo.`],
[R`Dijkstra's algorithm is implemented with an unsorted array instead of a heap (scanning for the minimum each time). Its running time is`,[R`\(\Theta(V^2)\)`,R`\(\Theta((V+E)\log V)\)`,R`\(\Theta(VE)\)`,R`\(\Theta(E\log E)\)`],R`Hay \(V\) búsquedas del mínimo, cada una de \(V\), más \(E\) relajaciones de costo constante. En un grafo denso, con \(E\) cerca de \(V^2\), esto le gana a la versión con heap.`],
[R`After \(V-1\) rounds of Bellman-Ford, one extra round still lowers some distance. This means that`,[R`a negative cycle is reachable from the source`,R`the graph is not connected`,R`the algorithm needs \(V-1\) more rounds`,R`some edge has weight zero`],R`Sin ciclos negativos, \(V-1\) rondas bastan siempre. Si todavía se puede mejorar, hay un ciclo cuya suma es negativa y dar vueltas por él baja la distancia sin límite.`],
[R`A directed acyclic graph has some negative edge weights. The fastest correct way to find shortest paths from one source is to`,[R`relax the edges in topological order`,R`add a constant to all weights and run Dijkstra`,R`run BFS from the source`,R`run Bellman-Ford; nothing faster is correct`],R`En orden topológico, cuando llegas a un vértice ya pasaron todos los que pueden mejorarlo: basta relajar cada arista una vez, \(\Theta(V+E)\), con pesos de cualquier signo. Bellman-Ford también es correcto, pero cuesta \(O(VE)\).`]]
};
