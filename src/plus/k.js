// CMPT 125: material a fondo por módulo (k0 a k6)
PLUS.k0={
d:R`<h3>Compilar antes de correr</h3>
<p>Python lee tu archivo y lo va ejecutando línea por línea. En C hay un paso previo: el <b>compilador</b> (compiler) traduce el archivo entero a instrucciones de la máquina, y lo que corres después es ese resultado.</p>
<pre>gcc -Wall -g prog.c -o prog
./prog</pre>
<svg viewBox="0 0 340 84" role="img" aria-label="El archivo prog.c pasa por gcc, que produce el ejecutable prog; al correrlo aparece la salida del programa">
<rect x="6" y="20" width="76" height="40" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="44" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">prog.c</text>
<rect x="132" y="20" width="76" height="40" rx="8" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="170" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">prog</text>
<rect x="258" y="20" width="76" height="40" rx="8" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="296" y="45" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">salida</text>
<path d="M82 40 H124" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M117 34 L126 40 L117 46" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M208 40 H250" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M243 34 L252 40 L243 46" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="104" y="14" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">gcc</text>
<text x="230" y="14" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">./prog</text>
<text x="104" y="78" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">errores de compilación</text>
<text x="268" y="78" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">errores al correr</text>
</svg>
<p>Eso parte los errores en dos grupos. Los de <b>compilación</b> (falta un <code>;</code>, un nombre sin declarar, una llave sin cerrar) aparecen antes de correr y no se genera ejecutable. Los de <b>ejecución</b> aparecen con el programa andando, y en C muchas veces no avisan: el programa sigue con datos rotos. <code>-Wall</code> activa los avisos (warnings). Un aviso no impide compilar, pero casi siempre señala un error real: trabaja hasta que no quede ninguno.</p>
<p>Todo programa empieza en <code>main</code>. Cada instrucción termina en <code>;</code> y los bloques van entre llaves. La sangría es solo para quien lee: al compilador le da igual, y eso permite errores que en Python no existen.</p>
<h3>Cada variable tiene un tipo y un tamaño</h3>
<p>En C declaras el tipo una vez y no cambia. El tipo decide cuántos bytes ocupa la variable y qué operaciones tiene. En un Linux de 64 bits con gcc:</p>
<table><thead><tr><th>Tipo</th><th>Bytes</th><th>Guarda</th><th><code>printf</code></th></tr></thead><tbody>
<tr><td><code>char</code></td><td>1</td><td>un carácter (un entero chico)</td><td><code>%c</code></td></tr>
<tr><td><code>int</code></td><td>4</td><td>enteros hasta unos 2100 millones</td><td><code>%d</code></td></tr>
<tr><td><code>double</code></td><td>8</td><td>números con decimales</td><td><code>%f</code>, <code>%.2f</code></td></tr>
</tbody></table>
<p>Dos diferencias con Python que cuestan puntos. Un <code>int</code> tiene tope: si una cuenta lo supera, el resultado no está definido. Y una variable local sin valor inicial no vale 0 ni <code>None</code>: contiene lo que hubiera en esa memoria. Un contador se declara <code>int suma = 0;</code>, siempre.</p>
<h3>La división depende de los tipos</h3>
<p>Antes de calcular un <code>/</code>, mira los dos operandos. Si ambos son enteros, el resultado es entero y los decimales se cortan. Si alguno es <code>double</code>, el otro se convierte y la división es real.</p>
${code(R`#include <stdio.h>

int main(void) {
    int notas[] = {7, 8, 8};
    int n = 3, suma = 0;
    for (int i = 0; i < n; i++)
        suma += notas[i];
    printf("%d\n", suma / n);             // 7
    printf("%.2f\n", (double)suma / n);   // 7.67
    return 0;
}`)}
<p><code>(double)suma</code> es una conversión (cast): produce una copia real de <code>suma</code> para esa cuenta. Tiene que aplicarse <b>antes</b> de dividir: <code>(double)(suma / n)</code> divide enteros primero y da 7.0. La división entera corta hacia cero, así que <code>-7 / 2</code> es <code>-3</code> (en Python, <code>-7 // 2</code> es <code>-4</code>), y <code>-7 % 2</code> es <code>-1</code>.</p>
<h3>Un char es un número</h3>
<p>Cada carácter se guarda como su código: <code>'A'</code> es 65, <code>'a'</code> es 97, <code>'0'</code> es 48. No hace falta memorizar la tabla; basta saber que las letras están en orden y los dígitos también. De ahí salen dos cuentas que se usan todo el tiempo: <code>c - '0'</code> convierte el carácter de un dígito en su valor, y <code>c - 'a' + 'A'</code> pasa una minúscula a mayúscula.</p>
<p>Comillas simples para <b>un</b> carácter, dobles para un texto: <code>'a'</code> es un <code>char</code>; <code>"a"</code> es un arreglo de dos.</p>
<h3>Un string es un arreglo con un cero al final</h3>
<p>C no tiene tipo string. Un texto es un arreglo de <code>char</code> cuyo final se marca con el carácter <code>'\0'</code>, que vale 0. Nadie guarda la longitud: <code>printf("%s")</code>, <code>strlen</code> y todas las demás funciones caminan hasta encontrar ese cero.</p>
<svg viewBox="0 0 340 124" role="img" aria-label="El arreglo s con el texto cat ocupa cuatro casillas: c, a, t y el carácter nulo. strlen cuenta 3 y sizeof cuenta 4">
<text x="24" y="54" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">s</text>
<rect x="50" y="28" width="56" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="106" y="28" width="56" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="162" y="28" width="56" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="218" y="28" width="56" height="40" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="78" y="54" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">'c'</text>
<text x="134" y="54" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">'a'</text>
<text x="190" y="54" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">'t'</text>
<text x="246" y="54" font-size="16" text-anchor="middle" fill="#ffc07a" stroke="none">'\0'</text>
<text x="78" y="20" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">s[0]</text>
<text x="134" y="20" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">s[1]</text>
<text x="190" y="20" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">s[2]</text>
<text x="246" y="20" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">s[3]</text>
<path d="M50 80 V88 H218 V80" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<text x="134" y="104" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">strlen(s) = 3</text>
<path d="M50 108 V116 H274 V108" fill="none" stroke="#a2e8a6" stroke-width="1.5"/>
<text x="304" y="118" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">sizeof 4</text>
</svg>
<p>Tres consecuencias. Para guardar un texto de \(k\) letras necesitas \(k+1\) casillas. <code>strlen</code> recorre el texto cada vez que la llamas, así que cuesta tiempo proporcional al largo. Y los operadores no ven el contenido: <code>s == t</code> compara <b>dónde están</b> los dos arreglos, y <code>s = t</code> ni compila. Para comparar se usa <code>strcmp(s, t) == 0</code> y para copiar, <code>strcpy(dst, src)</code>, ambas de <code>&lt;string.h&gt;</code>.</p>
<h3>Arreglos sin red</h3>
<p><code>int a[5];</code> reserva cinco enteros seguidos, con índices de 0 a 4. El arreglo no conoce su tamaño: no existe <code>len(a)</code>, y por eso toda función que recibe un arreglo recibe también <code>n</code>. Tampoco hay control de límites. Leer o escribir <code>a[5]</code> o <code>a[-1]</code> es <b>comportamiento indefinido</b> (undefined behaviour): puede dar basura, puede pisar otra variable, puede cortar el programa, y puede parecer que funciona. El estándar no promete nada, así que en un examen la respuesta es "undefined behaviour", nunca un número.</p>
<h3>Cómo aparece en el examen</h3>
<p>Casi siempre como "what does this print?". Método: anota el tipo junto a cada variable; en cada <code>/</code> pregúntate si los dos lados son enteros; en cada <code>if</code> revisa si hay <code>=</code> o <code>==</code>; en cada bucle sobre un arreglo revisa que la condición sea <code>i &lt; n</code>; en cada string cuenta el <code>'\0'</code>. Y lee la puntuación antes que la sangría: un <code>;</code> suelto después de un <code>for</code> o la falta de llaves cambian qué líneas se repiten.</p>`,
ex:[
[R`¿Entero o real?`,R`Give the value and the type (<code>int</code> or <code>double</code>) of each expression.<br>(a) <code>7 / 2 * 2.0</code><br>(b) <code>7 / 2.0 * 2</code><br>(c) <code>(double)(7 / 2)</code><br>(d) <code>7 % 3 + 7 / 3</code><br>(e) <code>1 / 2 * 100</code>`,
R`<p>Las operaciones del mismo nivel van de izquierda a derecha, y el tipo se decide en <b>cada</b> operación, mirando solo sus dos operandos.</p>
<ol><li><b>(a)</b> Primero <code>7 / 2</code>, dos enteros: 3. Después <code>3 * 2.0</code>: <b>6.0, double</b>. El decimal ya se había perdido.</li>
<li><b>(b)</b> <code>7 / 2.0</code> es 3.5; por 2: <b>7.0, double</b>.</li>
<li><b>(c)</b> El paréntesis divide enteros primero: 3. El cast llega tarde: <b>3.0, double</b>.</li>
<li><b>(d)</b> <code>7 % 3</code> es 1 y <code>7 / 3</code> es 2: <b>3, int</b>.</li>
<li><b>(e)</b> <code>1 / 2</code> es 0, y 0 por 100: <b>0, int</b>. Para calcular un porcentaje escribe <code>100.0 * a / b</code>, con el número real adelante.</li></ol>`],
[R`Tamaño contra longitud`,R`What does this program print?${code(R`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[10] = "hi";
    char b[] = "hi";
    printf("%zu %zu\n", sizeof(a), strlen(a));
    printf("%zu %zu\n", sizeof(b), strlen(b));
    a[1] = '\0';
    printf("%zu %zu\n", sizeof(a), strlen(a));
    return 0;
}`)}`,
R`<p><code>sizeof</code> responde cuántos bytes tiene el arreglo, y eso queda fijo al declararlo. <code>strlen</code> cuenta caracteres hasta el primer <code>'\0'</code>, y eso cambia con el contenido.</p>
<ol><li><code>a</code> se declaró con 10 casillas: <code>sizeof</code> es 10. Contiene <code>'h'</code>, <code>'i'</code> y el resto en cero: <code>strlen</code> es 2.</li>
<li><code>b</code> no dice tamaño, así que el compilador reserva lo justo: dos letras más el <code>'\0'</code>, 3 casillas. <code>strlen</code> es 2.</li>
<li>Poner un <code>'\0'</code> en <code>a[1]</code> corta el texto ahí. El arreglo sigue midiendo 10, pero el texto ahora es <code>"h"</code>.</li></ol>
<pre>10 2
3 2
10 1</pre>
<p><code>%zu</code> es el formato del tipo que devuelven <code>sizeof</code> y <code>strlen</code>.</p>`],
[R`Traza con caracteres`,R`What does this code print?${code(R`char s[] = "b2d7";
int sum = 0;
for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] >= '0' && s[i] <= '9')
        sum += s[i] - '0';
    else
        s[i] = s[i] - 'a' + 'A';
}
printf("%s %d\n", s, sum);`)}`,
R`<p>El bucle recorre hasta el <code>'\0'</code>: es la forma normal de caminar un string sin llamar a <code>strlen</code>.</p>
<table><thead><tr><th>i</th><th>s[i]</th><th>¿dígito?</th><th>efecto</th></tr></thead><tbody>
<tr><td>0</td><td><code>'b'</code></td><td>no</td><td><code>'b' - 'a'</code> es 1; <code>1 + 'A'</code> es <code>'B'</code></td></tr>
<tr><td>1</td><td><code>'2'</code></td><td>sí</td><td><code>'2' - '0'</code> es 2; sum = 2</td></tr>
<tr><td>2</td><td><code>'d'</code></td><td>no</td><td>pasa a <code>'D'</code></td></tr>
<tr><td>3</td><td><code>'7'</code></td><td>sí</td><td>sum = 9</td></tr>
</tbody></table>
<p>Imprime <b>B2D7 9</b>. Fíjate que el arreglo se modificó en su lugar: los strings de C, a diferencia de los de Python, se pueden cambiar letra por letra.</p>`],
[R`De texto a número`,R`Write a function <code>int to_int(const char s[])</code> that returns the number written in <code>s</code>. Assume <code>s</code> contains only digits and at least one of them. Do not use library functions. Example: <code>to_int("407")</code> returns 407.`,
R`<p>Idea: leer de izquierda a derecha, como lees un número en voz alta. Cada dígito nuevo empuja a los anteriores una posición: el acumulado se multiplica por 10 y se suma el dígito.</p>
${code(R`int to_int(const char s[]) {
    int n = 0;
    for (int i = 0; s[i] != '\0'; i++)
        n = n * 10 + (s[i] - '0');
    return n;
}`)}
<p>Traza con <code>"407"</code>: n pasa por 0, luego 0·10 + 4 = 4, luego 4·10 + 0 = 40, luego 40·10 + 7 = <b>407</b>.</p>
<p>Detalles que se califican: <code>n</code> empieza en 0; el bucle termina en el <code>'\0'</code> y no en un tamaño inventado; se resta <code>'0'</code> (sin eso sumarías 52, el código de <code>'4'</code>). <code>const</code> promete que la función no modifica el texto.</p>`]
],
mist:[
[R`Escribir <code>1 / 2 * base * altura</code>`,R`<code>1 / 2</code> son dos enteros: da 0, y todo el producto vale 0 aunque <code>base</code> sea <code>double</code>. Escribe <code>0.5 * base * altura</code> o <code>base * altura / 2.0</code>. En cada división, mira qué tipo tienen sus dos operandos en ese momento.`],
[R`Comparar strings con <code>==</code>`,R`<code>if (s == "yes")</code> compila y siempre da falso: compara la dirección del arreglo <code>s</code> con la dirección de otro texto. El contenido se compara con <code>strcmp(s, "yes") == 0</code>. Ojo con el <code>== 0</code>: <code>strcmp</code> devuelve 0 cuando son <b>iguales</b>, así que <code>if (strcmp(s, t))</code> entra cuando son distintos.`],
[R`Olvidar la casilla del <code>'\0'</code>`,R`Para copiar <code>"data"</code> hacen falta 5 casillas. Con <code>char d[4]; strcpy(d, "data");</code> el quinto byte se escribe fuera del arreglo, encima de lo que haya al lado. Regla: tamaño mínimo = <code>strlen</code> + 1.`],
[R`Recorrer con <code>i &lt;= n</code>`,R`En un arreglo de <code>n</code> elementos el último índice es <code>n - 1</code>. Con <code>&lt;=</code> el bucle lee <code>a[n]</code>, que ya no es tuyo. No hay <code>IndexError</code>: el programa suma basura y sigue. La forma estándar es <code>for (int i = 0; i &lt; n; i++)</code>.`],
[R`Usar un acumulador sin valor inicial`,R`<code>int total; total += x;</code> parte de lo que hubiera en esa memoria. A veces da el resultado correcto por casualidad y falla en otra máquina. Todo contador, suma o máximo recibe su valor inicial en la misma línea en que se declara.`]
],
fr:[
[R`Write exactly what this program prints.${code(R`#include <stdio.h>

int main(void) {
    char word[] = "Data2026";
    int letters = 0, total = 0;
    for (int i = 0; word[i] != '\0'; i++) {
        char c = word[i];
        if (c >= '0' && c <= '9')
            total += c - '0';
        else {
            letters++;
            if (c >= 'a' && c <= 'z')
                word[i] = c - 32;
        }
    }
    printf("%s\n", word);
    printf("%d %d\n", letters, total);
    printf("%d %.1f\n", total / letters, (double)total / letters);
    return 0;
}`)}`,10,
R`<ol><li>Los cuatro primeros caracteres no son dígitos: <code>letters</code> llega a 4. <code>'D'</code> ya es mayúscula y no cambia. <code>'a'</code>, <code>'t'</code>, <code>'a'</code> son minúsculas: se les resta 32, que es la distancia entre <code>'a'</code> (97) y <code>'A'</code> (65).</li>
<li>Los cuatro últimos son dígitos: <code>total</code> = 2 + 0 + 2 + 6 = 10.</li>
<li><code>total / letters</code> son dos enteros: 10 / 4 = 2. Con el cast, 10.0 / 4 = 2.5.</li></ol>
<pre>DATA2026
4 10
2 2.5</pre>
<p><b>Puntos.</b> Primera línea: 3 (1 si convertiste también los dígitos o dejaste minúsculas). <code>letters</code>: 1. <code>total</code> como suma de valores y no de códigos: 2. División entera: 2. División real con un decimal: 2.</p>`],
[R`Write a function <code>int is_palindrome(const char s[])</code> that returns 1 if the string <code>s</code> reads the same forwards and backwards, and 0 otherwise. The empty string is a palindrome. You may use <code>strlen</code>, but you may not create another array.`,10,
R`<p>Dos índices: uno entra desde la izquierda y otro desde la derecha. Si en algún par las letras difieren, la respuesta ya es definitiva. Si se cruzan sin diferencias, es palíndromo.</p>
${code(R`int is_palindrome(const char s[]) {
    int n = strlen(s);
    int i = 0, j = n - 1;
    while (i < j) {
        if (s[i] != s[j])
            return 0;
        i++;
        j--;
    }
    return 1;
}`)}
<p>Con <code>"level"</code>: se comparan <code>l</code> con <code>l</code> y <code>e</code> con <code>e</code>; los índices se encuentran en la <code>v</code> y devuelve 1. Con <code>""</code>, <code>j</code> vale −1, el bucle no corre y devuelve 1. La letra del medio de un texto impar nunca se compara, y no hace falta.</p>
<p><b>Puntos.</b> Encabezado y tipos: 1. Obtener el largo: 1. Dos índices bien inicializados, con <code>n - 1</code>: 2. Condición <code>i &lt; j</code>: 2. Devolver 0 en la primera diferencia: 2. Devolver 1 después del bucle, no adentro: 2. Sin arreglo auxiliar, costo \(\Theta(n)\) en el peor caso.</p>`],
[R`This program is supposed to print the average of five scores with two decimals. It has five bugs. For each one, give the line, explain what goes wrong, and write the corrected line. Then give the output of the corrected program.${code(R`#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 65, 82};
    int n = 5, sum;
    for (int i = 0; i <= n; i++)
        sum += scores[i];
    if (sum = 0)
        printf("No points\n");
    double avg = sum / n;
    printf("Average: %d\n", avg);
    return 0;
}`)}`,10,
R`<ol><li><code>int n = 5, sum;</code> deja <code>sum</code> con basura. Corrección: <code>int n = 5, sum = 0;</code></li>
<li><code>i &lt;= n</code> lee <code>scores[5]</code>, fuera del arreglo. Corrección: <code>i &lt; n</code>.</li>
<li><code>if (sum = 0)</code> asigna 0 a <code>sum</code>: borra la suma y la condición vale 0, falso. Corrección: <code>if (sum == 0)</code>.</li>
<li><code>sum / n</code> divide enteros: 392 / 5 da 78 y se pierde el .4. Corrección: <code>double avg = (double)sum / n;</code></li>
<li><code>%d</code> espera un <code>int</code> y recibe un <code>double</code>: imprime cualquier cosa. Corrección: <code>printf("Average: %.2f\n", avg);</code></li></ol>
<p>Programa corregido: 70 + 85 + 90 + 65 + 82 = 392, y 392 / 5 = 78.4.</p>
<pre>Average: 78.40</pre>
<p>Con <code>-Wall</code>, gcc avisa del <code>=</code> dentro del <code>if</code> y del <code>%d</code> con un <code>double</code>. Los otros tres suelen pasar en silencio: por eso hay que saber encontrarlos leyendo.</p>
<p><b>Puntos.</b> 1.5 por cada error bien identificado y corregido (7.5). Salida correcta con dos decimales: 2.5.</p>`],
[R`Write a function <code>int count_words(const char s[])</code> that returns the number of words in <code>s</code>. A word is a maximal run of characters that are not spaces. There may be several spaces in a row, and spaces at the beginning or at the end. Examples: <code>count_words("  to be   or not ")</code> returns 4 and <code>count_words("")</code> returns 0.`,10,
R`<p>Contar espacios no sirve: hay espacios repetidos y en los bordes. Lo que sí identifica a una palabra es su <b>comienzo</b>: un carácter que no es espacio y que viene después de un espacio o está al principio. Una variable recuerda si estamos dentro de una palabra.</p>
${code(R`int count_words(const char s[]) {
    int count = 0, inside = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == ' ')
            inside = 0;
        else if (!inside) {
            inside = 1;
            count++;
        }
    }
    return count;
}`)}
<p>Con <code>"  to be   or not "</code>: <code>count</code> sube en la <code>t</code>, la <code>b</code>, la <code>o</code> y la <code>n</code>, que son los cuatro comienzos. Las segundas letras no cuentan porque <code>inside</code> ya vale 1. Con <code>""</code> el bucle no corre y devuelve 0.</p>
<p><b>Puntos.</b> Recorrido hasta <code>'\0'</code>: 2. Variable de estado inicializada: 2. Volver a 0 al ver un espacio: 2. Contar solo en el comienzo de cada palabra: 3. <code>return</code> fuera del bucle: 1. Una solución que cuenta espacios y suma 1 recibe a lo más 3.</p>`]
],
cards:[
[R`Comando para compilar <code>prog.c</code> con avisos y correrlo`,R`<code>gcc -Wall -g prog.c -o prog</code> y después <code>./prog</code>. Si no hay ejecutable nuevo, hubo un error de compilación.`],
[R`<code>7 / 2</code>, <code>7 / 2.0</code>, <code>-7 / 2</code> y <code>7 % 2</code> en C`,R`3, 3.5, −3 y 1. Con dos enteros la división corta hacia cero; basta un <code>double</code> para que sea real.`],
[R`Formatos de <code>printf</code> para <code>int</code>, <code>double</code>, <code>char</code> y string`,R`<code>%d</code>, <code>%f</code> (o <code>%.2f</code> para dos decimales), <code>%c</code> y <code>%s</code>. Usar el formato equivocado es comportamiento indefinido.`],
[R`¿Cuántos bytes ocupa <code>char s[] = "data";</code>?`,R`5: cuatro letras más el <code>'\0'</code> del final. <code>strlen(s)</code> da 4 y <code>sizeof(s)</code> da 5.`],
[R`Diferencia entre <code>'a'</code> y <code>"a"</code>`,R`<code>'a'</code> es un <code>char</code>: el número 97. <code>"a"</code> es un arreglo de dos <code>char</code>: <code>'a'</code> y <code>'\0'</code>.`],
[R`Convertir el carácter de un dígito en su valor`,R`<code>c - '0'</code>. Por ejemplo <code>'7' - '0'</code> es 7, porque los códigos de los dígitos son consecutivos.`],
[R`Cómo comparar y copiar strings`,R`<code>strcmp(s, t) == 0</code> si son iguales; <code>strcpy(dst, src)</code> para copiar, con lugar para el <code>'\0'</code>. Los operadores <code>==</code> y <code>=</code> no trabajan con el contenido.`],
[R`¿Qué pasa al leer <code>a[n]</code> en un arreglo de <code>n</code> elementos?`,R`Comportamiento indefinido: C no revisa límites, así que <code>a[n]</code> puede dar basura, cortar el programa o parecer que funciona. En el examen se responde con el término, no con un número.`],
[R`Valor de una variable local sin inicializar`,R`Indeterminado: lo que hubiera en esa memoria. No es 0. Leerla es un error aunque compile.`]
],
q:[
[R`What does <code>printf("%d", 17 % 5 * 2);</code> print?`,[R`4`,R`7`,R`3`,R`6`],R`<code>%</code> y <code>*</code> tienen la misma prioridad y van de izquierda a derecha: 17 % 5 es 2, por 2 da 4. El 7 sale de calcular 17 % 10.`],
[R`What does this code print?${code(R`double x = 1 / 4;
printf("%.2f", x);`)}`,[R`0.00`,R`0.25`,R`0`,R`1.00`],R`La división se hace entre dos enteros y da 0. Recién después ese 0 se convierte a <code>double</code> para guardarlo. El tipo de la variable de la izquierda no influye en la cuenta de la derecha.`],
[R`What does this code print?${code(R`char c = 'A' + 2;
printf("%c %d", c, c);`)}`,[R`C 67`,R`C 2`,R`A2 67`,R`67 C`],R`<code>'A'</code> vale 65, así que <code>c</code> vale 67. El mismo valor se muestra como carácter con <code>%c</code> y como número con <code>%d</code>.`],
[R`What does this code print?${code(R`int n = 1234, r = 0;
while (n > 0) {
    r = r * 10 + n % 10;
    n /= 10;
}
printf("%d", r);`)}`,[R`4321`,R`1234`,R`10`,R`432`],R`<code>n % 10</code> saca el último dígito y <code>n /= 10</code> lo elimina. <code>r</code> pasa por 4, 43, 432, 4321. Es el patrón para trabajar con los dígitos de un entero.`],
[R`What does this code print?${code(R`char s[] = "hello";
s[2] = '\0';
printf("%zu %zu", strlen(s), sizeof(s));`)}`,[R`2 6`,R`2 3`,R`5 6`,R`2 5`],R`El arreglo se creó con 6 casillas (5 letras y el <code>'\0'</code>) y eso no cambia. <code>strlen</code> se detiene en el primer <code>'\0'</code>, que ahora está en la posición 2.`],
[R`Which condition is true exactly when the strings <code>s</code> and <code>t</code> have the same content?`,[R`<code>strcmp(s, t) == 0</code>`,R`<code>s == t</code>`,R`<code>strcmp(s, t)</code>`,R`<code>*s == *t</code>`],R`<code>strcmp</code> devuelve 0 cuando son iguales. <code>s == t</code> compara direcciones, <code>strcmp(s, t)</code> sola es verdadera cuando son <b>distintos</b>, y <code>*s == *t</code> solo compara la primera letra.`],
[R`After <code>int a[4] = {1, 2};</code>, what is <code>a[0] + a[1] + a[2] + a[3]</code>?`,[R`3`,R`an indeterminate value`,R`1`,R`it does not compile`],R`Cuando el inicializador tiene menos valores que el arreglo, el resto se llena con ceros. Solo un arreglo local <b>sin</b> inicializador queda con basura.`],
[R`What does this code print?${code(R`int a = 5, b;
b = a++ + 2;
printf("%d %d", a, b);`)}`,[R`6 7`,R`6 8`,R`5 7`,R`5 8`],R`<code>a++</code> entrega el valor viejo (5) y después incrementa. <code>b</code> es 5 + 2 = 7 y <code>a</code> termina en 6. Con <code>++a</code> sería 6 8.`],
[R`What does this code print?${code(R`int i, count = 0;
for (i = 0; i < 10; i++);
    count++;
printf("%d %d", i, count);`)}`,[R`10 1`,R`10 10`,R`9 10`,R`9 1`],R`El <code>;</code> después del paréntesis es el cuerpo del <code>for</code>: un cuerpo vacío. El bucle da 10 vueltas sin hacer nada y deja <code>i</code> en 10. <code>count++</code> corre una sola vez; la sangría no cuenta.`],
[R`What does this code print?${code(R`int s = 0;
for (int i = 0; i < 6; i++) {
    if (i % 2 == 0)
        continue;
    for (int j = 0; j < i; j++)
        s += j;
}
printf("%d", s);`)}`,[R`13`,R`9`,R`15`,R`35`],R`<code>continue</code> salta los pares, así que el bucle interno corre con i = 1, 3, 5 y suma 0, luego 0 + 1 + 2 = 3, luego 0 + 1 + 2 + 3 + 4 = 10. Total 13. El 9 sale de sumar los valores de <code>i</code> en lugar de los de <code>j</code>.`],
[R`Which declaration makes <code>strcpy(dst, "data");</code> safe?`,[R`<code>char dst[5];</code>`,R`<code>char dst[4];</code>`,R`<code>char *dst;</code>`,R`<code>char dst[] = "";</code>`],R`Se copian 5 bytes: cuatro letras y el <code>'\0'</code>. <code>dst[4]</code> se queda corto por uno, <code>char *dst</code> no apunta a ninguna memoria tuya y <code>char dst[] = ""</code> tiene una sola casilla.`],
[R`Which of these mistakes makes <code>gcc</code> stop with an error and produce no executable?`,[R`a missing semicolon at the end of a statement`,R`reading <code>a[10]</code> when <code>int a[10];</code>`,R`dividing by an <code>int</code> variable that holds 0`,R`printing an <code>int</code> that was never assigned`],R`El compilador revisa la gramática y los tipos, no los valores. Los otros tres compilan (a lo más con un aviso) y fallan, o parecen funcionar, recién al correr.`]
]
};
PLUS.k1={
d:R`<h3>El mapa de la memoria</h3>
<p>Cuando tu programa corre, su memoria está repartida en zonas con reglas distintas. La pregunta que ordena todo el curso es: <b>¿quién decide cuándo nace y cuándo muere cada dato?</b></p>
<svg viewBox="0 0 340 196" role="img" aria-label="Mapa de la memoria de un programa: código, datos globales y static, heap que crece cuando llamas a malloc, espacio libre, y stack que crece con cada llamada a función">
<rect x="10" y="8" width="120" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="70" y="28" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">código</text>
<rect x="10" y="38" width="120" height="30" fill="none" stroke="#d09bff" stroke-width="2"/>
<text x="70" y="58" font-size="14" text-anchor="middle" fill="#d09bff" stroke="none">globales</text>
<rect x="10" y="68" width="120" height="40" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="70" y="93" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">heap</text>
<rect x="10" y="108" width="120" height="36" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
<path d="M70 110 V118" fill="none" stroke="#a2e8a6" stroke-width="1.5"/><path d="M65 114 L70 121 L75 114" fill="none" stroke="#a2e8a6" stroke-width="1.5"/>
<path d="M70 142 V134" fill="none" stroke="#6db5ff" stroke-width="1.5"/><path d="M65 138 L70 131 L75 138" fill="none" stroke="#6db5ff" stroke-width="1.5"/>
<rect x="10" y="144" width="120" height="44" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="70" y="171" font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none">stack</text>
<text x="142" y="28" font-size="13" fill="currentColor" stroke="none">las instrucciones</text>
<text x="142" y="58" font-size="13" fill="currentColor" stroke="none">viven todo el programa</text>
<text x="142" y="86" font-size="13" fill="currentColor" stroke="none">malloc lo pide, free lo</text>
<text x="142" y="102" font-size="13" fill="currentColor" stroke="none">devuelve: decides tú</text>
<text x="142" y="130" font-size="13" fill="currentColor" stroke="none">libre</text>
<text x="142" y="164" font-size="13" fill="currentColor" stroke="none">locales y parámetros:</text>
<text x="142" y="180" font-size="13" fill="currentColor" stroke="none">nacen y mueren solos</text>
</svg>
<ul><li><b>Stack</b>: variables locales y parámetros. Automático.</li>
<li><b>Heap</b>: lo que pides con <code>malloc</code>. Manual.</li>
<li><b>Globales y <code>static</code></b>: existen desde que el programa arranca hasta que termina.</li></ul>
<h3>Un marco por llamada</h3>
<p>Cada vez que llamas a una función, se apila un <b>marco</b> (stack frame): un bloque con sus parámetros, sus variables locales y el lugar al que debe volver. Cuando la función hace <code>return</code>, su marco se desapila y esa memoria queda disponible para la próxima llamada. Siempre se quita el último que se puso, y por eso se llama stack (pila).</p>
<p>Dos funciones pueden tener variables con el mismo nombre sin estorbarse: cada una vive en su marco. Y la misma función llamada dos veces tiene dos marcos distintos, cada uno con sus valores.</p>
<h3>C pasa copias</h3>
<p>Un parámetro es una variable nueva en el marco de la función llamada, que arranca con una <b>copia</b> del argumento. Cambiar el parámetro no toca el original. Si quieres que una función modifique una variable de quien la llama, le pasas la <b>dirección</b> de esa variable: la copia de una dirección sigue llevando al mismo lugar.</p>
${code(R`#include <stdio.h>

void swap(int *x, int *y) {
    int t = *x;
    *x = *y;
    *y = t;
}

int main(void) {
    int a = 1, b = 2;
    swap(&a, &b);
    printf("%d %d\n", a, b);   // 2 1
    return 0;
}`)}
<svg viewBox="0 0 340 176" role="img" aria-label="Dos marcos en el stack: el de main con a y b, y encima el de swap con x, y, t. x guarda la dirección de a e y guarda la dirección de b">
<rect x="10" y="10" width="320" height="64" rx="8" fill="none" stroke="#6db5ff" stroke-width="2" stroke-dasharray="6 5"/>
<text x="46" y="47" font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none">swap</text>
<rect x="96" y="24" width="56" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="124" y="46" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">x</text>
<rect x="186" y="24" width="56" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="214" y="46" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">y</text>
<rect x="262" y="24" width="56" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="290" y="46" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">t = 1</text>
<rect x="10" y="104" width="320" height="62" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="46" y="140" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">main</text>
<rect x="96" y="118" width="66" height="34" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="129" y="140" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">a = 1</text>
<rect x="186" y="118" width="66" height="34" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="219" y="140" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b = 2</text>
<path d="M124 58 V110" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M118 103 L124 114 L130 103" fill="none" stroke="#ffc07a" stroke-width="2"/>
<path d="M214 58 V110" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M208 103 L214 114 L220 103" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="290" y="94" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">justo al entrar</text>
</svg>
<p><code>x</code> e <code>y</code> son locales de <code>swap</code> y mueren al volver, pero lo que escribieron a través de <code>*x</code> y <code>*y</code> quedó en el marco de <code>main</code>, que sigue vivo. Esa es la única forma en que una función cambia variables ajenas.</p>
<h3>Los arreglos viajan como dirección</h3>
<p>Al pasar un arreglo no se copian sus elementos: se copia la dirección del primero. Por eso una función que hace <code>a[i] = 0</code> modifica el arreglo original, y por eso adentro no hay forma de saber cuántos elementos tiene. <code>sizeof(a)</code> dentro de la función mide una dirección (8 bytes), no el arreglo. El tamaño viaja aparte, en un parámetro <code>n</code>.</p>
<h3>Tiempo de vida: el error del puntero colgante</h3>
<p>Una variable local existe solo mientras su marco está en el stack. Si una función devuelve la dirección de una de sus locales, quien la recibe tiene un <b>puntero colgante</b> (dangling pointer): apunta a un lugar que la próxima llamada va a reutilizar.</p>
${code(R`int *malo(void) {
    int x = 7;
    return &x;      // x deja de existir al volver
}`)}
<p>Lo traicionero es que a veces "funciona": la memoria no se borra al volver, solo queda disponible, y el 7 puede seguir ahí hasta que otra llamada lo pise. Hay tres salidas correctas: devolver el <b>valor</b> en vez de la dirección; que quien llama entregue el lugar donde escribir (un arreglo suyo o <code>&amp;resultado</code>); o pedir la memoria en el heap, que sobrevive al <code>return</code>.</p>
<p>Una local declarada <code>static</code> es la excepción: se guarda con las globales, se inicializa una sola vez y conserva su valor entre llamadas.</p>
<h3>Recursión: profundidad es memoria</h3>
<p>Cada llamada recursiva apila un marco más y ninguno se libera hasta llegar al caso base. Una recursión de profundidad \(n\) usa memoria \(\Theta(n)\) en el stack, aunque no declares ningún arreglo. El stack es chico (unos pocos megabytes), así que una recursión que nunca llega al caso base, o un arreglo local gigante, terminan en <b>stack overflow</b>: el sistema corta el programa con un <i>segmentation fault</i>.</p>
<p>No confundas dos cantidades: cuántas llamadas se hacen en total (eso es tiempo) y cuántos marcos hay a la vez en el peor momento (eso es memoria).</p>
<h3>Cómo aparece en el examen</h3>
<p>"Draw the stack when the program reaches this line", "what does this print?" y "what is wrong with this function?". Método: dibuja una caja por cada llamada activa, con main abajo; adentro, una casilla por parámetro y por local; una flecha por cada dirección guardada. Al llegar a un <code>return</code>, tacha la caja entera y todas las flechas que apuntaban hacia adentro: si alguna sigue en uso, encontraste el error.</p>`,
ex:[
[R`Una copia y una dirección`,R`What does this program print?${code(R`#include <stdio.h>

void add_bonus(int salary, int *total) {
    salary += 500;
    *total += salary;
}

int main(void) {
    int salary = 3000, total = 0;
    add_bonus(salary, &total);
    add_bonus(salary, &total);
    printf("%d %d\n", salary, total);
    return 0;
}`)}`,
R`<p>Hay dos variables llamadas <code>salary</code>: la de <code>main</code> y el parámetro de <code>add_bonus</code>. El parámetro recibe una copia; <code>total</code>, en cambio, llega como dirección.</p>
<ol><li>Primera llamada: el <code>salary</code> local arranca en 3000 y sube a 3500. <code>*total += 3500</code> escribe en el <code>total</code> de <code>main</code>: 3500. El marco desaparece, con su <code>salary</code> de 3500.</li>
<li>Segunda llamada: marco nuevo, copia nueva. Vuelve a arrancar en 3000, sube a 3500, y <code>total</code> pasa a 7000.</li>
<li>En <code>main</code>, <code>salary</code> nunca cambió.</li></ol>
<p>Imprime <b>3000 7000</b>.</p>`],
[R`Arreglo, tamaño y un entero`,R`What does this program print?${code(R`#include <stdio.h>

void update(int a[], int n, int k) {
    for (int i = 0; i < n; i++)
        a[i] += k;
    k = 0;
    n = 0;
}

int main(void) {
    int v[3] = {1, 2, 3};
    int n = 3, k = 10;
    update(v, n, k);
    printf("%d %d %d %d %d\n", v[0], v[1], v[2], n, k);
    return 0;
}`)}`,
R`<p>Los tres argumentos se pasan por copia, pero se copian cosas distintas.</p>
<ul><li><code>a</code> recibe la dirección de <code>v[0]</code>. <code>a[i] += k</code> escribe en el arreglo de <code>main</code>: queda 11, 12, 13.</li>
<li><code>n</code> y <code>k</code> son copias de dos enteros. Ponerlas en 0 al final solo cambia el marco de <code>update</code>.</li></ul>
<p>Imprime <b>11 12 13 3 10</b>. Regla para el examen: lo que una función cambia afuera es siempre algo alcanzado a través de una dirección, con <code>*p</code> o con <code>a[i]</code>.</p>`],
[R`Contar marcos en una recursión`,R`Consider this function.${code(R`int sum_to(int n) {
    if (n == 0)
        return 0;
    return n + sum_to(n - 1);
}`)}(a) Draw the stack at the deepest point of the call <code>sum_to(3)</code> made from <code>main</code>. How many frames of <code>sum_to</code> are there?<br>(b) In what order do the calls return, and with which values?<br>(c) What happens with <code>sum_to(-1)</code>?`,
R`<p><b>(a)</b> Cada llamada queda esperando a la siguiente, así que los marcos se acumulan hasta el caso base. De abajo hacia arriba: <code>main</code>, <code>sum_to</code> con n = 3, n = 2, n = 1 y n = 0. Son <b>4 marcos</b> de <code>sum_to</code>; en general, n + 1.</p>
<p><b>(b)</b> Vuelven en orden inverso al que se llamaron: la de n = 0 devuelve 0; la de n = 1 devuelve 1 + 0 = 1; la de n = 2 devuelve 2 + 1 = 3; la de n = 3 devuelve 3 + 3 = <b>6</b>.</p>
<p><b>(c)</b> −1, −2, −3, ... nunca pasa por 0. Cada llamada apila un marco y ninguna vuelve: el stack se llena y el programa termina con un stack overflow. Con <code>if (n &lt;= 0)</code> como caso base, la función es segura para cualquier entrada.</p>`],
[R`Devolver un texto sin dejarlo colgando`,R`This function compiles (with a warning) but is wrong. Explain why, and give two correct ways to get the same result.${code(R`char *make_greeting(void) {
    char msg[20] = "hello";
    return msg;
}`)}`,
R`<p><code>msg</code> es un arreglo local: sus 20 bytes están en el marco de <code>make_greeting</code>. La función devuelve la dirección de ese arreglo y en ese mismo instante el marco se desapila. Quien llama recibe un puntero colgante; usarlo es comportamiento indefinido. gcc lo avisa: <i>function returns address of local variable</i>.</p>
<p><b>Arreglo 1: quien llama pone la memoria.</b> El arreglo vive en el marco de quien llama, que sigue activo.</p>
${code(R`void make_greeting(char out[]) {
    strcpy(out, "hello");
}

int main(void) {
    char msg[20];
    make_greeting(msg);
    printf("%s\n", msg);   // hello
    return 0;
}`)}
<p><b>Arreglo 2: memoria del heap.</b> Sobrevive al <code>return</code>, y quien la recibe queda a cargo de liberarla.</p>
${code(R`char *make_greeting(void) {
    char *msg = malloc(20);
    if (msg != NULL)
        strcpy(msg, "hello");
    return msg;
}`)}
<p>En el segundo arreglo, <code>msg</code> (la variable) también muere al volver. No importa: lo que se devuelve es su <b>valor</b>, la dirección de un bloque del heap que sigue existiendo.</p>`]
],
mist:[
[R`Esperar que una función cambie una variable que recibió por copia`,R`<code>void reset(int n) { n = 0; }</code> pone en 0 su copia y nada más. Para cambiar el original hacen falta las dos mitades: el parámetro es <code>int *n</code> y se escribe con <code>*n = 0</code>, y la llamada es <code>reset(&amp;x)</code>. Si falta el <code>&amp;</code> en la llamada, gcc avisa; léelo.`],
[R`Devolver la dirección de una variable local`,R`<code>return &amp;x;</code> o <code>return arr;</code>, con <code>x</code> o <code>arr</code> locales, entregan una dirección cuyo marco se destruye en ese instante. Devuelve el valor, escribe en memoria que te pasó quien llama, o usa <code>malloc</code>.`],
[R`"Lo probé y funcionó"`,R`Un puntero colgante puede seguir mostrando el valor viejo porque nadie ha reutilizado esa memoria todavía. Basta agregar una llamada a otra función (hasta un <code>printf</code>) para que cambie. Que un programa con comportamiento indefinido dé la salida esperada una vez no demuestra nada; en el examen, la respuesta es "undefined behaviour".`],
[R`Calcular el largo con <code>sizeof</code> dentro de la función`,R`Con <code>void f(int a[])</code>, <code>sizeof(a) / sizeof(a[0])</code> da 2 en una máquina de 64 bits (8 bytes de la dirección entre 4 del <code>int</code>), tenga el arreglo 3 elementos o 3000. Esa cuenta solo sirve en el lugar donde el arreglo fue declarado. A las funciones se les pasa <code>n</code>.`],
[R`Un caso base que se puede saltar`,R`Con <code>if (n == 0) return 0;</code> y un paso <code>f(n - 2)</code>, cualquier <code>n</code> impar pasa de 1 a −1 y sigue bajando hasta el stack overflow. Escribe el caso base con desigualdad (<code>n &lt;= 0</code>) y revisa que <b>toda</b> entrada llegue a él.`]
],
fr:[
[R`Consider this program.${code(R`#include <stdio.h>

void step(int *p, int q) {
    *p = *p + q;
    q = q * 2;
    printf("step: %d %d\n", *p, q);
}

int twice(int x) {
    step(&x, x);
    step(&x, 1);
    return x;
}

int main(void) {
    int a = 3;
    int b = twice(a);
    printf("main: %d %d\n", a, b);
    return 0;
}`)}(a) Write exactly what it prints.<br>(b) List the frames on the stack, from bottom to top, at the moment the first <code>printf</code> inside <code>step</code> runs, with the value of every variable in each frame.`,10,
R`<p><b>(a)</b></p>
<ol><li><code>twice(a)</code> recibe una copia: su <code>x</code> vale 3.</li>
<li><code>step(&amp;x, x)</code>: <code>p</code> apunta a la <code>x</code> de <code>twice</code> y <code>q</code> es una copia, 3. <code>*p</code> pasa a 6; <code>q</code> pasa a 6. Imprime <code>step: 6 6</code>.</li>
<li><code>step(&amp;x, 1)</code>: <code>*p</code> pasa a 7; <code>q</code> pasa a 2. Imprime <code>step: 7 2</code>.</li>
<li><code>twice</code> devuelve 7. La <code>a</code> de <code>main</code> nunca se tocó.</li></ol>
<pre>step: 6 6
step: 7 2
main: 3 7</pre>
<p><b>(b)</b> De abajo hacia arriba:</p>
<ul><li><code>main</code>: <code>a</code> = 3; <code>b</code> todavía sin valor.</li>
<li><code>twice</code>: <code>x</code> = 6 (ya modificada a través de <code>p</code>).</li>
<li><code>step</code>: <code>p</code> = dirección de la <code>x</code> de <code>twice</code>; <code>q</code> = 6.</li></ul>
<p><b>Puntos.</b> (a) Cada línea de salida: 2 (6 en total). (b) Tres marcos en el orden correcto: 2. <code>p</code> apunta a la <code>x</code> de <code>twice</code> y no a <code>a</code>: 1. <code>b</code> sin valor en ese momento: 1.</p>`],
[R`A C function can return only one value. Write a function <code>void min_max(const int a[], int n, int *min, int *max)</code> that stores the smallest and the largest element of <code>a</code> in the variables that <code>min</code> and <code>max</code> point to. Assume <code>n</code> is at least 1. Then write a <code>main</code> that calls it on the array <code>{4, -2, 9, 7}</code> and prints both results.`,10,
R`<p>La técnica se llama parámetros de salida: quien llama declara las variables y pasa sus direcciones; la función escribe ahí.</p>
${code(R`#include <stdio.h>

void min_max(const int a[], int n, int *min, int *max) {
    *min = a[0];
    *max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *min)
            *min = a[i];
        if (a[i] > *max)
            *max = a[i];
    }
}

int main(void) {
    int v[] = {4, -2, 9, 7};
    int lo, hi;
    min_max(v, 4, &lo, &hi);
    printf("%d %d\n", lo, hi);   // -2 9
    return 0;
}`)}
<p><code>lo</code> y <code>hi</code> pueden declararse sin valor inicial porque la función les escribe antes de que nadie las lea. Los dos mínimos arrancan en <code>a[0]</code> y no en 0: con un arreglo de puros positivos, un mínimo inicial de 0 daría una respuesta falsa.</p>
<p><b>Puntos.</b> Inicializar con <code>a[0]</code>: 2. Bucle correcto: 2. Escribir con <code>*min</code> y <code>*max</code> (y no reasignar los punteros): 3. En <code>main</code>, declarar dos <code>int</code> y pasar <code>&amp;lo</code>, <code>&amp;hi</code>: 2. Imprimir: 1. Declarar <code>int *lo;</code> sin memoria y pasarlo tal cual pierde los 2 puntos de la llamada.</p>`],
[R`Consider this function.${code(R`int f(int n) {
    if (n <= 1)
        return n;
    return f(n - 1) + f(n - 2);
}`)}(a) What does <code>f(5)</code> return?<br>(b) How many calls to <code>f</code> are made in total when computing <code>f(5)</code>, including the first one?<br>(c) What is the largest number of frames of <code>f</code> on the stack at the same time?<br>(d) In terms of <code>n</code>, how does the stack space grow? Explain why your answers to (b) and (c) are so different.`,10,
R`<p><b>(a)</b> f(0) = 0, f(1) = 1, f(2) = 1, f(3) = 2, f(4) = 3, <b>f(5) = 5</b>.</p>
<p><b>(b)</b> Sea \(C(n)\) el número de llamadas. \(C(0)=C(1)=1\) y \(C(n)=1+C(n-1)+C(n-2)\). Entonces \(C(2)=3\), \(C(3)=5\), \(C(4)=9\), \(C(5)=\) <b>15</b>.</p>
<p><b>(c)</b> <b>5</b>. La cadena más larga de llamadas pendientes es f(5), f(4), f(3), f(2), f(1). Cuando f(4) termina, todos sus marcos ya se desapilaron; recién entonces arranca f(3), que reutiliza ese mismo espacio.</p>
<p><b>(d)</b> El stack crece como \(\Theta(n)\): solo cuenta la rama más profunda, porque las dos llamadas recursivas no están activas a la vez. El número de llamadas mide <b>tiempo</b> y crece de forma exponencial, porque se suman todas las ramas. Memoria es el máximo simultáneo; tiempo es el total.</p>
<p><b>Puntos.</b> (a) 2. (b) 3 (1 por plantear la cuenta, 2 por el 15). (c) 2. (d) \(\Theta(n)\): 1; explicación de máximo simultáneo contra total: 2.</p>`],
[R`Consider this program.${code(R`#include <stdlib.h>

int counter = 0;

int *make(int n) {
    static int calls = 0;
    int *p = malloc(n * sizeof(int));
    calls++;
    counter += n;
    return p;
}

int main(void) {
    int *a = make(3);
    int *b = make(5);
    b[0] = counter;
    free(a);
    return 0;
}`)}(a) For each of <code>counter</code>, <code>calls</code>, <code>p</code>, <code>a</code>, and the block that <code>a</code> points to, say in which region of memory it lives.<br>(b) What are the values of <code>counter</code> and <code>calls</code> when <code>main</code> reaches <code>return 0</code>?<br>(c) <code>make</code> returns <code>p</code>, a local variable. Is the returned pointer dangling? Explain.<br>(d) Does the program leak memory? If so, how many bytes, assuming 4-byte <code>int</code>?`,10,
R`<p><b>(a)</b> <code>counter</code>: zona de globales. <code>calls</code>: también, por ser <code>static</code>, aunque solo se pueda nombrar dentro de <code>make</code>. <code>p</code>: stack, en el marco de <code>make</code>. <code>a</code>: stack, en el marco de <code>main</code>. El bloque de 3 enteros: heap.</p>
<p><b>(b)</b> <code>counter</code> = 3 + 5 = <b>8</b>. <code>calls</code> = <b>2</b>: se inicializa una sola vez y conserva su valor entre llamadas.</p>
<p><b>(c)</b> No. Lo que muere al volver es la variable <code>p</code>. La función devuelve una copia de su <b>valor</b>, que es la dirección de un bloque del heap, y ese bloque sigue vivo hasta que alguien llame a <code>free</code>. Sería colgante si devolviera <code>&amp;p</code> o la dirección de un arreglo local.</p>
<p><b>(d)</b> Sí. El bloque de <code>b</code> nunca se libera: 5 × 4 = <b>20 bytes</b>. Falta <code>free(b);</code> antes del <code>return</code>.</p>
<p><b>Puntos.</b> (a) 1 por cada ubicación (5). (b) 2. (c) 2: uno por "no", uno por distinguir la variable del bloque. (d) 1.</p>`]
],
cards:[
[R`¿Qué se guarda en el stack?`,R`Los parámetros y las variables locales de cada llamada activa. Se crea y se libera solo, al entrar y salir de cada función.`],
[R`¿Qué se guarda en el heap?`,R`Los bloques pedidos con <code>malloc</code>. Viven hasta que alguien llama a <code>free</code>, sin importar qué función los pidió.`],
[R`Marco (stack frame)`,R`El bloque de memoria de <b>una</b> llamada: parámetros, locales y dirección de retorno. Se apila al llamar y se desapila en el <code>return</code>.`],
[R`¿Cómo pasa C los argumentos?`,R`Siempre por copia. Para que una función modifique una variable ajena, se le pasa su dirección (<code>&amp;x</code>) y la función escribe con <code>*p</code>.`],
[R`¿Qué recibe una función cuando le pasas un arreglo?`,R`La dirección del primer elemento. Puede modificar el arreglo original, pero no conoce su tamaño: se pasa <code>n</code> aparte.`],
[R`Puntero colgante (dangling pointer)`,R`Un puntero a memoria que ya no es válida: una local cuyo marco se desapiló, o un bloque ya liberado. Usarlo es comportamiento indefinido aunque a veces "funcione".`],
[R`Stack overflow`,R`El stack se llena: recursión que no llega al caso base, recursión muy profunda o arreglos locales enormes. El programa termina con un segmentation fault.`],
[R`Variable local <code>static</code>`,R`Vive con las globales: se inicializa una vez y conserva su valor entre llamadas. Solo se puede nombrar dentro de su función.`],
[R`Memoria que usa una recursión de profundidad \(n\)`,R`\(\Theta(n)\) de stack: un marco por cada llamada pendiente. Cuenta el máximo de marcos simultáneos, no el total de llamadas.`]
],
q:[
[R`Inside a function, <code>int *p = malloc(4 * sizeof(int));</code> runs. Where do <code>p</code> and the four ints live?`,[R`<code>p</code> on the stack, the ints on the heap`,R`both on the heap`,R`both on the stack`,R`<code>p</code> on the heap, the ints on the stack`],R`<code>p</code> es una variable local como cualquier otra: va en el marco. Lo que <code>malloc</code> reservó está en el heap, y <code>p</code> solo guarda su dirección.`],
[R`What does this program print?${code(R`void g(int *p, int x) {
    x = *p;
    *p = x + 1;
}

int main(void) {
    int a = 5, b = 9;
    g(&a, b);
    printf("%d %d", a, b);
}`)}`,[R`6 9`,R`6 5`,R`5 9`,R`10 9`],R`<code>x</code> es una copia de <code>b</code>: al asignarle 5, <code>b</code> no cambia. <code>*p = x + 1</code> escribe 6 en <code>a</code>. El 6 5 sale de creer que <code>x = *p</code> modifica <code>b</code>.`],
[R`When a function returns, the memory of its local variables`,[R`is released for reuse by later calls`,R`is filled with zeros`,R`is moved to the heap`,R`stays reserved until the program ends`],R`Desapilar un marco solo mueve el tope del stack. Nadie borra el contenido: por eso un puntero colgante puede mostrar el valor viejo un rato, hasta que otra llamada escriba ahí.`],
[R`What does the call <code>r(3)</code> print?${code(R`void r(int n) {
    if (n == 0)
        return;
    printf("%d", n);
    r(n - 1);
    printf("%d", n);
}`)}`,[R`321123`,R`321`,R`123321`,R`321321`],R`El primer <code>printf</code> corre al bajar (3, 2, 1). El segundo corre cuando cada llamada retoma, y los marcos se desapilan en orden inverso: 1, 2, 3. Cada marco recuerda su propio <code>n</code>.`],
[R`On a 64-bit machine with 4-byte <code>int</code>, what does this program print?${code(R`void show(int a[]) {
    printf("%zu", sizeof(a) / sizeof(a[0]));
}

int main(void) {
    int v[10];
    show(v);
}`)}`,[R`2`,R`10`,R`40`,R`1`],R`Dentro de <code>show</code>, <code>a</code> es una dirección de 8 bytes; dividida por los 4 de un <code>int</code> da 2. El tamaño del arreglo no viaja con él. gcc avisa de este error con <code>-Wall</code>.`],
[R`What does this program print?${code(R`int next_id(void) {
    static int id = 0;
    id++;
    return id;
}

int main(void) {
    next_id();
    next_id();
    printf("%d", next_id());
}`)}`,[R`3`,R`1`,R`2`,R`0`],R`Una local <code>static</code> se inicializa una sola vez y conserva su valor entre llamadas: 1, 2, 3. Sin <code>static</code>, cada llamada crearía una <code>id</code> nueva en 0 y siempre devolvería 1.`],
[R`A function computes \(1+2+\dots+n\) with the recursion <code>return n + sum_to(n - 1);</code> and base case <code>n == 0</code>. Compared with a loop that does the same, the recursive version uses`,[R`\(\Theta(n)\) stack space instead of \(\Theta(1)\)`,R`\(\Theta(n^2)\) time instead of \(\Theta(n)\)`,R`\(\Theta(n)\) heap space instead of \(\Theta(1)\)`,R`the same memory, since both use one <code>int</code>`],R`Las dos hacen \(\Theta(n)\) sumas. La diferencia es que la recursiva mantiene n + 1 marcos apilados en el peor momento, y el bucle usa un solo marco con dos variables.`],
[R`Which function returns a pointer that the caller can safely use?`,[R`<code>int *f(void) { int *p = malloc(sizeof(int)); *p = 7; return p; }</code>`,R`<code>int *f(void) { int x = 7; int *p = &amp;x; return p; }</code>`,R`<code>int *f(void) { int a[1] = {7}; return a; }</code>`,R`<code>int *f(int x) { int *p = &amp;x; *p = 7; return p; }</code>`],R`Solo el bloque de <code>malloc</code> sobrevive al <code>return</code>. Una local, un arreglo local y un parámetro viven en el marco de <code>f</code>. Ojo con las versiones que pasan por un puntero intermedio: el compilador no siempre avisa, y el error es el mismo.`],
[R`What does this program print?${code(R`void swap(int *x, int *y) {
    int *t = x;
    x = y;
    y = t;
}

int main(void) {
    int a = 1, b = 2;
    swap(&a, &b);
    printf("%d %d", a, b);
}`)}`,[R`1 2`,R`2 1`,R`2 2`,R`1 1`],R`Esta función intercambia sus dos punteros locales, que son copias. Nunca escribe a través de ellos con <code>*x</code> o <code>*y</code>, así que <code>a</code> y <code>b</code> quedan intactas.`],
[R`What does this program print?${code(R`int x = 1;

void f(void) {
    int x = 5;
    x++;
}

void g(void) {
    x++;
}

int main(void) {
    f();
    g();
    g();
    printf("%d", x);
}`)}`,[R`3`,R`1`,R`8`,R`4`],R`Dentro de <code>f</code>, la <code>x</code> local tapa a la global: se incrementa una variable del marco que muere al volver. <code>g</code> no declara ninguna <code>x</code>, así que usa la global, dos veces: 1, 2, 3.`]
]
};
PLUS.k2={
d:R`<h3>Dirección y contenido</h3>
<p>Cada variable ocupa un lugar en la memoria, y ese lugar tiene un número: su <b>dirección</b> (address). Un puntero es una variable cuyo valor es una dirección. Con dos operadores se hace todo:</p>
<ul><li><code>&amp;x</code>: la dirección de <code>x</code>. "¿Dónde está?"</li>
<li><code>*p</code>: la variable que está en la dirección guardada en <code>p</code>. "Ve ahí." Sirve para leer y para escribir.</li></ul>
<p>El asterisco tiene dos papeles. En una declaración, <code>int *p;</code> dice que <code>p</code> guarda direcciones de <code>int</code>. En una expresión, <code>*p</code> sigue la flecha. El tipo importa: le dice al compilador cuántos bytes leer al llegar y cuánto avanzar al sumar.</p>
<p>La distinción que más puntos decide es entre mover la flecha y cambiar lo apuntado:</p>
${code(R`int x = 5, y = 9;
int *p = &x, *q = &y;
*p = *q;    // copia el valor: x pasa a 9
p = q;      // copia la dirección: p ahora apunta a y
*p = 1;     // y pasa a 1
printf("%d %d\n", x, y);   // 9 1`)}
<svg viewBox="0 0 340 150" role="img" aria-label="Estado final: x vale 9, y vale 1; q apunta a y, y p, que antes apuntaba a x, ahora también apunta a y">
<text x="16" y="47" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">p</text>
<rect x="34" y="24" width="64" height="36" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="16" y="117" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">q</text>
<rect x="34" y="94" width="64" height="36" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="236" y="24" width="64" height="36" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="268" y="48" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<text x="320" y="47" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">x</text>
<rect x="236" y="94" width="64" height="36" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="268" y="118" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<text x="320" y="117" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">y</text>
<circle cx="66" cy="42" r="4" fill="#6db5ff" stroke="none"/><circle cx="66" cy="112" r="4" fill="#6db5ff" stroke="none"/>
<path d="M66 112 H226" fill="none" stroke="#6db5ff" stroke-width="2"/><path d="M218 106 L230 112 L218 118" fill="none" stroke="#6db5ff" stroke-width="2"/>
<path d="M66 42 L224 102" fill="none" stroke="#a2e8a6" stroke-width="2"/><path d="M214 91 L228 104 L209 103" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<path d="M72 38 H230" fill="none" stroke="#ffc07a" stroke-width="1.5" stroke-dasharray="5 5"/>
<text x="160" y="30" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">antes de p = q</text>
</svg>
<p>Un puntero está en uno de tres estados: apunta a una variable viva; vale <code>NULL</code> (a propósito no apunta a nada); o contiene basura, porque nunca se le asignó o porque su destino ya murió. Solo en el primer estado se puede usar <code>*p</code>. Los otros dos son comportamiento indefinido, y solo <code>NULL</code> se puede detectar con un <code>if</code>: por eso un puntero que todavía no tiene destino se inicializa en <code>NULL</code>.</p>
<h3>Aritmética: se cuenta en elementos</h3>
<p><code>p + 1</code> no suma un byte: avanza al <b>siguiente elemento</b> del tipo apuntado. Con <code>int</code> de 4 bytes, si <code>p</code> guarda la dirección 1000, <code>p + 1</code> es 1004. Y el nombre de un arreglo, usado en una expresión, vale la dirección de su primer elemento. Juntando las dos cosas:</p>
<p><b><code>a[i]</code> es exactamente <code>*(a + i)</code>.</b></p>
<svg viewBox="0 0 340 128" role="img" aria-label="Un arreglo de cuatro enteros en las direcciones 1000, 1004, 1008 y 1012. p apunta al primero y p más 2 apunta al tercero, ocho bytes más adelante">
<rect x="40" y="34" width="65" height="38" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="105" y="34" width="65" height="38" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="170" y="34" width="65" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="235" y="34" width="65" height="38" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="72" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">10</text>
<text x="137" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">20</text>
<text x="202" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">30</text>
<text x="267" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">40</text>
<text x="72" y="24" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1000</text>
<text x="137" y="24" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1004</text>
<text x="202" y="24" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1008</text>
<text x="267" y="24" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1012</text>
<path d="M72 104 V80" fill="none" stroke="#6db5ff" stroke-width="2"/><path d="M66 88 L72 76 L78 88" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="72" y="120" font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none">p</text>
<path d="M202 104 V80" fill="none" stroke="#a2e8a6" stroke-width="2"/><path d="M196 88 L202 76 L208 88" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="202" y="120" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">p + 2</text>
</svg>
<p>Por eso los corchetes funcionan sobre cualquier puntero (<code>p[2]</code> es <code>*(p + 2)</code>) y un arreglo se puede recorrer moviendo un puntero:</p>
${code(R`int suma(const int *a, int n) {
    int s = 0;
    for (const int *p = a; p < a + n; p++)
        s += *p;
    return s;
}`)}
<p><code>a + n</code> es la dirección justo después del último elemento. Se puede calcular y comparar, pero no leer. Restar dos punteros al mismo arreglo da la cantidad de <b>elementos</b> entre ellos: <code>&amp;a[3] - &amp;a[1]</code> es 2. <code>const int *</code> promete que la función no va a escribir a través de ese puntero.</p>
<p>Cuidado con la prioridad: <code>*p++</code> es <code>*(p++)</code>, que entrega el valor apuntado y avanza el <b>puntero</b>; <code>(*p)++</code> incrementa el <b>valor</b> y deja el puntero quieto.</p>
<h3>Strings: arreglo o puntero</h3>
<p><code>char s[] = "hola";</code> crea un arreglo de 5 casillas con una copia del texto: se puede modificar. <code>char *t = "hola";</code> crea solo un puntero, que apunta a un texto guardado en una zona de solo lectura: <code>t[0] = 'H'</code> es comportamiento indefinido. Si no vas a modificarlo, decláralo <code>const char *</code> y el compilador te cuida.</p>
<h3>Punteros a struct</h3>
<p>Pasar un struct a una función lo copia entero. Pasar su dirección copia 8 bytes y permite modificar el original. Para llegar a un campo a través de un puntero se usa la flecha: <code>p-&gt;x</code> es lo mismo que <code>(*p).x</code>. Los paréntesis hacen falta porque el punto se aplica antes que el asterisco.</p>
${code(R`struct Punto { int x; int y; };

void mover(struct Punto *p, int dx) {
    p->x += dx;
}`)}
<h3>Puntero a puntero</h3>
<p>La regla del módulo anterior no tiene excepciones: para que una función cambie una variable ajena, recibe su dirección. Si la variable es un <code>int *</code>, su dirección es un <code>int **</code>. Con <code>int **pp = &amp;p;</code>, <code>*pp</code> es el puntero <code>p</code> y <code>**pp</code> es el entero al que <code>p</code> apunta.</p>
<h3>Cómo aparece en el examen</h3>
<p>Trazas con dos o tres punteros, y funciones para escribir "without using <code>[]</code>". Dibuja una casilla por variable, con su valor adentro, y una flecha por cada puntero. Antes de ejecutar cada línea, mira su lado izquierdo: si empieza con <code>*</code> o tiene <code>-&gt;</code> o <code>[]</code>, cambia el contenido de la casilla apuntada; si es el nombre solo del puntero, se mueve la flecha. Tu dibujo responde lo demás.</p>`,
ex:[
[R`Dos flechas, dos enteros`,R`What does this code print?${code(R`int a = 2, b = 7;
int *p = &a, *q = &b;
*p = *p + *q;
q = p;
*q = *q * 2;
printf("%d %d\n", a, b);`)}`,
R`<ol><li>Al inicio <code>p</code> apunta a <code>a</code> y <code>q</code> a <code>b</code>.</li>
<li><code>*p = *p + *q</code>: lado izquierdo con asterisco, cambia un valor. <code>a</code> = 2 + 7 = 9.</li>
<li><code>q = p</code>: lado izquierdo sin asterisco, se mueve una flecha. Ahora <code>q</code> también apunta a <code>a</code>. Nadie apunta ya a <code>b</code>.</li>
<li><code>*q = *q * 2</code>: <code>a</code> = 18.</li></ol>
<p>Imprime <b>18 7</b>. <code>b</code> solo se leyó una vez y nunca se escribió.</p>`],
[R`Aritmética sobre un arreglo`,R`What does this code print?${code(R`int a[] = {5, 10, 15, 20, 25};
int *p = a + 1;
int *q = &a[4];
printf("%d ", *p + 1);
printf("%d ", *(p + 1));
printf("%d ", p[2]);
printf("%d ", (int)(q - p));
p++;
*p = *q - *p;
printf("%d %d\n", a[2], q[-1]);`)}`,
R`<p><code>p</code> empieza en <code>a[1]</code> y <code>q</code> en <code>a[4]</code>.</p>
<ol><li><code>*p + 1</code>: primero se sigue la flecha, después se suma. 10 + 1 = <b>11</b>.</li>
<li><code>*(p + 1)</code>: primero se avanza, después se lee. Es <code>a[2]</code>: <b>15</b>.</li>
<li><code>p[2]</code> es <code>*(p + 2)</code>, o sea <code>a[3]</code>: <b>20</b>. El índice se cuenta desde donde apunta <code>p</code>, no desde el inicio del arreglo.</li>
<li><code>q - p</code>: de la posición 1 a la 4 hay <b>3</b> elementos.</li>
<li><code>p++</code> lo lleva a <code>a[2]</code>. <code>*p = *q - *p</code> guarda 25 − 15 = 10 en <code>a[2]</code>.</li>
<li><code>a[2]</code> es <b>10</b> y <code>q[-1]</code> es <code>a[3]</code>: <b>20</b>. Un índice negativo es válido mientras el resultado caiga dentro del arreglo.</li></ol>
<pre>11 15 20 3 10 20</pre>`],
[R`Devolver un puntero hacia adentro de un string`,R`Write a function <code>char *find_char(char *s, char c)</code> that returns a pointer to the first occurrence of <code>c</code> in the string <code>s</code>, or <code>NULL</code> if <code>c</code> does not appear. Do not use <code>[]</code> or library functions.`,
R`<p>El propio parámetro <code>s</code> sirve de cursor: es una copia de la dirección, así que avanzarlo no afecta a quien llamó.</p>
${code(R`char *find_char(char *s, char c) {
    while (*s != '\0') {
        if (*s == c)
            return s;
        s++;
    }
    return NULL;
}`)}
<p>Con <code>char w[] = "pointer";</code>, la llamada <code>find_char(w, 'n')</code> devuelve la dirección de <code>w[3]</code>. Imprimir ese resultado con <code>%s</code> muestra <code>nter</code>: un puntero al medio de un string es un string que empieza ahí.</p>
<p>Devolver este puntero es seguro: apunta dentro del arreglo de quien llama, que sigue vivo. Y quien llama debe revisar el resultado antes de usarlo:</p>
${code(R`char w[] = "pointer";
char *r = find_char(w, 'n');
if (r != NULL)
    *r = 'N';
printf("%s\n", w);   // poiNter`)}`],
[R`Mover el puntero de otro`,R`What does this program print?${code(R`#include <stdio.h>

void bump(int *p) {
    p = p + 1;
    *p = *p + 100;
}

void advance(int **pp) {
    *pp = *pp + 1;
}

int main(void) {
    int a[] = {1, 2, 3};
    int *p = a;
    bump(p);
    printf("%d %d\n", *p, a[1]);
    advance(&p);
    advance(&p);
    printf("%d %d\n", *p, (int)(p - a));
    return 0;
}`)}`,
R`<p><b><code>bump(p)</code></b> recibe una copia del puntero. Mueve su copia a <code>a[1]</code> y suma 100 ahí: el arreglo cambia (<code>a[1]</code> = 102), pero el <code>p</code> de <code>main</code> sigue en <code>a[0]</code>. Primera línea: <b>1 102</b>.</p>
<p><b><code>advance(&amp;p)</code></b> recibe la dirección del puntero. <code>*pp</code> es el <code>p</code> de <code>main</code>, así que <code>*pp = *pp + 1</code> lo mueve de verdad. Después de dos llamadas apunta a <code>a[2]</code>. Segunda línea: <b>3 2</b>.</p>
<pre>1 102
3 2</pre>
<p>Es la misma regla de siempre con un nivel más: una función cambia lo que alcanza a través de una dirección. <code>bump</code> alcanzó los enteros; <code>advance</code> alcanzó el puntero.</p>`]
],
mist:[
[R`Escribir a través de un puntero que no apunta a nada tuyo`,R`<code>int *p; *p = 5;</code> escribe 5 en la dirección que haya en la basura de <code>p</code>. Declarar un puntero reserva lugar para una dirección, no para un entero. Antes de usar <code>*p</code>, <code>p</code> tiene que recibir la dirección de una variable existente o de un bloque de <code>malloc</code>.`],
[R`Creer que <code>int* p, q;</code> declara dos punteros`,R`El asterisco se pega al nombre, no al tipo: <code>p</code> es <code>int *</code> y <code>q</code> es un <code>int</code> común. Para dos punteros, <code>int *p, *q;</code>. Por eso conviene escribir el asterisco junto al nombre.`],
[R`Confundir <code>p = q</code> con <code>*p = *q</code>`,R`<code>p = q</code> hace que los dos apunten al mismo lugar: desde ahí, cambiar <code>*p</code> cambia <code>*q</code>. <code>*p = *q</code> copia un valor entre dos casillas que siguen separadas. En la traza, el primero mueve una flecha y el segundo cambia un número.`],
[R`Leer <code>*p++</code> como "incrementa el valor"`,R`<code>*p++</code> avanza el puntero y entrega el valor que había antes de avanzar. Para incrementar lo apuntado se escribe <code>(*p)++</code>. Si dudas, sepáralo en dos líneas: no cuesta puntos y evita el error.`],
[R`Modificar un texto literal a través de un <code>char *</code>`,R`<code>char *s = "hola"; s[0] = 'H';</code> compila sin avisos y es comportamiento indefinido; en Linux normalmente termina en segmentation fault. Si necesitas modificar el texto, crea un arreglo: <code>char s[] = "hola";</code>.`]
],
fr:[
[R`Write exactly what this program prints.${code(R`#include <stdio.h>

struct account {
    int id;
    double balance;
};

void deposit(struct account *acc, double amount) {
    acc->balance += amount;
}

void set_id(struct account acc, int id) {
    acc.id = id;
}

int main(void) {
    struct account a = {1, 100.0};
    struct account b = a;
    struct account *p = &b;
    deposit(&a, 50.0);
    deposit(p, 25.0);
    set_id(a, 7);
    p->id = 2;
    p = &a;
    p->balance -= 10.0;
    printf("%d %.1f\n", a.id, a.balance);
    printf("%d %.1f\n", b.id, b.balance);
    return 0;
}`)}`,10,
R`<ol><li><code>struct account b = a;</code> copia los campos. Desde ahí <code>a</code> y <code>b</code> son independientes: las dos empiezan como {1, 100.0}.</li>
<li><code>deposit(&amp;a, 50.0)</code> modifica la <code>a</code> de <code>main</code>: balance 150.0.</li>
<li><code>deposit(p, 25.0)</code>: <code>p</code> apunta a <code>b</code>: balance 125.0.</li>
<li><code>set_id(a, 7)</code> recibe una <b>copia</b> del struct. Cambia la copia; <code>a.id</code> sigue en 1.</li>
<li><code>p-&gt;id = 2</code> cambia <code>b.id</code>, porque <code>p</code> todavía apunta a <code>b</code>.</li>
<li><code>p = &amp;a</code> mueve la flecha; <code>p-&gt;balance -= 10.0</code> deja <code>a.balance</code> en 140.0.</li></ol>
<pre>1 140.0
2 125.0</pre>
<p><b>Puntos.</b> Copia independiente al asignar structs: 2. Los dos depósitos: 2. <code>set_id</code> no cambia nada: 2. <code>p-&gt;id</code> afecta a <code>b</code>: 2. Efecto de mover <code>p</code>: 1. Formato con un decimal: 1.</p>`],
[R`(a) Write a function <code>void copy_string(char *dst, const char *src)</code> that copies the string <code>src</code>, including its terminator, into <code>dst</code>. Do not use <code>[]</code> or library functions.<br>(b) What is the smallest array <code>dst</code> that makes the call <code>copy_string(dst, "pointer")</code> safe?<br>(c) Why is <code>src</code> declared <code>const char *</code> while <code>dst</code> is not?`,10,
R`<p><b>(a)</b> Dos cursores que avanzan juntos. El detalle que más se olvida es el <code>'\0'</code>: el bucle termina <b>antes</b> de copiarlo, así que se escribe después.</p>
${code(R`void copy_string(char *dst, const char *src) {
    while (*src != '\0') {
        *dst = *src;
        dst++;
        src++;
    }
    *dst = '\0';
}`)}
<p>La versión compacta que vas a ver en libros hace lo mismo: <code>while ((*dst++ = *src++) != '\0');</code>. Copia un carácter, avanza los dos punteros y se detiene justo después de copiar el <code>'\0'</code>.</p>
<p><b>(b)</b> 8 casillas: las 7 letras de <code>pointer</code> y el terminador. La función no puede comprobarlo: confía en quien llama.</p>
<p><b>(c)</b> <code>const char *src</code> promete que la función solo lee a través de <code>src</code>; así acepta textos literales y el compilador rechaza un <code>*src = ...</code> escrito por error. <code>dst</code> es el destino: escribir ahí es justamente el trabajo.</p>
<p><b>Puntos.</b> (a) Recorrido hasta el terminador: 2; copia con <code>*dst = *src</code>: 2; avanzar ambos: 1; escribir el <code>'\0'</code> final: 2. (b) 2 (1 si respondes 7). (c) 1.</p>`],
[R`(a) Write a function <code>int *find_max(int *a, int n)</code> that returns a pointer to the largest element of the array (the first one, if there are ties). Assume <code>n</code> is at least 1. Use pointer arithmetic, not <code>[]</code>.<br>(b) Using one call to <code>find_max</code>, write a single statement that sets the largest element of <code>int v[5]</code> to 0.<br>(c) Is the returned pointer dangling? Explain in one sentence.`,10,
R`<p><b>(a)</b></p>
${code(R`int *find_max(int *a, int n) {
    int *best = a;
    for (int *p = a + 1; p < a + n; p++)
        if (*p > *best)
            best = p;
    return best;
}`)}
<p><code>best</code> guarda <b>dónde</b> está el mayor visto hasta ahora. La comparación mira valores (<code>*p &gt; *best</code>) y la asignación guarda una dirección (<code>best = p</code>). El <code>&gt;</code> estricto conserva el primero cuando hay empate.</p>
<p><b>(b)</b> La llamada devuelve una dirección, y con el asterisco delante se convierte en la casilla donde escribir:</p>
${code(R`*find_max(v, 5) = 0;`)}
<p>Con <code>v</code> = {4, 8, 1, 8, 5} queda {4, 0, 1, 8, 5}.</p>
<p><b>(c)</b> No: apunta a un elemento del arreglo de quien llama, que sigue vivo después del <code>return</code>; lo único que muere son las variables <code>best</code> y <code>p</code>.</p>
<p><b>Puntos.</b> (a) <code>best</code> inicializado en <code>a</code>: 1; bucle con punteros y límite <code>a + n</code>: 2; comparar valores y guardar la dirección: 2; devolver el puntero: 1. (b) 2. (c) 2.</p>`],
[R`These declarations are followed by five statements, executed in order.${code(R`int x = 4, y = 6;
int *p = &x;
int *q = &y;
int **pp = &p;`)}${code(R`*pp = q;          // 1
**pp = 9;         // 2
q = &x;           // 3
*q = *p + 1;      // 4
pp = &q;          // 5
**pp += 5;        // 6`)}After each numbered statement, give the values of <code>x</code> and <code>y</code> and say where <code>p</code> and <code>q</code> point. What does <code>printf("%d %d", x, y);</code> print at the end?`,10,
R`<p>Al inicio: <code>p</code> apunta a <code>x</code>, <code>q</code> a <code>y</code>, <code>pp</code> a <code>p</code>.</p>
<table><thead><tr><th>Línea</th><th>Qué cambia</th><th>x</th><th>y</th><th>p apunta a</th><th>q apunta a</th></tr></thead><tbody>
<tr><td>1</td><td><code>*pp</code> es <code>p</code>: se mueve <code>p</code></td><td>4</td><td>6</td><td>y</td><td>y</td></tr>
<tr><td>2</td><td><code>**pp</code> es <code>*p</code>, o sea <code>y</code></td><td>4</td><td>9</td><td>y</td><td>y</td></tr>
<tr><td>3</td><td>se mueve <code>q</code></td><td>4</td><td>9</td><td>y</td><td>x</td></tr>
<tr><td>4</td><td><code>x</code> = <code>y</code> + 1</td><td>10</td><td>9</td><td>y</td><td>x</td></tr>
<tr><td>5</td><td>se mueve <code>pp</code>: ahora apunta a <code>q</code></td><td>10</td><td>9</td><td>y</td><td>x</td></tr>
<tr><td>6</td><td><code>**pp</code> es <code>*q</code>, o sea <code>x</code></td><td>15</td><td>9</td><td>y</td><td>x</td></tr>
</tbody></table>
<p>Imprime <b>15 9</b>.</p>
<p><b>Puntos.</b> Líneas 1 y 2: 2 cada una. Líneas 3 a 6: 1 cada una. Salida final: 2. El error más común es tratar la línea 1 como si cambiara <code>x</code>: un solo asterisco sobre <code>pp</code> llega al puntero, no al entero.</p>`]
],
cards:[
[R`<code>&amp;x</code> y <code>*p</code>`,R`<code>&amp;x</code> es la dirección de <code>x</code>. <code>*p</code> es la variable que está en la dirección guardada en <code>p</code>; se puede leer y escribir.`],
[R`¿Qué declara <code>int *p, q;</code>?`,R`<code>p</code> es un puntero a <code>int</code>; <code>q</code> es un <code>int</code>. El asterisco pertenece al nombre que tiene al lado.`],
[R`<code>p + 1</code> con <code>p</code> de tipo <code>int *</code>`,R`La dirección del siguiente <code>int</code>: avanza <code>sizeof(int)</code> bytes, normalmente 4. La aritmética de punteros cuenta elementos.`],
[R`Equivalencia entre corchetes y punteros`,R`<code>a[i]</code> es <code>*(a + i)</code>, y <code>&amp;a[i]</code> es <code>a + i</code>. Vale para arreglos y para cualquier puntero.`],
[R`<code>*p++</code> contra <code>(*p)++</code>`,R`<code>*p++</code>: entrega el valor apuntado y avanza el puntero. <code>(*p)++</code>: incrementa el valor apuntado; el puntero no se mueve.`],
[R`<code>p-&gt;x</code>`,R`El campo <code>x</code> del struct al que apunta <code>p</code>. Es una abreviatura de <code>(*p).x</code>.`],
[R`<code>char s[] = "hola";</code> contra <code>char *s = "hola";</code>`,R`El primero es un arreglo de 5 casillas con una copia modificable. El segundo es un puntero a un literal de solo lectura: escribir en él es comportamiento indefinido.`],
[R`Resta de dos punteros al mismo arreglo`,R`<code>q - p</code> es la cantidad de elementos entre ambos, no de bytes. Si <code>p</code> apunta a <code>a[1]</code> y <code>q</code> a <code>a[4]</code>, da 3.`],
[R`<code>const int *p</code>`,R`No se puede escribir a través de <code>p</code>: <code>*p = 1</code> no compila. El puntero sí puede moverse. Es la forma de declarar un parámetro que solo se lee.`],
[R`¿Cuándo se necesita un <code>int **</code>?`,R`Cuando una función debe cambiar <b>a dónde apunta</b> un puntero de quien la llama. Se le pasa <code>&amp;p</code> y la función asigna a <code>*pp</code>.`]
],
q:[
[R`What does this code print?${code(R`int x = 10;
int *p = &x;
x = 20;
printf("%d", *p);`)}`,[R`20`,R`10`,R`the address of <code>x</code>`,R`30`],R`<code>p</code> guarda dónde está <code>x</code>, no una copia de su valor. Al leer <code>*p</code> se va a esa casilla y se encuentra lo que haya en ese momento: 20.`],
[R`What does this code print?${code(R`int a[] = {3, 6, 9};
int *p = a;
p++;
printf("%d", *p + 1);`)}`,[R`7`,R`9`,R`4`,R`6`],R`Después de <code>p++</code>, <code>p</code> apunta a <code>a[1]</code>, que vale 6. <code>*p + 1</code> sigue la flecha primero y suma después: 7. El 9 sería <code>*(p + 1)</code>.`],
[R`An <code>int *p</code> holds the address 1000 and <code>sizeof(int)</code> is 4. Which address is <code>p + 3</code>?`,[R`1012`,R`1003`,R`1004`,R`1007`],R`Sumar 3 a un puntero avanza 3 elementos, es decir 3 × 4 = 12 bytes. Si avanzara de a un byte, <code>p + 1</code> apuntaría al medio de un entero.`],
[R`What does this code print?${code(R`int a[] = {1, 2, 3, 4};
int *p = a;
int x = *p++;
int y = (*p)++;
printf("%d %d %d %d", x, y, a[0], a[1]);`)}`,[R`1 2 1 3`,R`2 3 1 3`,R`1 1 2 2`,R`1 2 2 3`],R`<code>*p++</code> entrega <code>a[0]</code> (1) y mueve <code>p</code> a <code>a[1]</code>. <code>(*p)++</code> entrega <code>a[1]</code> (2) y después lo incrementa a 3. <code>a[0]</code> nunca se modificó.`],
[R`What does this code print?${code(R`const char *s = "hello";
printf("%c %s", *(s + 1), s + 3);`)}`,[R`e lo`,R`e llo`,R`h lo`,R`e l`],R`<code>*(s + 1)</code> es <code>s[1]</code>, la <code>e</code>. <code>s + 3</code> es la dirección de la cuarta letra, y <code>%s</code> imprime desde ahí hasta el <code>'\0'</code>: <code>lo</code>.`],
[R`What does this code print?${code(R`struct point { int x; int y; };
struct point a = {1, 2};
struct point *p = &a;
struct point b = *p;
b.x = 10;
p->y = 20;
printf("%d %d %d %d", a.x, a.y, b.x, b.y);`)}`,[R`1 20 10 2`,R`10 20 10 20`,R`1 20 10 20`,R`1 2 10 2`],R`<code>b = *p</code> copia los campos de <code>a</code> en ese instante: <code>b</code> es {1, 2} y queda independiente. <code>b.x = 10</code> solo toca a <code>b</code>; <code>p-&gt;y = 20</code> solo toca a <code>a</code>.`],
[R`After the declaration <code>int* p, q;</code> the types are`,[R`<code>p</code> is <code>int *</code> and <code>q</code> is <code>int</code>`,R`both are <code>int *</code>`,R`<code>p</code> is <code>int</code> and <code>q</code> is <code>int *</code>`,R`both are <code>int</code>`],R`El asterisco se aplica solo al nombre que lo sigue. Para declarar dos punteros se escribe <code>int *p, *q;</code>.`],
[R`What does this program print?${code(R`void f(int *p, int *q) {
    p = q;
    *p = 3;
}

int main(void) {
    int a = 1, b = 2;
    f(&a, &b);
    printf("%d %d", a, b);
}`)}`,[R`1 3`,R`3 2`,R`3 3`,R`1 2`],R`<code>p = q</code> mueve el puntero local <code>p</code> hacia <code>b</code>; después <code>*p = 3</code> escribe en <code>b</code>. Nunca se escribe en <code>a</code>.`],
[R`What does this code print?${code(R`int a[] = {4, 8, 1, 9, 5};
int *end = a + 5, *best = a;
for (int *p = a; p < end; p++)
    if (*p > *best)
        best = p;
printf("%d", (int)(best - a));`)}`,[R`3`,R`9`,R`12`,R`4`],R`<code>best</code> termina apuntando al 9, que está en <code>a[3]</code>. La resta de punteros da la distancia en elementos, que aquí es el índice: 3. El 12 sería la distancia en bytes.`],
[R`Given <code>const char *s = "data";</code> and <code>char t[] = "data";</code>, which statement compiles and is well defined?`,[R`<code>t[0] = 'D';</code>`,R`<code>s[0] = 'D';</code>`,R`<code>t = s;</code>`,R`<code>*(t + 5) = '!';</code>`],R`<code>t</code> es un arreglo propio de 5 casillas (índices 0 a 4) y se puede modificar. <code>s[0] = 'D'</code> no compila por el <code>const</code>, a un arreglo no se le puede asignar, y <code>t + 5</code> queda una casilla fuera.`]
]
};
PLUS.k3={
d:R`<h3>Cuándo hace falta el heap</h3>
<p>El stack resuelve casi todo, salvo dos situaciones: cuando el tamaño se conoce recién al correr (cuántas filas trae el archivo, cuántos precios escribe el usuario) y cuando un dato tiene que seguir vivo después de que termine la función que lo creó. Para esas dos se pide memoria al heap.</p>
<h3>Qué promete malloc</h3>
<p><code>malloc(k)</code> busca en el heap un bloque de al menos <code>k</code> <b>bytes</b> y devuelve su dirección, o <code>NULL</code> si no pudo. El bloque viene con basura. Es tuyo hasta que llames a <code>free</code> con esa misma dirección; ninguna llave de cierre lo libera.</p>
${code(R`int *copiar(const int *a, int n) {
    int *b = malloc(n * sizeof *b);
    if (b == NULL)
        return NULL;
    for (int i = 0; i < n; i++)
        b[i] = a[i];
    return b;      // quien llama queda a cargo del free
}`)}
<svg viewBox="0 0 340 132" role="img" aria-label="La variable b vive en el stack y guarda la dirección de un bloque de cuatro enteros que vive en el heap">
<text x="56" y="18" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">stack</text>
<rect x="10" y="26" width="92" height="76" rx="8" fill="none" stroke="#6db5ff" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="30" y="46" width="52" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="56" y="96" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b</text>
<circle cx="56" cy="63" r="4" fill="#ffc07a" stroke="none"/>
<path d="M56 63 H140" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M132 57 L144 63 L132 69" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="238" y="18" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">heap</text>
<rect x="148" y="44" width="45" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="193" y="44" width="45" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="238" y="44" width="45" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="283" y="44" width="45" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="170" y="68" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b[0]</text>
<text x="215" y="68" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b[1]</text>
<text x="260" y="68" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b[2]</text>
<text x="305" y="68" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">b[3]</text>
<text x="238" y="104" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n * sizeof *b bytes</text>
<text x="170" y="124" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">al volver muere b; el bloque sigue vivo</text>
</svg>
<p><code>sizeof *b</code> es el tamaño de aquello a lo que apunta <code>b</code>, aquí un <code>int</code>. Escrito así, la cuenta sigue bien aunque mañana cambies el tipo. Lo que nunca cambia es que <code>malloc</code> cuenta bytes: <code>malloc(10)</code> alcanza para dos enteros y medio, no para diez.</p>
<table><thead><tr><th>Función</th><th>Qué hace</th><th>Contenido inicial</th></tr></thead><tbody>
<tr><td><code>malloc(bytes)</code></td><td>reserva un bloque</td><td>basura</td></tr>
<tr><td><code>calloc(n, tam)</code></td><td>reserva <code>n</code> elementos de <code>tam</code> bytes</td><td>ceros</td></tr>
<tr><td><code>realloc(p, bytes)</code></td><td>cambia el tamaño; puede mudar el bloque</td><td>conserva lo viejo; lo nuevo es basura</td></tr>
<tr><td><code>free(p)</code></td><td>devuelve el bloque</td><td></td></tr>
</tbody></table>
<h3>Cada bloque tiene un dueño</h3>
<p>La disciplina es una sola: <b>cada bloque se libera exactamente una vez, y después no se toca</b>. Cada forma de romperla tiene nombre, y en el examen te piden el nombre:</p>
<ul><li><b>Fuga</b> (memory leak): el bloque nunca se libera. Pasa cuando pierdes la última copia de su dirección.</li>
<li><b>Uso después de liberar</b> (use after free): lees o escribes un bloque ya devuelto. <code>free(p)</code> no cambia <code>p</code>: queda colgando con la dirección vieja.</li>
<li><b>Doble liberación</b> (double free): dos <code>free</code> sobre el mismo bloque, muchas veces a través de dos punteros distintos.</li>
<li><b>Desborde</b> (buffer overflow): escribes más allá del tamaño que pediste.</li></ul>
<p>Para no caer en ninguno, decide para cada bloque qué parte del programa es su dueña, es decir, quién hace el <code>free</code>. Una función que devuelve memoria nueva lo dice en su comentario. Y a <code>free</code> solo se le pasa una dirección que salió de <code>malloc</code>, <code>calloc</code> o <code>realloc</code>, sin moverla; <code>free(NULL)</code> está permitido y no hace nada.</p>
<h3>Un arreglo que crece</h3>
<p>Si no sabes cuántos datos vienen, guardas tres cosas: el puntero, cuántos elementos hay y cuántos caben. Cuando se llena, pides el doble.</p>
${code(R`struct Vec { int *datos; int n; int cap; };

int agregar(struct Vec *v, int x) {
    if (v->n == v->cap) {
        int nueva = v->cap == 0 ? 1 : 2 * v->cap;
        int *tmp = realloc(v->datos, nueva * sizeof *tmp);
        if (tmp == NULL)
            return 0;          // v queda como estaba
        v->datos = tmp;
        v->cap = nueva;
    }
    v->datos[v->n] = x;
    v->n++;
    return 1;
}`)}
<svg viewBox="0 0 340 118" role="img" aria-label="Un struct Vec con n igual a 3 y cap igual a 4: su puntero datos lleva a un bloque del heap con tres casillas usadas y una libre">
<rect x="8" y="14" width="104" height="92" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="60" y="38" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">datos</text>
<text x="60" y="66" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">n = 3</text>
<text x="60" y="94" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">cap = 4</text>
<path d="M88 33 H146" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M138 27 L150 33 L138 39" fill="none" stroke="#ffc07a" stroke-width="2"/>
<rect x="154" y="16" width="44" height="36" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="198" y="16" width="44" height="36" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="242" y="16" width="44" height="36" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="286" y="16" width="44" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<text x="176" y="40" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<text x="220" y="40" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="264" y="40" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<path d="M154 62 V70 H286 V62" fill="none" stroke="#a2e8a6" stroke-width="1.5"/>
<text x="220" y="86" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">n usadas</text>
<text x="308" y="70" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">libre</text>
<text x="242" y="108" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">al llenarse: cap pasa a 8</text>
</svg>
<p>Se empieza con <code>struct Vec v = {NULL, 0, 0};</code>, porque <code>realloc(NULL, k)</code> se comporta como <code>malloc(k)</code>. El resultado de <code>realloc</code> va a una variable temporal por una razón concreta: si falla, devuelve <code>NULL</code> y el bloque viejo sigue siendo válido. Con <code>v-&gt;datos = realloc(v-&gt;datos, ...)</code> pisarías la única copia de su dirección y perderías todos los datos. Y cuando funciona, el bloque puede haberse mudado: cualquier otro puntero que apuntara al bloque viejo quedó colgando.</p>
<p>Duplicar hace que agrandar sea raro. Para llegar a 1000 elementos empezando con capacidad 1 hay 10 mudanzas que copian 1023 elementos en total: en promedio, cerca de una copia por inserción. Ese es el costo \(O(1)\) <b>amortizado</b>.</p>
<h3>Strings y estructuras anidadas</h3>
<p>Para un texto, el tamaño es <code>strlen(s) + 1</code>. Si un bloque contiene punteros a otros bloques (un struct con un nombre, un arreglo de strings), cada uno necesita su <code>free</code>, y el orden es <b>de adentro hacia afuera</b>: si liberas primero el de afuera, ya no puedes leer las direcciones de los de adentro.</p>
<h3>Cómo aparece en el examen</h3>
<p>"Write a function that returns a new array…" y "find the memory errors". Para escribir: calcula los bytes, revisa <code>NULL</code>, llena, devuelve. Para revisar: numera cada <code>malloc</code> y dibuja su bloque; dibuja una flecha por cada puntero; en cada <code>free</code> tacha el bloque. Al final, un bloque sin tachar es una fuga, una flecha usada hacia un bloque tachado es uso después de liberar, y un bloque tachado dos veces es doble liberación. Con <code>valgrind ./prog</code> la máquina hace esa misma contabilidad por ti.</p>`,
ex:[
[R`Cuántos bytes y qué hay adentro`,R`For each call, say how many bytes are requested and what the block contains right after the call. Assume 4-byte <code>int</code> and 8-byte <code>double</code>.<br>(a) <code>malloc(5 * sizeof(int))</code><br>(b) <code>calloc(3, sizeof(double))</code><br>(c) <code>malloc(strlen("data") + 1)</code><br>(d) <code>malloc(5)</code>, intended for an array of 5 <code>int</code>`,
R`<ol><li><b>(a)</b> 5 × 4 = <b>20 bytes</b>, con basura. Sirve para 5 enteros.</li>
<li><b>(b)</b> 3 × 8 = <b>24 bytes</b>, todos en cero. Son tres <code>double</code> que valen 0.0.</li>
<li><b>(c)</b> 4 + 1 = <b>5 bytes</b>, con basura. Lo justo para copiar <code>"data"</code> con su <code>'\0'</code>; todavía no contiene ningún texto.</li>
<li><b>(d)</b> <b>5 bytes</b>: alcanza para un solo <code>int</code> completo. Escribir <code>a[1]</code> ya desborda el bloque. El código compila y a veces hasta parece funcionar; por eso el error es tan común.</li></ol>`],
[R`Encontrar los errores de memoria`,R`Find every memory error in this code: give the line and the name of the error.${code(R`int *a = malloc(3 * sizeof(int));   // 1
int *b = a;                         // 2
a[0] = 1; a[1] = 2; a[2] = 3;       // 3
free(a);                            // 4
printf("%d\n", b[0]);               // 5
a = malloc(2 * sizeof(int));        // 6
a[2] = 5;                           // 7
b = a;                              // 8
free(b);                            // 9
free(a);                            // 10`)}`,
R`<p>Dibuja dos bloques: A (línea 1, tres enteros) y B (línea 6, dos enteros).</p>
<ul><li><b>Línea 5: uso después de liberar.</b> <code>b</code> es otra flecha hacia A, y A se liberó en la línea 4. Que el <code>free</code> se haya hecho a través de <code>a</code> no cambia nada: se libera el bloque, no la variable.</li>
<li><b>Línea 7: desborde.</b> B tiene índices 0 y 1; <code>a[2]</code> escribe fuera.</li>
<li><b>Línea 10: doble liberación.</b> Desde la línea 8, <code>a</code> y <code>b</code> apuntan a B. La línea 9 lo libera; la 10 lo libera otra vez.</li></ul>
<p>No hay fugas: A y B se liberaron. El conteo "dos <code>malloc</code>, tres <code>free</code>" ya avisaba que algo sobraba.</p>`],
[R`Unir dos textos en memoria nueva`,R`Write a function <code>char *join(const char *a, const char *b)</code> that returns a newly allocated string with the characters of <code>a</code> followed by those of <code>b</code>. Return <code>NULL</code> if the allocation fails. You may use <code>&lt;string.h&gt;</code>. Example: <code>join("data", "base")</code> returns <code>"database"</code>.`,
R`<p>Primero la cuenta de bytes: las letras de los dos textos y <b>un</b> terminador.</p>
${code(R`char *join(const char *a, const char *b) {
    char *r = malloc(strlen(a) + strlen(b) + 1);
    if (r == NULL)
        return NULL;
    strcpy(r, a);
    strcat(r, b);
    return r;
}`)}
<p><code>strcpy</code> copia <code>a</code> con su <code>'\0'</code>; <code>strcat</code> busca ese <code>'\0'</code> y pega <code>b</code> a partir de ahí, con un terminador nuevo al final. Para <code>"data"</code> y <code>"base"</code> se piden 4 + 4 + 1 = 9 bytes.</p>
<p>Quien llama es el dueño del resultado:</p>
${code(R`char *s = join("data", "base");
if (s != NULL) {
    printf("%s\n", s);   // database
    free(s);
}`)}
<p>Un error típico es escribir <code>printf("%s", join(x, y));</code>: la dirección devuelta no se guarda en ningún lado y el bloque ya no se puede liberar.</p>`],
[R`Contar las copias al crecer`,R`A dynamic array starts empty with capacity 1. When it is full, it allocates a larger block and copies every element. We append 9 elements.<br>(a) If the capacity doubles each time, how many element copies happen in total, and what is the final capacity?<br>(b) Same question if the capacity grows by 1 each time.<br>(c) Give the total number of copies for \(n\) appends in each strategy, in \(\Theta\) notation.`,
R`<p><b>(a)</b> El arreglo se llena cuando tiene 1, 2, 4 y 8 elementos. En cada mudanza se copian todos: 1 + 2 + 4 + 8 = <b>15 copias</b>. Capacidad final: <b>16</b>.</p>
<p><b>(b)</b> Se llena en cada inserción desde la segunda: antes de agregar el elemento número \(k+1\) se copian los \(k\) que había. 1 + 2 + ... + 8 = <b>36 copias</b>. Capacidad final: <b>9</b>.</p>
<p><b>(c)</b> Duplicando, las copias son \(1+2+4+\dots\) hasta una potencia de 2 menor que \(n\): la suma queda por debajo de \(2n\), o sea \(\Theta(n)\) en total y \(O(1)\) amortizado por inserción. Sumando 1, son \(1+2+\dots+(n-1)=\frac{n(n-1)}{2}\): \(\Theta(n^2)\) en total.</p>
<p>Con 1000 inserciones la diferencia ya es de 1023 copias contra 499 500. El precio de duplicar es memoria: hasta la mitad de la capacidad puede estar sin usar.</p>`]
],
mist:[
[R`Pedir <code>malloc(n)</code> para <code>n</code> enteros`,R`<code>malloc</code> cuenta bytes. Con <code>n</code> = 10 recibes 10 bytes, que alcanzan para dos <code>int</code>; del tercero en adelante escribes fuera del bloque. Siempre <code>malloc(n * sizeof *a)</code>.`],
[R`Olvidar el <code>+ 1</code> al copiar un string`,R`<code>char *t = malloc(strlen(s)); strcpy(t, s);</code> escribe el <code>'\0'</code> un byte más allá del bloque. Muchas veces no falla a simple vista, y por eso sobrevive hasta el examen. El tamaño de un texto es <code>strlen(s) + 1</code>.`],
[R`Reasignar el puntero sin liberar`,R`<code>p = malloc(100); p = malloc(200);</code> deja el primer bloque sin ninguna flecha: fuga. Lo mismo con <code>p = q;</code> o con un <code>malloc</code> dentro de un bucle. Antes de cambiar a dónde apunta un puntero dueño, libera lo que tenía o guarda la dirección en otro lado.`],
[R`Creer que <code>free(p)</code> deja a <code>p</code> en <code>NULL</code>`,R`<code>free</code> recibe una copia de la dirección: no puede modificar tu variable. <code>p</code> sigue guardando la dirección vieja, y usarla, o volver a liberarla, es comportamiento indefinido. Escribe <code>p = NULL;</code> después del <code>free</code>: así un uso accidental se detecta con un <code>if</code> y un segundo <code>free</code> no hace daño.`],
[R`Usar <code>sizeof(p)</code> para saber el tamaño del bloque`,R`Si <code>p</code> es un puntero, <code>sizeof(p)</code> es 8, sin importar cuánto pediste. C no ofrece forma de preguntarle a un bloque cuánto mide: el tamaño se guarda en una variable al lado del puntero.`]
],
fr:[
[R`Write a function <code>int *filter_positive(const int *a, int n, int *count)</code> that returns a newly allocated array containing only the elements of <code>a</code> that are greater than 0, in the same order. The new array must have exactly the size needed. Store the number of elements in <code>*count</code>. If there are no positive elements, or the allocation fails, return <code>NULL</code> and store 0 in <code>*count</code>.`,10,
R`<p>No se puede reservar sin saber el tamaño, así que hay dos pasadas: contar y después copiar.</p>
${code(R`int *filter_positive(const int *a, int n, int *count) {
    int k = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > 0)
            k++;
    *count = 0;
    if (k == 0)
        return NULL;
    int *r = malloc(k * sizeof *r);
    if (r == NULL)
        return NULL;
    int j = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > 0) {
            r[j] = a[i];
            j++;
        }
    *count = k;
    return r;
}`)}
<p>Con <code>a</code> = {3, −1, 0, 8, −5, 2}, devuelve un bloque de 12 bytes con {3, 8, 2} y deja 3 en <code>*count</code>. El índice <code>j</code> avanza solo cuando se copia: es la posición de escritura, separada de la de lectura. Quien llama hace el <code>free</code>.</p>
<p><b>Puntos.</b> Primera pasada para contar: 2. <code>malloc</code> con <code>k * sizeof</code>: 2. Revisar <code>NULL</code> y el caso sin positivos: 2. Segunda pasada con índice de escritura propio: 2. Escribir <code>*count</code>: 1. Devolver el puntero sin liberarlo: 1. Reservar <code>n</code> elementos "por si acaso" pierde 2: el enunciado pide el tamaño exacto.</p>`],
[R`Consider this program. Assume every allocation succeeds and <code>int</code> has 4 bytes.${code(R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(2 * sizeof(int));
    int *q = calloc(3, sizeof(int));
    p[0] = 4;
    p[1] = 6;
    q[1] = p[0] + p[1];
    int *r = p;
    p = q;
    r[0] = p[1] + q[2];
    printf("%d %d %d\n", r[0], r[1], p[0]);
    free(p);
    p = malloc(sizeof(int));
    *p = r[1];
    printf("%d\n", *p);
    free(r);
    return 0;
}`)}(a) What does it print?<br>(b) How many bytes are leaked when <code>main</code> returns?<br>(c) Right after <code>free(p);</code>, would reading <code>q[1]</code> be valid? Explain.`,10,
R`<p>Tres bloques: A (2 enteros, del <code>malloc</code>), B (3 enteros en cero, del <code>calloc</code>) y C (1 entero).</p>
<p><b>(a)</b></p>
<ol><li>A = {4, 6}. <code>q[1]</code> = 10, así que B = {0, 10, 0}.</li>
<li><code>r = p</code>: <code>r</code> apunta a A. <code>p = q</code>: ahora <code>p</code> y <code>q</code> apuntan a B. A no se pierde porque <code>r</code> guardó su dirección antes.</li>
<li><code>r[0] = p[1] + q[2]</code> = 10 + 0: A = {10, 6}.</li>
<li>Primera línea: <code>r[0]</code>, <code>r[1]</code>, <code>p[0]</code>, o sea 10, 6 y 0.</li>
<li><code>free(p)</code> libera B. <code>p</code> recibe el bloque nuevo C y <code>*p = r[1]</code> guarda 6.</li>
<li><code>free(r)</code> libera A.</li></ol>
<pre>10 6 0
6</pre>
<p><b>(b)</b> A y B se liberaron; C no. Fuga de <b>4 bytes</b>.</p>
<p><b>(c)</b> No. <code>q</code> apunta a B, el mismo bloque que se acaba de liberar a través de <code>p</code>. Leer <code>q[1]</code> sería uso después de liberar, aunque nunca se haya escrito <code>free(q)</code>.</p>
<p><b>Puntos.</b> (a) Primera línea: 4 (el 0 del <code>calloc</code> vale 1 de esos); segunda línea: 2. (b) 2. (c) 2.</p>`],
[R`The function <code>concat</code> should return a new array with the <code>n</code> elements of <code>a</code> followed by the <code>m</code> elements of <code>b</code>. The program has five bugs (ignore the missing <code>NULL</code> check). Find each one, explain it, and fix it. What does the corrected program print?${code(R`#include <stdio.h>
#include <stdlib.h>

int *concat(const int *a, int n, const int *b, int m) {
    int *c = malloc(n + m);
    for (int i = 0; i < n; i++)
        c[i] = a[i];
    for (int i = 0; i < m; i++)
        c[i] = b[i];
    free(c);
    return c;
}

int main(void) {
    int x[] = {1, 2}, y[] = {3, 4, 5};
    int *z = concat(x, 2, y, 3);
    printf("%d %d\n", z[0], z[4]);
    z = concat(y, 3, x, 2);
    printf("%d %d\n", z[0], z[4]);
    free(x);
    return 0;
}`)}`,10,
R`<ol><li><code>malloc(n + m)</code> pide 5 bytes para 5 enteros: desborde al llenar. Corrección: <code>malloc((n + m) * sizeof *c)</code>.</li>
<li>El segundo bucle escribe otra vez desde <code>c[0]</code> y pisa lo copiado de <code>a</code>. Corrección: <code>c[n + i] = b[i];</code></li>
<li><code>free(c)</code> antes de <code>return c</code>: la función devuelve un puntero colgante. Corrección: borrar ese <code>free</code>; el bloque es de quien llama.</li>
<li><code>z = concat(...)</code> por segunda vez pisa la única dirección del primer bloque: fuga. Corrección: <code>free(z);</code> antes de reasignar.</li>
<li><code>free(x)</code>: <code>x</code> es un arreglo del stack y no salió de <code>malloc</code>. Lo que falta liberar es el segundo bloque. Corrección: <code>free(z);</code></li></ol>
<p>Programa corregido: el primer arreglo es {1, 2, 3, 4, 5} y el segundo {3, 4, 5, 1, 2}.</p>
<pre>1 5
3 2</pre>
<p><b>Puntos.</b> 1.5 por cada error identificado y corregido (7.5). Salida: 2.5. Dos <code>malloc</code> y dos <code>free</code> en la versión final es una buena comprobación.</p>`],
[R`A program stores students with this type.${code(R`struct student {
    char *name;
    int *grades;
    int n;
};`)}(a) Write <code>struct student *new_student(const char *name, int n)</code>. It allocates the struct on the heap, a private copy of <code>name</code>, and an array of <code>n</code> grades all set to 0. Assume allocations succeed.<br>(b) Write <code>void free_student(struct student *s)</code>, which releases everything <code>new_student</code> allocated.<br>(c) Why must the struct copy <code>name</code> instead of storing the pointer it receives?`,10,
R`<p><b>(a)</b> Son tres bloques: el struct, el texto y las notas.</p>
${code(R`struct student *new_student(const char *name, int n) {
    struct student *s = malloc(sizeof *s);
    s->name = malloc(strlen(name) + 1);
    strcpy(s->name, name);
    s->grades = calloc(n, sizeof *s->grades);
    s->n = n;
    return s;
}`)}
<p><b>(b)</b> Tres reservas, tres liberaciones. Primero lo de adentro: una vez liberado <code>s</code>, ya no se puede leer <code>s-&gt;name</code>.</p>
${code(R`void free_student(struct student *s) {
    free(s->name);
    free(s->grades);
    free(s);
}`)}
<p><b>(c)</b> Porque el struct no controla la vida de ese texto. Si quien llama pasó un arreglo local, el puntero queda colgando cuando esa función termine; si pasó un buffer que luego reutiliza, el nombre cambia solo. Y <code>free_student</code> no podría liberar con seguridad algo que no reservó. Con una copia propia, el struct es dueño de todo lo que apunta.</p>
<p><b>Puntos.</b> (a) <code>malloc</code> del struct con <code>sizeof *s</code>: 1; texto con <code>strlen + 1</code> y <code>strcpy</code>: 2; notas en cero con <code>calloc</code> o un bucle: 1; campos y <code>return</code>: 1. (b) Tres <code>free</code>: 2; orden correcto: 1. (c) 2.</p>`]
],
cards:[
[R`<code>malloc(k)</code>`,R`Reserva <code>k</code> <b>bytes</b> en el heap y devuelve su dirección, o <code>NULL</code> si falla. El contenido inicial es basura.`],
[R`Forma estándar de pedir <code>n</code> enteros`,R`<code>int *a = malloc(n * sizeof *a);</code> seguido de <code>if (a == NULL)</code>. Después se usa como arreglo: <code>a[i]</code>.`],
[R`<code>calloc(n, tam)</code> contra <code>malloc</code>`,R`<code>calloc</code> recibe cantidad y tamaño por separado y deja el bloque lleno de ceros. <code>malloc</code> recibe el total de bytes y no inicializa.`],
[R`<code>realloc(p, k)</code>`,R`Cambia el bloque a <code>k</code> bytes conservando el contenido. Puede mudarlo: usa la dirección que devuelve. Si falla devuelve <code>NULL</code> y el bloque viejo sigue válido, así que guarda el resultado en un temporal.`],
[R`Fuga de memoria (memory leak)`,R`Un bloque que nunca se libera. Aparece cuando se pierde la última copia de su dirección: al reasignar el puntero o al salir de la función que lo guardaba.`],
[R`Uso después de liberar y doble liberación`,R`Usar un bloque después de su <code>free</code>, o liberarlo dos veces. Ambos son comportamiento indefinido y suelen venir de dos punteros al mismo bloque.`],
[R`Bytes para copiar el string <code>s</code>`,R`<code>strlen(s) + 1</code>: las letras más el <code>'\0'</code>.`],
[R`Costo de agregar a un arreglo dinámico que duplica`,R`\(O(1)\) amortizado. Una inserción puntual puede costar \(\Theta(n)\) por la mudanza, pero \(n\) inserciones copian menos de \(2n\) elementos en total.`],
[R`Orden para liberar un struct con punteros adentro`,R`De adentro hacia afuera: primero los bloques a los que apuntan sus campos, al final el struct. Un <code>free</code> por cada <code>malloc</code>.`],
[R`¿Qué se le puede pasar a <code>free</code>?`,R`Solo una dirección devuelta por <code>malloc</code>, <code>calloc</code> o <code>realloc</code>, sin modificar y sin liberar antes; o <code>NULL</code>, que no hace nada.`]
],
q:[
[R`What does this code print?${code(R`int *a = calloc(4, sizeof(int));
a[1] = 5;
printf("%d", a[0] + a[1] + a[3]);
free(a);`)}`,[R`5`,R`an indeterminate value`,R`0`,R`9`],R`<code>calloc</code> deja el bloque en cero, así que <code>a[0]</code> y <code>a[3]</code> valen 0. Con <code>malloc</code> en lugar de <code>calloc</code>, la respuesta sería un valor indeterminado.`],
[R`Which call allocates an array of <code>n</code> doubles with every element equal to 0.0?`,[R`<code>calloc(n, sizeof(double))</code>`,R`<code>malloc(n * sizeof(double))</code>`,R`<code>malloc(n)</code>`,R`<code>realloc(NULL, n * sizeof(double))</code>`],R`Solo <code>calloc</code> inicializa. <code>malloc</code> y <code>realloc</code> reservan el tamaño correcto pero dejan basura, y <code>malloc(n)</code> además pide <code>n</code> bytes en vez de <code>n</code> elementos.`],
[R`Right after <code>free(p);</code> the variable <code>p</code>`,[R`still holds the old address, which must not be used`,R`holds <code>NULL</code>`,R`points to a block filled with zeros`,R`can no longer be assigned a new value`],R`<code>free</code> recibe una copia de la dirección y no puede cambiar <code>p</code>. El puntero queda colgando hasta que le asignes <code>NULL</code> u otra dirección válida.`],
[R`Which statement about this code is true?${code(R`int *p = malloc(sizeof(int));
*p = 3;
int *q = p;
*q += 4;
free(q);`)}`,[R`The block is freed correctly; <code>p</code> and <code>q</code> both dangle`,R`There is a leak, because <code>free(p)</code> is missing`,R`<code>q</code> dangles, but <code>p</code> is still valid`,R`<code>free(q)</code> is an error: <code>q</code> did not come from <code>malloc</code>`],R`Hay un solo bloque y se libera una vez; da igual por cuál de los dos punteros. Después del <code>free</code>, las dos variables guardan una dirección que ya no se puede usar.`],
[R`With 4-byte <code>int</code>, how many bytes does this loop leak?${code(R`for (int i = 1; i <= 3; i++) {
    int *p = malloc(i * sizeof(int));
    p[0] = i;
    if (i == 2)
        free(p);
}`)}`,[R`16`,R`24`,R`8`,R`0`],R`Se reservan bloques de 4, 8 y 12 bytes. Solo se libera el de 8. En las otras dos vueltas, <code>p</code> desaparece al terminar la vuelta y se lleva la única dirección: 4 + 12 = 16 bytes.`],
[R`Assume <code>realloc</code> succeeds. What does the block contain afterwards?${code(R`int *a = malloc(2 * sizeof(int));
a[0] = 7;
a[1] = 8;
a = realloc(a, 4 * sizeof(int));`)}`,[R`7, 8, and two indeterminate values`,R`7, 8, 0, 0`,R`four indeterminate values`,R`0, 0, 0, 0`],R`<code>realloc</code> conserva lo que había hasta el tamaño viejo, aunque mude el bloque. La parte nueva no se inicializa.`],
[R`Given <code>const char *s</code> pointing to a string, which call allocates exactly the space needed for a copy of it?`,[R`<code>malloc(strlen(s) + 1)</code>`,R`<code>malloc(sizeof(s))</code>`,R`<code>malloc(strlen(s))</code>`,R`<code>malloc(sizeof(char *))</code>`],R`Hacen falta las letras y el <code>'\0'</code>. <code>sizeof(s)</code> y <code>sizeof(char *)</code> son el tamaño de un puntero, 8 bytes, sin relación con el largo del texto.`],
[R`A dynamic array starts with capacity 4 and doubles whenever it is full. After 20 appends, what is its capacity and how many times was it resized?`,[R`32, after 3 resizes`,R`20, after 16 resizes`,R`32, after 5 resizes`,R`64, after 4 resizes`],R`Se agranda al insertar el elemento 5 (a 8), el 9 (a 16) y el 17 (a 32). Con 20 elementos todavía cabe, así que queda en 32 con 3 mudanzas.`],
[R`What happens when this program runs?${code(R`void make(int *p) {
    p = malloc(sizeof(int));
    *p = 5;
}

int main(void) {
    int *a = NULL;
    make(a);
    printf("%d", *a);
}`)}`,[R`undefined behaviour: <code>a</code> is still <code>NULL</code>`,R`it prints 5, and the block is never freed`,R`it prints 0, because <code>a</code> was <code>NULL</code>`,R`it prints an indeterminate value from the heap`],R`<code>make</code> recibe una copia de <code>a</code>. El bloque queda apuntado solo por el <code>p</code> local, que muere al volver: fuga. En <code>main</code>, <code>a</code> sigue en <code>NULL</code>. La función debería devolver el puntero o recibir un <code>int **</code>.`],
[R`<code>char **names</code> points to a heap array of 3 pointers, and each <code>names[i]</code> points to its own heap string. Which sequence releases everything correctly?`,[R`free each <code>names[i]</code>, then <code>free(names)</code>`,R`<code>free(names)</code>, then free each <code>names[i]</code>`,R`<code>free(names)</code> alone, which also frees the strings`,R`<code>free(*names)</code> alone`],R`Son 4 bloques y hacen falta 4 <code>free</code>. <code>free</code> libera un solo bloque y no sigue los punteros que haya adentro. Si liberas primero el arreglo, leer <code>names[i]</code> ya es uso después de liberar.`],
[R`Given <code>int a[5];</code>, <code>int *p = malloc(5 * sizeof(int));</code> and <code>int *q = p + 2;</code>, which call is valid?`,[R`<code>free(p);</code>`,R`<code>free(q);</code>`,R`<code>free(a);</code>`,R`<code>free(&amp;p);</code>`],R`<code>free</code> exige exactamente la dirección que devolvió <code>malloc</code>. <code>q</code> apunta al medio del bloque, <code>a</code> es un arreglo del stack y <code>&amp;p</code> es la dirección de una variable local.`]
]
};
PLUS.k4={
d:R`<h3>Nodos sueltos unidos por direcciones</h3>
<p>Un arreglo es un solo bloque con los elementos pegados; por eso llegar a <code>a[i]</code> es una suma. Una lista enlazada (linked list) guarda cada elemento en su propio bloque del heap, un <b>nodo</b>, junto con la dirección del nodo siguiente. Los nodos pueden estar en cualquier parte de la memoria: lo único que los ordena son las flechas.</p>
${code(R`struct Nodo { int v; struct Nodo *sig; };

int largo(const struct Nodo *h) {
    int n = 0;
    for (const struct Nodo *p = h; p != NULL; p = p->sig)
        n++;
    return n;
}`)}
<svg viewBox="0 0 340 92" role="img" aria-label="Una lista de tres nodos: h apunta al nodo con 3, que apunta al nodo con 8, que apunta al nodo con 5, cuyo siguiente es NULL">
<rect x="6" y="30" width="40" height="34" rx="6" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="26" y="22" font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none">h</text>
<circle cx="26" cy="47" r="4" fill="#6db5ff" stroke="none"/>
<path d="M26 47 H72" fill="none" stroke="#6db5ff" stroke-width="2"/><path d="M65 41 L76 47 L65 53" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="78" y="30" width="64" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M118 30 V64" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="98" y="53" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<circle cx="130" cy="47" r="4" fill="#ffc07a" stroke="none"/>
<path d="M130 47 H160" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M153 41 L164 47 L153 53" fill="none" stroke="#ffc07a" stroke-width="2"/>
<rect x="166" y="30" width="64" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M206 30 V64" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="186" y="53" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<circle cx="218" cy="47" r="4" fill="#ffc07a" stroke="none"/>
<path d="M218 47 H248" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M241 41 L252 47 L241 53" fill="none" stroke="#ffc07a" stroke-width="2"/>
<rect x="254" y="30" width="64" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M294 30 V64" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="274" y="53" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M294 64 L318 30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="306" y="84" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">NULL</text>
<text x="98" y="84" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">v</text>
<text x="130" y="84" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">sig</text>
</svg>
<p>Toda la lista se alcanza desde un solo puntero, la <b>cabeza</b> (head). El último nodo tiene <code>sig</code> en <code>NULL</code>, y una lista vacía es simplemente <code>h == NULL</code>. El bucle de <code>largo</code> es el recorrido estándar: <code>p</code> es un cursor que salta de nodo en nodo hasta caerse del final. La cabeza no se mueve.</p>
<h3>Dos condiciones de parada</h3>
<p><code>p != NULL</code> visita todos los nodos y termina con <code>p</code> fuera de la lista. <code>p-&gt;sig != NULL</code> se detiene <b>en</b> el último nodo, que es lo que necesitas para enganchar algo detrás de él. Pero esa segunda forma lee <code>p-&gt;sig</code> sin preguntar, así que exige tratar antes la lista vacía:</p>
${code(R`struct Nodo *al_final(struct Nodo *h, int v) {
    struct Nodo *n = malloc(sizeof *n);
    n->v = v;
    n->sig = NULL;
    if (h == NULL)
        return n;              // lista vacía: n es la cabeza
    struct Nodo *p = h;
    while (p->sig != NULL)     // parar EN el último
        p = p->sig;
    p->sig = n;
    return h;
}`)}
<p>La función devuelve la cabeza porque puede cambiar, y C pasa copias: quien llama escribe <code>h = al_final(h, 7);</code>. Si ignora el resultado, la primera inserción se pierde.</p>
<h3>Borrar: reconectar y después liberar</h3>
<p>Para quitar un nodo hace falta el <b>anterior</b>, porque es su flecha la que hay que cambiar. Por eso el cursor se detiene un nodo antes y mira hacia adelante con <code>ant-&gt;sig</code>. La cabeza no tiene anterior y es un caso aparte.</p>
${code(R`struct Nodo *borrar(struct Nodo *h, int v) {
    if (h == NULL)
        return NULL;
    if (h->v == v) {               // el que sale es la cabeza
        struct Nodo *resto = h->sig;
        free(h);
        return resto;
    }
    struct Nodo *ant = h;
    while (ant->sig != NULL && ant->sig->v != v)
        ant = ant->sig;
    if (ant->sig != NULL) {        // lo encontramos
        struct Nodo *x = ant->sig;
        ant->sig = x->sig;
        free(x);
    }
    return h;
}`)}
<svg viewBox="0 0 340 112" role="img" aria-label="Borrar el nodo x que está entre ant y el siguiente: la flecha de ant salta por encima de x hacia el siguiente y después se libera x">
<rect x="14" y="50" width="64" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M54 50 V84" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="34" y="73" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">8</text>
<text x="46" y="104" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">ant</text>
<rect x="138" y="50" width="64" height="34" fill="none" stroke="#ffc07a" stroke-width="2" stroke-dasharray="5 4"/><path d="M178 50 V84" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<text x="158" y="73" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="170" y="104" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">x: free(x)</text>
<rect x="262" y="50" width="64" height="34" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M302 50 V84" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="282" y="73" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<circle cx="66" cy="67" r="4" fill="#a2e8a6" stroke="none"/><circle cx="190" cy="67" r="4" fill="#ffc07a" stroke="none"/>
<path d="M72 67 H130" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<path d="M190 67 H254" fill="none" stroke="#ffc07a" stroke-width="1.5"/><path d="M247 61 L258 67 L247 73" fill="none" stroke="#ffc07a" stroke-width="1.5"/>
<path d="M66 67 C 92 14, 248 14, 274 44" fill="none" stroke="#a2e8a6" stroke-width="2"/><path d="M262 39 L275 47 L277 32" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="170" y="14" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">ant-&gt;sig = x-&gt;sig</text>
</svg>
<p>El orden importa. Primero se guarda la dirección de <code>x</code>, después se reconecta, al final se libera. Si liberas antes, ya no puedes leer <code>x-&gt;sig</code>. La regla general para cualquier operación con listas: <b>antes de pisar una flecha, asegúrate de que alguien más guarda a dónde apuntaba</b>. Para insertar <code>n</code> después de <code>p</code>, eso da <code>n-&gt;sig = p-&gt;sig;</code> y recién entonces <code>p-&gt;sig = n;</code>. Al revés, el resto de la lista queda inalcanzable.</p>
<h3>Una lista es un nodo seguido de una lista</h3>
<p>Esa definición hace que la recursión calce sola: se resuelve el primer nodo y se delega el resto, con la lista vacía como caso base.</p>
${code(R`int suma(const struct Nodo *h) {
    if (h == NULL)
        return 0;
    return h->v + suma(h->sig);
}`)}
<p>Es corto de escribir y fácil de demostrar por inducción, pero apila un marco por nodo: memoria \(\Theta(n)\) de stack, donde el bucle usa \(\Theta(1)\). En un examen, usa la forma que te pidan; si no dicen nada, el bucle es la opción segura para listas largas.</p>
<h3>Lista contra arreglo</h3>
<table><thead><tr><th>Operación</th><th>Arreglo</th><th>Lista</th></tr></thead><tbody>
<tr><td>leer el elemento k</td><td>\(O(1)\)</td><td>\(O(k)\)</td></tr>
<tr><td>insertar o borrar al frente</td><td>\(O(n)\): hay que correr todo</td><td>\(O(1)\)</td></tr>
<tr><td>insertar al final</td><td>\(O(1)\) amortizado</td><td>\(O(n)\); \(O(1)\) si guardas un puntero al último</td></tr>
<tr><td>insertar después de un nodo que ya tienes</td><td>\(O(n)\)</td><td>\(O(1)\)</td></tr>
<tr><td>buscar un valor</td><td>\(O(n)\); \(O(\log n)\) si está ordenado</td><td>\(O(n)\) siempre</td></tr>
</tbody></table>
<p>La lista gana cuando el trabajo ocurre en los extremos o en un lugar al que ya llegaste. Pierde cuando necesitas saltar a una posición: no hay búsqueda binaria posible, y cada nodo gasta además 8 bytes en su flecha.</p>
<h3>Cómo aparece en el examen</h3>
<p>Te dan el <code>struct</code> y piden una función: contar, buscar, insertar ordenado, borrar, copiar. Dibuja la lista antes de escribir y numera las flechas en el orden en que van a cambiar. Al terminar, prueba tu código a mano con cuatro casos: lista vacía, lista de un nodo, operación en la cabeza y operación en el último. Y revisa cada <code>p-&gt;</code>: ¿puede <code>p</code> ser <code>NULL</code> en esa línea? Casi todos los puntos perdidos salen de ahí.</p>`,
ex:[
[R`Construir insertando al frente`,R`Assume <code>struct node { int data; struct node *next; };</code>. What does this code print?${code(R`struct node *head = NULL;
for (int i = 1; i <= 4; i++) {
    struct node *n = malloc(sizeof *n);
    n->data = i * i;
    n->next = head;
    head = n;
}
printf("%d %d\n", head->data, head->next->next->data);`)}`,
R`<p>Cada nodo nuevo se engancha <b>delante</b> de la lista que había, y la cabeza pasa a ser él.</p>
<table><thead><tr><th>i</th><th>lista después de la vuelta</th></tr></thead><tbody>
<tr><td>1</td><td>1</td></tr>
<tr><td>2</td><td>4 → 1</td></tr>
<tr><td>3</td><td>9 → 4 → 1</td></tr>
<tr><td>4</td><td>16 → 9 → 4 → 1</td></tr>
</tbody></table>
<p><code>head-&gt;data</code> es 16 y <code>head-&gt;next-&gt;next</code> es el tercer nodo, con 4. Imprime <b>16 4</b>. Insertar al frente deja los elementos en orden inverso al de llegada. En la primera vuelta, <code>n-&gt;next = head</code> copia el <code>NULL</code>: así queda marcado el final sin un caso especial.</p>`],
[R`Cuatro asignaciones de flechas`,R`The list is 1 → 2 → 3 → 4 and <code>head</code> points to the node with 1. Draw the list after this code runs.${code(R`struct node *p = head->next;
head->next = p->next;
p->next = head;
head = p;`)}`,
R`<p>Ejecuta una línea a la vez sobre el dibujo.</p>
<ol><li><code>p = head-&gt;next</code>: <code>p</code> apunta al nodo 2. Nada cambia en la lista.</li>
<li><code>head-&gt;next = p-&gt;next</code>: el nodo 1 ahora apunta al 3. El nodo 2 quedó fuera de la cadena, pero <code>p</code> lo sostiene.</li>
<li><code>p-&gt;next = head</code>: el nodo 2 apunta al 1.</li>
<li><code>head = p</code>: la cabeza es el nodo 2.</li></ol>
<p>Resultado: <b>2 → 1 → 3 → 4</b>. El código intercambia los dos primeros nodos moviendo flechas, sin copiar datos y sin <code>malloc</code>. La línea 1 es la que cumple la regla de guardar antes de pisar: sin <code>p</code>, la línea 2 dejaría al nodo 2 inalcanzable.</p>`],
[R`Insertar en una lista ordenada`,R`Write a function <code>struct node *insert_sorted(struct node *head, int x)</code> that inserts a new node with value <code>x</code> into a list sorted in increasing order, keeping it sorted. Return the head of the list. Assume <code>malloc</code> succeeds.`,
R`<p>Hay dos situaciones. Si la lista está vacía o <code>x</code> no supera al primero, el nodo nuevo es la cabeza. Si no, se avanza hasta el último nodo menor que <code>x</code> y se inserta detrás.</p>
${code(R`struct node *insert_sorted(struct node *head, int x) {
    struct node *n = malloc(sizeof *n);
    n->data = x;
    if (head == NULL || x <= head->data) {
        n->next = head;
        return n;
    }
    struct node *p = head;
    while (p->next != NULL && p->next->data < x)
        p = p->next;
    n->next = p->next;
    p->next = n;
    return head;
}`)}
<p>Prueba con 2 → 5 → 9. Insertar 1: entra por el <code>if</code>, queda 1 → 2 → 5 → 9. Insertar 6: <code>p</code> se detiene en el 5 porque el siguiente, 9, no es menor que 6; queda 2 → 5 → 6 → 9. Insertar 12: <code>p</code> llega al 9, cuyo <code>next</code> es <code>NULL</code>, y el nodo nuevo hereda ese <code>NULL</code>.</p>
<p>Dos detalles que se califican. En las dos condiciones, la prueba de <code>NULL</code> va <b>primero</b>: <code>||</code> y <code>&amp;&amp;</code> evalúan de izquierda a derecha y se detienen apenas conocen el resultado, y eso protege la lectura de <code>-&gt;data</code>. Y las dos últimas asignaciones van en ese orden.</p>`],
[R`Borrar todas las apariciones`,R`Write a function <code>struct node *remove_all(struct node *head, int x)</code> that removes and frees every node whose value is <code>x</code>, and returns the head of the resulting list. Example: removing 3 from 3 → 3 → 1 → 3 → 4 → 3 gives 1 → 4.`,
R`<p>Dos fases: primero limpiar la cabeza todas las veces que haga falta; después recorrer mirando siempre el nodo de adelante.</p>
${code(R`struct node *remove_all(struct node *head, int x) {
    while (head != NULL && head->data == x) {
        struct node *t = head;
        head = head->next;
        free(t);
    }
    if (head == NULL)
        return NULL;
    struct node *p = head;
    while (p->next != NULL) {
        if (p->next->data == x) {
            struct node *t = p->next;
            p->next = t->next;
            free(t);
        } else {
            p = p->next;
        }
    }
    return head;
}`)}
<p>El punto fino es el <code>else</code>. Después de borrar, <code>p</code> <b>no</b> avanza: su nuevo vecino todavía no fue examinado y puede valer <code>x</code> también. Si avanzaras siempre, dos nodos seguidos con <code>x</code> dejarían uno sin borrar.</p>
<p>En el ejemplo: la primera fase quita los dos 3 del frente y la cabeza queda en el 1. En la segunda, <code>p</code> está en el 1, borra el 3 que sigue, avanza al 4, borra el 3 final. Queda <b>1 → 4</b>, con cuatro <code>free</code>.</p>`]
],
mist:[
[R`Recorrer moviendo la cabeza`,R`<code>while (head != NULL) head = head-&gt;next;</code> termina con <code>head</code> en <code>NULL</code>: perdiste la única entrada a la lista y todos sus nodos son una fuga. Se recorre con un cursor aparte, <code>p</code>, y la cabeza se toca solo cuando la lista realmente cambia de primer nodo.`],
[R`Leer <code>p-&gt;next</code> sin saber si <code>p</code> es <code>NULL</code>`,R`<code>while (p-&gt;next != NULL)</code> con una lista vacía lee a través de <code>NULL</code> en la primera prueba. Toda función que mira hacia adelante empieza resolviendo el caso <code>head == NULL</code>, y en condiciones compuestas la prueba de <code>NULL</code> va a la izquierda del <code>&amp;&amp;</code>.`],
[R`Enganchar en el orden equivocado`,R`<code>p-&gt;next = n; n-&gt;next = p-&gt;next;</code> hace que <code>n</code> se apunte a sí mismo: la segunda línea lee el <code>p-&gt;next</code> que acabas de cambiar. El resto de la lista se pierde y el recorrido no termina nunca. Primero el nodo nuevo agarra el resto; después se lo engancha.`],
[R`Ignorar la cabeza que devuelve la función`,R`Llamar <code>push_front(list, 5);</code> sin asignar crea el nodo, lo engancha y lo pierde: <code>list</code> sigue apuntando al primero de antes. Si la función devuelve la cabeza, la llamada es <code>list = push_front(list, 5);</code>.`],
[R`Reservar el tamaño de un puntero`,R`<code>malloc(sizeof(struct node *))</code> pide 8 bytes, lo que ocupa una dirección; el nodo necesita lugar para el dato <b>y</b> la dirección. Escribe <code>malloc(sizeof *n)</code>, que siempre mide aquello a lo que <code>n</code> apunta.`]
],
fr:[
[R`Assume <code>struct node { int data; struct node *next; };</code> and consider this function.${code(R`struct node *mystery(struct node *head) {
    if (head == NULL || head->next == NULL)
        return head;
    struct node *second = head->next;
    head->next = mystery(second->next);
    second->next = head;
    return second;
}`)}(a) The list <code>L</code> is 1 → 2 → 3 → 4 → 5. Draw the list returned by <code>mystery(L)</code>.<br>(b) How many calls to <code>mystery</code> are made in total, including the first?<br>(c) Describe in one sentence what <code>mystery</code> does.<br>(d) Does it allocate or free any node?`,10,
R`<p><b>(a)</b> Sigue las llamadas.</p>
<ol><li><code>mystery</code> sobre el nodo 1: <code>second</code> es el nodo 2. Antes de tocar nada, llama a <code>mystery</code> con el nodo 3.</li>
<li><code>mystery</code> sobre el nodo 3: <code>second</code> es el nodo 4. Llama a <code>mystery</code> con el nodo 5.</li>
<li><code>mystery</code> sobre el nodo 5: no tiene siguiente; devuelve el mismo nodo 5.</li>
<li>De vuelta en la segunda llamada: el 3 apunta al 5, el 4 apunta al 3, devuelve el 4. Ese tramo es 4 → 3 → 5.</li>
<li>De vuelta en la primera: el 1 apunta al 4, el 2 apunta al 1, devuelve el 2.</li></ol>
<p>Resultado: <b>2 → 1 → 4 → 3 → 5</b>.</p>
<p><b>(b)</b> <b>3</b> llamadas: con los nodos 1, 3 y 5. Cada una avanza dos nodos.</p>
<p><b>(c)</b> Intercambia los nodos de a pares (primero con segundo, tercero con cuarto, ...) y deja en su lugar al último si la cantidad es impar.</p>
<p><b>(d)</b> No. Solo cambia flechas: son los mismos cinco nodos.</p>
<p><b>Puntos.</b> (a) 5: lista final correcta; 2 si solo intercambiaste el primer par. (b) 2. (c) 2. (d) 1.</p>`],
[R`Write a function <code>struct node *copy_list(const struct node *head)</code> that returns a new, completely independent list with the same values in the same order. An empty list is copied as an empty list. Assume <code>malloc</code> succeeds. Your function must run in \(\Theta(n)\) time.`,10,
R`<p>Insertar cada copia al frente invertiría el orden, y caminar hasta el final en cada inserción costaría \(\Theta(n^2)\). La solución es recordar dónde está el <b>último</b> nodo de la copia.</p>
${code(R`struct node *copy_list(const struct node *head) {
    struct node *new_head = NULL, *tail = NULL;
    for (const struct node *p = head; p != NULL; p = p->next) {
        struct node *n = malloc(sizeof *n);
        n->data = p->data;
        n->next = NULL;
        if (tail == NULL)
            new_head = n;       // primer nodo de la copia
        else
            tail->next = n;
        tail = n;
    }
    return new_head;
}`)}
<p>Con una lista vacía el bucle no corre y devuelve <code>NULL</code>. Con 3 → 8 → 5 se crean tres nodos nuevos; modificar o liberar la copia no afecta a la original, porque no comparten ningún nodo.</p>
<p><b>Puntos.</b> Recorrer la original con un cursor: 2. Un <code>malloc</code> por nodo, con el dato copiado: 2. Mantener el orden: 2. Primer nodo tratado aparte: 1. Último <code>next</code> en <code>NULL</code>: 1. Costo lineal gracias a <code>tail</code>: 1. Devolver la cabeza nueva: 1. Devolver <code>head</code> o copiar solo el puntero vale 0: eso no es una copia.</p>`],
[R`Two lists <code>a</code> and <code>b</code> are each sorted in increasing order. Write a function <code>struct node *merge(struct node *a, struct node *b)</code> that returns a single sorted list containing all the nodes of both. Do not allocate or free nodes: relink the existing ones. State the running time in terms of the lengths \(n\) and \(m\).`,10,
R`<p>En cada paso, el menor de los dos frentes es el siguiente de la respuesta. Para no tratar aparte el primer nodo, se usa un nodo auxiliar local que hace de "nodo anterior al primero"; al final se devuelve lo que quedó colgado de él.</p>
${code(R`struct node *merge(struct node *a, struct node *b) {
    struct node dummy;
    struct node *tail = &dummy;
    dummy.next = NULL;
    while (a != NULL && b != NULL) {
        if (a->data <= b->data) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    if (a != NULL)
        tail->next = a;
    else
        tail->next = b;
    return dummy.next;
}`)}
<p>Con 1 → 4 → 9 y 2 → 3 → 10: se enganchan 1, 2, 3, 4, 9; ahí <code>a</code> se agota y el resto de <code>b</code> (el 10) se engancha entero, sin recorrerlo. Resultado: 1 → 2 → 3 → 4 → 9 → 10.</p>
<p>Cada vuelta engancha un nodo, así que el tiempo es \(\Theta(n+m)\) en el peor caso, con memoria extra constante. <code>dummy</code> es una variable local, pero no se devuelve su dirección: se devuelve <code>dummy.next</code>, que apunta a un nodo del heap.</p>
<p><b>Puntos.</b> Bucle mientras ambas tengan nodos: 2. Elegir el menor y avanzar esa lista: 2. Mantener <code>tail</code>: 2. Enganchar el sobrante: 2. Devolver la cabeza correcta: 1. Costo: 1. Una versión que crea nodos nuevos pierde 3.</p>`],
[R`A program keeps a singly linked list using only a pointer <code>head</code>, and builds a list of \(n\) values by repeatedly appending at the end.<br>(a) Each append walks the whole list. What is the total running time to build the list, in \(\Theta\) notation? Justify.<br>(b) Redesign the structure as <code>struct list { struct node *head; struct node *tail; };</code> and write <code>void append(struct list *L, int x)</code> running in \(O(1)\). Assume <code>malloc</code> succeeds.<br>(c) With this design, which of these run in \(O(1)\): removing the first node, removing the last node? Explain.`,10,
R`<p><b>(a)</b> La inserción número \(k\) recorre los \(k-1\) nodos que ya hay. En total \(0+1+\dots+(n-1)=\frac{n(n-1)}{2}\) pasos: \(\Theta(n^2)\).</p>
<p><b>(b)</b> Con un puntero al último nodo no hace falta caminar.</p>
${code(R`struct list { struct node *head; struct node *tail; };

void append(struct list *L, int x) {
    struct node *n = malloc(sizeof *n);
    n->data = x;
    n->next = NULL;
    if (L->head == NULL)
        L->head = n;        // lista vacía: n es primero y último
    else
        L->tail->next = n;
    L->tail = n;
}`)}
<p>La lista vacía se representa con los dos punteros en <code>NULL</code>. Ahora construir los \(n\) valores cuesta \(\Theta(n)\).</p>
<p><b>(c)</b> Quitar el <b>primero</b> es \(O(1)\): <code>head</code> pasa al segundo (y si la lista queda vacía, <code>tail</code> pasa a <code>NULL</code>). Quitar el <b>último</b> sigue siendo \(\Theta(n)\): hay que poner en <code>NULL</code> el <code>next</code> del penúltimo, y en una lista simple la única forma de encontrarlo es caminar desde la cabeza. <code>tail</code> dice dónde está el último, no quién lo precede.</p>
<p><b>Puntos.</b> (a) Suma y resultado: 3. (b) Nodo nuevo con <code>next</code> en <code>NULL</code>: 1; caso vacío: 1; enganchar detrás de <code>tail</code>: 1; actualizar <code>tail</code>: 1. (c) Primero: 1; último con su justificación: 2.</p>`]
],
cards:[
[R`Definición de un nodo de lista enlazada en C`,R`<code>struct node { int data; struct node *next; };</code> Un dato y la dirección del nodo siguiente. El último tiene <code>next == NULL</code>.`],
[R`¿Cómo se representa una lista vacía?`,R`Con la cabeza en <code>NULL</code>: <code>struct node *head = NULL;</code>`],
[R`Bucle estándar para visitar todos los nodos`,R`<code>for (p = head; p != NULL; p = p-&gt;next)</code>. Se usa un cursor; la cabeza no se mueve.`],
[R`<code>p != NULL</code> contra <code>p-&gt;next != NULL</code> como condición`,R`La primera visita todos los nodos y termina con <code>p</code> en <code>NULL</code>. La segunda se detiene en el último nodo, y solo se puede usar si ya sabes que <code>p</code> no es <code>NULL</code>.`],
[R`Insertar el nodo <code>n</code> después del nodo <code>p</code>`,R`<code>n-&gt;next = p-&gt;next;</code> y después <code>p-&gt;next = n;</code> En ese orden: al revés se pierde el resto de la lista.`],
[R`Borrar el nodo que sigue a <code>p</code>`,R`<code>t = p-&gt;next; p-&gt;next = t-&gt;next; free(t);</code> Guardar, reconectar, liberar.`],
[R`¿Por qué las funciones de lista devuelven la cabeza?`,R`Porque la operación puede cambiar cuál es el primer nodo y C pasa el puntero por copia. Se llama con <code>head = f(head, ...);</code>`],
[R`Costos de una lista simple con solo <code>head</code>`,R`Insertar o borrar al frente: \(O(1)\). Leer el elemento k, buscar o insertar al final: \(O(n)\). Con un puntero <code>tail</code>, insertar al final baja a \(O(1)\).`],
[R`Cuatro casos para probar una función de listas`,R`Lista vacía, lista de un solo nodo, operación sobre la cabeza y operación sobre el último nodo.`]
],
q:[
[R`What does this code print?${code(R`struct node { int data; struct node *next; };
struct node c = {30, NULL}, b = {20, &c}, a = {10, &b};
struct node *p = &a;
printf("%d", p->next->next->data + p->next->data);`)}`,[R`50`,R`30`,R`60`,R`40`],R`<code>p-&gt;next</code> es <code>b</code> y <code>p-&gt;next-&gt;next</code> es <code>c</code>: 30 + 20 = 50. Cada <code>-&gt;next</code> es un salto de un nodo.`],
[R`Which loop visits every node of a possibly empty list, including the last one?`,[R`<code>for (p = head; p != NULL; p = p-&gt;next)</code>`,R`<code>for (p = head; p-&gt;next != NULL; p = p-&gt;next)</code>`,R`<code>for (p = head; p != NULL; p++)</code>`,R`<code>while (head-&gt;next != NULL) head = head-&gt;next;</code>`],R`Con <code>p-&gt;next != NULL</code> el último nodo queda sin visitar y una lista vacía hace leer a través de <code>NULL</code>. <code>p++</code> avanza a la memoria contigua, y los nodos no están contiguos.`],
[R`A singly linked list has \(n\) nodes and only a <code>head</code> pointer. Appending one node at the end takes`,[R`\(\Theta(n)\)`,R`\(\Theta(1)\)`,R`\(\Theta(\log n)\)`,R`\(\Theta(n^2)\)`],R`Hay que caminar los \(n\) nodos para llegar al último. Con un puntero adicional al último nodo, el costo baja a \(\Theta(1)\).`],
[R`Which two statements, in this order, insert node <code>n</code> right after node <code>p</code>?`,[R`<code>n-&gt;next = p-&gt;next; p-&gt;next = n;</code>`,R`<code>p-&gt;next = n; n-&gt;next = p-&gt;next;</code>`,R`<code>n-&gt;next = p; p-&gt;next = n;</code>`,R`<code>p = n; n-&gt;next = p-&gt;next;</code>`],R`Primero <code>n</code> agarra lo que seguía a <code>p</code>; después <code>p</code> apunta a <code>n</code>. En el orden inverso, <code>n-&gt;next</code> termina apuntando al propio <code>n</code>.`],
[R`What does this code print?${code(R`// list: 5 -> 8 -> 2 -> 7, head points to the node with 5
struct node *p = head;
while (p->next != NULL && p->next->data != 2)
    p = p->next;
printf("%d", p->data);`)}`,[R`8`,R`2`,R`5`,R`7`],R`El bucle mira el nodo de adelante y se detiene cuando ese vale 2. <code>p</code> queda en el nodo <b>anterior</b> al 2: es el patrón que se usa para borrar.`],
[R`The list is 4 → 1 → 3 and <code>head</code> points to the node with 4. What does <code>show(head)</code> print?${code(R`void show(const struct node *p) {
    if (p == NULL)
        return;
    show(p->next);
    printf("%d ", p->data);
}`)}`,[R`3 1 4`,R`4 1 3`,R`3`,R`4`],R`Cada llamada primero procesa el resto de la lista y recién al volver imprime su dato. Los marcos se desapilan desde el último nodo hacia el primero: orden inverso.`],
[R`What is wrong with this function?${code(R`struct node *push_front(struct node *head, int x) {
    struct node n;
    n.data = x;
    n.next = head;
    return &n;
}`)}`,[R`it returns the address of a local variable`,R`<code>n.next</code> should be set to <code>NULL</code>`,R`it should write <code>n-&gt;data</code> instead of <code>n.data</code>`,R`it never updates <code>head</code>`],R`<code>n</code> vive en el marco de <code>push_front</code> y deja de existir al volver. Los nodos se crean con <code>malloc</code> justamente para que sobrevivan a la función que los crea.`],
[R`The list <code>list</code> is 1 → 2 → 3. After the call <code>remove_first(list);</code>, the variable <code>list</code>${code(R`void remove_first(struct node *head) {
    struct node *t = head;
    head = head->next;
    free(t);
}`)}`,[R`is a dangling pointer to the freed node`,R`points to the node with 2`,R`is <code>NULL</code>`,R`points to a valid node holding 1`],R`La función mueve su copia local de la cabeza y libera el primer nodo. La variable de quien llamó sigue guardando la dirección de ese nodo ya liberado. La función debería devolver la nueva cabeza.`],
[R`The list is 1 → 2 → 3 → 4 → 5 → 6. What does this code print?${code(R`struct node *s = head, *f = head;
while (f != NULL && f->next != NULL) {
    s = s->next;
    f = f->next->next;
}
printf("%d", s->data);`)}`,[R`4`,R`3`,R`6`,R`5`],R`<code>f</code> avanza de a dos y <code>s</code> de a uno: (s, f) pasa por (1, 1), (2, 3), (3, 5), y en la vuelta siguiente <code>s</code> llega al 4 y <code>f</code> se cae del final. <code>s</code> queda en la mitad, en una sola pasada.`],
[R`You already hold a pointer to a node in the middle of a long sequence. Which operation is asymptotically faster on a singly linked list than on an array?`,[R`inserting a new element right after that position`,R`reading the element 100 positions further on`,R`binary search for a value, if the data is sorted`,R`reading the last element`],R`En la lista son dos asignaciones de punteros, \(O(1)\); en el arreglo hay que correr todos los elementos de la derecha, \(O(n)\). Las otras tres dependen de saltar a una posición, que es lo que el arreglo hace en \(O(1)\).`]
]
};
PLUS.k5={
d:R`<h3>Un invariante es una promesa que el bucle renueva</h3>
<p>Probar un algoritmo con tres entradas no demuestra que funcione con todas. Lo que sí lo demuestra es un <b>invariante</b> (loop invariant): una afirmación sobre las variables que es cierta cada vez que el bucle está por empezar una vuelta. La demostración tiene siempre las mismas tres partes, y son las de una inducción:</p>
<ol><li><b>Inicio</b>: es cierta antes de la primera vuelta.</li>
<li><b>Mantenimiento</b>: si es cierta antes de una vuelta, sigue siéndolo antes de la siguiente.</li>
<li><b>Final</b>: cuando el bucle termina, el invariante junto con la condición de salida dan el resultado que querías.</li></ol>
<p>Un buen invariante menciona la variable del bucle y dice con precisión qué parte del trabajo ya está hecha. "El arreglo está parcialmente ordenado" no sirve: no se puede comprobar.</p>
<h3>Insertion sort</h3>
${code(R`void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int x = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > x) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = x;
    }
}`)}
<svg viewBox="0 0 340 112" role="img" aria-label="Insertion sort al empezar la vuelta i igual a 4: las cuatro primeras casillas, 2 4 5 6, están ordenadas; x es el 1 de la casilla i; el 3 final todavía no se miró">
<rect x="20" y="34" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="70" y="34" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="120" y="34" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="170" y="34" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="220" y="34" width="50" height="38" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<rect x="270" y="34" width="50" height="38" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<text x="45" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="95" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<text x="145" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<text x="195" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">6</text>
<text x="245" y="59" font-size="16" text-anchor="middle" fill="#ffc07a" stroke="none">1</text>
<text x="295" y="59" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<text x="245" y="24" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">x = a[i]</text>
<path d="M20 82 V90 H220 V82" fill="none" stroke="#a2e8a6" stroke-width="1.5"/>
<text x="120" y="106" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">a[0..i-1]: ordenado</text>
<text x="295" y="92" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">sin mirar</text>
</svg>
<p><b>Invariante:</b> al empezar la vuelta <code>i</code>, <code>a[0..i-1]</code> contiene los mismos <code>i</code> elementos que había ahí al principio, ordenados. La vuelta corre hacia la derecha a los mayores que <code>x</code> y suelta <code>x</code> en el hueco. Al salir, <code>i</code> vale <code>n</code>: todo el arreglo está ordenado.</p>
<p>El costo depende de la entrada. Si ya está ordenada, cada vuelta hace una comparación y ningún movimiento: \(n-1\) comparaciones, \(\Theta(n)\). Si está al revés, la vuelta <code>i</code> hace <code>i</code> movimientos: \(\frac{n(n-1)}{2}\), \(\Theta(n^2)\). En general, el número de movimientos es el número de pares que están en desorden. Por eso es el algoritmo indicado para datos casi ordenados.</p>
<h3>Selection sort</h3>
<p>Cada vuelta busca el mínimo de lo que falta y lo intercambia con la posición <code>i</code>. <b>Invariante:</b> al empezar la vuelta <code>i</code>, <code>a[0..i-1]</code> contiene los <code>i</code> menores de todo el arreglo, en su posición final. Siempre hace \(\frac{n(n-1)}{2}\) comparaciones, esté como esté la entrada, pero a lo más \(n-1\) intercambios.</p>
<p>La diferencia entre los dos invariantes es pregunta fija: en insertion, el prefijo está ordenado <b>entre sí</b> y todavía puede recibir elementos; en selection, el prefijo ya es <b>definitivo</b>.</p>
<h3>Merge sort</h3>
${code(R`// mezcla a[lo..mid-1] con a[mid..hi-1], ambos ya ordenados
void merge(int a[], int tmp[], int lo, int mid, int hi);

void merge_sort(int a[], int tmp[], int lo, int hi) {
    if (hi - lo < 2)
        return;                     // 0 o 1 elemento: ya está
    int mid = lo + (hi - lo) / 2;
    merge_sort(a, tmp, lo, mid);
    merge_sort(a, tmp, mid, hi);
    merge(a, tmp, lo, mid, hi);
}`)}
<p>Aquí la corrección sale por inducción sobre el tamaño: si las dos mitades vuelven ordenadas, mezclarlas da el tramo ordenado. Mezclar cuesta tiempo lineal, porque cada comparación coloca un elemento. El tiempo total cumple \(T(n)=2T(n/2)+n\):</p>
<svg viewBox="0 0 340 150" role="img" aria-label="Árbol de merge sort: un bloque de tamaño n, dos de n sobre 2, cuatro de n sobre 4, y así hasta bloques de 1. Cada nivel suma n de trabajo y hay logaritmo en base 2 de n niveles">
<rect x="10" y="26" width="200" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="110" y="43" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n</text>
<rect x="10" y="58" width="98" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="112" y="58" width="98" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="59" y="75" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/2</text>
<text x="161" y="75" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/2</text>
<rect x="10" y="90" width="47" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="61" y="90" width="47" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="112" y="90" width="47" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<rect x="163" y="90" width="47" height="24" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="33" y="107" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<text x="84" y="107" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<text x="135" y="107" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<text x="186" y="107" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">n/4</text>
<text x="110" y="138" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">... hasta bloques de 1</text>
<text x="280" y="16" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">trabajo</text>
<text x="280" y="43" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">n</text>
<text x="280" y="75" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">n</text>
<text x="280" y="107" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">n</text>
<text x="280" y="138" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">log₂ n niveles</text>
</svg>
<p>Cada nivel reparte los mismos \(n\) elementos, y partir por la mitad da \(\log_2 n\) niveles: \(\Theta(n\log n)\) en el mejor y en el peor caso. El precio es un arreglo auxiliar de tamaño \(n\).</p>
<h3>Quicksort</h3>
<p>Elige un <b>pivote</b> y <b>particiona</b>: los menores a su izquierda, los mayores a su derecha. El pivote queda en su posición final y se ordena cada lado por separado. No necesita arreglo auxiliar. Si el pivote cae cerca del medio, el árbol es como el de merge sort: \(\Theta(n\log n)\). Si siempre es el mínimo o el máximo (pasa con el primer o el último elemento cuando la entrada ya está ordenada), un lado queda vacío: \(T(n)=T(n-1)+n\), que es \(\Theta(n^2)\).</p>
<table><thead><tr><th>Algoritmo</th><th>Mejor caso</th><th>Peor caso</th><th>Memoria extra</th><th>Estable</th></tr></thead><tbody>
<tr><td>Insertion</td><td>\(n\)</td><td>\(n^2\)</td><td>\(1\)</td><td>sí</td></tr>
<tr><td>Selection</td><td>\(n^2\)</td><td>\(n^2\)</td><td>\(1\)</td><td>no</td></tr>
<tr><td>Merge</td><td>\(n\log n\)</td><td>\(n\log n\)</td><td>\(n\)</td><td>sí</td></tr>
<tr><td>Quick</td><td>\(n\log n\)</td><td>\(n^2\)</td><td>la pila de la recursión</td><td>no</td></tr>
</tbody></table>
<h3>Para qué ordenar: búsqueda binaria</h3>
<p>En un arreglo ordenado puedes descartar la mitad con una sola comparación. El invariante es "si <code>x</code> está, está en <code>a[lo..hi]</code>"; cada vuelta reduce ese tramo a la mitad, así que hay a lo más \(\lfloor\log_2 n\rfloor+1\) vueltas: unas 20 para un millón de elementos.</p>
<h3>Cómo aparece en el examen</h3>
<p>"Show the array after each pass", "state the loop invariant", "how many comparisons?" y "which algorithm produced this intermediate array?". Para la última, mira el prefijo: si tiene a los menores de <b>todo</b> el arreglo, es selection; si tiene ordenados a los que ya estaban ahí, es insertion; si hay dos mitades ordenadas, es merge; si un elemento separa menores de mayores, es la partición de quicksort.</p>`,
ex:[
[R`Insertion sort, pasada por pasada`,R`Run insertion sort on <code>{5, 2, 4, 6, 1, 3}</code>. Show the array after each pass of the outer loop, and count how many times an element is shifted right (the assignment <code>a[j + 1] = a[j]</code>).`,
R`<table><thead><tr><th>i</th><th>x</th><th>arreglo al terminar la vuelta</th><th>movimientos</th></tr></thead><tbody>
<tr><td>1</td><td>2</td><td><b>2 5</b> 4 6 1 3</td><td>1</td></tr>
<tr><td>2</td><td>4</td><td><b>2 4 5</b> 6 1 3</td><td>1</td></tr>
<tr><td>3</td><td>6</td><td><b>2 4 5 6</b> 1 3</td><td>0</td></tr>
<tr><td>4</td><td>1</td><td><b>1 2 4 5 6</b> 3</td><td>4</td></tr>
<tr><td>5</td><td>3</td><td><b>1 2 3 4 5 6</b></td><td>3</td></tr>
</tbody></table>
<p>Total: <b>9 movimientos</b>. En negrita está el prefijo del invariante: ordenado, y con los mismos elementos que había en esas posiciones al principio (después de la vuelta 3 todavía no aparece el 1, aunque sea el menor de todos).</p>
<p>Comprobación: 9 es el número de pares en desorden del arreglo original. El 5 tiene a su derecha cuatro menores (2, 4, 1, 3), el 2 uno, el 4 dos, el 6 dos: 4 + 1 + 2 + 2 = 9.</p>`],
[R`Partición y quicksort`,R`Consider this function.${code(R`int partition(int a[], int lo, int hi) {
    int pivot = a[hi];
    int i = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) {
            int t = a[i]; a[i] = a[j]; a[j] = t;
            i++;
        }
    }
    int t = a[i]; a[i] = a[hi]; a[hi] = t;
    return i;
}`)}(a) For <code>int a[] = {7, 2, 9, 4, 3, 8, 5};</code>, give the array after <code>partition(a, 0, 6)</code> and the value returned.<br>(b) State an invariant of the <code>for</code> loop.<br>(c) Write <code>void quicksort(int a[], int lo, int hi)</code> using <code>partition</code>.`,
R`<p><b>(a)</b> El pivote es 5. <code>i</code> marca dónde va el próximo elemento menor que el pivote.</p>
<table><thead><tr><th>j</th><th>a[j]</th><th>¿menor que 5?</th><th>arreglo</th><th>i</th></tr></thead><tbody>
<tr><td>0</td><td>7</td><td>no</td><td>7 2 9 4 3 8 5</td><td>0</td></tr>
<tr><td>1</td><td>2</td><td>sí</td><td>2 7 9 4 3 8 5</td><td>1</td></tr>
<tr><td>2</td><td>9</td><td>no</td><td>2 7 9 4 3 8 5</td><td>1</td></tr>
<tr><td>3</td><td>4</td><td>sí</td><td>2 4 9 7 3 8 5</td><td>2</td></tr>
<tr><td>4</td><td>3</td><td>sí</td><td>2 4 3 7 9 8 5</td><td>3</td></tr>
<tr><td>5</td><td>8</td><td>no</td><td>2 4 3 7 9 8 5</td><td>3</td></tr>
</tbody></table>
<p>El intercambio final pone el pivote en <code>a[3]</code>: <b>2 4 3 5 9 8 7</b>, y devuelve <b>3</b>. El 5 ya está en su posición definitiva; los dos lados todavía están desordenados.</p>
<p><b>(b)</b> Al empezar cada vuelta: todo elemento de <code>a[lo..i-1]</code> es menor que el pivote y todo elemento de <code>a[i..j-1]</code> es mayor o igual. Al terminar, <code>j</code> vale <code>hi</code>, y el intercambio final deja el pivote justo entre los dos grupos.</p>
<p><b>(c)</b></p>
${code(R`void quicksort(int a[], int lo, int hi) {
    if (lo >= hi)
        return;
    int p = partition(a, lo, hi);
    quicksort(a, lo, p - 1);
    quicksort(a, p + 1, hi);
}`)}
<p>Se llama con <code>quicksort(a, 0, n - 1)</code>. El pivote queda fuera de las dos llamadas: ya está en su lugar, y excluirlo garantiza que cada llamada reciba un tramo más corto.</p>`],
[R`Búsqueda binaria con su traza`,R`(a) Write <code>int binary_search(const int a[], int n, int x)</code>, which returns an index of <code>x</code> in the sorted array <code>a</code>, or −1 if it is absent.<br>(b) For <code>a = {3, 8, 12, 17, 21, 30, 44, 51}</code>, list the values of <code>lo</code>, <code>hi</code> and <code>mid</code> in each iteration when searching for 21, and when searching for 10.`,
R`<p><b>(a)</b></p>
${code(R`int binary_search(const int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x)
            return mid;
        if (a[mid] < x)
            lo = mid + 1;
        else
            hi = mid - 1;
    }
    return -1;
}`)}
<p>Invariante: si <code>x</code> está en el arreglo, está en <code>a[lo..hi]</code>. Cuando <code>a[mid] &lt; x</code>, todo lo que está en <code>mid</code> o a su izquierda es menor que <code>x</code>, así que descartarlo conserva el invariante. El <code>+ 1</code> y el <code>- 1</code> hacen que el tramo se achique en cada vuelta; sin ellos el bucle puede no terminar.</p>
<p><b>(b)</b> Buscando 21:</p>
<table><thead><tr><th>lo</th><th>hi</th><th>mid</th><th>a[mid]</th><th>decisión</th></tr></thead><tbody>
<tr><td>0</td><td>7</td><td>3</td><td>17</td><td>menor: lo = 4</td></tr>
<tr><td>4</td><td>7</td><td>5</td><td>30</td><td>mayor: hi = 4</td></tr>
<tr><td>4</td><td>4</td><td>4</td><td>21</td><td>encontrado: devuelve 4</td></tr>
</tbody></table>
<p>Buscando 10:</p>
<table><thead><tr><th>lo</th><th>hi</th><th>mid</th><th>a[mid]</th><th>decisión</th></tr></thead><tbody>
<tr><td>0</td><td>7</td><td>3</td><td>17</td><td>mayor: hi = 2</td></tr>
<tr><td>0</td><td>2</td><td>1</td><td>8</td><td>menor: lo = 2</td></tr>
<tr><td>2</td><td>2</td><td>2</td><td>12</td><td>mayor: hi = 1</td></tr>
</tbody></table>
<p>Ahora <code>lo</code> (2) supera a <code>hi</code> (1): el tramo quedó vacío y devuelve −1. Con 8 elementos nunca hacen falta más de 4 vueltas.</p>`],
[R`Demostrar selection sort con su invariante`,R`Prove that this function sorts <code>a[0..n-1]</code> in increasing order. State a loop invariant for the outer loop and show initialization, maintenance and termination. How many comparisons <code>a[j] &lt; a[m]</code> does it make?${code(R`void selection_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m])
                m = j;
        int t = a[i];
        a[i] = a[m];
        a[m] = t;
    }
}`)}`,
R`<p><b>Invariante.</b> Al empezar la vuelta <code>i</code>: (1) <code>a[0..i-1]</code> está ordenado, y (2) ningún elemento de <code>a[0..i-1]</code> es mayor que alguno de <code>a[i..n-1]</code>.</p>
<p><b>Inicio.</b> Con <code>i</code> = 0 el prefijo está vacío: (1) y (2) se cumplen sin nada que revisar.</p>
<p><b>Mantenimiento.</b> Supón que vale al empezar la vuelta <code>i</code>. El bucle interno deja en <code>m</code> el índice de un mínimo de <code>a[i..n-1]</code>, y el intercambio lo lleva a <code>a[i]</code>. Por (2), ese valor no es menor que ninguno del prefijo, así que <code>a[0..i]</code> queda ordenado: se cumple (1) para <code>i + 1</code>. Y por ser el mínimo de lo que quedaba, no supera a ninguno de <code>a[i+1..n-1]</code>: se cumple (2) para <code>i + 1</code>. Los intercambios solo reacomodan, así que el arreglo conserva los mismos valores.</p>
<p><b>Final.</b> El bucle termina con <code>i</code> = <code>n - 1</code>. Por (1), <code>a[0..n-2]</code> está ordenado; por (2), ninguno de ellos supera a <code>a[n-1]</code>. Todo el arreglo está ordenado.</p>
<p><b>Comparaciones.</b> La vuelta <code>i</code> hace \(n-1-i\): en total \((n-1)+(n-2)+\dots+1=\frac{n(n-1)}{2}\), igual para cualquier entrada.</p>
<p>Fíjate en que la parte (2) es la que hace funcionar la demostración. Con solo "el prefijo está ordenado" no podrías justificar que el nuevo <code>a[i]</code> calza al final del prefijo.</p>`]
],
mist:[
[R`Decir que quicksort "es \(O(n\log n)\)" sin más`,R`Eso es el caso promedio. En el peor caso es \(\Theta(n^2)\), y ese caso no es raro: con el primer o el último elemento como pivote, ocurre cuando la entrada ya viene ordenada. En el examen escribe siempre de qué caso hablas.`],
[R`Cruzar los invariantes de insertion y selection`,R`Después de 3 vueltas de insertion sort, los 3 primeros (o 4, según cómo cuentes) están ordenados entre sí, pero el mínimo global puede seguir al fondo. Después de 3 vueltas de selection sort, los 3 primeros son los 3 menores del arreglo y ya no se mueven. Si confundes los dos, fallas las preguntas de "array after k passes".`],
[R`Un invariante vago o que solo vale al final`,R`"El arreglo queda ordenado" es la conclusión, no un invariante. Tiene que ser cierto <b>antes de cada vuelta</b>, nombrar la variable del bucle y decir qué tramo cumple qué propiedad: "<code>a[0..i-1]</code> está ordenado". Comprueba que tu frase sea cierta con <code>i</code> en su valor inicial.`],
[R`Búsqueda binaria sobre datos sin ordenar`,R`El algoritmo descarta una mitad porque <b>sabe</b> que ahí todo es menor (o mayor). Sin orden, descarta elementos que nunca miró y puede responder −1 con el valor presente. Si los datos no están ordenados: búsqueda lineal, o ordenar primero.`],
[R`Mezclar con <code>&lt;</code> en lugar de <code>&lt;=</code>`,R`Si en un empate tomas el elemento de la mitad derecha, dos iguales cambian de orden relativo y merge sort deja de ser estable. Con <code>a[i] &lt;= a[j]</code> gana la izquierda. Con enteros sueltos no se nota; con registros ordenados por un campo, sí.`]
],
fr:[
[R`Merge sort is run on <code>{6, 3, 8, 1, 7, 2, 5, 4}</code>, splitting in the middle.<br>(a) Show the sorted blocks of size 2, then of size 4, then the final array.<br>(b) How many comparisons does the final merge make? List them.<br>(c) How many comparisons are made in total, over all merges?<br>(d) In general, what are the minimum and the maximum number of comparisons needed to merge two sorted blocks of 4 elements each?`,10,
R`<p><b>(a)</b> Bloques de 2: <b>[3 6] [1 8] [2 7] [4 5]</b>. Bloques de 4: <b>[1 3 6 8] [2 4 5 7]</b>. Final: <b>1 2 3 4 5 6 7 8</b>.</p>
<p><b>(b)</b> Mezclando [1 3 6 8] con [2 4 5 7], cada comparación coloca al menor de los dos frentes: 1 con 2 (sale 1), 3 con 2 (sale 2), 3 con 4 (sale 3), 6 con 4 (sale 4), 6 con 5 (sale 5), 6 con 7 (sale 6), 8 con 7 (sale 7). La derecha se agotó y el 8 baja sin comparar. <b>7 comparaciones</b>.</p>
<p><b>(c)</b> Cuatro mezclas de 1 con 1: 1 comparación cada una, 4. Dos mezclas de 2 con 2: [3 6] con [1 8] necesita 3, y [2 7] con [4 5] necesita 3. Más las 7 finales: 4 + 6 + 7 = <b>17</b>.</p>
<p><b>(d)</b> Mínimo <b>4</b>: cuando todo un bloque es menor que el otro, se agota tras 4 comparaciones y el resto se copia. Máximo <b>7</b>: cada comparación coloca un elemento y el último nunca necesita comparación, así que no puede haber más de 4 + 4 − 1.</p>
<p><b>Puntos.</b> (a) 3. (b) 2. (c) 3. (d) 1 por cada extremo.</p>`],
[R`Write the function <code>void merge(int a[], int tmp[], int lo, int mid, int hi)</code> used by merge sort. On entry, <code>a[lo..mid-1]</code> and <code>a[mid..hi-1]</code> are each sorted. On exit, <code>a[lo..hi-1]</code> must be sorted. Use <code>tmp</code>, an array at least as large as <code>a</code>, as scratch space. The merge must be stable and run in \(\Theta(hi - lo)\) time.`,10,
R`<p>Tres índices: <code>i</code> lee la mitad izquierda, <code>j</code> la derecha y <code>k</code> escribe en <code>tmp</code>.</p>
${code(R`void merge(int a[], int tmp[], int lo, int mid, int hi) {
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (a[i] <= a[j])
            tmp[k++] = a[i++];
        else
            tmp[k++] = a[j++];
    }
    while (i < mid)
        tmp[k++] = a[i++];
    while (j < hi)
        tmp[k++] = a[j++];
    for (k = lo; k < hi; k++)
        a[k] = tmp[k];
}`)}
<p>El primer bucle termina cuando <b>una</b> mitad se agota; a la otra todavía le quedan elementos, que ya están ordenados y son mayores o iguales que todo lo escrito. De los dos bucles siguientes solo corre uno. El último devuelve el resultado al arreglo original.</p>
<p>El <code>&lt;=</code> es lo que da estabilidad: en un empate sale primero el elemento de la izquierda, que es el que estaba antes. Cada vuelta de cualquiera de los bucles avanza <code>k</code>, así que el trabajo es proporcional a <code>hi - lo</code>.</p>
<p><b>Puntos.</b> Índices iniciales: 1. Bucle principal con las dos condiciones: 2. Comparación con <code>&lt;=</code>: 1. Copiar el sobrante de la izquierda: 1; el de la derecha: 1. Copiar de vuelta solo <code>lo..hi-1</code>: 2. Costo lineal y ningún acceso fuera de rango: 2.</p>`],
[R`The array <code>{6, 2, 9, 4, 1, 8, 3, 5}</code> is given to four programs, each running a different algorithm: selection sort, insertion sort, merge sort (top-down, splitting in the middle), and quicksort (last element as pivot). Each program is stopped early, leaving these arrays:<br>(i) <code>2 4 6 9 1 8 3 5</code><br>(ii) <code>1 2 3 4 6 8 9 5</code><br>(iii) <code>2 4 1 3 5 8 6 9</code><br>(iv) <code>2 4 6 9 1 3 5 8</code><br>Match each array with its algorithm and justify each answer in one sentence.`,10,
R`<p><b>(ii) selection sort</b>, después de 3 vueltas. Los tres primeros son 1, 2, 3: los tres menores de todo el arreglo, ya en su lugar final. Ningún otro algoritmo trae al 1 desde la posición 4 hasta el frente tan temprano dejando el resto sin ordenar.</p>
<p><b>(i) insertion sort</b>, después de 3 vueltas. Las cuatro primeras posiciones tienen a 6, 2, 9, 4, los mismos que estaban ahí, ahora ordenados; el resto (1 8 3 5) está intacto.</p>
<p><b>(iv) merge sort</b>, justo antes de la última mezcla. Las dos mitades están ordenadas cada una por su lado: 2 4 6 9 y 1 3 5 8.</p>
<p><b>(iii) quicksort</b>, después de la primera partición. El pivote 5 está en la posición 4; a su izquierda están todos los menores (2 4 1 3) y a su derecha todos los mayores (8 6 9), sin ordenar.</p>
<p>(i) y (iv) empiezan igual; la diferencia está en la segunda mitad, que insertion todavía no tocó y merge ya ordenó.</p>
<p><b>Puntos.</b> 1.5 por cada correspondencia y 1 por cada justificación.</p>`],
[R`Answer each part with an exact count or a \(\Theta\) bound, and a one-line justification.<br>(a) How many comparisons does insertion sort make on an already sorted array of \(n\) elements? On a reverse-sorted one?<br>(b) Same question for selection sort.<br>(c) Quicksort always uses the last element as pivot and is run on an already sorted array. Write a recurrence for the number of comparisons and solve it.<br>(d) In an array of \(n\) records, every record is at most 5 positions away from where it belongs. Which of the four algorithms is the best choice, and what is its running time?<br>(e) A table of transactions is sorted by date. You now sort it by client using merge sort. In what order do the transactions of one client appear, and which property guarantees it?`,10,
R`<p><b>(a)</b> Ordenado: \(n-1\). Cada vuelta compara <code>x</code> con su vecino, ve que no es mayor y se detiene. Al revés: \(\frac{n(n-1)}{2}\), porque la vuelta <code>i</code> compara con los <code>i</code> anteriores.</p>
<p><b>(b)</b> \(\frac{n(n-1)}{2}\) en los dos casos. El bucle interno recorre todo lo que falta sin mirar cómo viene la entrada.</p>
<p><b>(c)</b> El pivote es el máximo: la partición hace \(n-1\) comparaciones y deja \(n-1\) elementos a un lado y ninguno al otro. \(T(n)=T(n-1)+(n-1)\), con \(T(1)=0\). Sumando: \(T(n)=(n-1)+(n-2)+\dots+1=\frac{n(n-1)}{2}\), que es \(\Theta(n^2)\).</p>
<p><b>(d)</b> Insertion sort. Cada elemento se corre a lo más unas pocas posiciones (una cantidad acotada por una constante), así que cada vuelta cuesta \(O(1)\) y el total es \(\Theta(n)\). Los otros tres no aprovechan el orden que ya existe.</p>
<p><b>(e)</b> Siguen ordenadas por fecha. Merge sort es <b>estable</b>: los registros con la misma clave (el mismo cliente) conservan el orden relativo que traían.</p>
<p><b>Puntos.</b> 2 por parte. En (a) y (b), 1 por cada caso. En (c), 1 por la recurrencia y 1 por resolverla. En (d) y (e), 1 por la respuesta y 1 por la razón.</p>`]
],
cards:[
[R`Invariante de bucle`,R`Una afirmación que es cierta antes de cada vuelta del bucle. Se demuestra con inicio, mantenimiento y final, igual que una inducción.`],
[R`Invariante de insertion sort (bucle externo, índice <code>i</code>)`,R`<code>a[0..i-1]</code> contiene los elementos que estaban originalmente en esas posiciones, ordenados.`],
[R`Invariante de selection sort (bucle externo, índice <code>i</code>)`,R`<code>a[0..i-1]</code> contiene los <code>i</code> menores de todo el arreglo, ordenados y en su posición final.`],
[R`Comparaciones de insertion sort: mejor y peor caso`,R`Mejor (ya ordenado): \(n-1\). Peor (orden inverso): \(\frac{n(n-1)}{2}\). Los movimientos son tantos como pares en desorden.`],
[R`Costo y memoria de merge sort`,R`\(\Theta(n\log n)\) en todos los casos, con un arreglo auxiliar de tamaño \(n\). Es estable.`],
[R`Costo de quicksort y cuándo se da el peor caso`,R`\(\Theta(n\log n)\) en promedio; \(\Theta(n^2)\) cuando el pivote es siempre el menor o el mayor, por ejemplo entrada ordenada con el último elemento como pivote.`],
[R`¿Qué garantiza <code>partition</code> al terminar?`,R`El pivote está en su posición final, con todos los menores a su izquierda y todos los mayores o iguales a su derecha. Los dos lados siguen sin ordenar.`],
[R`Ordenamiento estable`,R`Los elementos con claves iguales conservan su orden relativo. Insertion y merge lo son; selection y quicksort, en sus versiones estándar, no.`],
[R`Búsqueda binaria: requisito, invariante y costo`,R`Arreglo ordenado. "Si <code>x</code> está, está en <code>a[lo..hi]</code>". A lo más \(\lfloor\log_2 n\rfloor+1\) vueltas: \(\Theta(\log n)\) en el peor caso.`],
[R`Solución de \(T(n)=T(n-1)+n\)`,R`\(\Theta(n^2)\): es la suma \(n+(n-1)+\dots+1\). Aparece en quicksort con pivotes malos y en los algoritmos cuadráticos.`]
],
q:[
[R`Exactly how many comparisons between elements does insertion sort make on an already sorted array of \(n\) elements?`,[R`\(n-1\)`,R`\(\frac{n(n-1)}{2}\)`,R`\(n\log_2 n\)`,R`\(0\)`],R`Cada una de las \(n-1\) vueltas compara <code>x</code> con el elemento anterior, ve que no hay que mover nada y termina. No puede ser 0: para saber que está en orden hay que mirar.`],
[R`Selection sort (smallest first) runs on <code>{4, 9, 1, 7}</code>. What is the array after the first pass of the outer loop?`,[R`<code>1 9 4 7</code>`,R`<code>1 4 9 7</code>`,R`<code>4 1 9 7</code>`,R`<code>1 4 7 9</code>`],R`Encuentra el mínimo (1, en la posición 2) y lo <b>intercambia</b> con <code>a[0]</code>: el 4 va a parar a la posición 2. No corre los demás elementos; eso sería insertion.`],
[R`In the worst case, about how many iterations does binary search need on a sorted array of 1,000,000 elements?`,[R`20`,R`1,000`,R`500,000`,R`1,000,000`],R`Cada vuelta deja la mitad: \(\lfloor\log_2 10^6\rfloor+1=20\), porque \(2^{20}\) es apenas más que un millón. 1000 sería la raíz cuadrada, que no tiene que ver.`],
[R`How many times does insertion sort shift an element one position to the right while sorting <code>{2, 5, 1, 4, 3}</code>?`,[R`5`,R`10`,R`4`,R`3`],R`Tantas como pares en desorden: (2,1), (5,1), (5,4), (5,3) y (4,3). El 10 es el máximo posible para 5 elementos, que solo ocurre con el arreglo al revés.`],
[R`How many comparisons does the merge step make when merging <code>{1, 5, 9}</code> with <code>{2, 3, 12}</code>?`,[R`5`,R`6`,R`3`,R`9`],R`1 con 2, 5 con 2, 5 con 3, 5 con 12, 9 con 12. Ahí se agota la primera lista y el 12 se copia sin comparar. Cada comparación coloca un elemento, y el último nunca la necesita.`],
[R`The recurrence \(T(n)=T(n-1)+\Theta(n)\) describes quicksort when every pivot is the smallest element. It solves to`,[R`\(\Theta(n^2)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(n)\)`,R`\(\Theta(2^n)\)`],R`Son \(n\) niveles con trabajo \(n, n-1, \dots, 1\): la suma es \(\frac{n(n+1)}{2}\). El \(n\log n\) aparece solo cuando el problema se parte en mitades.`],
[R`The records (Ana, 7), (Luis, 9), (Eva, 7), (Sol, 9) are sorted by grade, increasing, with a stable algorithm. The resulting order of names is`,[R`Ana, Eva, Luis, Sol`,R`Eva, Ana, Luis, Sol`,R`Ana, Eva, Sol, Luis`,R`Ana, Luis, Eva, Sol`],R`Estable significa que los empates conservan el orden de entrada: Ana antes que Eva entre los 7, Luis antes que Sol entre los 9. Las otras opciones con las notas en orden son resultados válidos de un algoritmo no estable.`],
[R`Which statement is a loop invariant of this loop, true at the start of every iteration?${code(R`int m = a[0];
for (int i = 1; i < n; i++)
    if (a[i] > m)
        m = a[i];`)}`,[R`<code>m</code> is the maximum of <code>a[0..i-1]</code>`,R`<code>m</code> is the maximum of <code>a[0..i]</code>`,R`<code>m</code> is the maximum of <code>a[0..n-1]</code>`,R`<code>a[0..i-1]</code> is sorted`],R`Al empezar la vuelta <code>i</code>, todavía no se miró <code>a[i]</code>: solo se conoce el máximo de lo anterior. Con <code>i</code> = 1 dice "<code>m</code> es el máximo de <code>a[0..0]</code>", que es cierto. Al salir, <code>i</code> = <code>n</code> y da el máximo de todo.`],
[R`What is wrong with this binary search?${code(R`int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] == x)
        return mid;
    if (a[mid] < x)
        lo = mid;
    else
        hi = mid - 1;
}
return -1;`)}`,[R`it can loop forever`,R`it can read <code>a[n]</code>`,R`it skips the first element`,R`nothing: it is correct`],R`Con <code>lo = mid</code> el tramo puede no achicarse. Ejemplo: <code>a = {1, 3}</code> y <code>x = 3</code>: lo = 0, hi = 1, mid = 0, y como 1 &lt; 3 queda lo = 0 otra vez, para siempre. Debe ser <code>lo = mid + 1</code>.`],
[R`A quadratic sorting algorithm takes 1 ms to sort 1,000 elements. About how long does it take for 100,000 elements?`,[R`10 s`,R`100 ms`,R`0.2 s`,R`1,000 s`],R`La entrada crece 100 veces y el tiempo crece \(100^2=10\,000\) veces: 1 ms × 10 000 = 10 s. 100 ms sería un algoritmo lineal.`],
[R`Writing to this storage device is very slow, so you want the algorithm that performs the fewest swaps in the worst case. Which one?`,[R`selection sort`,R`insertion sort`,R`quicksort`,R`merge sort`],R`Selection sort hace a lo más \(n-1\) intercambios: uno por vuelta. Insertion puede mover \(\Theta(n^2)\) elementos, y merge sort escribe cada elemento una vez por nivel, \(\Theta(n\log n)\) en total.`]
]
};
PLUS.k6={
d:R`<h3>Dos reglas de acceso</h3>
<p>Una pila y una cola guardan una secuencia de elementos, igual que un arreglo o una lista. Lo que las define es por dónde se entra y por dónde se sale:</p>
<ul><li><b>Pila</b> (stack): se agrega y se saca por el mismo extremo, el tope. Sale primero lo último que entró: LIFO (<i>last in, first out</i>). Operaciones: <code>push</code>, <code>pop</code> y <code>peek</code> (mirar el tope sin sacarlo).</li>
<li><b>Cola</b> (queue): se agrega por atrás y se saca por adelante. Sale primero lo primero que entró: FIFO (<i>first in, first out</i>). Operaciones: <code>enqueue</code> y <code>dequeue</code>.</li></ul>
<p>Son <b>tipos abstractos</b>: quien las usa conoce las operaciones y su costo, no cómo se guardan los datos. Por dentro puede haber un arreglo o una lista enlazada, y en los dos casos cada operación debe costar \(O(1)\). El examen pide las dos caras: usarlas (trazas) e implementarlas.</p>
<h3>Pila en un arreglo</h3>
<p>Basta un arreglo y un contador. Convención: <code>n</code> es la cantidad de elementos, que coincide con el índice de la primera casilla libre; el tope está en <code>n - 1</code>.</p>
${code(R`#define CAP 100

struct Pila { int datos[CAP]; int n; };

int push(struct Pila *p, int x) {
    if (p->n == CAP)
        return 0;              // llena
    p->datos[p->n] = x;
    p->n++;
    return 1;
}

int pop(struct Pila *p, int *x) {
    if (p->n == 0)
        return 0;              // vacía
    p->n--;
    *x = p->datos[p->n];
    return 1;
}`)}
<p>Las dos funciones avisan con su valor de retorno si pudieron hacer el trabajo, y <code>pop</code> entrega el dato por un parámetro de salida. Sacar de una pila vacía (<i>underflow</i>) o agregar a una llena (<i>overflow</i>) son los dos casos que hay que revisar siempre.</p>
<h3>Cola en un arreglo circular</h3>
<p>Si el frente estuviera siempre en el índice 0, cada <code>dequeue</code> tendría que correr todos los elementos: \(O(n)\). La solución es dejar que el frente avance y tratar el arreglo como un anillo: después de la última casilla viene la primera. Se guardan el índice del frente y la cantidad.</p>
${code(R`struct Cola { int datos[CAP]; int frente; int n; };

int encolar(struct Cola *c, int x) {
    if (c->n == CAP)
        return 0;
    c->datos[(c->frente + c->n) % CAP] = x;
    c->n++;
    return 1;
}

int desencolar(struct Cola *c, int *x) {
    if (c->n == 0)
        return 0;
    *x = c->datos[c->frente];
    c->frente = (c->frente + 1) % CAP;
    c->n--;
    return 1;
}`)}
<svg viewBox="0 0 340 138" role="img" aria-label="Cola circular de capacidad 6 con frente en el índice 3 y cuatro elementos: 4, 7, 2 en los índices 3, 4, 5 y 9 en el índice 0. El próximo elemento se escribe en el índice 1">
<rect x="20" y="44" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="70" y="44" width="50" height="38" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<rect x="120" y="44" width="50" height="38" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
<rect x="170" y="44" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="220" y="44" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<rect x="270" y="44" width="50" height="38" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="45" y="69" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">9</text>
<text x="195" y="69" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<text x="245" y="69" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<text x="295" y="69" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="45" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">0</text>
<text x="95" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">1</text>
<text x="145" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">2</text>
<text x="195" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">3</text>
<text x="245" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">4</text>
<text x="295" y="98" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M195 122 V106" fill="none" stroke="#6db5ff" stroke-width="2"/><path d="M190 112 L195 102 L200 112" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="195" y="135" font-size="13" text-anchor="middle" fill="#6db5ff" stroke="none">frente = 3</text>
<path d="M95 122 V106" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M90 112 L95 102 L100 112" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="95" y="135" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">(3 + 4) % 6 = 1</text>
<path d="M295 40 C 295 8, 45 8, 45 36" fill="none" stroke="#a2e8a6" stroke-width="1.5"/><path d="M39 28 L45 40 L51 28" fill="none" stroke="#a2e8a6" stroke-width="1.5"/>
<text x="170" y="12" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">después del 5 viene el 0</text>
</svg>
<p>El operador <code>%</code> es el que cierra el anillo. Se guarda la cantidad <code>n</code>, y no un segundo índice "final", por una razón concreta: con dos índices, la cola vacía y la cola llena se ven iguales (los dos índices coinciden) y no hay cómo distinguirlas.</p>
<h3>Con lista enlazada</h3>
<p>Una <b>pila</b> es una lista en la que solo se toca la cabeza: <code>push</code> inserta al frente y <code>pop</code> borra el primero. Una <b>cola</b> necesita los dos extremos: se guarda un puntero a la cabeza y otro al último, se encola detrás del último y se desencola por la cabeza. Al revés no sirve, porque borrar el último nodo de una lista simple cuesta \(O(n)\). La lista no tiene capacidad máxima; a cambio, cada elemento cuesta un <code>malloc</code> y un puntero.</p>
<h3>Dónde aparece cada una</h3>
<p>Una pila sirve cuando lo más reciente se resuelve primero: las llamadas a funciones (el stack del programa es exactamente esto), deshacer, los paréntesis anidados, la evaluación de expresiones. Para revisar paréntesis: cada símbolo que abre se apila; cada uno que cierra debe coincidir con el tope, que se desapila; al final la pila tiene que estar vacía.</p>
<p>Una cola sirve cuando hay que atender en orden de llegada: trabajos de impresión, mensajes entre programas, recorrer un grafo por niveles. En una bolsa, las órdenes de compra que esperan a un mismo precio forman una cola: se ejecuta primero la que llegó antes.</p>
<h3>Cómo aparece en el examen</h3>
<p>Trazas ("show the stack after each operation"), el estado interno de una cola circular ("give the array, <code>front</code> and <code>count</code>"), implementar una operación, y elegir la estructura para un problema. En las trazas, escribe el contenido completo después de <b>cada</b> operación; en la cola circular, dibuja el arreglo con sus índices y calcula cada posición con la fórmula, sin hacerlo a ojo. En el código, lo primero que se califica es el caso vacío.</p>`,
ex:[
[R`La misma secuencia, dos estructuras`,R`Starting from an empty structure, the following operations are applied: insert 5, insert 3, insert 8, remove, insert 1, remove, remove. Give the removed values, in order, and the final contents (a) if the structure is a stack, (b) if it is a queue.`,
R`<p><b>(a) Pila.</b> "Insert" es <code>push</code> y "remove" es <code>pop</code>. Escribo la pila con el tope a la derecha.</p>
<table><thead><tr><th>Operación</th><th>Pila</th><th>Sale</th></tr></thead><tbody>
<tr><td>push 5, push 3, push 8</td><td>5 3 8</td><td></td></tr>
<tr><td>pop</td><td>5 3</td><td>8</td></tr>
<tr><td>push 1</td><td>5 3 1</td><td></td></tr>
<tr><td>pop</td><td>5 3</td><td>1</td></tr>
<tr><td>pop</td><td>5</td><td>3</td></tr>
</tbody></table>
<p>Salen <b>8, 1, 3</b> y queda el 5.</p>
<p><b>(b) Cola.</b> Frente a la izquierda; se entra por la derecha.</p>
<table><thead><tr><th>Operación</th><th>Cola</th><th>Sale</th></tr></thead><tbody>
<tr><td>enqueue 5, 3, 8</td><td>5 3 8</td><td></td></tr>
<tr><td>dequeue</td><td>3 8</td><td>5</td></tr>
<tr><td>enqueue 1</td><td>3 8 1</td><td></td></tr>
<tr><td>dequeue</td><td>8 1</td><td>3</td></tr>
<tr><td>dequeue</td><td>1</td><td>8</td></tr>
</tbody></table>
<p>Salen <b>5, 3, 8</b> y queda el 1. La cola devuelve los elementos en el orden en que llegaron; la pila, no.</p>`],
[R`El estado interno de una cola circular`,R`A queue is stored in a circular array of capacity 5, with fields <code>front</code> and <code>count</code>, both initially 0. Enqueue writes at index <code>(front + count) % 5</code>. Apply: enqueue 1, 2, 3, 4; dequeue three times; enqueue 5, 6, 7. Give the array, <code>front</code> and <code>count</code> at the end, and the contents of the queue from front to back.`,
R`<table><thead><tr><th>Después de</th><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>front</th><th>count</th></tr></thead><tbody>
<tr><td>enqueue 1, 2, 3, 4</td><td>1</td><td>2</td><td>3</td><td>4</td><td></td><td>0</td><td>4</td></tr>
<tr><td>tres dequeue</td><td>1</td><td>2</td><td>3</td><td>4</td><td></td><td>3</td><td>1</td></tr>
<tr><td>enqueue 5: (3 + 1) % 5 = 4</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>3</td><td>2</td></tr>
<tr><td>enqueue 6: (3 + 2) % 5 = 0</td><td>6</td><td>2</td><td>3</td><td>4</td><td>5</td><td>3</td><td>3</td></tr>
<tr><td>enqueue 7: (3 + 3) % 5 = 1</td><td>6</td><td>7</td><td>3</td><td>4</td><td>5</td><td>3</td><td>4</td></tr>
</tbody></table>
<p>Al final <code>front</code> = 3 y <code>count</code> = 4. La cola, de adelante hacia atrás, se lee empezando en el índice 3 y dando la vuelta: <b>4, 5, 6, 7</b>.</p>
<p>Dos cosas que confunden. <code>dequeue</code> no borra nada: los valores 1, 2, 3 siguieron en el arreglo hasta que alguien escribió encima. Y el 3 del índice 2 todavía está ahí, pero no pertenece a la cola: solo cuentan las <code>count</code> casillas a partir de <code>front</code>.</p>`],
[R`Símbolos balanceados`,R`Write a function <code>int balanced(const char *s)</code> that returns 1 if every <code>(</code>, <code>[</code> and <code>{</code> in <code>s</code> is closed by the matching symbol in the correct order, and 0 otherwise. Other characters are ignored. Assume <code>s</code> has at most 100 characters. Trace it on <code>"{[()]}"</code> and on <code>"([)]"</code>.`,
R`<p>El símbolo que cierra tiene que corresponder al <b>último</b> que se abrió y sigue pendiente: eso es una pila.</p>
${code(R`int balanced(const char *s) {
    char stack[100];
    int n = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            stack[n++] = c;
        } else if (c == ')' || c == ']' || c == '}') {
            if (n == 0)
                return 0;          // cierra sin haber abierto
            char open = stack[--n];
            if ((c == ')' && open != '(') ||
                (c == ']' && open != '[') ||
                (c == '}' && open != '{'))
                return 0;          // cierra con el símbolo equivocado
        }
    }
    return n == 0;                 // no puede quedar nada abierto
}`)}
<p><b><code>"{[()]}"</code></b>: se apilan <code>{</code>, <code>[</code>, <code>(</code>. Llega <code>)</code> y el tope es <code>(</code>: coincide. Llega <code>]</code> con tope <code>[</code>, y <code>}</code> con tope <code>{</code>. La pila termina vacía: devuelve 1.</p>
<p><b><code>"([)]"</code></b>: se apilan <code>(</code> y <code>[</code>. Llega <code>)</code> pero el tope es <code>[</code>: devuelve 0. Contar cuántos abren y cuántos cierran de cada tipo no detecta este caso; el orden importa.</p>
<p>Hay tres formas de fallar y el código cubre las tres: cerrar con la pila vacía (<code>")("</code>), cerrar con otro tipo, y terminar con símbolos abiertos (<code>"(("</code>).</p>`],
[R`Una cola hecha con dos pilas`,R`Assume a stack type with the \(O(1)\) operations <code>void push(struct stack *s, int x)</code>, <code>int pop(struct stack *s)</code> and <code>int is_empty(const struct stack *s)</code>. Implement a queue using two stacks and no other storage. Then explain why a sequence of \(n\) enqueues and \(n\) dequeues takes \(O(n)\) time in total, even though one dequeue can take \(\Theta(n)\).`,
R`<p>Una pila invierte el orden; dos inversiones lo devuelven al original. La pila <code>in</code> recibe; la pila <code>out</code> entrega. Solo cuando <code>out</code> está vacía se vuelca todo <code>in</code> sobre ella.</p>
${code(R`struct queue { struct stack in; struct stack out; };

void enqueue(struct queue *q, int x) {
    push(&q->in, x);
}

int dequeue(struct queue *q) {      // la cola no debe estar vacía
    if (is_empty(&q->out))
        while (!is_empty(&q->in))
            push(&q->out, pop(&q->in));
    return pop(&q->out);
}`)}
<p>Traza: enqueue 1, 2, 3 deja <code>in</code> = 1 2 3 (tope a la derecha). El primer dequeue vuelca: <code>out</code> = 3 2 1, con el 1 arriba, y lo saca. Enqueue 4 va a <code>in</code>. Los dos dequeue siguientes sacan 2 y 3 de <code>out</code> sin volcar nada. Recién el cuarto vuelca el 4.</p>
<p><b>Por qué no se vuelca en cada dequeue:</b> si <code>out</code> todavía tiene elementos, son más viejos que todos los de <code>in</code>; echarles encima los nuevos rompería el orden.</p>
<p><b>Costo amortizado.</b> Sigue a un elemento cualquiera: entra a <code>in</code> (un push), pasa a <code>out</code> una sola vez (un pop y un push) y sale (un pop). Son a lo más 4 operaciones de pila por elemento en toda su vida, así que \(n\) elementos cuestan a lo más \(4n\): \(O(n)\) en total y \(O(1)\) amortizado por operación. Un dequeue caro solo ocurre después de muchos enqueue baratos que lo "pagaron" por adelantado.</p>`]
],
mist:[
[R`Sacar o mirar sin revisar si está vacía`,R`En una pila sobre arreglo, <code>pop</code> con <code>n == 0</code> lee <code>datos[-1]</code> y deja <code>n</code> en −1; el siguiente <code>push</code> escribe fuera del arreglo. En una sobre lista, es leer a través de <code>NULL</code>. Toda operación que saca o mira empieza con la prueba de vacío, y toda función de examen debe decir qué hace en ese caso.`],
[R`Confundir la cantidad con el índice del tope`,R`Si <code>n</code> cuenta elementos, el tope es <code>datos[n - 1]</code> y la próxima casilla libre es <code>datos[n]</code>. Devolver <code>datos[n]</code> en <code>peek</code> entrega basura. Elige una convención, escríbela en un comentario y revisa <code>push</code>, <code>pop</code> y <code>peek</code> con una pila de un solo elemento.`],
[R`Olvidar el <code>%</code> en la cola circular`,R`<code>frente++</code> sin módulo se sale del arreglo en cuanto la cola da la primera vuelta. Las dos cuentas llevan módulo: el índice de escritura, <code>(frente + n) % CAP</code>, y el avance, <code>frente = (frente + 1) % CAP</code>.`],
[R`Dejar <code>tail</code> colgando al vaciar una cola enlazada`,R`Cuando se desencola el único nodo, <code>head</code> pasa a <code>NULL</code>, pero <code>tail</code> sigue guardando la dirección del nodo liberado. El siguiente <code>enqueue</code> escribe en memoria liberada. Al quedar vacía, los dos punteros van a <code>NULL</code>; y <code>enqueue</code> trata aparte el caso <code>head == NULL</code>.`],
[R`Invertir los operandos en notación postfija`,R`Al encontrar un operador, el <b>primer</b> valor que sale de la pila es el operando <b>derecho</b>. Para <code>8 2 -</code> salen 2 y luego 8, y la cuenta es 8 − 2. Con suma y producto no se nota; con resta y división cambia el resultado.`]
],
fr:[
[R`(a) Evaluate the postfix expression <code>8 2 3 * - 4 2 / +</code>, showing the stack after each token.<br>(b) What happens when the same algorithm is applied to <code>8 +</code> and to <code>3 4</code>? State the two conditions that make a postfix expression invalid.<br>(c) Write <code>int eval_postfix(const char *s)</code> for valid expressions made of single-digit operands and the operators <code>+ - * /</code>, separated by spaces.`,10,
R`<p><b>(a)</b> Tope a la derecha.</p>
<table><thead><tr><th>Token</th><th>Acción</th><th>Pila</th></tr></thead><tbody>
<tr><td>8</td><td>push</td><td>8</td></tr>
<tr><td>2</td><td>push</td><td>8 2</td></tr>
<tr><td>3</td><td>push</td><td>8 2 3</td></tr>
<tr><td>*</td><td>salen 3 y 2; entra 2 × 3</td><td>8 6</td></tr>
<tr><td>-</td><td>salen 6 y 8; entra 8 − 6</td><td>2</td></tr>
<tr><td>4</td><td>push</td><td>2 4</td></tr>
<tr><td>2</td><td>push</td><td>2 4 2</td></tr>
<tr><td>/</td><td>salen 2 y 4; entra 4 / 2</td><td>2 2</td></tr>
<tr><td>+</td><td>salen 2 y 2; entra 2 + 2</td><td>4</td></tr>
</tbody></table>
<p>Resultado: <b>4</b>. En notación usual es 8 − 2 × 3 + 4 / 2.</p>
<p><b>(b)</b> En <code>8 +</code>, el operador necesita dos valores y la pila tiene uno: faltan operandos. En <code>3 4</code>, al terminar quedan dos valores en la pila: faltan operadores. Una expresión es válida si ningún operador encuentra menos de dos valores y al final queda exactamente uno.</p>
<p><b>(c)</b></p>
${code(R`int eval_postfix(const char *s) {
    int st[100], n = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') {
            st[n++] = c - '0';
        } else if (c != ' ') {
            int right = st[--n];
            int left = st[--n];
            if (c == '+')
                st[n++] = left + right;
            else if (c == '-')
                st[n++] = left - right;
            else if (c == '*')
                st[n++] = left * right;
            else
                st[n++] = left / right;
        }
    }
    return st[0];
}`)}
<p><b>Puntos.</b> (a) 4: uno menos por cada fila equivocada; invertir los operandos de la resta cuesta 2. (b) 2. (c) Apilar el valor del dígito con <code>c - '0'</code>: 1; sacar primero el operando derecho: 2; apilar el resultado: 1.</p>`],
[R`A stack of integers is stored as a linked list.${code(R`struct node { int data; struct node *next; };
struct stack { struct node *top; };`)}(a) Write <code>void push(struct stack *s, int x)</code>. Assume <code>malloc</code> succeeds.<br>(b) Write <code>int pop(struct stack *s, int *x)</code>, which stores the removed value in <code>*x</code> and returns 1, or returns 0 if the stack is empty.<br>(c) Using only <code>pop</code>, write a loop that releases all the memory of a stack <code>s</code>.<br>(d) Why is the top of the stack the head of the list and not its last node?`,10,
R`<p><b>(a)</b> Insertar al frente. Con la pila vacía, <code>s-&gt;top</code> es <code>NULL</code> y el nodo nuevo hereda ese <code>NULL</code>: no hace falta un caso especial.</p>
${code(R`void push(struct stack *s, int x) {
    struct node *n = malloc(sizeof *n);
    n->data = x;
    n->next = s->top;
    s->top = n;
}`)}
<p><b>(b)</b> Guardar el nodo, leer el dato, avanzar el tope y recién entonces liberar.</p>
${code(R`int pop(struct stack *s, int *x) {
    if (s->top == NULL)
        return 0;
    struct node *t = s->top;
    *x = t->data;
    s->top = t->next;
    free(t);
    return 1;
}`)}
<p><b>(c)</b> Cada <code>pop</code> libera un nodo; se repite hasta que avise que no queda ninguno.</p>
${code(R`int x;
while (pop(&s, &x))
    ;`)}
<p><b>(d)</b> Porque en la cabeza insertar y borrar cuestan \(O(1)\). En el último nodo, borrar exige encontrar al penúltimo caminando toda la lista: cada <code>pop</code> costaría \(\Theta(n)\).</p>
<p><b>Puntos.</b> (a) Reservar y llenar el nodo: 1; enganchar en el orden correcto: 2. (b) Caso vacío: 1; entregar el dato por <code>*x</code>: 1; avanzar el tope antes de liberar: 1; <code>free</code>: 1. (c) 1. (d) 2.</p>`],
[R`A queue of integers uses a circular array.${code(R`#define CAP 6
struct queue { int data[CAP]; int front; int count; };`)}Right now <code>data</code> is <code>{12, 7, 0, 0, 9, 4}</code>, <code>front</code> is 4 and <code>count</code> is 4.<br>(a) List the contents of the queue from front to back.<br>(b) Give <code>data</code>, <code>front</code> and <code>count</code> after: dequeue, dequeue, enqueue 5, enqueue 8.<br>(c) Write <code>int queue_get(const struct queue *q, int k, int *x)</code> that stores in <code>*x</code> the element at distance <code>k</code> from the front (0 is the front itself) without modifying the queue, in \(O(1)\). Return 0 if there is no such element.<br>(d) Why does the struct store <code>count</code> instead of the index of the back?`,10,
R`<p><b>(a)</b> Cuatro casillas desde el índice 4, dando la vuelta: índices 4, 5, 0, 1. La cola es <b>9, 4, 12, 7</b>.</p>
<p><b>(b)</b> Dos dequeue: salen 9 y 4; <code>front</code> = (4 + 2) % 6 = 0 y <code>count</code> = 2. Enqueue 5 escribe en (0 + 2) % 6 = 2. Enqueue 8 escribe en (0 + 3) % 6 = 3.</p>
<p><code>data</code> = <b>{12, 7, 5, 8, 9, 4}</b>, <code>front</code> = <b>0</b>, <code>count</code> = <b>4</b>. El 9 y el 4 siguen escritos en los índices 4 y 5, pero ya no forman parte de la cola, que ahora es 12, 7, 5, 8.</p>
<p><b>(c)</b></p>
${code(R`int queue_get(const struct queue *q, int k, int *x) {
    if (k < 0 || k >= q->count)
        return 0;
    *x = q->data[(q->front + k) % CAP];
    return 1;
}`)}
<p>El elemento número <code>k</code> está <code>k</code> casillas después del frente, con la misma vuelta de anillo que usa enqueue.</p>
<p><b>(d)</b> Con <code>front</code> y un índice <code>back</code>, una cola vacía y una cola llena dejan los dos índices en la misma relación, y no se pueden distinguir sin información adicional. Con <code>count</code>, vacío es 0 y lleno es <code>CAP</code>; la posición de escritura se calcula cuando hace falta.</p>
<p><b>Puntos.</b> (a) 2. (b) <code>front</code>: 1; <code>count</code>: 1; arreglo: 2. (c) Validar <code>k</code>: 1; fórmula con módulo: 2. (d) 1.</p>`],
[R`Assume stack and queue types with the usual \(O(1)\) operations, and consider this function.${code(R`void mystery(struct queue *q) {
    struct stack s;
    stack_init(&s);
    while (!queue_empty(q))
        push(&s, dequeue(q));
    while (!stack_empty(&s))
        enqueue(q, pop(&s));
}`)}(a) The queue contains 1, 2, 3, 4 from front to back. What does it contain after <code>mystery</code>?<br>(b) What is the running time for a queue of \(n\) elements?<br>(c) What would the result be if <code>s</code> were a second queue instead of a stack?<br>(d) For each task, say whether a stack or a queue is the natural choice, with a short reason: the undo command of an editor; buy orders waiting at the same price in an exchange; checking that HTML tags are properly nested; jobs sent to a printer.`,10,
R`<p><b>(a)</b> El primer bucle saca 1, 2, 3, 4 y los apila: el 4 queda arriba. El segundo desapila 4, 3, 2, 1 y los encola en ese orden. La cola queda <b>4, 3, 2, 1</b>: invertida.</p>
<p><b>(b)</b> Cada elemento pasa por cuatro operaciones de costo constante (dequeue, push, pop, enqueue): \(\Theta(n)\).</p>
<p><b>(c)</b> Nada cambiaría: una cola entrega en el mismo orden en que recibe, así que los elementos volverían como 1, 2, 3, 4. La inversión la produce el LIFO de la pila.</p>
<p><b>(d)</b></p>
<ul><li>Deshacer: <b>pila</b>. Se revierte primero la acción más reciente.</li>
<li>Órdenes al mismo precio: <b>cola</b>. Se ejecuta primero la que llegó antes.</li>
<li>Etiquetas anidadas: <b>pila</b>. Cada cierre debe corresponder a la última etiqueta abierta.</li>
<li>Impresora: <b>cola</b>. Los trabajos se atienden en orden de llegada.</li></ul>
<p><b>Puntos.</b> (a) 3. (b) 1. (c) 2. (d) 1 por cada caso con su razón.</p>`]
],
cards:[
[R`Pila (stack)`,R`LIFO: sale primero lo último que entró. <code>push</code> agrega al tope, <code>pop</code> saca del tope, <code>peek</code> lo mira. Todo en \(O(1)\).`],
[R`Cola (queue)`,R`FIFO: sale primero lo primero que entró. <code>enqueue</code> agrega atrás, <code>dequeue</code> saca de adelante. Todo en \(O(1)\).`],
[R`Pila en arreglo con contador <code>n</code>: ¿dónde está el tope?`,R`En <code>datos[n - 1]</code>. <code>push</code> escribe en <code>datos[n]</code> y suma 1; <code>pop</code> resta 1 y lee <code>datos[n]</code>. Vacía: <code>n == 0</code>.`],
[R`Índice donde escribe <code>enqueue</code> en una cola circular`,R`<code>(front + count) % CAP</code>. Y <code>dequeue</code> avanza con <code>front = (front + 1) % CAP</code>.`],
[R`¿Por qué una cola circular guarda <code>count</code>?`,R`Porque con solo dos índices, vacía y llena se ven iguales. Con <code>count</code>: vacía es 0, llena es <code>CAP</code>.`],
[R`Pila con lista enlazada`,R`El tope es la cabeza: <code>push</code> inserta al frente y <code>pop</code> borra el primer nodo. Ambas \(O(1)\) y sin capacidad máxima.`],
[R`Cola con lista enlazada`,R`Punteros <code>head</code> y <code>tail</code>: se encola detrás de <code>tail</code> y se desencola por <code>head</code>. Al quedar vacía, los dos van a <code>NULL</code>.`],
[R`Algoritmo para evaluar notación postfija`,R`Número: se apila. Operador: se sacan dos valores (el primero que sale es el operando derecho), se opera y se apila el resultado. Al final queda un solo valor.`],
[R`Algoritmo para símbolos balanceados`,R`Abre: se apila. Cierra: la pila no debe estar vacía y el tope debe ser del mismo tipo; se desapila. Al final la pila debe estar vacía.`],
[R`Underflow y overflow`,R`Underflow: sacar de una estructura vacía. Overflow: agregar a una de capacidad fija que está llena. Las dos se revisan al comienzo de cada operación.`]
],
q:[
[R`On an empty queue: enqueue 1, enqueue 2, enqueue 3, dequeue, enqueue 4, dequeue. The queue now contains, from front to back,`,[R`3, 4`,R`1, 4`,R`4, 3`,R`1, 2`],R`Salen los más antiguos: primero el 1, después el 2. Quedan el 3 adelante y el 4, que llegó último, atrás. Con una pila habría quedado 1, 2.`],
[R`A stack is stored in an array <code>data</code> with a counter <code>n</code> of stored elements. If the stack is not empty, the top element is`,[R`<code>data[n - 1]</code>`,R`<code>data[n]</code>`,R`<code>data[0]</code>`,R`<code>data[CAP - 1]</code>`],R`Con <code>n</code> elementos, los índices ocupados van de 0 a <code>n - 1</code>. <code>data[n]</code> es la primera casilla libre, donde escribirá el próximo <code>push</code>.`],
[R`A stack is implemented with a singly linked list that has only a <code>head</code> pointer. To make both operations \(O(1)\),`,[R`push and pop both work at the head`,R`push works at the tail and pop at the head`,R`push works at the head and pop at the tail`,R`push and pop both work at the tail`],R`En la cabeza, insertar y borrar son un par de asignaciones. Cualquier operación en el último nodo obliga a caminar la lista. Además, entrar y salir por extremos distintos daría una cola.`],
[R`A circular queue has capacity 8, <code>front</code> = 6 and <code>count</code> = 5. At which index does the next enqueue write?`,[R`3`,R`11`,R`5`,R`4`],R`(6 + 5) % 8 = 11 % 8 = 3. Los cinco elementos ocupan los índices 6, 7, 0, 1 y 2; el siguiente libre es el 3.`],
[R`What is the value of the postfix expression <code>6 2 - 3 *</code>?`,[R`12`,R`-12`,R`0`,R`4`],R`Al llegar al <code>-</code> salen 2 y 6, y la cuenta es 6 − 2 = 4: el primero en salir es el operando derecho. Después 4 × 3 = 12. El −12 sale de calcular 2 − 6.`],
[R`The bracket-matching algorithm processes <code>{[(])}</code> with a stack. Where does it report the error?`,[R`at <code>]</code>, because the top of the stack is <code>(</code>`,R`at <code>)</code>, because the top of the stack is <code>[</code>`,R`at the end, because the stack is not empty`,R`nowhere: each symbol has a partner`],R`Se apilan <code>{</code>, <code>[</code>, <code>(</code>. El primer símbolo que cierra es <code>]</code>, y el tope es <code>(</code>: no coinciden. Contar parejas no alcanza; importa el orden de anidamiento.`],
[R`The values 1, 2, 3, 4, 5 are pushed onto a stack in that order, and pops may happen at any time in between. Which output sequence is impossible?`,[R`3 1 2 4 5`,R`2 1 3 5 4`,R`1 2 3 4 5`,R`5 4 3 2 1`],R`Para que salga primero el 3, ya se apilaron 1 y 2, con el 2 encima del 1. El 1 no puede salir antes que el 2. Las otras tres se consiguen: por ejemplo, 1 2 3 4 5 es hacer pop justo después de cada push.`],
[R`A queue is built from two stacks, <code>in</code> and <code>out</code>: enqueue pushes onto <code>in</code>; dequeue pops from <code>out</code>, first moving everything from <code>in</code> to <code>out</code> only if <code>out</code> is empty. After enqueue 1, 2, 3, dequeue, enqueue 4, dequeue, the stacks hold`,[R`<code>out</code>: 3 and <code>in</code>: 4`,R`<code>out</code>: empty and <code>in</code>: 3, 4`,R`<code>out</code>: 4, 3 and <code>in</code>: empty`,R`<code>out</code>: 3, 4 and <code>in</code>: empty`],R`El primer dequeue vuelca 3, 2, 1 en <code>out</code> (el 1 queda arriba) y saca el 1. El 4 entra a <code>in</code>. El segundo dequeue encuentra <code>out</code> con elementos, así que no vuelca: saca el 2. Queda el 3 en <code>out</code> y el 4 en <code>in</code>.`],
[R`A linked queue has <code>head</code> and <code>tail</code> pointers and holds exactly one node. This function is called. What problem does it leave behind?${code(R`int dequeue(struct queue *q) {
    struct node *t = q->head;
    int x = t->data;
    q->head = t->next;
    free(t);
    return x;
}`)}`,[R`<code>q-&gt;tail</code> still points to the freed node`,R`<code>q-&gt;head</code> still points to the freed node`,R`the node is never freed`,R`none: the queue is correctly empty`],R`<code>head</code> pasa a <code>NULL</code>, pero <code>tail</code> no se actualiza y queda colgando. El próximo enqueue que haga <code>q-&gt;tail-&gt;next = n</code> escribirá en memoria liberada. Falta <code>if (q-&gt;head == NULL) q-&gt;tail = NULL;</code>.`],
[R`A queue keeps its front always at index 0 of an array, so every dequeue shifts the remaining elements one place to the left. Doing \(n\) enqueues followed by \(n\) dequeues costs`,[R`\(\Theta(n^2)\)`,R`\(\Theta(n)\)`,R`\(\Theta(n\log n)\)`,R`\(\Theta(1)\)`],R`Los dequeue corren \(n-1, n-2, \dots, 0\) elementos: la suma es \(\frac{n(n-1)}{2}\). La cola circular evita ese costo moviendo el índice del frente en lugar de los datos.`]
]
};
