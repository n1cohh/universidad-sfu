// CMPT 120: material a fondo por módulo (c0 a c7)
PLUS.c0={
d:R`<h3>Un nombre que apunta a un valor</h3>
<p>Cuando escribes <code>x = 7</code>, Python hace dos cosas en orden: primero calcula todo lo que está a la derecha del <code>=</code> y después pega el nombre de la izquierda a ese resultado. Por eso <code>x = x + 1</code> tiene sentido: calcula <code>x + 1</code> con el valor viejo y luego mueve el nombre al valor nuevo. Lee el <code>=</code> como "pasa a valer". La pregunta "¿son iguales?" se escribe <code>==</code>.</p>
<p>Cada nombre apunta por su cuenta. Después de <code>b = a</code>, los dos apuntan al mismo valor, pero reasignar <code>a</code> no arrastra a <code>b</code>:</p>
${code(R`a = 5
b = a
a = 7
print(a, b)   # 7 5`)}
<svg viewBox="0 0 340 130" role="img" aria-label="Después de a = 5, b = a, a = 7: el nombre a apunta al valor 7 y el nombre b sigue apuntando al valor 5">
<rect x="20" y="18" width="60" height="36" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text x="50" y="42" font-size="17" text-anchor="middle" fill="currentColor" stroke="none">a</text>
<rect x="20" y="78" width="60" height="36" rx="8" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="50" y="102" font-size="17" text-anchor="middle" fill="currentColor" stroke="none">b</text>
<rect x="240" y="18" width="60" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="270" y="42" font-size="17" text-anchor="middle" fill="currentColor" stroke="none">7</text>
<rect x="240" y="78" width="60" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="270" y="102" font-size="17" text-anchor="middle" fill="currentColor" stroke="none">5</text>
<path d="M80 36 H232" fill="none" stroke="#6db5ff" stroke-width="2"/><path d="M224 30 L234 36 L224 42" fill="none" stroke="#6db5ff" stroke-width="2"/>
<path d="M80 96 H232" fill="none" stroke="#a2e8a6" stroke-width="2"/><path d="M224 90 L234 96 L224 102" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<path d="M80 44 L236 86" fill="none" stroke="#ffc07a" stroke-width="1.5" stroke-dasharray="5 5"/>
<text x="160" y="16" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">ahora</text>
<text x="196" y="62" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">antes</text>
</svg>
<p>Un nombre válido usa letras, dígitos y <code>_</code>, no empieza con dígito y distingue mayúsculas: <code>total</code> y <code>Total</code> son dos variables distintas.</p>
<h3>Cuatro tipos y cómo se convierten</h3>
<table><thead><tr><th>Tipo</th><th>Ejemplo</th><th>Para qué</th></tr></thead><tbody>
<tr><td><code>int</code></td><td><code>42</code></td><td>enteros, sin límite de tamaño</td></tr>
<tr><td><code>float</code></td><td><code>3.5</code></td><td>números con decimales (aproximados)</td></tr>
<tr><td><code>str</code></td><td><code>"hola"</code></td><td>texto, entre comillas</td></tr>
<tr><td><code>bool</code></td><td><code>True</code></td><td>verdadero o falso</td></tr></tbody></table>
<p>El tipo decide qué hace cada operador. <code>3 + 4</code> suma, <code>"3" + "4"</code> pega y da <code>"34"</code>, y <code>"3" + 4</code> es un <code>TypeError</code> porque Python no adivina cuál de las dos quieres. Tú eliges convirtiendo:</p>
<ul><li><code>int("12")</code> da 12 y <code>float("3.9")</code> da 3.9. En cambio <code>int("3.9")</code> es un <code>ValueError</code>: ese texto no tiene forma de entero.</li>
<li><code>int(3.9)</code> da 3. Corta los decimales, no redondea. Para redondear está <code>round(3.9)</code>, que da 4.</li>
<li><code>str(12)</code> da <code>"12"</code>, útil para pegar un número a un texto.</li>
<li><code>bool("0")</code> y <code>bool("False")</code> dan <code>True</code>: cualquier texto que no esté vacío es verdadero.</li></ul>
<p>Si mezclas <code>int</code> y <code>float</code> en una operación, el resultado es <code>float</code>: <code>7 // 2.0</code> da <code>3.0</code>.</p>
<h3>Operadores y orden de evaluación</h3>
<p>De mayor a menor prioridad: paréntesis, <code>**</code>, signo negativo, luego <code>*  /  //  %</code> y al final <code>+  -</code>. Los del mismo nivel van de izquierda a derecha, salvo <code>**</code>, que va de derecha a izquierda: <code>2 ** 3 ** 2</code> es <code>2 ** 9</code>, o sea 512. Y <code>-2 ** 2</code> da −4, porque la potencia se calcula antes que el signo.</p>
<p><code>//</code> y <code>%</code> trabajan en pareja: <code>a // b</code> dice cuántas veces cabe <code>b</code> entera en <code>a</code>, y <code>a % b</code> dice cuánto sobra. Tres usos que se repiten en exámenes: <code>n % 2 == 0</code> pregunta si es par, <code>n % 10</code> saca el último dígito y <code>n // 10</code> lo borra. Con negativos, <code>//</code> redondea hacia abajo: <code>-7 // 2</code> es −4 y <code>-7 % 2</code> es 1.</p>
<h3>input y print</h3>
<p><code>input()</code> siempre entrega texto, aunque la persona escriba dígitos. Si vas a calcular, convierte en la misma línea: <code>n = int(input("Edad: "))</code>. <code>print</code> separa sus argumentos con un espacio y termina con salto de línea. Para armar texto con valores adentro usa un f-string: <code>f"Total: {t:.2f}"</code> muestra <code>t</code> con dos decimales, y <code>f"{m:02d}"</code> rellena con ceros hasta dos dígitos.</p>
<h3>Decimales y dinero</h3>
<p>Un <code>float</code> se guarda en binario y casi ningún decimal cabe exacto: <code>0.1 + 0.2</code> da <code>0.30000000000000004</code>, así que <code>0.1 + 0.2 == 0.3</code> es <code>False</code>. Por eso el dinero se guarda como <b>entero de centavos</b>: 1999 en vez de 19.99. Los enteros sí son exactos, y recuperas dólares y centavos con <code>c // 100</code> y <code>c % 100</code>.</p>
<h3>Pseudocódigo</h3>
<p>Pseudocódigo (pseudocode) es escribir los pasos de un programa en frases cortas y ordenadas, sin sintaxis de Python. Cada línea debe ser tan precisa que solo haya una forma de traducirla:</p>
<pre>ask the user for a temperature in Celsius
convert the answer to a number
multiply by 9/5 and add 32
print the result with one decimal</pre>
<p>"Calcular la temperatura" no sirve como paso, porque no dice cómo. Escribe el pseudocódigo antes del código: separa decidir qué hacer de recordar cómo se escribe.</p>
<h3>Terminal</h3>
<p>La terminal siempre está parada en una carpeta. <code>pwd</code> la muestra, <code>ls</code> lista lo que tiene, <code>cd nombre</code> entra, <code>cd ..</code> sube un nivel, <code>mkdir nombre</code> crea una carpeta y <code>python3 archivo.py</code> ejecuta un programa. Una ruta que empieza con <code>/</code> es <b>absoluta</b> (se lee desde la raíz y vale desde cualquier lugar); cualquier otra es <b>relativa</b> a donde estás. <code>..</code> se puede encadenar: <code>cd ../..</code> sube dos niveles.</p>
<h3>Cómo aparece en el examen</h3>
<p>Dos formatos dominan. "Evaluate the expression and state its type": aplica la precedencia paso por paso y fíjate si aparece un <code>/</code> o algún <code>float</code>, porque eso vuelve <code>float</code> el resultado. "What does this program print?": haz una tabla con una columna por variable y actualízala línea por línea; todo valor que venga de <code>input()</code> anótalo entre comillas para acordarte de que es texto.</p>`,
ex:[
[R`Evaluar y dar el tipo`,R`Evaluate each expression and give the type of the result.<br>(a) <code>7 // 2 * 2 + 7 % 2</code><br>(b) <code>2 ** 3 ** 2</code><br>(c) <code>10 / 5</code><br>(d) <code>str(3) + str(4)</code><br>(e) <code>int("3" + "4") % 5</code>`,
R`<p><b>(a)</b> <code>//</code>, <code>*</code> y <code>%</code> tienen la misma prioridad y van de izquierda a derecha, antes que <code>+</code>. <code>7 // 2</code> es 3, por 2 es 6. Aparte, <code>7 % 2</code> es 1. Total: <b>7</b>, <code>int</code>. Esta expresión siempre reconstruye el número: cociente por divisor más resto.</p>
<p><b>(b)</b> <code>**</code> va de derecha a izquierda: <code>3 ** 2</code> es 9 y <code>2 ** 9</code> es <b>512</b>, <code>int</code>.</p>
<p><b>(c)</b> <b>2.0</b>, <code>float</code>. La división con <code>/</code> da float aunque sea exacta.</p>
<p><b>(d)</b> Son dos textos, así que <code>+</code> pega: <b>"34"</b>, <code>str</code>.</p>
<p><b>(e)</b> Primero el paréntesis: <code>"3" + "4"</code> es <code>"34"</code>, <code>int</code> lo vuelve 34 y <code>34 % 5</code> es <b>4</b>, <code>int</code>.</p>`],
[R`Lo que llega de input()`,R`The user types <code>5</code> and then <code>7</code>. What does this program print?${code(R`a = input()
b = input()
print(a + b)
print(int(a) + int(b))
print(a * int(b))`)}`,
R`<p>Anota los valores con comillas: <code>a</code> es <code>"5"</code> y <code>b</code> es <code>"7"</code>. Son textos.</p>
<ol><li><code>a + b</code> pega dos textos: imprime <b>57</b>.</li>
<li><code>int(a) + int(b)</code> convierte y suma: imprime <b>12</b>.</li>
<li><code>a * int(b)</code> es texto por entero, que repite el texto 7 veces: imprime <b>5555555</b>.</li></ol>
<p>Ninguna línea falla. Los errores de tipo que no avisan son los peligrosos: el programa corre y entrega un resultado equivocado.</p>`],
[R`Dígitos con // y %`,R`Let <code>n = 472</code>. Using only <code>//</code>, <code>%</code>, <code>*</code> and <code>+</code>, write expressions for the hundreds digit, the tens digit and the units digit. Then build the number with the digits reversed.`,
R`<p><code>n % 10</code> entrega el último dígito y <code>n // 10</code> lo borra. Con eso sale todo.</p>
<ul><li>Unidades: <code>n % 10</code> es 2.</li>
<li>Decenas: borra el último y saca el que queda al final. <code>n // 10</code> es 47 y <code>47 % 10</code> es 7. En una línea: <code>n // 10 % 10</code>.</li>
<li>Centenas: <code>n // 100</code> es 4.</li></ul>
${code(R`n = 472
u = n % 10
d = n // 10 % 10
c = n // 100
print(u * 100 + d * 10 + c)   # 274`)}
<p>El mismo truco separa cualquier cantidad en unidades mixtas: segundos en horas y minutos, centavos en dólares y centavos.</p>`],
[R`Dinero en centavos`,R`A shirt costs $19.99. A student writes <code>cents = int(19.99 * 100)</code>. What value does <code>cents</code> get, and why? Fix it, then compute the total for 3 shirts and print it in dollars with two decimals.`,
R`<p><code>19.99</code> no cabe exacto en binario. El valor guardado queda un pelo por debajo, y al multiplicar sale <code>1998.9999999999998</code>. <code>int()</code> corta los decimales, así que <code>cents</code> vale <b>1998</b>: se perdió un centavo sin ningún aviso.</p>
<p>Dos arreglos: <code>round(19.99 * 100)</code>, que da 1999, o mejor, escribir el precio en centavos desde el principio.</p>
${code(R`price = 1999            # centavos
total = price * 3       # 5997, exacto
print(f"{total // 100}.{total % 100:02d}")   # 59.97`)}
<p>El <code>:02d</code> importa: sin él, 5905 centavos se imprimiría como 59.5.</p>`],
[R`Dónde estoy parado`,R`You open a terminal in <code>/home/ana</code> and type these commands in order. What does <code>pwd</code> print? After the last command, which folder are you in?${code(R`mkdir cmpt120
cd cmpt120
mkdir lab1 lab2
cd lab1
cd ../lab2
pwd
cd ../..`)}`,
R`<p>Lleva la cuenta de la carpeta actual después de cada <code>cd</code>. <code>mkdir</code> crea carpetas pero no te mueve.</p>
<ol><li><code>cd cmpt120</code>: estás en <code>/home/ana/cmpt120</code>.</li>
<li><code>mkdir lab1 lab2</code> crea las dos carpetas ahí adentro.</li>
<li><code>cd lab1</code>: <code>/home/ana/cmpt120/lab1</code>.</li>
<li><code>cd ../lab2</code>: sube un nivel y entra a <code>lab2</code> en el mismo paso.</li></ol>
<p><code>pwd</code> imprime <b>/home/ana/cmpt120/lab2</b>. El último comando sube dos niveles y te deja en <b>/home/ana</b>.</p>`]
],
mist:[
[R`Hacer cuentas con lo que devuelve <code>input()</code> sin convertirlo`,R`<code>input()</code> entrega texto. Con <code>n = input()</code>, <code>n * 2</code> repite el texto (<code>"44"</code> si escribieron 4) y <code>n + 1</code> es un <code>TypeError</code>. Convierte al leer: <code>int(input())</code> para enteros, <code>float(input())</code> si puede traer decimales.`],
[R`Escribir <code>2 ^ 3</code> para elevar a una potencia`,R`En Python <code>^</code> es otra operación (XOR entre bits) y <code>2 ^ 3</code> da 1 sin ningún error. La potencia es <code>**</code>: <code>2 ** 3</code> da 8. La raíz cuadrada se puede escribir <code>x ** 0.5</code>.`],
[R`Creer que <code>int()</code> redondea`,R`<code>int(3.9)</code> da 3 y <code>int(-3.9)</code> da −3: corta hacia el cero. Para redondear usa <code>round()</code>. Con texto es distinto: <code>int("3.9")</code> ni siquiera corta, lanza <code>ValueError</code>. Si el texto puede traer punto, pasa primero por <code>float</code>.`],
[R`Pensar que después de <code>b = a</code> las dos variables quedan atadas`,R`<code>b = a</code> hace que <code>b</code> apunte al valor que <code>a</code> tiene en ese momento. Si luego escribes <code>a = 7</code>, mueves solo el nombre <code>a</code>; <code>b</code> conserva lo que tenía. En una traza, cada asignación cambia una sola columna de tu tabla.`],
[R`Guardar dinero en <code>float</code> y comparar con <code>==</code>`,R`<code>0.1 + 0.2 == 0.3</code> es <code>False</code> y <code>int(19.99 * 100)</code> da 1998. Guarda centavos como <code>int</code> y convierte a dólares solo al imprimir. Si de verdad necesitas comparar floats, pregunta si la diferencia es muy pequeña: <code>abs(a - b) &lt; 0.000001</code>.`]
],
fr:[
[R`A restaurant bill is stored in cents as an integer. Write a complete program that reads the bill (in cents) and the number of people, adds a 15% tip rounded down to the cent, and prints how much each person pays and how many cents are left over when the total is split evenly. Print the amount per person in dollars with two decimals. Show the output for a bill of 8450 cents and 4 people.`,10,
R`${code(R`bill = int(input("Bill in cents: "))
people = int(input("People: "))
tip = bill * 15 // 100
total = bill + tip
each = total // people
left = total % people
print(f"Each pays {each // 100}.{each % 100:02d}")
print("Cents left over:", left)`)}
<p>Con 8450 y 4: la propina es <code>8450 * 15 // 100</code>, o sea 1267 (el valor exacto sería 1267.5 y <code>//</code> lo baja). El total es 9717, cada persona paga 2429 centavos y sobra 1.</p>
<pre>Each pays 24.29
Cents left over: 1</pre>
<p><b>Puntos.</b> Leer y convertir las dos entradas con <code>int</code>: 2. Propina con multiplicación antes de <code>//</code>: 2 (si divides primero, <code>15 // 100</code> da 0). Total y parte de cada uno con <code>//</code>: 2. Sobrante con <code>%</code>: 1. Formato en dólares con dos dígitos de centavos: 2. Salida correcta para el caso dado: 1.</p>`],
[R`Trace the code. Give the value and the type of <code>a</code>, <code>b</code> and <code>c</code> after each line.${code(R`a = 10
b = a // 3
c = a % 3
a = b ** c
b = str(a) + str(c)
c = int(b) / a`)}`,10,
R`<table><thead><tr><th>Línea</th><th>a</th><th>b</th><th>c</th></tr></thead><tbody>
<tr><td><code>a = 10</code></td><td>10</td><td></td><td></td></tr>
<tr><td><code>b = a // 3</code></td><td>10</td><td>3</td><td></td></tr>
<tr><td><code>c = a % 3</code></td><td>10</td><td>3</td><td>1</td></tr>
<tr><td><code>a = b ** c</code></td><td>3</td><td>3</td><td>1</td></tr>
<tr><td><code>b = str(a) + str(c)</code></td><td>3</td><td>"31"</td><td>1</td></tr>
<tr><td><code>c = int(b) / a</code></td><td>3</td><td>"31"</td><td>10.333...</td></tr></tbody></table>
<p>Al final <code>a</code> es <code>int</code>, <code>b</code> es <code>str</code> y <code>c</code> es <code>float</code> (31 entre 3, que Python muestra como <code>10.333333333333334</code>).</p>
<p><b>Puntos.</b> Un punto por cada línea bien trazada: 6. Tipos finales: 3. Reconocer que <code>str(a) + str(c)</code> pega textos en vez de sumar: 1. El error típico es escribir 4 en la quinta línea.</p>`],
[R`(a) Write pseudocode, with no Python syntax, for a program that asks for a temperature in Celsius and prints it in Fahrenheit with one decimal, using F = C × 9/5 + 32.<br>(b) Translate it to Python.<br>(c) What is printed for the input <code>36.6</code>?<br>(d) Explain why <code>int(input())</code> would be the wrong choice here, and say what happens if the user types <code>36.6</code> with that version.`,10,
R`<p><b>(a)</b></p>
<pre>ask the user for a temperature in Celsius
convert the text to a decimal number, call it c
set f to c times 9/5 plus 32
round f to one decimal
print f</pre>
<p><b>(b)</b></p>
${code(R`c = float(input("Celsius: "))
f = c * 9 / 5 + 32
print(round(f, 1))`)}
<p><b>(c)</b> 36.6 × 9/5 + 32 es 97.88, que en float queda como <code>97.88000000000001</code>. Redondeado a un decimal imprime <b>97.9</b>.</p>
<p><b>(d)</b> Una temperatura puede traer decimales. <code>int("36.6")</code> lanza <code>ValueError</code> y el programa se detiene antes de calcular nada. <code>float</code> acepta tanto <code>"36.6"</code> como <code>"37"</code>.</p>
<p><b>Puntos.</b> Pseudocódigo con pasos precisos y sin sintaxis: 3. Programa: leer con <code>float</code> 2, fórmula 1, redondeo o formato a un decimal 1. Salida 97.9: 1. Explicación con el nombre del error: 2.</p>`],
[R`You are in <code>/home/ana</code>. It contains a file <code>notes.txt</code> and a folder <code>cmpt120</code>, which contains a folder <code>lab1</code>, which contains <code>hello.py</code>.<br>(a) Which command shows the folder you are in?<br>(b) Go into <code>lab1</code> with a single command.<br>(c) Run <code>hello.py</code>.<br>(d) Without leaving <code>lab1</code>, create a folder <code>lab2</code> next to <code>lab1</code>.<br>(e) You now type <code>cd ../..</code> and then <code>ls</code>. What is listed?<br>(f) Write the absolute path of <code>hello.py</code> and explain the difference between an absolute and a relative path.`,10,
R`<p><b>(a)</b> <code>pwd</code></p>
<p><b>(b)</b> <code>cd cmpt120/lab1</code>. Una ruta relativa puede bajar varios niveles de una vez.</p>
<p><b>(c)</b> <code>python3 hello.py</code></p>
<p><b>(d)</b> <code>mkdir ../lab2</code>. El <code>..</code> hace que la carpeta se cree un nivel arriba, dentro de <code>cmpt120</code>.</p>
<p><b>(e)</b> Subiste dos niveles y estás en <code>/home/ana</code>. Se listan <code>cmpt120</code> y <code>notes.txt</code>. No aparecen <code>lab1</code> ni <code>lab2</code>, porque <code>ls</code> muestra solo el contenido directo de la carpeta actual.</p>
<p><b>(f)</b> <code>/home/ana/cmpt120/lab1/hello.py</code>. Una ruta absoluta empieza en la raíz <code>/</code> y señala el mismo lugar sin importar dónde estés. Una relativa se interpreta desde la carpeta actual, así que la misma ruta puede señalar lugares distintos o no existir.</p>
<p><b>Puntos.</b> (a) 1, (b) 2, (c) 1, (d) 2, (e) 2, (f) 2: uno por la ruta y uno por la explicación.</p>`]
],
cards:[
[R`¿Qué devuelve <code>input()</code>?`,R`Siempre un <code>str</code>, aunque escriban dígitos. Para calcular: <code>int(input())</code> o <code>float(input())</code>.`],
[R`<code>int(3.9)</code>, <code>int("3.9")</code> y <code>round(3.9)</code>`,R`3 (corta los decimales), <code>ValueError</code> (el texto no tiene forma de entero) y 4.`],
[R`Orden de evaluación de los operadores aritméticos`,R`Paréntesis, <code>**</code> (de derecha a izquierda), signo negativo, <code>*  /  //  %</code> (de izquierda a derecha), <code>+  -</code>.`],
[R`Último dígito de <code>n</code> y cómo borrarlo`,R`<code>n % 10</code> lo saca; <code>n // 10</code> lo borra. Las decenas son <code>n // 10 % 10</code>.`],
[R`<code>-7 // 2</code> y <code>-7 % 2</code>`,R`−4 y 1. <code>//</code> redondea hacia abajo, y siempre se cumple <code>a == (a // b) * b + a % b</code>.`],
[R`¿Por qué <code>0.1 + 0.2 == 0.3</code> es <code>False</code>?`,R`Los float se guardan en binario y esos decimales no caben exactos: la suma da <code>0.30000000000000004</code>. El dinero se guarda en centavos enteros.`],
[R`Tipo del resultado al mezclar <code>int</code> y <code>float</code>`,R`<code>float</code>. También da float cualquier división con <code>/</code>, aunque sea exacta: <code>10 / 5</code> es <code>2.0</code>.`],
[R`Ruta absoluta y ruta relativa`,R`La absoluta empieza con <code>/</code> y vale desde cualquier carpeta. La relativa se lee desde la carpeta actual; <code>..</code> es la de arriba.`],
[R`<code>pwd</code>, <code>ls</code>, <code>cd</code>, <code>mkdir</code>`,R`Mostrar la carpeta actual, listar su contenido, cambiar de carpeta, crear una carpeta.`],
[R`¿Qué hace un buen paso de pseudocódigo?`,R`Dice una sola acción, en orden, con tanta precisión que solo hay una forma de traducirlo a código. Sin sintaxis de Python.`]
],
q:[
[R`What is <code>int(-2.7)</code>?`,[R`-2`,R`-3`,R`-2.7`,R`ValueError`],R`<code>int</code> corta los decimales, es decir, se acerca al cero: −2. El que baja a −3 es <code>//</code>, que redondea hacia abajo.`],
[R`What does <code>"12" + str(3)</code> evaluate to?`,[R`"123"`,R`15`,R`"15"`,R`TypeError`],R`<code>str(3)</code> es <code>"3"</code> y <code>+</code> entre textos pega.`],
[R`Which of these is a valid variable name?`,[R`<code>total_2</code>`,R`<code>2total</code>`,R`<code>total-2</code>`,R`<code>class</code>`],R`No puede empezar con dígito ni llevar guion (se lee como resta), y <code>class</code> es una palabra reservada.`],
[R`What is <code>2 ** 2 ** 3</code>?`,[R`256`,R`64`,R`16`,R`12`],R`<code>**</code> se agrupa de derecha a izquierda: <code>2 ** 8</code>. Quien calcula <code>(2 ** 2) ** 3</code> llega a 64.`],
[R`The user types <code>4</code>. What is printed?${code(R`n = input("n: ")
print(n * 3)`)}`,[R`444`,R`12`,R`TypeError`,R`4 4 4`],R`<code>n</code> es el texto <code>"4"</code>, y texto por entero lo repite sin espacios.`],
[R`What is <code>-9 // 4</code>?`,[R`-3`,R`-2`,R`-2.25`,R`2`],R`<code>//</code> redondea hacia abajo: de −2.25 baja a −3. No corta hacia el cero como <code>int()</code>.`],
[R`What are <code>x</code> and <code>y</code> at the end?${code(R`x = 3
y = x
x = x + 2
y *= x
x, y = y, x - y`)}`,[R`15 and -10`,R`15 and 0`,R`5 and 15`,R`15 and 10`],R`Antes de la última línea x es 5 e y es 15. La derecha se calcula completa con los valores viejos: (15, 5 − 15). Si asignaras de una en una saldría 15 y 0.`],
[R`With <code>n = 5283</code>, what is <code>n // 100 % 10</code>?`,[R`2`,R`8`,R`52`,R`83`],R`<code>n // 100</code> borra los dos últimos dígitos y deja 52; <code>% 10</code> saca el último de esos: el dígito de las centenas.`],
[R`What is <code>7.5 // 2</code>?`,[R`3.0`,R`3`,R`3.75`,R`4.0`],R`<code>//</code> baja al entero de todos modos, pero con un float en la operación el resultado es float.`],
[R`What is <code>bool("False")</code>?`,[R`True`,R`False`,R`"False"`,R`ValueError`],R`Cualquier texto no vacío es verdadero; <code>bool</code> no lee lo que dice el texto. Solo <code>""</code> es falso.`],
[R`You are in <code>/home/ana/cmpt120/lab1</code> and type <code>cd ..</code>, <code>mkdir lab2</code>, <code>cd lab2</code>, <code>cd ../..</code>. What does <code>pwd</code> print now?`,[R`/home/ana`,R`/home/ana/cmpt120`,R`/home/ana/cmpt120/lab2`,R`/home`],R`Después de entrar a <code>lab2</code> estás tres niveles abajo de <code>/home</code>; <code>../..</code> sube dos y te deja en <code>/home/ana</code>.`],
[R`What does <code>int(4.35 * 100)</code> give?`,[R`434`,R`435`,R`436`,R`435.0`],R`4.35 no cabe exacto en binario: el producto en float es 434.99999999999994 e <code>int</code> corta. Por eso el dinero va en centavos enteros, o se usa <code>round</code>.`]
]
};
PLUS.c1={
d:R`<h3>Toda condición es una pregunta de sí o no</h3>
<p>Una comparación produce un <code>bool</code>: <code>x &gt; 5</code> vale <code>True</code> o <code>False</code>, y lo puedes guardar en una variable como cualquier otro valor. Los operadores son <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> y <code>&gt;=</code>. Python permite encadenarlos como en matemática: <code>0 &lt;= x &lt; 10</code> significa <code>0 &lt;= x and x &lt; 10</code>.</p>
<p>Los textos se comparan letra por letra, como en un diccionario, con una sorpresa: todas las mayúsculas van antes que las minúsculas, así que <code>"Z" &lt; "a"</code> es <code>True</code>. Y los dígitos dentro de un texto son letras: <code>"10" &lt; "9"</code> es <code>True</code> porque <code>"1"</code> va antes que <code>"9"</code>. Si quieres comparar números, convierte primero.</p>
<h3>Una cadena, una sola rama</h3>
<p>Un <code>if</code> con sus <code>elif</code> y su <code>else</code> forma una sola cadena. Python pregunta de arriba hacia abajo, ejecuta la primera rama cuya condición sea verdadera y salta al final. Las demás ni se revisan.</p>
<svg viewBox="0 0 340 220" role="img" aria-label="Cadena if, elif, else: cada condición falsa baja a la siguiente; la primera verdadera ejecuta su rama y salta al final">
<rect x="14" y="14" width="140" height="36" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/><text x="84" y="37" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">if x &gt; 10</text>
<rect x="14" y="80" width="140" height="36" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/><text x="84" y="103" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">elif x &gt; 3</text>
<rect x="14" y="146" width="140" height="36" rx="8" fill="none" stroke="#6db5ff" stroke-width="2"/><text x="84" y="169" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">else</text>
<rect x="214" y="14" width="80" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="254" y="37" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">rama 1</text>
<rect x="214" y="80" width="80" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="254" y="103" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">rama 2</text>
<rect x="214" y="146" width="80" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="254" y="169" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">rama 3</text>
<path d="M154 32 H208 M154 98 H208 M154 164 H208" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<path d="M202 27 L210 32 L202 37 M202 93 L210 98 L202 103 M202 159 L210 164 L202 169" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="181" y="26" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">sí</text><text x="181" y="92" font-size="13" text-anchor="middle" fill="#a2e8a6" stroke="none">sí</text>
<path d="M84 50 V74 M84 116 V140" fill="none" stroke="#ffc07a" stroke-width="2"/><path d="M79 68 L84 76 L89 68 M79 134 L84 142 L89 134" fill="none" stroke="#ffc07a" stroke-width="2"/>
<text x="100" y="68" font-size="13" fill="#ffc07a" stroke="none">no</text><text x="100" y="134" font-size="13" fill="#ffc07a" stroke="none">no</text>
<path d="M294 32 H322 V204 H180 M294 98 H322 M294 164 H322" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="172" y="209" font-size="13" text-anchor="end" fill="currentColor" stroke="none">sigue el programa</text>
</svg>
<p>Varios <code>if</code> seguidos son otra cosa: cada uno es una pregunta independiente y pueden ejecutarse todos. Compara, con <code>x = 15</code>:</p>
${code(R`if x > 10: x -= 10      # 15 pasa a 5
if x > 3:  x *= 2       # 5 pasa a 10
if x % 2 == 0: x += 1   # 10 pasa a 11`)}
<p>Si la segunda y la tercera línea fueran <code>elif</code>, solo correría la primera rama y <code>x</code> terminaría en 5. Usa cadena cuando los casos se excluyen entre sí (una nota es A, B o C) y varios <code>if</code> cuando son revisiones independientes.</p>
<p>En una cadena, cada <code>elif</code> ya sabe que las condiciones anteriores fallaron. Después de <code>if p &gt;= 85</code>, escribir <code>elif p &gt;= 70</code> es suficiente; agregar <code>and p &lt; 85</code> es repetir lo que ya está garantizado.</p>
<h3>and, or, not</h3>
<p><code>a and b</code> es verdadero solo si los dos lo son. <code>a or b</code> es verdadero si al menos uno lo es. <code>not a</code> lo invierte. Cuando se mezclan sin paréntesis, <code>not</code> va primero, luego <code>and</code> y al final <code>or</code>, igual que el signo negativo, la multiplicación y la suma. Así, <code>a or b and c</code> se lee <code>a or (b and c)</code>. En un examen, pon tú los paréntesis antes de evaluar.</p>
<p>Python evalúa de izquierda a derecha y se detiene apenas conoce el resultado (short-circuit): en un <code>and</code>, si el lado izquierdo es falso ya no mira el derecho; en un <code>or</code>, si el izquierdo es verdadero tampoco. Esto permite poner una guarda a la izquierda que proteja lo de la derecha: <code>len(s) &gt; 0 and s[0] == "A"</code> nunca falla con un texto vacío. Invertir el orden rompe la protección.</p>
<p>Un detalle que explica varios bugs: <code>and</code> y <code>or</code> devuelven uno de sus operandos, no necesariamente un <code>bool</code>. <code>nombre or "anónimo"</code> da <code>nombre</code> si no está vacío y <code>"anónimo"</code> si lo está.</p>
<h3>Negar una condición</h3>
<p>Para negar, cambia cada comparación por su opuesta y cambia <code>and</code> por <code>or</code> (o al revés). Esa es la ley de De Morgan.</p>
<table><thead><tr><th>Condición</th><th>Su negación</th></tr></thead><tbody>
<tr><td><code>x &lt; 5</code></td><td><code>x &gt;= 5</code></td></tr>
<tr><td><code>x == y</code></td><td><code>x != y</code></td></tr>
<tr><td><code>a and b</code></td><td><code>not a or not b</code></td></tr>
<tr><td><code>a or b</code></td><td><code>not a and not b</code></td></tr></tbody></table>
<p>El opuesto de "menor" es "mayor o igual". Olvidar el igual deja un valor sin cubrir, justo en la frontera.</p>
<h3>Método para escribir y revisar un condicional</h3>
<ol><li>Lista los casos en palabras y verifica que cubren todo y no se pisan.</li>
<li>Ordénalos de modo que cada rama pueda apoyarse en que las anteriores fallaron.</li>
<li>Prueba las fronteras: para un corte en 70, prueba 69, 70 y 71. Ahí viven los errores de <code>&lt;</code> contra <code>&lt;=</code>.</li>
<li>Si una función devuelve <code>True</code> o <code>False</code>, devuelve la condición directamente: <code>return x &gt; 0</code>.</li></ol>
<h3>Cómo aparece en el examen</h3>
<p>Tres formatos: una traza con un valor elegido para caer en la rama que no esperas; una tabla de verdad (truth table) que debes completar fila por fila, con una columna por cada subexpresión; y "rewrite this condition without <code>not</code>", que se resuelve con De Morgan. En las trazas, marca con una línea vertical qué <code>else</code> pertenece a qué <code>if</code>: eso lo decide la sangría (indentation).</p>`,
ex:[
[R`Precedencia de not, and, or`,R`With <code>a = True</code>, <code>b = False</code>, <code>c = True</code>, evaluate <code>not a or b and c</code>. Then, with <code>x = 10</code> and <code>y = 3</code>, evaluate <code>x &gt; 5 or y &gt; 5 and x &lt; 0</code>.`,
R`<p>Pon los paréntesis que Python pone: primero <code>not</code>, después <code>and</code>, al final <code>or</code>.</p>
<p><b>Primera.</b> <code>(not a) or (b and c)</code>. <code>not a</code> es False. <code>b and c</code> es False porque <code>b</code> lo es. False or False da <b>False</b>.</p>
<p><b>Segunda.</b> <code>(x &gt; 5) or ((y &gt; 5) and (x &lt; 0))</code>. El lado izquierdo del <code>or</code> es True, así que el resultado es <b>True</b> y el lado derecho ni se evalúa. Quien agrupa de izquierda a derecha, <code>(x &gt; 5 or y &gt; 5) and x &lt; 0</code>, obtiene False.</p>`],
[R`if separados contra cadena`,R`What does each version print when <code>x = 15</code>?${code(R`# Version 1
if x > 10:
    x -= 10
if x > 3:
    x *= 2
if x % 2 == 0:
    x += 1
print(x)

# Version 2
if x > 10:
    x -= 10
elif x > 3:
    x *= 2
elif x % 2 == 0:
    x += 1
print(x)`)}`,
R`<p><b>Versión 1.</b> Son tres preguntas independientes y cada una usa el valor que dejó la anterior. 15 es mayor que 10: pasa a 5. 5 es mayor que 3: pasa a 10. 10 es par: pasa a 11. Imprime <b>11</b>.</p>
<p><b>Versión 2.</b> Es una cadena. La primera condición se cumple, <code>x</code> pasa a 5 y la cadena termina. Imprime <b>5</b>.</p>
<p>La segunda condición también sería verdadera con el 5, pero en una cadena eso no importa.</p>`],
[R`Impuesto por tramos`,R`In a simplified tax system, income up to $50,000 is taxed at 15%, and only the part above $50,000 is taxed at 25%. Write <code>tax(income)</code>. Compute the tax on $60,000. Then explain what is wrong with this version:${code(R`def tax_bad(income):
    if income <= 50000:
        return income * 0.15
    return income * 0.25`)}`,
R`${code(R`def tax(income):
    if income <= 50000:
        return income * 0.15
    else:
        return 50000 * 0.15 + (income - 50000) * 0.25`)}
<p>Para 60,000: los primeros 50,000 pagan 7,500 y los 10,000 de arriba pagan 2,500. Total: <b>10,000</b>.</p>
<p>La versión mala aplica 25% a <b>todo</b> el ingreso apenas pasas el corte. Prueba la frontera: con 50,000 da 7,500 y con 50,001 da 12,500.25. Ganar un dólar más costaría 5,000 de impuesto. La versión correcta da 7,500.25: el impuesto sube 25 centavos por ese dólar, que es lo que significa una tasa marginal.</p>
<p>Probar justo en el corte y un paso después es lo que delata este bug.</p>`],
[R`Quitar un not con De Morgan`,R`Rewrite each condition without using <code>not</code>.<br>(a) <code>not (x &lt; 0 or x &gt; 100)</code><br>(b) <code>not (x == 0 and y != 0)</code>`,
R`<p><b>(a)</b> Niega cada parte y cambia <code>or</code> por <code>and</code>: <code>x &gt;= 0 and x &lt;= 100</code>, que en Python se puede escribir <code>0 &lt;= x &lt;= 100</code>. Verifica con las fronteras: 0 y 100 dan True en ambas versiones; −5 y 101 dan False.</p>
<p><b>(b)</b> Niega cada parte y cambia <code>and</code> por <code>or</code>: <code>x != 0 or y == 0</code>.</p>
<p>El error frecuente en (a) es escribir <code>x &gt; 0 and x &lt; 100</code>, que deja fuera el 0 y el 100.</p>`],
[R`Short-circuit con funciones que imprimen`,R`What does this program print?${code(R`def f(x):
    print("f", x)
    return x > 0

if f(-1) and f(2):
    print("yes")
if f(1) or f(2):
    print("ok")
if f(0) or f(3) and f(-3):
    print("z")
else:
    print("no")`)}`,
R`<p>Cada llamada a <code>f</code> que realmente ocurre deja una línea, así que la salida revela qué se evaluó.</p>
<ol><li><code>f(-1) and f(2)</code>: <code>f(-1)</code> imprime <code>f -1</code> y devuelve False. El <code>and</code> ya está decidido y <code>f(2)</code> no se llama.</li>
<li><code>f(1) or f(2)</code>: <code>f(1)</code> imprime <code>f 1</code> y devuelve True. El <code>or</code> ya está decidido. Imprime <code>ok</code>.</li>
<li><code>f(0) or (f(3) and f(-3))</code>: <code>f(0)</code> es False, así que hay que seguir. <code>f(3)</code> es True, entonces el <code>and</code> necesita <code>f(-3)</code>, que es False. Todo da False: imprime <code>no</code>.</li></ol>
<pre>f -1
f 1
ok
f 0
f 3
f -3
no</pre>`]
],
mist:[
[R`Usar varios <code>if</code> cuando los casos se excluyen`,R`Con <code>if grade &gt;= 50: r = "pass"</code> seguido de <code>if grade &gt;= 80: r = "honours"</code> y un <code>else: r = "fail"</code>, una nota de 60 termina en "fail": el <code>else</code> pertenece solo al segundo <code>if</code> y pisa el resultado del primero. Si solo debe ejecutarse una rama, todo va en una cadena <code>if / elif / else</code>.`],
[R`Comparar texto con número`,R`<code>input() == 5</code> siempre es <code>False</code>, porque <code>"5"</code> y <code>5</code> son valores de tipos distintos, y Python no avisa. Además <code>"10" &lt; "9"</code> es <code>True</code>. Convierte antes de comparar: <code>int(input()) == 5</code>.`],
[R`Poner la guarda del lado derecho`,R`<code>10 / x &gt; 1 and x != 0</code> divide primero y falla con <code>ZeroDivisionError</code> cuando <code>x</code> es 0. El short-circuit solo protege lo que está a la derecha: la revisión que evita el error va a la izquierda.`],
[R`Negar <code>x &gt; 0 and x &lt; 10</code> como <code>x &lt; 0 or x &gt; 10</code>`,R`El opuesto de <code>&gt;</code> es <code>&lt;=</code>. La negación correcta es <code>x &lt;= 0 or x &gt;= 10</code>. La versión sin el igual da la respuesta equivocada justo para 0 y para 10.`],
[R`Escribir <code>if x &gt; 5 and &lt; 10:</code>`,R`Cada lado de un <code>and</code> tiene que ser una condición completa; esto es un <code>SyntaxError</code>. Escribe <code>x &gt; 5 and x &lt; 10</code> o, más corto, <code>5 &lt; x &lt; 10</code>.`]
],
fr:[
[R`Write a function <code>triangle(a, b, c)</code> that receives three numbers and returns <code>"not a triangle"</code>, <code>"equilateral"</code>, <code>"isosceles"</code> or <code>"scalene"</code>. Three lengths form a triangle only if all are positive and each one is smaller than the sum of the other two. State what your function returns for (3, 3, 3), (3, 3, 5), (3, 4, 5) and (1, 2, 3).`,10,
R`${code(R`def triangle(a, b, c):
    if a <= 0 or b <= 0 or c <= 0:
        return "not a triangle"
    if a + b <= c or a + c <= b or b + c <= a:
        return "not a triangle"
    if a == b and b == c:
        return "equilateral"
    if a == b or b == c or a == c:
        return "isosceles"
    return "scalene"`)}
<p>Resultados: equilateral, isosceles, scalene y not a triangle. El caso (1, 2, 3) falla porque 1 + 2 no es mayor que 3: es una frontera, y por eso la comparación lleva <code>&lt;=</code>.</p>
<p>El orden importa. Todo equilátero cumple también la condición de isósceles, así que el caso más exigente se revisa primero. Como cada rama termina en <code>return</code>, varios <code>if</code> seguidos se comportan aquí como una cadena.</p>
<p><b>Puntos.</b> Lados positivos: 1. Desigualdad triangular con las tres combinaciones y con <code>&lt;=</code>: 3. Equilátero antes que isósceles: 2. Isósceles con los tres pares: 2. Escaleno como caso restante: 1. Los cuatro resultados pedidos: 1.</p>`],
[R`(a) Complete the truth table for <code>(a or b) and not (a and b)</code>.<br>(b) Write a shorter expression that is equivalent for boolean <code>a</code> and <code>b</code>.<br>(c) Rewrite <code>not (a and b)</code> without parentheses.<br>(d) When <code>a</code> and <code>b</code> are both <code>False</code>, which part of the expression in (a) is never evaluated, and why?`,10,
R`<p><b>(a)</b></p>
<table><thead><tr><th>a</th><th>b</th><th>a or b</th><th>a and b</th><th>not (a and b)</th><th>resultado</th></tr></thead><tbody>
<tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td><b>F</b></td></tr>
<tr><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td><b>T</b></td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td><b>T</b></td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td><td><b>F</b></td></tr></tbody></table>
<p><b>(b)</b> Es verdadera exactamente cuando los dos valores son distintos: <code>a != b</code>. Es el "o exclusivo".</p>
<p><b>(c)</b> <code>not a or not b</code>.</p>
<p><b>(d)</b> <code>a or b</code> da False, y un <code>and</code> con el lado izquierdo falso ya está decidido. Python no evalúa <code>not (a and b)</code>.</p>
<p><b>Puntos.</b> Tabla: 1 por fila correcta, 4. Columnas intermedias mostradas: 1. Expresión equivalente: 2. De Morgan: 1. Short-circuit explicado: 2.</p>`],
[R`A cinema charges: free under 5, $8 for ages 5 to 12, $14 for ages 13 to 64, and $10 for 65 and over. A student wrote:${code(R`def price(age):
    if age < 65:
        p = 14
    elif age < 13:
        p = 8
    elif age < 5:
        p = 0
    else:
        p = 10
    return p`)}(a) What does it return for ages 4, 12 and 70?<br>(b) Explain the bug in one sentence.<br>(c) Write a correct version.<br>(d) List the smallest set of ages you would test, and why those.`,10,
R`<p><b>(a)</b> 14, 14 y 10.</p>
<p><b>(b)</b> La primera condición es verdadera para todo menor de 65, así que las ramas de 13 y de 5 nunca se alcanzan.</p>
<p><b>(c)</b> Ordena los cortes de menor a mayor para que cada rama se apoye en que las anteriores fallaron:</p>
${code(R`def price(age):
    if age < 5:
        return 0
    elif age < 13:
        return 8
    elif age < 65:
        return 14
    else:
        return 10`)}
<p><b>(d)</b> Los dos lados de cada corte: 4 y 5, 12 y 13, 64 y 65. Esperado: 0, 8, 8, 14, 14, 10. Seis pruebas cubren las cuatro ramas y los tres lugares donde se puede confundir <code>&lt;</code> con <code>&lt;=</code>.</p>
<p><b>Puntos.</b> Tres valores de (a): 3. Explicación: 2. Versión correcta: 3. Pruebas en las fronteras con su justificación: 2.</p>`],
[R`Write <code>roots(a, b, c)</code> that returns how many real solutions the equation \(ax^2+bx+c=0\) has: <code>0</code>, <code>1</code>, <code>2</code>, or the string <code>"infinite"</code>. The coefficient <code>a</code> may be zero, so handle the cases where the equation is not quadratic. Give the result for (1, −3, 2), (1, 2, 1), (1, 0, 1), (0, 2, 1), (0, 0, 5) and (0, 0, 0).`,10,
R`<p>Primero separa los casos en palabras. Si \(a \ne 0\) es cuadrática y decide el discriminante \(b^2-4ac\). Si \(a=0\) queda \(bx+c=0\): con \(b \ne 0\) hay una solución; con \(b=0\) queda \(c=0\), que es verdadera para todo \(x\) si \(c\) es 0 y para ninguno si no lo es.</p>
${code(R`def roots(a, b, c):
    if a == 0:
        if b == 0:
            if c == 0:
                return "infinite"
            return 0
        return 1
    d = b * b - 4 * a * c
    if d > 0:
        return 2
    elif d == 0:
        return 1
    return 0`)}
<p>Resultados: 2, 1, 0, 1, 0 e "infinite".</p>
<p><b>Puntos.</b> Tratar \(a=0\) aparte: 2. Los tres subcasos lineales: 3. Discriminante bien calculado: 2. Tres ramas según su signo: 2. Los seis resultados: 1.</p>`]
],
cards:[
[R`Diferencia entre <code>if ... if ...</code> e <code>if ... elif ...</code>`,R`Los <code>if</code> separados se evalúan todos y pueden ejecutarse varios. En una cadena con <code>elif</code> corre solo la primera rama verdadera.`],
[R`Precedencia de los operadores lógicos`,R`<code>not</code>, luego <code>and</code>, luego <code>or</code>. <code>a or b and c</code> es <code>a or (b and c)</code>.`],
[R`¿Cuándo deja de evaluar un <code>and</code>? ¿Y un <code>or</code>?`,R`<code>and</code>: en el primer valor falso. <code>or</code>: en el primer valor verdadero. Lo que queda a la derecha no se ejecuta.`],
[R`Ley de De Morgan`,R`<code>not (a and b)</code> es <code>not a or not b</code>. <code>not (a or b)</code> es <code>not a and not b</code>.`],
[R`Negación de <code>x &lt; 5</code> y de <code>x == y</code>`,R`<code>x &gt;= 5</code> y <code>x != y</code>. El opuesto de "menor" incluye el igual.`],
[R`<code>"10" &lt; "9"</code> y <code>"Z" &lt; "a"</code>`,R`Las dos son <code>True</code>. Los textos se comparan carácter por carácter, y las mayúsculas van antes que las minúsculas.`],
[R`¿Qué valores pruebas para un corte en 70?`,R`69, 70 y 71: justo debajo, en la frontera y justo encima.`],
[R`¿Qué devuelve <code>a or b</code>?`,R`El primer operando verdadero, o el último si ninguno lo es. Por eso <code>nombre or "anónimo"</code> sirve para dar un valor por defecto.`],
[R`Forma corta de <code>if x &gt; 0: return True</code> / <code>else: return False</code>`,R`<code>return x &gt; 0</code>. La comparación ya es un <code>bool</code>.`]
],
q:[
[R`What is <code>3 &lt; 5 &lt; 4</code>?`,[R`False`,R`True`,R`SyntaxError`,R`TypeError`],R`Se lee <code>3 &lt; 5 and 5 &lt; 4</code>. La segunda parte es falsa.`],
[R`What prints?${code(R`x = 7
if x > 5:
    print("A")
if x > 6:
    print("B")
else:
    print("C")`)}`,[R`A then B`,R`A only`,R`A then C`,R`B only`],R`Son dos <code>if</code> independientes: el primero imprime A y el segundo, que tiene su propio <code>else</code>, imprime B.`],
[R`Which expression is equivalent to <code>a or b and not c</code>?`,[R`<code>a or (b and (not c))</code>`,R`<code>(a or b) and (not c)</code>`,R`<code>a or (not (b and c))</code>`,R`<code>not (a or b and c)</code>`],R`<code>not</code> se aplica primero, luego <code>and</code> y al final <code>or</code>.`],
[R`How many integers <code>x</code> from 0 to 9 make <code>not (x &lt; 3 or x &gt;= 7)</code> true?`,[R`4`,R`3`,R`5`,R`6`],R`Por De Morgan es <code>x &gt;= 3 and x &lt; 7</code>: los valores 3, 4, 5 y 6.`],
[R`What is <code>"apple" &lt; "Banana"</code>?`,[R`False`,R`True`,R`TypeError`,R`None`],R`Se compara el primer carácter, y todas las mayúsculas van antes que las minúsculas: <code>"B"</code> es menor que <code>"a"</code>. Para comparar sin ese efecto, pasa ambos a minúsculas con <code>.lower()</code>.`],
[R`Which condition is the negation of <code>x &gt; 0 and x &lt; 10</code>?`,[R`<code>x &lt;= 0 or x &gt;= 10</code>`,R`<code>x &lt; 0 or x &gt; 10</code>`,R`<code>x &lt;= 0 and x &gt;= 10</code>`,R`<code>x &lt; 0 and x &gt; 10</code>`],R`Cada comparación pasa a su opuesta con el igual incluido, y <code>and</code> pasa a <code>or</code>.`],
[R`What prints?${code(R`n = 9
if n % 2 == 0:
    if n % 3 == 0:
        print("six")
    else:
        print("two")
elif n % 3 == 0:
    print("three")
else:
    print("none")`)}`,[R`three`,R`two`,R`six`,R`none`],R`9 no es par, así que el bloque interno completo se salta. El <code>elif</code> de afuera sí se cumple.`],
[R`A tax is 15% on income up to $50,000 and 25% only on the part above $50,000. What is the tax on $60,000?`,[R`$10,000`,R`$15,000`,R`$9,000`,R`$12,500`],R`50,000 × 0.15 = 7,500 más 10,000 × 0.25 = 2,500. Aplicar 25% a todo el ingreso da 15,000.`],
[R`What is printed?${code(R`def f(x):
    print(x)
    return x > 0

if f(0) or f(3) and f(-3):
    print("yes")`)}`,[R`0, 3 and -3`,R`0, 3, -3 and yes`,R`0 only`,R`0, 3 and yes`],R`Se lee <code>f(0) or (f(3) and f(-3))</code>. <code>f(0)</code> es falso, así que sigue; <code>f(3)</code> es verdadero, así que el <code>and</code> necesita <code>f(-3)</code>, que es falso. No imprime yes.`],
[R`What prints?${code(R`t = 20
if t > 10:
    label = "warm"
if t > 30:
    label = "hot"
else:
    label = "cold"
print(label)`)}`,[R`cold`,R`warm`,R`hot`,R`warm, then cold`],R`El <code>else</code> pertenece al segundo <code>if</code>. Como 20 no supera 30, <code>label</code> se sobrescribe con "cold". Solo hay un <code>print</code>.`],
[R`What is <code>"" or "default"</code>?`,[R`"default"`,R`""`,R`True`,R`False`],R`<code>or</code> devuelve el primer operando verdadero. El texto vacío es falso, así que devuelve el segundo, tal cual.`],
[R`The user types <code>10</code>. What prints?${code(R`x = input()
if x > "9":
    print("big")
else:
    print("small")`)}`,[R`small`,R`big`,R`TypeError`,R`ValueError`],R`<code>x</code> es el texto <code>"10"</code>, y entre textos se compara carácter por carácter: <code>"1"</code> va antes que <code>"9"</code>. Para comparar como números hay que convertir con <code>int</code>.`]
]
};
PLUS.c2={
d:R`<h3>Dos bucles, dos preguntas</h3>
<p>Un <code>for</code> responde "haz esto una vez por cada elemento": recorre un <code>range</code>, las letras de un texto o los elementos de una lista, y termina solo cuando se acaban. Un <code>while</code> responde "sigue mientras esto sea verdad": lo usas cuando no sabes de antemano cuántas vueltas hacen falta, como al dividir un número hasta llegar a 1 o al pedir datos hasta que el usuario escriba <code>done</code>.</p>
<h3>range, con exactitud</h3>
<p><code>range(a, b, paso)</code> empieza en <code>a</code>, avanza de <code>paso</code> en <code>paso</code> y se detiene <b>antes</b> de llegar a <code>b</code>. Con un solo argumento, <code>range(n)</code> va de 0 a <code>n - 1</code>: son exactamente <code>n</code> valores, y por eso es la forma estándar de repetir algo <code>n</code> veces.</p>
<table><thead><tr><th>Expresión</th><th>Valores</th><th>Cuántos</th></tr></thead><tbody>
<tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td><td>5</td></tr>
<tr><td><code>range(2, 6)</code></td><td>2, 3, 4, 5</td><td>6 − 2 = 4</td></tr>
<tr><td><code>range(2, 20, 3)</code></td><td>2, 5, 8, 11, 14, 17</td><td>6</td></tr>
<tr><td><code>range(10, 0, -3)</code></td><td>10, 7, 4, 1</td><td>4</td></tr>
<tr><td><code>range(5, 1)</code></td><td>ninguno</td><td>0</td></tr></tbody></table>
<p>Para contar sin listar: divide la distancia entre el paso y redondea hacia arriba. En <code>range(2, 20, 3)</code> la distancia es 18 y 18 / 3 da 6. Si el paso es positivo y <code>a</code> ya pasó a <code>b</code>, el bucle no corre ni una vez y no hay error.</p>
<h3>Trazar a mano</h3>
<p>Trazar es ejecutar el código en papel. Haz una columna por variable y una fila por vuelta, y escribe el valor que queda <b>al final</b> de cada vuelta.</p>
${code(R`total = 0
for i in range(1, 6):
    if i % 2 == 0:
        continue
    total += i * i
print(total)`)}
<table><thead><tr><th>i</th><th>¿par?</th><th>total</th></tr></thead><tbody>
<tr><td>1</td><td>no</td><td>1</td></tr><tr><td>2</td><td>sí, salta</td><td>1</td></tr><tr><td>3</td><td>no</td><td>10</td></tr><tr><td>4</td><td>sí, salta</td><td>10</td></tr><tr><td>5</td><td>no</td><td>35</td></tr></tbody></table>
<p>Imprime 35. La tabla te obliga a ir despacio justo donde la cabeza se salta pasos: en la primera vuelta, en la última y cada vez que un <code>if</code> cambia el camino.</p>
<h3>Cuatro patrones que cubren casi todo</h3>
<ul><li><b>Acumulador</b> (accumulator). Una variable que nace antes del bucle y crece adentro. Para sumar empieza en 0, para multiplicar en 1, para armar texto en <code>""</code>.</li>
<li><b>Contador.</b> Un acumulador que suma 1 cuando se cumple una condición.</li>
<li><b>Máximo o mínimo.</b> Empieza con el primer elemento y reemplázalo cada vez que encuentres uno mejor. Empezar en 0 falla si todos los datos son negativos.</li>
<li><b>Búsqueda.</b> Recorre y sal con <code>break</code> apenas encuentres lo que buscas. Para saber después si lo encontraste, guarda una bandera (flag) que empieza en <code>False</code> y solo cambia a <code>True</code> una vez.</li></ul>
<h3>Las tres piezas de un while</h3>
<p>Todo <code>while</code> correcto tiene un <b>inicio</b> antes del bucle, una <b>condición</b> que se revisa al comienzo de cada vuelta y un <b>avance</b> adentro que acerca la condición a ser falsa. Si falta el avance, el bucle no termina nunca.</p>
${code(R`saldo = 1000
periodos = 0
while saldo < 2000:
    saldo *= 1.05
    periodos += 1
print(periodos)   # 15`)}
<p>Este es el tiempo que tarda en duplicarse un monto al 5% por periodo. Fíjate en dos cosas. La condición solo se revisa arriba, así que la vuelta que cruza la meta se ejecuta completa. Y al salir sabes con certeza que la condición es falsa: <code>saldo</code> vale 2000 o más. Ese dato es lo que justifica el resultado.</p>
<h3>Bucles anidados</h3>
<p>Por cada vuelta del bucle de afuera, el de adentro corre completo. Si los dos son independientes, con <code>n</code> y <code>m</code> vueltas, el cuerpo corre \(n \cdot m\) veces. Si el de adentro depende del de afuera, suma fila por fila: con <code>for j in range(i)</code> las vueltas son \(0+1+\dots+(n-1)=\frac{n(n-1)}{2}\).</p>
<p><code>break</code> y <code>continue</code> afectan solo al bucle más cercano que los contiene. Un <code>break</code> en el bucle de adentro termina esa pasada interna y el de afuera sigue con su próxima vuelta.</p>
<h3>Cómo aparece en el examen</h3>
<p>Las preguntas típicas son "what is printed?", "how many times does the loop body execute?" y "write a loop that...". En las dos primeras, la tabla es el método. Revisa siempre tres momentos: qué pasa si el bucle no corre ninguna vez, qué valores tiene en la primera vuelta y con qué valor <b>sale</b> la variable (en un <code>while i &lt; 10</code> con pasos de 3, sale en 12 y no en 10). Cuando te pidan escribir un bucle, decide primero el patrón y recién después la sintaxis.</p>`,
ex:[
[R`Leer un range`,R`(a) Write the values produced by <code>range(10, 0, -3)</code>.<br>(b) How many times does the body of <code>for k in range(5, 50, 5):</code> run?<br>(c) What does <code>list(range(3, 3))</code> give?`,
R`<p><b>(a)</b> Empieza en 10 y baja de 3 en 3 sin llegar a 0: <b>10, 7, 4, 1</b>. El siguiente sería −2, que ya pasó el límite.</p>
<p><b>(b)</b> Los valores son 5, 10, ..., 45. La distancia es 45 y 45 / 5 da <b>9</b>. El 50 no entra.</p>
<p><b>(c)</b> <code>[]</code>. El inicio ya es igual al límite, así que no hay ningún valor y el bucle no correría.</p>`],
[R`Traza de un while`,R`How many times does the loop body run, and what is the sequence of values of <code>n</code>?${code(R`n = 6
steps = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    steps += 1
print(steps)`)}`,
R`<table><thead><tr><th>vuelta</th><th>n al entrar</th><th>¿par?</th><th>n al salir</th></tr></thead><tbody>
<tr><td>1</td><td>6</td><td>sí</td><td>3</td></tr><tr><td>2</td><td>3</td><td>no</td><td>10</td></tr><tr><td>3</td><td>10</td><td>sí</td><td>5</td></tr><tr><td>4</td><td>5</td><td>no</td><td>16</td></tr>
<tr><td>5</td><td>16</td><td>sí</td><td>8</td></tr><tr><td>6</td><td>8</td><td>sí</td><td>4</td></tr><tr><td>7</td><td>4</td><td>sí</td><td>2</td></tr><tr><td>8</td><td>2</td><td>sí</td><td>1</td></tr></tbody></table>
<p>Imprime <b>8</b>. Es un caso típico de <code>while</code>: no hay forma sencilla de saber cuántas vueltas habrá sin ejecutarlo.</p>`],
[R`Dibujar con bucles anidados`,R`Write nested loops that print this multiplication grid, one row per line:<pre>1 2 3
2 4 6
3 6 9</pre>`,
R`<p>El bucle de afuera elige la fila y el de adentro arma esa fila. El salto de línea ocurre una vez por fila, o sea, en el bucle de afuera y después del de adentro.</p>
${code(R`for i in range(1, 4):
    line = ""
    for j in range(1, 4):
        line += str(i * j) + " "
    print(line)`)}
<p><code>line</code> es un acumulador de texto que se reinicia en cada fila. Aquí sí va dentro del bucle de afuera, porque cada fila empieza vacía. El cuerpo interno corre 3 × 3 = 9 veces.</p>`],
[R`Meses para pagar una deuda`,R`A debt of $500 grows 10% each month. At the end of each month you pay $200, or whatever is left if it is less. What does this print?${code(R`debt = 500
months = 0
while debt > 0:
    debt = debt * 1.10
    debt = debt - min(200, debt)
    months += 1
print(months)`)}`,
R`<table><thead><tr><th>mes</th><th>con interés</th><th>después de pagar</th></tr></thead><tbody>
<tr><td>1</td><td>550.00</td><td>350.00</td></tr><tr><td>2</td><td>385.00</td><td>185.00</td></tr><tr><td>3</td><td>203.50</td><td>3.50</td></tr><tr><td>4</td><td>3.85</td><td>0</td></tr></tbody></table>
<p>Imprime <b>4</b>. En total pagas 200 + 200 + 200 + 3.85 = 603.85: los 103.85 de más son el interés.</p>
<p>El <code>min(200, debt)</code> es lo que garantiza que el bucle termine en cero exacto. Sin él, la deuda quedaría negativa en el último mes.</p>`],
[R`break y continue en bucles anidados`,R`What does this print?${code(R`count = 0
for i in range(1, 5):
    for j in range(1, 5):
        if j > i:
            break
        if (i + j) % 2 == 0:
            continue
        count += 1
print(count)`)}`,
R`<p>El <code>break</code> corta la pasada interna cuando <code>j</code> supera a <code>i</code>, así que para cada <code>i</code> solo se examinan los <code>j</code> de 1 a <code>i</code>. El <code>continue</code> descarta los pares con suma par. Cuenta, entonces, los pares con \(j \le i\) y suma impar:</p>
<ul><li><code>i = 1</code>: j = 1, suma 2. Ninguno.</li>
<li><code>i = 2</code>: j = 1 (suma 3, cuenta), j = 2 (suma 4). Uno.</li>
<li><code>i = 3</code>: j = 2 (suma 5). Uno.</li>
<li><code>i = 4</code>: j = 1 (suma 5) y j = 3 (suma 7). Dos.</li></ul>
<p>Imprime <b>4</b>. Ninguno de los dos saltos afecta al bucle de afuera, que siempre da sus cuatro vueltas.</p>`]
],
mist:[
[R`Quedarse una vuelta corto con <code>range</code>`,R`Para sumar del 1 al <code>n</code>, <code>range(1, n)</code> se detiene en <code>n - 1</code>. Hay que escribir <code>range(1, n + 1)</code>. Compruébalo siempre con un caso pequeño: con <code>n = 3</code> la suma debe dar 6.`],
[R`Poner el avance del <code>while</code> después de un <code>continue</code>`,R`Si escribes <code>if i == 2: continue</code> antes de <code>i += 1</code>, al llegar a 2 el bucle salta al inicio sin avanzar y se queda ahí para siempre. El avance tiene que ejecutarse en todos los caminos: ponlo antes del <code>continue</code> o usa un <code>for</code>.`],
[R`Crear el acumulador dentro del bucle`,R`Con <code>r = 0</code> dentro del <code>for</code>, cada vuelta borra lo acumulado y al final solo queda el aporte de la última. El acumulador nace una vez, antes del bucle.`],
[R`Reescribir la bandera en cada vuelta`,R`En <code>for d in range(2, n):</code> con <code>if n % d == 0: primo = False</code> y <code>else: primo = True</code>, el resultado depende solo del último <code>d</code>, y dice que 9 es primo. La bandera empieza en <code>True</code> antes del bucle y adentro solo puede cambiar a <code>False</code>.`],
[R`Creer que <code>break</code> sale de todos los bucles`,R`Sale únicamente del bucle más interno que lo contiene. El de afuera continúa con su siguiente vuelta. Si necesitas cortar todo, pon los bucles dentro de una función y usa <code>return</code>.`]
],
fr:[
[R`Euclid's algorithm finds the greatest common divisor of two positive integers: while <code>b</code> is not zero, replace <code>(a, b)</code> by <code>(b, a % b)</code>; the answer is <code>a</code>.<br>(a) Write <code>gcd(a, b)</code> using a <code>while</code> loop.<br>(b) Trace <code>gcd(48, 18)</code>, showing <code>a</code> and <code>b</code> after each iteration.<br>(c) How many iterations does <code>gcd(18, 48)</code> take, and why is it one more?<br>(d) Explain why the loop must terminate.`,10,
R`<p><b>(a)</b></p>
${code(R`def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a`)}
<p><b>(b)</b></p>
<table><thead><tr><th>vuelta</th><th>a</th><th>b</th></tr></thead><tbody>
<tr><td>inicio</td><td>48</td><td>18</td></tr><tr><td>1</td><td>18</td><td>12</td></tr><tr><td>2</td><td>12</td><td>6</td></tr><tr><td>3</td><td>6</td><td>0</td></tr></tbody></table>
<p>Devuelve 6.</p>
<p><b>(c)</b> Cuatro. En la primera vuelta <code>18 % 48</code> es 18, así que el par pasa a (48, 18): esa vuelta solo intercambia los números, y luego siguen las tres de antes.</p>
<p><b>(d)</b> <code>a % b</code> siempre es menor que <code>b</code> y nunca negativo. Entonces <code>b</code> baja en cada vuelta y no puede bajar de 0: en algún momento llega a 0 y la condición se vuelve falsa.</p>
<p><b>Puntos.</b> Condición del <code>while</code>: 1. Asignación simultánea (o una variable temporal): 2. <code>return a</code> fuera del bucle: 1. Traza: 3. Parte (c): 1. Argumento de terminación: 2.</p>`],
[R`Trace the code. Show the values of <code>n</code> and <code>s</code> at the end of each iteration, and give the output.${code(R`s = 0
n = 5
while n > 0:
    if n % 2 == 1:
        s += n
    else:
        s -= 1
    n -= 1
print(s, n)`)}`,10,
R`<table><thead><tr><th>vuelta</th><th>n al entrar</th><th>rama</th><th>s</th><th>n al salir</th></tr></thead><tbody>
<tr><td>1</td><td>5</td><td>impar, suma 5</td><td>5</td><td>4</td></tr>
<tr><td>2</td><td>4</td><td>par, resta 1</td><td>4</td><td>3</td></tr>
<tr><td>3</td><td>3</td><td>impar, suma 3</td><td>7</td><td>2</td></tr>
<tr><td>4</td><td>2</td><td>par, resta 1</td><td>6</td><td>1</td></tr>
<tr><td>5</td><td>1</td><td>impar, suma 1</td><td>7</td><td>0</td></tr></tbody></table>
<p>Con <code>n</code> en 0 la condición es falsa y el bucle termina. Imprime <b>7 0</b>.</p>
<p><b>Puntos.</b> Un punto por cada fila correcta: 5. Usar el valor de <code>n</code> antes de restarle para elegir la rama: 2. Detenerse después de cinco vueltas: 1. Salida con los dos valores: 2.</p>`],
[R`Write a program that keeps asking the user for numbers until they type <code>done</code>. Then it prints how many numbers were entered, their average and the largest one. If no numbers were entered it prints <code>No numbers</code>. You may assume every entry other than <code>done</code> is a valid number. Give the output for the entries 4, 9.5, 2, done.`,10,
R`${code(R`count = 0
total = 0
largest = None
entry = input("Number: ")
while entry != "done":
    x = float(entry)
    count += 1
    total += x
    if largest is None or x > largest:
        largest = x
    entry = input("Number: ")
if count == 0:
    print("No numbers")
else:
    print(count, total / count, largest)`)}
<p>Para 4, 9.5, 2: imprime <code>3 5.166666666666667 9.5</code>.</p>
<p>El esquema se llama bucle con centinela (sentinel): se lee una vez antes del bucle y otra vez al final de cada vuelta, de modo que la condición siempre revisa una entrada fresca. Se compara el texto con <code>"done"</code> antes de convertirlo, porque <code>float("done")</code> fallaría.</p>
<p><b>Puntos.</b> Lectura antes del bucle y al final de cada vuelta: 3. Condición contra el centinela antes de convertir: 2. Contador y suma inicializados fuera: 2. Máximo que funciona con negativos: 1. Caso sin números, que evita dividir entre cero: 2.</p>`],
[R`Consider:${code(R`n = 6
count = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        if (i + j) % 3 == 0:
            count += 1
print(count)`)}(a) How many times is the <code>if</code> condition evaluated?<br>(b) What is printed?<br>(c) Give a formula in terms of <code>n</code> for the answer to (a).<br>(d) If the inner loop started at <code>i</code> instead of <code>i + 1</code>, what would the answers to (a) and (b) become?`,10,
R`<p><b>(a)</b> Para cada <code>i</code>, <code>j</code> recorre los valores mayores que <code>i</code>: 5, 4, 3, 2, 1 y 0 vueltas. Total: <b>15</b>.</p>
<p><b>(b)</b> Los pares con suma múltiplo de 3 son (1, 2), (1, 5), (2, 4), (3, 6) y (4, 5). Imprime <b>5</b>.</p>
<p><b>(c)</b> \((n-1)+(n-2)+\dots+1+0=\frac{n(n-1)}{2}\). Es la cantidad de formas de elegir dos números distintos entre \(n\).</p>
<p><b>(d)</b> Se agregan los seis pares con <code>j == i</code>, así que la condición se evalúa <b>21</b> veces. De esos, la suma \(2i\) es múltiplo de 3 cuando <code>i</code> es 3 o 6: el resultado sube a <b>7</b>.</p>
<p><b>Puntos.</b> (a) 2. (b) 3: uno por el método y dos por el valor. (c) 2. (d) 3: evaluaciones 1, nuevos pares identificados 1, resultado 1.</p>`]
],
cards:[
[R`¿Qué valores recorre <code>range(a, b, paso)</code>?`,R`Empieza en <code>a</code>, avanza de <code>paso</code> en <code>paso</code> y se detiene antes de <code>b</code>. <code>b</code> nunca se incluye.`],
[R`¿Cuántos valores tiene <code>range(2, 20, 3)</code>?`,R`6: distancia 18 entre paso 3 (si no es exacto, se redondea hacia arriba). Son 2, 5, 8, 11, 14, 17.`],
[R`¿<code>for</code> o <code>while</code>?`,R`<code>for</code> cuando recorres una secuencia o sabes cuántas vueltas son. <code>while</code> cuando repites hasta que algo cambie.`],
[R`Las tres piezas de un <code>while</code>`,R`Inicio antes del bucle, condición que se revisa al comenzar cada vuelta y avance adentro que la acerca a ser falsa.`],
[R`¿Dónde nace un acumulador y con qué valor?`,R`Antes del bucle. 0 para sumas, 1 para productos, <code>""</code> para texto, <code>[]</code> para listas.`],
[R`<code>break</code> dentro de un bucle anidado`,R`Termina solo el bucle más interno que lo contiene. El de afuera sigue con su siguiente vuelta.`],
[R`Vueltas del cuerpo con <code>for i in range(n)</code> y adentro <code>for j in range(i)</code>`,R`\(0+1+\dots+(n-1)=\frac{n(n-1)}{2}\). Con los dos bucles independientes serían \(n^2\).`],
[R`¿Qué sabes con certeza cuando un <code>while</code> termina sin <code>break</code>?`,R`Que su condición es falsa. Tras <code>while saldo &lt; 2000</code>, el saldo es 2000 o más.`],
[R`¿Cómo se busca el máximo de una lista con un bucle?`,R`Empieza con el primer elemento y reemplázalo cada vez que aparezca uno mayor. Empezar en 0 falla con datos negativos.`]
],
q:[
[R`What is <code>list(range(2, 11, 4))</code>?`,[R`[2, 6, 10]`,R`[2, 6]`,R`[2, 6, 10, 14]`,R`[4, 8]`],R`Empieza en 2 y suma 4 mientras no llegue a 11. El 10 entra porque es menor que 11.`],
[R`How many values does <code>range(10, 0, -2)</code> produce?`,[R`5`,R`6`,R`4`,R`10`],R`10, 8, 6, 4, 2. El 0 es el límite y no se incluye.`],
[R`What prints?${code(R`i = 1
while i < 20:
    i *= 2
print(i)`)}`,[R`32`,R`16`,R`20`,R`64`],R`i vale 2, 4, 8, 16. Con 16 la condición todavía es verdadera, así que duplica una vez más y sale con el primer valor que ya no cumple.`],
[R`What prints?${code(R`s = ""
for ch in "abc":
    s = ch + s
print(s)`)}`,[R`cba`,R`abc`,R`c`,R`cbaabc`],R`Cada letra nueva se pega <b>delante</b> de lo acumulado: "a", "ba", "cba".`],
[R`What prints?${code(R`t = 0
for i in range(1, 5):
    t += i
    if t > 5:
        break
print(i, t)`)}`,[R`3 6`,R`4 10`,R`2 3`,R`3 5`],R`t vale 1, 3 y 6. En la tercera vuelta supera 5 y sale; <code>i</code> conserva el valor 3.`],
[R`What prints?${code(R`k = 0
for i in range(10):
    if i % 3 == 0:
        continue
    if i > 7:
        break
    k += 1
print(k)`)}`,[R`5`,R`6`,R`7`,R`4`],R`Cuenta 1, 2, 4, 5 y 7. El 0 también es múltiplo de 3 y se salta; con 8 el bucle termina.`],
[R`How many times does the innermost line run?${code(R`for i in range(5):
    for j in range(i, 5):
        total += 1`)}`,[R`15`,R`10`,R`25`,R`20`],R`Para i de 0 a 4 hay 5, 4, 3, 2 y 1 vueltas. La diagonal <code>j == i</code> está incluida, por eso no son 10.`],
[R`What prints?${code(R`x = 10
while x > 0:
    x -= 3
print(x)`)}`,[R`-2`,R`1`,R`0`,R`-3`],R`10, 7, 4, 1 y luego −2. Con 1 la condición aún se cumple, así que resta una vez más.`],
[R`What does this loop print?${code(R`i = 5
while i > 0:
    i -= 2
    if i == 1:
        continue
    print(i)`)}`,[R`3 and -1`,R`3 only`,R`3 and 1`,R`3, 1 and -1`],R`i pasa a 3 (imprime), a 1 (salta el print, pero la condición sigue siendo verdadera) y a −1 (imprime). La condición se revisa solo al comenzar la vuelta.`],
[R`How many lines are printed?${code(R`for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)`)}`,[R`3`,R`1`,R`6`,R`9`],R`En cada pasada interna se imprime solo <code>j = 0</code> y luego el <code>break</code> la corta. El bucle de afuera completa sus tres vueltas.`],
[R`What prints?${code(R`for i in range(3):
    r = 0
    r += i
print(r)`)}`,[R`2`,R`3`,R`0`,R`1`],R`<code>r</code> se reinicia en cada vuelta, así que solo sobrevive lo de la última: 0 + 2. Con el <code>r = 0</code> antes del bucle daría 3.`]
]
};
PLUS.c3={
d:R`<h3>Definir y llamar</h3>
<p><code>def</code> crea la función y le pone nombre, pero no ejecuta su cuerpo. El cuerpo corre cada vez que la <b>llamas</b> con paréntesis. Los nombres que aparecen en el <code>def</code> son <b>parámetros</b> (parameters); los valores que pasas al llamar son <b>argumentos</b> (arguments). Al llamar, cada parámetro pasa a apuntar a su argumento, como si hubiera una asignación invisible al principio.</p>
<p>Una llamada es una expresión: cuando termina, es como si en ese lugar del código quedara escrito el valor devuelto. Por eso puedes usarla dentro de una cuenta, <code>area(4, 5) + 1</code>, o como argumento de otra función.</p>
<h3>return contra print</h3>
<p><code>return</code> hace dos cosas: <b>termina</b> la función en ese instante y <b>entrega</b> un valor a quien llamó. Lo que esté después en el cuerpo no se ejecuta. <code>print</code> solo escribe en pantalla; no entrega nada al programa. Una función que llega al final sin <code>return</code> devuelve <code>None</code>.</p>
<p>La regla práctica: las funciones que calculan algo devuelven el resultado, y quien las llama decide si lo imprime, lo guarda o lo sigue usando. Una función que imprime su resultado no se puede probar con <code>assert</code> ni combinar con otras.</p>
<h3>Cada llamada tiene su propio marco</h3>
<p>Al llamar una función, Python crea un <b>marco</b> (frame): una tabla nueva de nombres para sus parámetros y variables. Cuando la función hace <code>return</code>, el marco desaparece con todo lo que tenía.</p>
${code(R`def doble(x):
    x = x * 2
    return x

x = 3
y = doble(x)
print(x, y)   # 3 6`)}
<svg viewBox="0 0 340 150" role="img" aria-label="Dos marcos: el global tiene x igual a 3 e y igual a 6; el marco de la llamada doble(3) tiene su propia x igual a 6 y desaparece al devolver">
<text x="80" y="20" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">marco global</text>
<rect x="10" y="30" width="140" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="80" y="62" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">x = 3</text>
<text x="80" y="96" font-size="16" text-anchor="middle" fill="#a2e8a6" stroke="none">y = 6</text>
<text x="260" y="20" font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none">marco de doble(3)</text>
<rect x="190" y="30" width="140" height="84" rx="8" fill="none" stroke="#6db5ff" stroke-width="2" stroke-dasharray="6 5"/>
<text x="260" y="62" font-size="16" text-anchor="middle" fill="currentColor" stroke="none">x = 6</text>
<path d="M190 91 H158" fill="none" stroke="#a2e8a6" stroke-width="2"/><path d="M166 85 L156 91 L166 97" fill="none" stroke="#a2e8a6" stroke-width="2"/>
<text x="260" y="96" font-size="14" text-anchor="middle" fill="#a2e8a6" stroke="none">return 6</text>
<text x="170" y="140" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">dos x distintas: cada marco tiene la suya</text>
</svg>
<p>La <code>x</code> de adentro y la de afuera comparten nombre y nada más. La única vía por la que el 6 llega al programa principal es el <code>return</code>, y solo porque alguien guardó el resultado en <code>y</code>.</p>
<h3>Alcance (scope): dónde busca Python un nombre</h3>
<p>Para <b>leer</b> un nombre, Python busca primero en el marco de la función y, si no está, en el global. Por eso una función puede leer una variable global. Para <b>asignar</b> es distinto: cualquier nombre al que le asignes dentro de una función se considera local en toda la función. De ahí sale un error clásico: con <code>count = 0</code> afuera y <code>count += 1</code> adentro, Python trata <code>count</code> como local, intenta leerla antes de que tenga valor y lanza <code>UnboundLocalError</code>.</p>
<p>La forma limpia de trabajar: lo que la función necesita entra por parámetros y lo que produce sale por <code>return</code>. Así cada función se entiende y se prueba sin mirar el resto del programa.</p>
<h3>Listas como argumento</h3>
<p>El parámetro y el argumento son dos nombres para el <b>mismo</b> objeto. Con números y textos eso nunca se nota, porque no se pueden modificar. Con una lista sí:</p>
<ul><li><b>Mutar</b> (mutate), como en <code>L.append(1)</code> o <code>L[0] = 9</code>, cambia la lista compartida, y quien llamó ve el cambio.</li>
<li><b>Reasignar</b> (rebind), como en <code>L = []</code>, solo mueve el nombre local a otra lista. Afuera no cambia nada.</li></ul>
<h3>Argumentos por posición, por nombre y por defecto</h3>
<p>Los argumentos se emparejan por posición, de izquierda a derecha. También puedes nombrarlos, <code>area(h=4, b=3)</code>, y entonces el orden no importa. Un parámetro con valor por defecto, como <code>n=1</code>, se puede omitir al llamar. Dos reglas: en el <code>def</code>, los parámetros con valor por defecto van al final; en la llamada, los argumentos por posición van antes que los nombrados.</p>
<h3>Diseñar una buena función</h3>
<ol><li>Una tarea por función, con un nombre que la describa: <code>promedio</code>, <code>es_primo</code>.</li>
<li>Un docstring de una línea, entre comillas triples, que diga qué recibe y qué devuelve.</li>
<li>Pruebas con <code>assert</code>: un caso normal, uno en la frontera y uno raro (lista vacía, cero, texto vacío).</li>
<li>Si el resultado se conoce antes de terminar, devuélvelo ahí mismo. Pero dentro de un bucle, devuelve temprano solo cuando ya es definitivo.</li></ol>
<h3>Cómo aparece en el examen</h3>
<p>En "what does this print?", dibuja un marco por cada llamada, con sus propias variables, y táchalo cuando haga <code>return</code>. Separa siempre dos cosas: lo que la función <b>imprime</b> (sale en pantalla en el momento en que corre) y lo que <b>devuelve</b> (reemplaza a la llamada). En "write a function", lee si piden <i>returns</i> o <i>prints</i>: confundirlos cuesta puntos aunque la lógica esté bien.</p>`,
ex:[
[R`Imprimir o devolver`,R`What does this program print?${code(R`def a(x):
    print(x * 2)

def b(x):
    return x * 2

y = a(3)
z = b(3)
print(y, z)`)}`,
R`<ol><li><code>a(3)</code> imprime <b>6</b> mientras corre. No tiene <code>return</code>, así que devuelve <code>None</code> y eso es lo que queda en <code>y</code>.</li>
<li><code>b(3)</code> no imprime nada. Devuelve 6, que queda en <code>z</code>.</li>
<li>El último <code>print</code> muestra <b>None 6</b>.</li></ol>
<pre>6
None 6</pre>
<p>Las dos funciones "calculan lo mismo", pero solo el resultado de <code>b</code> se puede seguir usando.</p>`],
[R`Traza con llamadas encadenadas`,R`What does this program print?${code(R`def f(x):
    x = x + 1
    return g(x) * 2

def g(y):
    return y - 3

x = 10
print(f(x), x)`)}`,
R`<p>Dibuja los marcos.</p>
<ol><li>Global: <code>x</code> es 10. Se llama <code>f(10)</code>.</li>
<li>Marco de <code>f</code>: su <code>x</code> empieza en 10 y pasa a 11. Para calcular el <code>return</code> necesita <code>g(11)</code>.</li>
<li>Marco de <code>g</code>: <code>y</code> es 11. Devuelve 8 y su marco desaparece.</li>
<li>De vuelta en <code>f</code>: 8 × 2 es 16. Devuelve 16.</li>
<li>Global: <code>x</code> sigue en 10, porque <code>f</code> solo cambió su copia del nombre.</li></ol>
<p>Imprime <b>16 10</b>.</p>`],
[R`Mutar contra reasignar`,R`What does this program print?${code(R`def add_one(L):
    L.append(1)

def reset(L):
    L = []

a = [5]
add_one(a)
reset(a)
print(a)`)}`,
R`<p>En las dos llamadas, <code>L</code> empieza apuntando a la misma lista que <code>a</code>.</p>
<ul><li><code>add_one</code> <b>muta</b> esa lista con <code>append</code>. El cambio se ve desde afuera: <code>a</code> es <code>[5, 1]</code>.</li>
<li><code>reset</code> <b>reasigna</b> el nombre local <code>L</code> a una lista nueva y vacía. La lista original no se toca, y la nueva se pierde cuando la función termina.</li></ul>
<p>Imprime <b>[5, 1]</b>. Para vaciar de verdad la lista original habría que mutarla, con <code>L.clear()</code>.</p>`],
[R`Un contador que no cuenta`,R`This program crashes. Which line fails, with which error, and why? Rewrite it without using <code>global</code>.${code(R`count = 0

def inc():
    count += 1

inc()
print(count)`)}`,
R`<p>Falla la línea <code>count += 1</code>, con <code>UnboundLocalError</code>. Como la función le asigna a <code>count</code>, Python la considera una variable local. <code>count += 1</code> significa <code>count = count + 1</code>: primero hay que leer la <code>count</code> local, que todavía no tiene valor.</p>
<p>Arreglo: que el valor entre por parámetro y salga por <code>return</code>.</p>
${code(R`def inc(c):
    return c + 1

count = 0
count = inc(count)
print(count)   # 1`)}
<p>Ahora la función no depende de ninguna variable de afuera y se puede probar sola: <code>assert inc(4) == 5</code>.</p>`],
[R`Valores por defecto y argumentos con nombre`,R`Given this function, evaluate each call or say why it fails.${code(R`def fv(p, r, n=1):
    """Future value of p at rate r after n periods."""
    return round(p * (1 + r) ** n, 2)`)}(a) <code>fv(1000, 0.05)</code><br>(b) <code>fv(1000, 0.05, 2)</code><br>(c) <code>fv(1000, n=3, r=0.1)</code><br>(d) <code>fv(1000)</code><br>(e) <code>fv(p=1000, 0.05)</code>`,
R`<p><b>(a)</b> <code>n</code> toma su valor por defecto, 1: 1000 × 1.05 = <b>1050.0</b>.</p>
<p><b>(b)</b> 1000 × 1.05² = <b>1102.5</b>.</p>
<p><b>(c)</b> El primero va por posición a <code>p</code>; los otros dos van por nombre y su orden no importa. 1000 × 1.1³ = <b>1331.0</b>.</p>
<p><b>(d)</b> <code>TypeError</code>: <code>r</code> no tiene valor por defecto y no recibió argumento.</p>
<p><b>(e)</b> <code>SyntaxError</code>: un argumento por posición no puede ir después de uno con nombre. El programa ni siquiera empieza a correr.</p>
<p>Es la fórmula del interés compuesto, \(p(1+r)^n\). Como la función devuelve el número, puedes comparar opciones: <code>fv(1000, 0.05, 10) - fv(1000, 0.04, 10)</code>.</p>`]
],
mist:[
[R`Imprimir el resultado en vez de devolverlo`,R`Si <code>p(x)</code> hace <code>print(x + 1)</code>, entonces <code>r = p(2)</code> deja <code>None</code> en <code>r</code>, y <code>r + 1</code> falla con <code>TypeError</code>. Si la función calcula algo, termina con <code>return</code>. El <code>print</code> va en el programa principal.`],
[R`Devolver dentro del bucle en la primera vuelta`,R`Un <code>for</code> con <code>if v % 2 == 0: return True</code> y <code>else: return False</code> decide todo con el primer elemento: para <code>[4, 7]</code> responde que todos son pares. Dentro del bucle devuelve solo cuando la respuesta ya es definitiva (encontraste un impar); el otro <code>return</code> va después del bucle.`],
[R`Llamar a la función y no guardar lo que devuelve`,R`Con <code>x = 3</code>, la línea <code>f(x)</code> sola calcula el resultado y lo descarta; <code>x</code> sigue en 3. Para conservarlo hay que asignarlo: <code>x = f(x)</code>.`],
[R`Esperar que la función cambie las variables de quien llama`,R`<code>def swap(a, b): a, b = b, a</code> intercambia los nombres locales y nada más: afuera, <code>x</code> e <code>y</code> quedan igual. Una función solo afecta al exterior devolviendo un valor o mutando un objeto que recibió, como una lista.`],
[R`Olvidar los paréntesis al llamar`,R`<code>if es_valido:</code> no llama a la función: pregunta si el objeto función es verdadero, y siempre lo es. No hay error y la condición se cumple siempre. La llamada lleva paréntesis aunque no haya argumentos: <code>if es_valido():</code>.`]
],
fr:[
[R`Write a function <code>count_vowels(s)</code> that returns the number of vowels (a, e, i, o, u, upper or lower case) in the string <code>s</code>. Include a docstring and three <code>assert</code> tests, at least one of them an edge case. The function must not print anything.`,10,
R`${code(R`def count_vowels(s):
    """Return how many vowels (a, e, i, o, u) the string s has."""
    n = 0
    for ch in s.lower():
        if ch in "aeiou":
            n += 1
    return n

assert count_vowels("Simon Fraser") == 4
assert count_vowels("AEIOU") == 5
assert count_vowels("") == 0`)}
<p>El texto vacío es el caso de frontera: el bucle no corre ninguna vez y el contador, que nació en 0 antes del bucle, es la respuesta correcta.</p>
<p><b>Puntos.</b> Encabezado y docstring: 2. Contador inicializado fuera del bucle: 1. Recorrer los caracteres: 1. Tratar mayúsculas y minúsculas: 2. <code>return</code> después del bucle, sin <code>print</code>: 2. Tres pruebas con un caso de frontera: 2.</p>`],
[R`Write exactly what this program prints, in order.${code(R`def h(n):
    print("h", n)
    if n > 2:
        return n * 2
    print("small")
    return n

def k(a, b):
    print("k", a, b)
    r = h(a) + h(b)
    print("r", r)
    return r

v = k(1, 4)
print(v + h(v))`)}`,10,
R`<ol><li><code>k(1, 4)</code> imprime <code>k 1 4</code>.</li>
<li>Para la suma se evalúa primero <code>h(1)</code>: imprime <code>h 1</code>; 1 no es mayor que 2, así que imprime <code>small</code> y devuelve 1.</li>
<li>Luego <code>h(4)</code>: imprime <code>h 4</code> y devuelve 8 de inmediato; no llega a <code>small</code>.</li>
<li><code>r</code> es 9: imprime <code>r 9</code> y <code>k</code> devuelve 9, que queda en <code>v</code>.</li>
<li>En la última línea, <code>h(9)</code> imprime <code>h 9</code> y devuelve 18. Después se imprime 9 + 18.</li></ol>
<pre>k 1 4
h 1
small
h 4
r 9
h 9
27</pre>
<p><b>Puntos.</b> Una línea correcta y en orden vale 1, hasta 7. Notar que el <code>return</code> temprano evita <code>small</code> en <code>h(4)</code>: 1. Notar que <code>h 9</code> aparece antes que 27: 2.</p>`],
[R`This script repeats the same calculation three times:${code(R`print((55 - 50) / 50 * 100)
print((60 - 80) / 80 * 100)
print((126 - 120) / 120 * 100)`)}(a) Write a function <code>pct_change(old, new)</code> that returns the percentage change, and rewrite the script using it.<br>(b) Give the three values printed.<br>(c) Explain why the function should return the value instead of printing it.<br>(d) What happens with <code>pct_change(0, 10)</code>, and what would you do about it?`,10,
R`<p><b>(a)</b></p>
${code(R`def pct_change(old, new):
    """Percentage change from old to new."""
    return (new - old) / old * 100

print(pct_change(50, 55))
print(pct_change(80, 60))
print(pct_change(120, 126))`)}
<p><b>(b)</b> <code>10.0</code>, <code>-25.0</code> y <code>5.0</code>.</p>
<p><b>(c)</b> Devolviendo el número, quien llama puede hacer más cosas con él: compararlo, sumarlo, guardarlo en una lista o probarlo con <code>assert pct_change(50, 55) == 10</code>. Si la función imprimiera, el valor se perdería en la pantalla.</p>
<p><b>(d)</b> Divide entre cero y lanza <code>ZeroDivisionError</code>. Un cambio porcentual desde 0 no existe, así que hay que decidirlo de forma explícita: revisar <code>old == 0</code> al inicio y devolver <code>None</code>, y decirlo en el docstring.</p>
<p><b>Puntos.</b> Función con parámetros y <code>return</code>: 3. Tres llamadas: 1. Valores: 2. Razón para devolver: 2. Error identificado y decisión razonable: 2.</p>`],
[R`${code(R`def add(item, box=[]):
    box.append(item)
    return box

a = add("x")
b = add("y")
c = add("z", [])
print(a, b, c)`)}(a) What does this print?<br>(b) Explain the result.<br>(c) Rewrite <code>add</code> so that each call without a second argument starts with an empty list.<br>(d) What does the program print with your version?`,10,
R`<p><b>(a)</b> <code>['x', 'y'] ['x', 'y'] ['z']</code></p>
<p><b>(b)</b> La lista por defecto se crea una sola vez, cuando se ejecuta el <code>def</code>. Las dos primeras llamadas la reciben y la mutan, y ambas devuelven esa misma lista: <code>a</code> y <code>b</code> son dos nombres para un único objeto. La tercera llamada pasa su propia lista y no toca la compartida.</p>
<p><b>(c)</b></p>
${code(R`def add(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box`)}
<p><code>None</code> no se puede mutar, y la lista vacía ahora se crea dentro del cuerpo, es decir, en cada llamada.</p>
<p><b>(d)</b> <code>['x'] ['y'] ['z']</code></p>
<p><b>Puntos.</b> Salida de (a): 3. Explicar que el valor por defecto se crea una vez y que <code>a</code> y <code>b</code> son la misma lista: 3. Versión con <code>None</code>: 3. Nueva salida: 1.</p>`]
],
cards:[
[R`Parámetro y argumento`,R`Parámetro: el nombre en el <code>def</code>. Argumento: el valor que pasas en la llamada.`],
[R`¿Qué dos cosas hace <code>return</code>?`,R`Termina la función en ese punto y entrega el valor a quien llamó. El código que sigue dentro del cuerpo no corre.`],
[R`¿Qué es un marco (frame)?`,R`La tabla de variables de una llamada. Se crea al llamar y desaparece al devolver; cada llamada tiene el suyo.`],
[R`¿Dónde busca Python un nombre al leerlo dentro de una función?`,R`Primero en las variables locales de la función y, si no está, en las globales.`],
[R`¿Por qué <code>count += 1</code> dentro de una función falla si <code>count</code> es global?`,R`Asignar la vuelve local en toda la función, y se intenta leer antes de darle valor: <code>UnboundLocalError</code>. Pásala como parámetro y devuelve el nuevo valor.`],
[R`Mutar y reasignar un parámetro que es lista`,R`Mutar (<code>L.append(x)</code>, <code>L[0] = x</code>) se ve desde afuera. Reasignar (<code>L = [...]</code>) solo cambia el nombre local.`],
[R`Reglas de orden de parámetros y argumentos`,R`En el <code>def</code>, los que tienen valor por defecto van al final. En la llamada, los de posición van antes que los nombrados.`],
[R`¿Cómo devuelve una función dos valores?`,R`<code>return lo, hi</code> entrega una tupla. Quien llama la desarma: <code>lo, hi = f(L)</code>.`],
[R`¿Qué tres casos pruebas con <code>assert</code>?`,R`Uno normal, uno en la frontera y uno raro: vacío, cero o negativo.`]
],
q:[
[R`What prints?${code(R`def f():
    print("A")
    return "B"
    print("C")

print(f())`)}`,[R`A then B`,R`A, B, then C`,R`B only`,R`A then C`],R`La función imprime A y devuelve "B", que el <code>print</code> de afuera muestra. La línea después del <code>return</code> nunca corre.`],
[R`In <code>def area(b, h):</code> followed by the call <code>area(3, 4)</code>, the values 3 and 4 are`,[R`arguments`,R`parameters`,R`return values`,R`local variables`],R`<code>b</code> y <code>h</code> son los parámetros; 3 y 4 son los argumentos que reciben.`],
[R`Given <code>def f(a, b=2, c=3): return a + b * c</code>, what is <code>f(5, c=2)</code>?`,[R`9`,R`14`,R`11`,R`TypeError`],R`<code>b</code> conserva su valor por defecto: 5 + 2 × 2. La multiplicación va antes que la suma.`],
[R`What prints?${code(R`def p(x):
    print(x + 1)

r = p(2)
print(r)`)}`,[R`3 then None`,R`3 then 3`,R`3 only`,R`None only`],R`<code>p</code> imprime 3 al correr y, como no tiene <code>return</code>, devuelve <code>None</code>.`],
[R`What prints?${code(R`def mm(L):
    return min(L), max(L)

lo, hi = mm([4, 9, 2])
print(hi - lo)`)}`,[R`7`,R`5`,R`(2, 9)`,R`TypeError`],R`La función devuelve la tupla (2, 9), y la asignación la desarma: <code>lo</code> es 2 y <code>hi</code> es 9.`],
[R`What prints?${code(R`def g(L):
    L = L + [9]
    return L

A = [1]
B = g(A)
print(A, B)`)}`,[R`[1] [1, 9]`,R`[1, 9] [1, 9]`,R`[1] [1]`,R`[1, 9] [1]`],R`<code>L + [9]</code> crea una lista nueva y <code>L</code> pasa a apuntar a ella. La lista original no se muta.`],
[R`Given these functions, what is <code>e(4)</code>?${code(R`def d(x):
    return x - 1

def e(x):
    return d(x) * d(x + 1)`)}`,[R`12`,R`9`,R`20`,R`19`],R`<code>d(4)</code> es 3 y <code>d(5)</code> es 4. Cada llamada se reemplaza por su valor: 3 × 4.`],
[R`What prints?${code(R`def all_even(L):
    for v in L:
        if v % 2 == 0:
            return True
        else:
            return False

print(all_even([2, 3, 5]))`)}`,[R`True`,R`False`,R`None`,R`[True, False, False]`],R`El <code>return</code> termina la función en la primera vuelta, con el 2. Los demás elementos nunca se revisan.`],
[R`What happens when this runs?${code(R`total = 10

def spend(x):
    total = total - x

spend(3)
print(total)`)}`,[R`UnboundLocalError`,R`It prints 7`,R`It prints 10`,R`It prints None`],R`La asignación vuelve local a <code>total</code> dentro de <code>spend</code>, y al calcular el lado derecho esa variable local todavía no tiene valor.`],
[R`What prints?${code(R`def ff(L):
    L[0] = 99
    L = [0]
    L.append(1)

A = [1, 2]
ff(A)
print(A)`)}`,[R`[99, 2]`,R`[0, 1]`,R`[1, 2]`,R`[99, 2, 1]`],R`La primera línea muta la lista compartida. Después <code>L</code> se reasigna a una lista nueva y el <code>append</code> va a esa, que se pierde.`],
[R`What prints?${code(R`def f(s):
    s.upper()
    return s

print(f("ab"))`)}`,[R`ab`,R`AB`,R`None`,R`AttributeError`],R`<code>upper()</code> devuelve un texto nuevo y aquí nadie lo guarda. Los textos no se modifican, así que <code>s</code> sigue igual.`],
[R`What is printed, in order?${code(R`def h(n):
    print("h", n)
    return n * 2

print(h(1) + h(h(2)))`)}`,[R`h 1, h 2, h 4, 10`,R`h 1, h 2, h 2, 6`,R`10, h 1, h 2, h 4`,R`h 2, h 4, h 1, 10`],R`La suma se evalúa de izquierda a derecha, y para llamar a la <code>h</code> de afuera primero hay que terminar la de adentro. Devuelven 2, 4 y 8; el <code>print</code> exterior sale al final.`]
]
};
PLUS.c4={
d:R`<h3>Índices y cortes</h3>
<p>Textos y listas son secuencias: cada elemento tiene una posición que empieza en 0. Los índices negativos cuentan desde el final, y <code>s[-1]</code> es el último elemento sin que tengas que saber el largo.</p>
<svg viewBox="0 0 340 150" role="img" aria-label="La palabra PYTHON con índices 0 a 5 arriba y menos 6 a menos 1 abajo; el corte s[2:5] toma las letras T, H y O">
<path d="M20 50 H320 V94 H20 Z M70 50 V94 M120 50 V94 M170 50 V94 M220 50 V94 M270 50 V94" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text font-size="20" text-anchor="middle" fill="currentColor" stroke="none"><tspan x="45" y="79">P</tspan><tspan x="95" y="79">Y</tspan><tspan x="145" y="79">T</tspan><tspan x="195" y="79">H</tspan><tspan x="245" y="79">O</tspan><tspan x="295" y="79">N</tspan></text>
<text font-size="14" text-anchor="middle" fill="#6db5ff" stroke="none"><tspan x="45" y="38">0</tspan><tspan x="95" y="38">1</tspan><tspan x="145" y="38">2</tspan><tspan x="195" y="38">3</tspan><tspan x="245" y="38">4</tspan><tspan x="295" y="38">5</tspan></text>
<text font-size="14" text-anchor="middle" fill="#d09bff" stroke="none"><tspan x="45" y="114">-6</tspan><tspan x="95" y="114">-5</tspan><tspan x="145" y="114">-4</tspan><tspan x="195" y="114">-3</tspan><tspan x="245" y="114">-2</tspan><tspan x="295" y="114">-1</tspan></text>
<path d="M120 44 V100 M270 44 V100" fill="none" stroke="#ffc07a" stroke-width="3"/>
<text x="195" y="140" font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none">s[2:5] corta antes del 2 y antes del 5</text>
</svg>
<p>Un corte (slice) <code>s[a:b]</code> hace dos tajos: uno justo antes de la posición <code>a</code> y otro justo antes de la <code>b</code>. Lo que queda en medio tiene <code>b - a</code> elementos. Si omites <code>a</code> empieza al principio; si omites <code>b</code> llega al final. Un tercer número es el paso: <code>s[::2]</code> toma uno sí y uno no.</p>
<p>Una diferencia que se pregunta mucho: un <b>índice</b> fuera de rango lanza <code>IndexError</code>, pero un <b>corte</b> fuera de rango devuelve lo que haya, aunque sea vacío. Con <code>s = "PYTHON"</code>, <code>s[6]</code> falla y <code>s[6:]</code> es <code>""</code>.</p>
<h3>Strings: cada método devuelve un texto nuevo</h3>
<p>Un texto no se puede modificar: <code>s[0] = "J"</code> es un <code>TypeError</code>. Los métodos nunca cambian el original; devuelven un resultado que debes guardar: <code>s = s.strip()</code>.</p>
<table><thead><tr><th>Expresión</th><th>Resultado</th></tr></thead><tbody>
<tr><td><code>"  hi there ".strip()</code></td><td><code>"hi there"</code></td></tr>
<tr><td><code>"a,b,,c".split(",")</code></td><td><code>["a", "b", "", "c"]</code></td></tr>
<tr><td><code>"-".join(["a", "b", "c"])</code></td><td><code>"a-b-c"</code></td></tr>
<tr><td><code>"hello".replace("l", "L")</code></td><td><code>"heLLo"</code></td></tr>
<tr><td><code>"banana".find("n")</code></td><td><code>2</code> (y <code>-1</code> si no está)</td></tr>
<tr><td><code>"banana".count("an")</code></td><td><code>2</code></td></tr></tbody></table>
<p><code>split</code> y <code>join</code> son inversos: uno parte un texto en una lista y el otro pega una lista de textos. Casi todo procesamiento de texto es partir, transformar las piezas y volver a pegar.</p>
<h3>Listas: unas operaciones mutan y otras crean</h3>
<p>Las listas sí se modifican, y por eso tienes que saber cuál de las dos cosas hace cada operación.</p>
<table><thead><tr><th>Modifica la lista y devuelve <code>None</code></th><th>Crea una lista nueva</th></tr></thead><tbody>
<tr><td><code>L.append(x)</code>, <code>L.insert(i, x)</code></td><td><code>L + [x]</code></td></tr>
<tr><td><code>L.sort()</code>, <code>L.reverse()</code></td><td><code>sorted(L)</code>, <code>L[::-1]</code></td></tr>
<tr><td><code>L.remove(x)</code>, <code>L[i] = x</code></td><td><code>L[:]</code>, <code>list(L)</code></td></tr></tbody></table>
<p>La excepción útil es <code>L.pop()</code>, que modifica la lista y además devuelve el elemento que sacó.</p>
<h3>Dos nombres, una lista</h3>
<p>Después de <code>b = a</code> hay una sola lista con dos nombres. Lo que mutes a través de uno se ve por el otro. En cambio, una operación que <b>crea</b> una lista y la asigna rompe el vínculo: tras <code>a = a + [4]</code>, <code>a</code> apunta a una lista nueva y <code>b</code> se queda con la vieja.</p>
<p>Una copia con <code>a[:]</code> duplica solo el primer nivel. Si la lista contiene listas, las de adentro siguen compartidas. La misma causa explica que <code>[[0] * 3] * 2</code> produzca dos referencias a la <b>misma</b> fila. Para una cuadrícula con filas independientes: <code>[[0] * 3 for _ in range(2)]</code>.</p>
<h3>Diccionarios</h3>
<p>Un diccionario asocia cada <b>clave</b> (key) con un <b>valor</b> (value). Las claves deben ser inmutables (textos, números, tuplas) y no se repiten: asignar a una clave que ya existe reemplaza su valor. <code>k in d</code> pregunta por claves, nunca por valores. Al recorrerlo con <code>for k in d</code> obtienes las claves en el orden en que se insertaron; con <code>for k, v in d.items()</code> obtienes los pares.</p>
<p>Tres usos cubren la mayoría de los problemas:</p>
<ul><li><b>Contar:</b> <code>d[x] = d.get(x, 0) + 1</code>.</li>
<li><b>Agrupar:</b> el valor es una lista. Si la clave no existe, créala con <code>[]</code> y luego haz <code>append</code>.</li>
<li><b>Buscar:</b> una tabla de consulta, como <code>precio["AAPL"]</code>, en vez de una cadena de <code>if</code>.</li></ul>
<h3>Tuplas y sets</h3>
<p>Una <b>tupla</b>, <code>(3, 4)</code>, es una lista que no se puede modificar; sirve para agrupar datos fijos y como clave de diccionario. Un <b>set</b>, <code>{3, 4}</code>, guarda elementos sin repetir y sin orden, y responde <code>x in s</code> casi al instante.</p>
<h3>Qué estructura elegir</h3>
<table><thead><tr><th>Necesitas</th><th>Usa</th></tr></thead><tbody>
<tr><td>orden y posiciones</td><td>lista</td></tr>
<tr><td>buscar por nombre o código</td><td>diccionario</td></tr>
<tr><td>saber si algo ya apareció</td><td>set</td></tr>
<tr><td>un registro fijo, como (nombre, nota)</td><td>tupla</td></tr></tbody></table>
<h3>Cómo aparece en el examen</h3>
<p>En las trazas, dibuja cada lista una sola vez como una caja y los nombres como flechas hacia ella. Ante cada línea pregúntate si muta la caja o si crea una caja nueva y mueve una flecha. En los cortes, escribe los índices debajo de las letras antes de responder. Y si un enunciado dice "count", "group" o "for each distinct...", la solución casi seguro es un diccionario.</p>`,
ex:[
[R`Cortes`,R`Let <code>s = "SIMON FRASER"</code>. Evaluate: (a) <code>s[2:5]</code> (b) <code>s[-3:]</code> (c) <code>s[::2]</code> (d) <code>s[::-1][:3]</code> (e) <code>s[20:]</code>`,
R`<p>Escribe los índices: S0 I1 M2 O3 N4, el espacio es 5, F6 R7 A8 S9 E10 R11. El largo es 12.</p>
<p><b>(a)</b> Posiciones 2, 3 y 4: <b>"MON"</b>.</p>
<p><b>(b)</b> Desde la tercera contando del final hasta el final: <b>"SER"</b>.</p>
<p><b>(c)</b> Posiciones pares 0, 2, 4, 6, 8, 10: <b>"SMNFAE"</b>. El espacio está en la 5 y no entra.</p>
<p><b>(d)</b> Primero se invierte, "RESARF NOMIS", y de eso se toman las tres primeras: <b>"RES"</b>.</p>
<p><b>(e)</b> <b>""</b>. Un corte fuera de rango no da error.</p>`],
[R`¿Quién cambió a quién?`,R`What does this program print?${code(R`L = [3, 1, 2]
M = L
L = L + [4]
M.append(5)
L.sort()
print(L, M)`)}`,
R`<ol><li><code>M = L</code>: una lista <code>[3, 1, 2]</code> con dos nombres.</li>
<li><code>L = L + [4]</code>: el <code>+</code> crea una lista <b>nueva</b>, <code>[3, 1, 2, 4]</code>, y <code>L</code> pasa a apuntar a ella. <code>M</code> sigue en la original. Desde aquí son dos listas.</li>
<li><code>M.append(5)</code> muta la original: <code>[3, 1, 2, 5]</code>.</li>
<li><code>L.sort()</code> ordena la nueva: <code>[1, 2, 3, 4]</code>.</li></ol>
<p>Imprime <b>[1, 2, 3, 4] [3, 1, 2, 5]</b>. Si la tercera línea fuera <code>L.append(4)</code>, seguiría habiendo una sola lista y ambos nombres mostrarían lo mismo.</p>`],
[R`Totales por grupo`,R`Each tuple is (ticker, shares bought). Build a dictionary with the total shares per ticker and find the ticker with the largest total.${code(R`orders = [("AAPL", 3), ("MSFT", 2), ("AAPL", 5),
          ("TSLA", 1), ("MSFT", 4)]`)}`,
R`<p>"Total por cada..." pide un diccionario con el ticker como clave y un acumulador como valor.</p>
${code(R`total = {}
for ticker, shares in orders:
    total[ticker] = total.get(ticker, 0) + shares
# {"AAPL": 8, "MSFT": 6, "TSLA": 1}

best = None
for ticker in total:
    if best is None or total[ticker] > total[best]:
        best = ticker
print(best)   # AAPL`)}
<p>El <code>for ticker, shares in orders</code> desarma cada tupla en dos variables. La segunda parte es el patrón de máximo, comparando valores pero guardando la clave. Todo se hace en una pasada por los datos y una por el diccionario.</p>`],
[R`La cuadrícula que se copia sola`,R`What does this print, and why? Fix it so that only the first row changes.${code(R`grid = [[0] * 3] * 2
grid[0][0] = 1
print(grid)`)}`,
R`<p>Imprime <b>[[1, 0, 0], [1, 0, 0]]</b>.</p>
<p><code>[0] * 3</code> crea una fila. El <code>* 2</code> de afuera no crea otra fila: pone dos referencias a la misma. <code>grid[0]</code> y <code>grid[1]</code> son dos nombres para una sola lista, y el cambio se ve por ambos.</p>
<p>Arreglo: crear una fila nueva en cada vuelta.</p>
${code(R`grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 1
print(grid)   # [[1, 0, 0], [0, 0, 0]]`)}
<p>El <code>[0] * 3</code> de adentro no tiene este problema porque los enteros no se pueden mutar: <code>grid[0][0] = 1</code> reemplaza un elemento, no lo modifica.</p>`],
[R`Partir, transformar, pegar`,R`Write code that turns <code>"simon fraser university"</code> into its acronym <code>"SFU"</code>, and code that turns it into <code>"Simon Fraser University"</code>.`,
R`<p>Los dos siguen el mismo esquema: <code>split</code> para obtener las palabras, una transformación por palabra y <code>join</code> para pegar.</p>
${code(R`name = "simon fraser university"
words = name.split()            # ["simon", "fraser", "university"]

acronym = ""
for w in words:
    acronym += w[0].upper()
print(acronym)                  # SFU

caps = [w[0].upper() + w[1:] for w in words]
print(" ".join(caps))           # Simon Fraser University`)}
<p>No se puede escribir <code>w[0] = w[0].upper()</code> porque los textos no se modifican. Se arma un texto nuevo con la primera letra convertida y el resto, <code>w[1:]</code>.</p>`]
],
mist:[
[R`Escribir <code>L = L.sort()</code>`,R`<code>sort()</code> ordena la lista en su lugar y devuelve <code>None</code>, así que <code>L</code> termina valiendo <code>None</code>. Escribe <code>L.sort()</code> solo, o <code>L = sorted(L)</code> si quieres una lista nueva. Lo mismo pasa con <code>append</code> y <code>reverse</code>.`],
[R`Quitar elementos de una lista mientras la recorres`,R`Al borrar un elemento, los siguientes se corren una posición y el <code>for</code> se salta uno. Quitar los pares de <code>[2, 4, 6, 1]</code> con <code>remove</code> dentro del <code>for</code> deja <code>[4, 1]</code>. Construye una lista nueva con lo que quieres conservar: <code>[x for x in L if x % 2 != 0]</code>.`],
[R`Intentar cambiar la lista asignando a la variable del <code>for</code>`,R`En <code>for v in L: v = v * 2</code>, <code>v</code> es un nombre que apunta a cada elemento por turno; reasignarlo no toca la lista. Para modificar, usa el índice: <code>for i in range(len(L)): L[i] = L[i] * 2</code>.`],
[R`Usar <code>in</code> para buscar un valor en un diccionario`,R`Con <code>d = {"a": 1}</code>, <code>1 in d</code> es <code>False</code>: <code>in</code> revisa solo las claves. Para buscar entre los valores escribe <code>1 in d.values()</code>, que tiene que recorrerlos todos.`],
[R`Creer que <code>a[:]</code> copia también las listas de adentro`,R`La copia es de un solo nivel. Con <code>a = [1, [2, 3]]</code> y <code>b = a[:]</code>, hacer <code>b[1].append(4)</code> también cambia <code>a</code>, porque la lista interna es la misma. <code>b[0] = 9</code> sí es independiente.`]
],
fr:[
[R`Two strings are anagrams if they use exactly the same letters the same number of times, ignoring spaces and upper or lower case. Write <code>anagrams(a, b)</code> that returns <code>True</code> or <code>False</code>. Use dictionaries to count; do not use <code>sorted</code>. State the result for ("listen", "silent"), ("Dormitory", "dirty room") and ("aab", "abb").`,10,
R`${code(R`def letter_counts(s):
    """Dictionary letter -> times it appears, ignoring spaces and case."""
    d = {}
    for ch in s.lower():
        if ch != " ":
            d[ch] = d.get(ch, 0) + 1
    return d

def anagrams(a, b):
    return letter_counts(a) == letter_counts(b)`)}
<p>Resultados: <code>True</code>, <code>True</code> y <code>False</code>. En el tercer caso las letras son las mismas pero las cantidades no: <code>{"a": 2, "b": 1}</code> contra <code>{"a": 1, "b": 2}</code>.</p>
<p>Dos diccionarios son iguales con <code>==</code> cuando tienen las mismas claves con los mismos valores, sin importar el orden de inserción. Separar el conteo en una función auxiliar evita escribir el mismo bucle dos veces.</p>
<p><b>Puntos.</b> Patrón de conteo con <code>get</code> o con <code>if ... in</code>: 3. Ignorar mayúsculas: 1. Ignorar espacios: 1. Comparar los dos conteos: 2. Devolver un <code>bool</code>: 1. Tres resultados: 2.</p>`],
[R`Trace the code. Say how many distinct list objects exist at the end and give the output.${code(R`a = [1, 2, 3]
b = a
c = a[:]
b[0] = 10
c[1] = 20
a = a + [4]
b.append(5)
print(a, b, c)`)}`,10,
R`<p>Llama X a la lista original.</p>
<ol><li><code>b = a</code>: <code>a</code> y <code>b</code> apuntan a X.</li>
<li><code>c = a[:]</code>: se crea una copia, Y, con los mismos valores.</li>
<li><code>b[0] = 10</code> muta X: <code>[10, 2, 3]</code>. Se ve también por <code>a</code>.</li>
<li><code>c[1] = 20</code> muta Y: <code>[1, 20, 3]</code>.</li>
<li><code>a = a + [4]</code> crea Z, <code>[10, 2, 3, 4]</code>, y mueve <code>a</code> a Z. <code>b</code> sigue en X.</li>
<li><code>b.append(5)</code> muta X: <code>[10, 2, 3, 5]</code>.</li></ol>
<p>Hay <b>tres</b> listas. Imprime <code>[10, 2, 3, 4] [10, 2, 3, 5] [1, 20, 3]</code>.</p>
<p><b>Puntos.</b> Alias en la línea 2: 1. Copia independiente en la línea 3: 2. Efecto de <code>b[0] = 10</code> sobre <code>a</code>: 2. Lista nueva en <code>a = a + [4]</code>: 2. Tres objetos: 1. Salida exacta: 2.</p>`],
[R`Given a list of (name, grade) records, write code that builds a dictionary from each name to the list of that student's grades, then computes each student's average, and finally prints the name with the highest average. Show the dictionary and the output for:${code(R`records = [("ana", 80), ("luis", 70), ("ana", 90),
           ("luis", 95), ("mei", 88)]`)}`,10,
R`${code(R`grades = {}
for name, g in records:
    if name not in grades:
        grades[name] = []
    grades[name].append(g)

best = None
best_avg = None
for name in grades:
    avg = sum(grades[name]) / len(grades[name])
    if best is None or avg > best_avg:
        best = name
        best_avg = avg
print(best)`)}
<p>El diccionario queda <code>{"ana": [80, 90], "luis": [70, 95], "mei": [88]}</code>. Los promedios son 85.0, 82.5 y 88.0. Imprime <b>mei</b>.</p>
<p>Es el patrón de agrupar: la primera vez que aparece un nombre se crea su lista vacía; después siempre se agrega. La división nunca es entre cero, porque una lista solo existe si recibió al menos una nota.</p>
<p><b>Puntos.</b> Crear la lista cuando la clave es nueva: 2. <code>append</code> al grupo correcto: 2. Promedio por estudiante: 2. Patrón de máximo guardando el nombre: 2. Diccionario mostrado: 1. Salida: 1.</p>`],
[R`(a) Write <code>unique(L)</code> that returns a new list with the elements of <code>L</code> in their original order, keeping only the first occurrence of each. Example: <code>unique([3, 1, 3, 2, 1, 5])</code> gives <code>[3, 1, 2, 5]</code>.<br>(b) Why is <code>list(set(L))</code> not an acceptable answer?<br>(c) A classmate checks <code>if x not in result</code>, where <code>result</code> is the output list. It works. Explain why it becomes slow for large lists and how a set fixes it.`,10,
R`<p><b>(a)</b></p>
${code(R`def unique(L):
    seen = set()
    result = []
    for x in L:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result`)}
<p><b>(b)</b> Un set no guarda orden. <code>list(set(L))</code> elimina los repetidos, pero el orden en que salen no tiene por qué ser el de llegada, y el enunciado lo exige.</p>
<p><b>(c)</b> <code>x not in result</code> sobre una lista compara contra cada elemento ya guardado. Para una entrada de \(n\) elementos distintos eso suma alrededor de \(n^2/2\) comparaciones: con 100,000 datos, unos 5,000 millones. En un set, <code>in</code> toma tiempo constante en promedio, así que la función completa hace un trabajo proporcional a \(n\). La lista <code>result</code> se mantiene porque es la que conserva el orden.</p>
<p><b>Puntos.</b> Lista nueva sin mutar la entrada: 1. Recorrido en orden conservando la primera aparición: 3. Uso correcto del set: 2. Parte (b): 2. Parte (c), costo de <code>in</code> en lista contra set: 2.</p>`]
],
cards:[
[R`¿Qué elementos toma <code>s[a:b]</code> y cuántos son?`,R`Desde la posición <code>a</code> hasta la <code>b - 1</code>. Son <code>b - a</code> elementos.`],
[R`Índice fuera de rango contra corte fuera de rango`,R`<code>s[99]</code> lanza <code>IndexError</code>. <code>s[99:]</code> devuelve una secuencia vacía, sin error.`],
[R`Métodos de lista que devuelven <code>None</code>`,R`<code>append</code>, <code>insert</code>, <code>remove</code>, <code>sort</code>, <code>reverse</code>. Modifican la lista en su lugar. <code>pop</code> modifica y devuelve el elemento.`],
[R`<code>L.sort()</code> y <code>sorted(L)</code>`,R`<code>L.sort()</code> ordena la misma lista y devuelve <code>None</code>. <code>sorted(L)</code> deja <code>L</code> igual y devuelve una lista nueva ordenada.`],
[R`<code>split</code> y <code>join</code>`,R`<code>"a,b".split(",")</code> da <code>["a", "b"]</code>. <code>",".join(["a", "b"])</code> da <code>"a,b"</code>. El separador es quien llama a <code>join</code>.`],
[R`<code>a = a + [x]</code> contra <code>a.append(x)</code>`,R`El primero crea una lista nueva y mueve el nombre <code>a</code>; otros nombres conservan la vieja. El segundo muta la lista que todos comparten.`],
[R`¿Qué puede ser clave de un diccionario?`,R`Valores inmutables: <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code>, tuplas. Una lista no: da <code>TypeError</code>.`],
[R`¿Qué revisa <code>x in d</code> en un diccionario?`,R`Solo las claves. Para los valores: <code>x in d.values()</code>.`],
[R`Patrón para agrupar en un diccionario`,R`Si la clave no existe, <code>d[k] = []</code>. Luego <code>d[k].append(valor)</code>.`],
[R`¿Por qué falla <code>[[0] * 3] * 2</code> como cuadrícula?`,R`Las dos filas son la misma lista. Usa <code>[[0] * 3 for _ in range(2)]</code>, que crea una fila por vuelta.`]
],
q:[
[R`With <code>L = [10, 20, 30, 40, 50]</code>, what is <code>L[1:-1]</code>?`,[R`[20, 30, 40]`,R`[20, 30, 40, 50]`,R`[10, 20, 30, 40]`,R`[20, 30]`],R`Empieza en la posición 1 y se detiene antes de la última. Quita un elemento de cada extremo.`],
[R`What is <code>"-".join("abc")</code>?`,[R`"a-b-c"`,R`"abc-"`,R`"-abc"`,R`TypeError`],R`<code>join</code> pone el separador <b>entre</b> los elementos, y un texto se recorre letra por letra.`],
[R`What is <code>"data science".split()[1][0].upper()</code>?`,[R`"S"`,R`"D"`,R`"s"`,R`"A"`],R`Se lee de izquierda a derecha: <code>split()</code> da dos palabras, <code>[1]</code> elige <code>"science"</code>, <code>[0]</code> su primera letra y <code>upper()</code> la pasa a mayúscula.`],
[R`Which of these cannot be used as a dictionary key?`,[R`<code>[1, 2]</code>`,R`<code>(1, 2)</code>`,R`<code>"1,2"</code>`,R`<code>12</code>`],R`Las claves deben ser inmutables. Una lista se puede modificar; la tupla, el texto y el entero no.`],
[R`What prints?${code(R`L = [3, 1, 2]
M = sorted(L)
L.append(0)
print(M)`)}`,[R`[1, 2, 3]`,R`[0, 1, 2, 3]`,R`[1, 2, 3, 0]`,R`None`],R`<code>sorted</code> crea una lista nueva e independiente. Lo que le pase después a <code>L</code> no la afecta.`],
[R`What prints?${code(R`a = [1, 2, 3]
b = a[:]
b.append(4)
print(a, a == b)`)}`,[R`[1, 2, 3] False`,R`[1, 2, 3, 4] True`,R`[1, 2, 3] True`,R`[1, 2, 3, 4] False`],R`<code>a[:]</code> crea una copia, así que el <code>append</code> no toca <code>a</code>. Ahora tienen distinto contenido.`],
[R`What prints?${code(R`d = {"x": 1}
d["y"] = 2
d["x"] = 5
print(len(d), d["x"])`)}`,[R`2 5`,R`3 5`,R`2 1`,R`3 1`],R`Asignar a una clave existente reemplaza su valor; no agrega otra entrada.`],
[R`After this code, what is <code>len(count)</code>?${code(R`count = {}
for w in "the cat and the hat and the bat".split():
    count[w] = count.get(w, 0) + 1`)}`,[R`5`,R`8`,R`3`,R`2`],R`Hay 8 palabras pero solo 5 distintas: the, cat, and, hat, bat. El diccionario tiene una clave por palabra distinta.`],
[R`What prints?${code(R`L = [4, 8, 3, 6]
for x in L:
    if x % 2 == 0:
        L.remove(x)
print(L)`)}`,[R`[8, 3]`,R`[3]`,R`[8, 3, 6]`,R`[]`],R`Al quitar el 4, el 8 pasa a la posición 0 y el <code>for</code> sigue en la posición 1, donde ahora está el 3. El 8 nunca se revisa; el 6 sí, y se quita.`],
[R`What prints?${code(R`grid = [[0] * 2] * 3
grid[1][0] = 5
print(grid)`)}`,[R`[[5, 0], [5, 0], [5, 0]]`,R`[[0, 0], [5, 0], [0, 0]]`,R`[[5, 5], [5, 5], [5, 5]]`,R`[[0, 0], [5, 5], [0, 0]]`],R`Las tres filas son la misma lista, así que el cambio aparece en todas. Dentro de la fila solo cambió la posición 0.`],
[R`What prints?${code(R`a = [[1, 2], 3]
b = a[:]
b[1] = 9
b[0].append(7)
print(a)`)}`,[R`[[1, 2, 7], 3]`,R`[[1, 2], 3]`,R`[[1, 2, 7], 9]`,R`[[1, 2], 9]`],R`La copia es de un nivel: <code>b[1] = 9</code> solo afecta a <code>b</code>, pero la lista interna es compartida y el <code>append</code> se ve desde <code>a</code>.`],
[R`What prints?${code(R`L = [5, 6, 7]
for v in L:
    v += 1
print(L)`)}`,[R`[5, 6, 7]`,R`[6, 7, 8]`,R`[5, 6, 7, 1]`,R`[8, 8, 8]`],R`<code>v += 1</code> mueve solo el nombre <code>v</code> a un número nuevo. Para cambiar la lista hay que asignar por índice: <code>L[i] += 1</code>.`]
]
};
PLUS.c5={
d:R`<h3>Leer: de texto a datos</h3>
<p>Un archivo de texto es una secuencia de caracteres, y los saltos de línea son caracteres <code>\n</code> como cualquier otro. Hay tres formas de leerlo:</p>
<table><thead><tr><th>Código</th><th>Qué entrega</th></tr></thead><tbody>
<tr><td><code>f.read()</code></td><td>todo el archivo en un solo <code>str</code></td></tr>
<tr><td><code>for line in f:</code></td><td>una línea por vuelta, con su <code>\n</code> al final</td></tr>
<tr><td><code>f.readlines()</code></td><td>una lista con todas las líneas</td></tr></tbody></table>
<p>La segunda es la habitual. Lo que lees siempre es texto, así que cada línea pasa por la misma receta: <b>limpiar, partir, convertir</b>.</p>
${code(R`with open("prices.txt") as f:
    for line in f:
        parts = line.strip().split(",")   # "AAPL,190.50\n" -> ["AAPL", "190.50"]
        ticker = parts[0]
        price = float(parts[1])`)}
<p>El archivo se lee con un cursor que avanza y no vuelve solo. Si ya leíste hasta el final, un segundo <code>f.read()</code> devuelve <code>""</code> y un segundo <code>for</code> no da ninguna vuelta. Para releer, abre el archivo otra vez o guarda las líneas en una lista.</p>
<h3>Escribir</h3>
<p><code>open(nombre, "w")</code> crea el archivo, y si ya existía lo deja vacío <b>en el momento de abrirlo</b>, antes de que escribas nada. <code>"a"</code> conserva lo que hay y agrega al final. <code>f.write()</code> tiene dos diferencias con <code>print</code>: solo acepta texto y no agrega el salto de línea. Lo normal es <code>f.write(str(x) + "\n")</code>.</p>
<h3>Tres clases de error</h3>
<ul><li><b>De sintaxis</b> (syntax error): el código no cumple la gramática de Python. Se detecta antes de ejecutar y no corre ni una línea.</li>
<li><b>De ejecución</b> (runtime error, exception): el programa arranca y se detiene en la línea que no pudo completar, con un traceback.</li>
<li><b>De lógica</b> (logic error): corre hasta el final y da un resultado equivocado. No hay mensaje; solo se descubre comparando con una respuesta conocida, y por eso existen las pruebas.</li></ul>
<h3>Las excepciones que vas a ver</h3>
<table><thead><tr><th>Excepción</th><th>Qué pasó</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><code>NameError</code></td><td>ese nombre no existe</td><td><code>print(totl)</code></td></tr>
<tr><td><code>TypeError</code></td><td>la operación no acepta ese tipo</td><td><code>"5" - 2</code></td></tr>
<tr><td><code>ValueError</code></td><td>tipo correcto, valor inaceptable</td><td><code>int("3.0")</code></td></tr>
<tr><td><code>IndexError</code></td><td>posición que no existe</td><td><code>"abc"[5]</code></td></tr>
<tr><td><code>KeyError</code></td><td>clave que no está en el diccionario</td><td><code>d["zz"]</code></td></tr>
<tr><td><code>AttributeError</code></td><td>ese tipo no tiene ese método</td><td><code>[1, 2].add(3)</code></td></tr>
<tr><td><code>ZeroDivisionError</code></td><td>división entre cero</td><td><code>10 / 0</code></td></tr>
<tr><td><code>FileNotFoundError</code></td><td>no existe el archivo a leer</td><td><code>open("nope.txt")</code></td></tr></tbody></table>
<h3>try y except: el recorrido exacto</h3>
<p>Python ejecuta el bloque <code>try</code> línea por línea. Si una línea lanza una excepción, <b>el resto del <code>try</code> se salta</b> y se busca un <code>except</code> que nombre ese tipo. Si lo hay, corre ese bloque y el programa sigue después de toda la estructura. Si no lo hay, la excepción sigue subiendo y, si nadie la atrapa, el programa termina con traceback. Dos piezas opcionales: <code>else</code> corre solo cuando el <code>try</code> terminó sin errores, y <code>finally</code> corre siempre, incluso si hay un <code>return</code> en el camino.</p>
<p>Atrapa solo el error que sabes manejar y mete en el <code>try</code> solo las líneas que pueden lanzarlo. Con un <code>try</code> enorme no sabrás qué línea falló, y un <code>except</code> sin tipo se traga hasta tus errores de tipeo. Cuando eres tú quien detecta un dato inválido, lanza el error con <code>raise ValueError("mensaje")</code>.</p>
<h3>Leer un traceback</h3>
${code(R`Traceback (most recent call last):
  File "notas.py", line 7, in <module>
    print(promedio([]))
  File "notas.py", line 5, in promedio
    return total / len(L)
ZeroDivisionError: division by zero`)}
<p>Empieza por la <b>última línea</b>: el tipo de error y su mensaje. Justo encima está la línea de código donde ocurrió (línea 5, dentro de <code>promedio</code>). Más arriba está quién llamó a esa función (línea 7). La causa no siempre está donde explota: aquí la línea 5 es razonable y el problema es que alguien pasó una lista vacía.</p>
<h3>Método para depurar</h3>
<ol><li><b>Reproduce</b> el fallo con una entrada fija.</li>
<li><b>Achica</b> esa entrada hasta el caso más pequeño que todavía falla.</li>
<li><b>Formula una hipótesis</b> concreta: "creo que <code>i</code> llega a valer <code>len(L)</code>".</li>
<li><b>Compruébala</b> con un <code>print</code> de las variables justo antes de la línea sospechosa, o trazando a mano.</li>
<li><b>Corrige</b> y vuelve a correr todas las pruebas, no solo la que fallaba.</li></ol>
<p>Cambiar cosas al azar hasta que funcione salta los pasos 3 y 4, y suele dejar un bug nuevo.</p>
<h3>Cómo aparece en el examen</h3>
<p>Te muestran el contenido de un archivo y un programa, y preguntan qué imprime: escribe cada línea con su <code>\n</code> visible antes de trazar. Te dan una expresión y preguntan qué excepción lanza: decide primero si el problema es el tipo, el valor, la posición o el nombre. Y te dan un <code>try</code> con varios <code>print</code>: marca la línea que falla, tacha lo que queda del <code>try</code> y salta al <code>except</code> que corresponde.</p>`,
ex:[
[R`Ponerle nombre al error`,R`Name the exception each line raises.<br>(a) <code>"5" - 2</code><br>(b) <code>int("3.0")</code><br>(c) <code>"a,b".split(",")[2]</code><br>(d) <code>d = {}</code> followed by <code>d["k"] += 1</code><br>(e) <code>print(totl)</code> when only <code>total</code> exists<br>(f) <code>[1, 2].add(3)</code>`,
R`<p><b>(a)</b> <code>TypeError</code>. La resta no está definida entre texto y número.</p>
<p><b>(b)</b> <code>ValueError</code>. <code>int</code> acepta textos, pero este no tiene forma de entero. Habría que pasar por <code>float</code>.</p>
<p><b>(c)</b> <code>IndexError</code>. El <code>split</code> da una lista de dos elementos, con posiciones 0 y 1.</p>
<p><b>(d)</b> <code>KeyError</code>. <code>d["k"] += 1</code> primero tiene que leer <code>d["k"]</code>, y esa clave no existe. Por eso el conteo se escribe con <code>get</code>.</p>
<p><b>(e)</b> <code>NameError</code>. Un error de tipeo en un nombre.</p>
<p><b>(f)</b> <code>AttributeError</code>. Las listas tienen <code>append</code>; <code>add</code> es de los sets.</p>
<p>La pregunta que separa (a) de (b): ¿el tipo es inaceptable para la operación, o el tipo está bien y el contenido no?</p>`],
[R`Del archivo a los números`,R`The file <code>grades.txt</code> contains:${code(R`ana,80
luis,90
mei,70`)}What does this program print? What would happen if <code>int(...)</code> were removed?${code(R`total = 0
n = 0
with open("grades.txt") as f:
    for line in f:
        parts = line.strip().split(",")
        total += int(parts[1])
        n += 1
print(total, n, total / n)`)}`,
R`<p>La primera línea leída es <code>"ana,80\n"</code>. <code>strip()</code> quita el salto, <code>split(",")</code> da <code>["ana", "80"]</code> e <code>int("80")</code> es 80.</p>
<table><thead><tr><th>línea</th><th>parts</th><th>total</th><th>n</th></tr></thead><tbody>
<tr><td>1</td><td>["ana", "80"]</td><td>80</td><td>1</td></tr><tr><td>2</td><td>["luis", "90"]</td><td>170</td><td>2</td></tr><tr><td>3</td><td>["mei", "70"]</td><td>240</td><td>3</td></tr></tbody></table>
<p>Imprime <b>240 3 80.0</b>. El promedio sale como float por la división con <code>/</code>.</p>
<p>Sin <code>int</code>, la primera vuelta intentaría <code>0 + "80"</code>: <code>TypeError</code>, porque no se puede sumar un entero con un texto.</p>`],
[R`El recorrido de un try completo`,R`What does this program print?${code(R`def f(x):
    try:
        print("a")
        y = 10 / x
        print("b")
    except ZeroDivisionError:
        print("c")
        return -1
    else:
        print("d")
    finally:
        print("e")
    return y

print(f(0))
print(f(5))`)}`,
R`<p><b><code>f(0)</code>.</b> Imprime <code>a</code>. La división falla, así que <code>print("b")</code> se salta. Entra al <code>except</code>: imprime <code>c</code> y prepara el <code>return -1</code>. Antes de salir corre el <code>finally</code>: imprime <code>e</code>. Devuelve −1.</p>
<p><b><code>f(5)</code>.</b> Imprime <code>a</code>, calcula 2.0, imprime <code>b</code>. No hubo error: corre el <code>else</code> e imprime <code>d</code>. Luego el <code>finally</code>: <code>e</code>. Sigue después de la estructura y devuelve 2.0.</p>
<pre>a
c
e
-1
a
b
d
e
2.0</pre>
<p>El <code>finally</code> corre en los dos casos, incluso cuando el <code>except</code> ya había decidido devolver.</p>`],
[R`Leer un traceback y encontrar el bug`,R`Running <code>stats.py</code> gives the traceback below. Which line fails, with which values, and how do you fix it?${code(R`def average(L):                       # line 1
    total = 0
    for i in range(len(L) + 1):
        total += L[i]
    return total / len(L)

def report(scores):                   # line 7
    print("Average:", average(scores))

report([80, 90, 70])                  # line 10`)}${code(R`Traceback (most recent call last):
  File "stats.py", line 10, in <module>
    report([80, 90, 70])
  File "stats.py", line 8, in report
    print("Average:", average(scores))
  File "stats.py", line 4, in average
    total += L[i]
IndexError: list index out of range`)}`,
R`<p>De abajo hacia arriba: es un <code>IndexError</code> en la línea 4, <code>total += L[i]</code>, dentro de <code>average</code>. Las entradas de arriba dicen cómo se llegó ahí: la línea 10 llamó a <code>report</code> y la línea 8 llamó a <code>average</code>.</p>
<p>Hipótesis: <code>i</code> toma un valor que no es posición válida. La lista tiene 3 elementos, con posiciones 0, 1 y 2. <code>range(len(L) + 1)</code> es <code>range(4)</code>, que produce 0, 1, 2 y 3. Las tres primeras vueltas funcionan y la cuarta pide <code>L[3]</code>.</p>
<p>Arreglo: <code>range(len(L))</code>. Mejor todavía, recorrer los elementos y no las posiciones, lo que elimina la posibilidad del error:</p>
${code(R`for x in L:
    total += x`)}`],
[R`"w", "a" y el cursor`,R`The file <code>log.txt</code> does not exist. What does it contain after block 1? What does block 2 print?${code(R`# block 1
with open("log.txt", "w") as f:
    f.write("a\n")
with open("log.txt", "a") as f:
    f.write("b")
with open("log.txt", "a") as f:
    f.write("c\n")

# block 2
with open("log.txt") as f:
    first = f.read()
    second = f.read()
print(len(first), len(second))`)}`,
R`<p><b>Bloque 1.</b> <code>"w"</code> crea el archivo y escribe <code>a</code> con salto. El primer <code>"a"</code> agrega <code>b</code> sin salto, así que la siguiente escritura queda pegada: el archivo tiene dos líneas, <code>a</code> y <code>bc</code>. Como texto es <code>"a\nbc\n"</code>.</p>
<p><b>Bloque 2.</b> El primer <code>read()</code> entrega esos 5 caracteres (los saltos de línea cuentan) y deja el cursor al final. El segundo ya no encuentra nada y devuelve <code>""</code>. Imprime <b>5 0</b>.</p>
<p>Si después abrieras el archivo con <code>"w"</code>, quedaría vacío al instante, aunque no escribieras nada.</p>`]
],
mist:[
[R`Meter demasiadas líneas dentro del <code>try</code>`,R`Cuando una línea falla, todo lo que queda del <code>try</code> se salta. Si adentro hay diez líneas, no sabes cuál falló y el resto no se ejecutó. Y con un <code>except:</code> sin tipo, un nombre mal escrito queda oculto como si fuera un dato inválido. Encierra solo la línea riesgosa y nombra la excepción.`],
[R`Esperar que <code>write</code> ponga el salto de línea`,R`Tres llamadas <code>f.write(str(i))</code> con 0, 1 y 2 dejan el archivo con una sola línea: <code>012</code>. El salto se agrega a mano: <code>f.write(str(i) + "\n")</code>. Y pasarle un número, <code>f.write(5)</code>, es un <code>TypeError</code>.`],
[R`Comparar lo leído sin quitar el <code>\n</code>`,R`Para la línea <code>"ana,80\n"</code>, <code>line.split(",")[1]</code> es <code>"80\n"</code>, y compararlo con <code>"80"</code> da <code>False</code>. Lo confuso es que <code>int("80\n")</code> sí funciona, porque <code>int</code> ignora espacios y saltos. Haz <code>strip()</code> siempre antes de partir.`],
[R`Abrir con <code>"w"</code> un archivo que querías conservar`,R`El contenido se borra al abrir, no al escribir. Si el programa falla una línea después, el archivo ya está vacío. Para leer usa <code>"r"</code> (o ningún modo) y para añadir, <code>"a"</code>.`],
[R`Recorrer el archivo dos veces con el mismo <code>open</code>`,R`Después del primer recorrido el cursor está al final: el segundo <code>for</code> no da ninguna vuelta y no hay error que lo delate. Guarda las líneas en una lista con <code>readlines()</code> y recorre la lista las veces que necesites.`]
],
fr:[
[R`A file has one <code>ticker,price</code> pair per line, but some lines are damaged:${code(R`AAPL,190.50
MSFT,410.00
TSLA,n/a

NVDA,120.25`)}Write <code>load_prices(filename)</code> that returns a dictionary from ticker to price as a float. Skip any line that does not have exactly two fields or whose price is not a number. If the file does not exist, return an empty dictionary. State what it returns for the file above.`,10,
R`${code(R`def load_prices(filename):
    prices = {}
    try:
        with open(filename) as f:
            for line in f:
                parts = line.strip().split(",")
                if len(parts) != 2:
                    continue
                try:
                    prices[parts[0]] = float(parts[1])
                except ValueError:
                    continue
    except FileNotFoundError:
        return {}
    return prices`)}
<p>Devuelve <code>{"AAPL": 190.5, "MSFT": 410.0, "NVDA": 120.25}</code>. La línea de TSLA tiene dos campos, pero <code>float("n/a")</code> lanza <code>ValueError</code> y se descarta. La línea vacía, después de <code>strip</code> y <code>split</code>, da <code>[""]</code>, que tiene un solo campo.</p>
<p>Cada <code>except</code> nombra el único error que sabe manejar. El <code>try</code> interno encierra una sola línea, de modo que una línea mala no interrumpe la lectura de las demás.</p>
<p><b>Puntos.</b> <code>with open</code> y recorrido por líneas: 2. <code>strip</code> y <code>split</code>: 2. Revisar la cantidad de campos: 1. Convertir con <code>float</code> y atrapar <code>ValueError</code> sin cortar el bucle: 2. <code>FileNotFoundError</code> devuelve <code>{}</code>: 2. Resultado para el archivo: 1.</p>`],
[R`For each call, write what is printed and what is returned, or state which exception ends the program.${code(R`def g(s):
    try:
        n = int(s)
        print("A")
        r = 100 // n
        print("B")
    except ValueError:
        print("C")
        r = 0
    print("D")
    return r`)}(a) <code>g("5")</code> (b) <code>g("x")</code> (c) <code>g("0")</code>`,10,
R`<p><b>(a)</b> No falla nada: imprime <code>A</code>, <code>B</code>, <code>D</code> y devuelve <b>20</b>.</p>
<p><b>(b)</b> <code>int("x")</code> lanza <code>ValueError</code> en la primera línea del <code>try</code>. Se saltan las tres líneas restantes. El <code>except</code> imprime <code>C</code> y pone <code>r</code> en 0. Luego sigue: imprime <code>D</code> y devuelve <b>0</b>.</p>
<p><b>(c)</b> <code>int("0")</code> funciona y se imprime <code>A</code>. <code>100 // 0</code> lanza <code>ZeroDivisionError</code>. El único <code>except</code> es para <code>ValueError</code>, así que no la atrapa: la excepción sale de la función y el programa termina con traceback. No se imprime <code>B</code> ni <code>D</code> y no se devuelve nada.</p>
<p><b>Puntos.</b> (a) salida 2, valor 1. (b) salida 2, valor 1, y 1 por explicar qué líneas se saltan. (c) reconocer que se imprime <code>A</code>: 1; que la excepción no se atrapa: 2.</p>`],
[R`${code(R`def median(L):
    L.sort()
    return L[len(L) // 2]`)}(a) What does it return for <code>[3, 1, 2]</code> and for <code>[4, 1, 3, 2]</code>? What are the correct medians?<br>(b) What kind of error is this, and why is there no traceback?<br>(c) Fix the function for lists of even length.<br>(d) What happens with <code>median([])</code>?<br>(e) The function has a side effect on the caller's list. What is it, and how do you avoid it?`,10,
R`<p><b>(a)</b> Devuelve 2 y 3. Las medianas correctas son 2 y 2.5: con una cantidad par de datos, la mediana es el promedio de los dos centrales.</p>
<p><b>(b)</b> Es un error de lógica. Todas las líneas son operaciones válidas, así que Python no tiene nada de qué quejarse. Solo aparece al comparar con un resultado calculado a mano.</p>
<p><b>(c)</b> y <b>(e)</b></p>
${code(R`def median(L):
    s = sorted(L)
    mid = len(s) // 2
    if len(s) % 2 == 1:
        return s[mid]
    return (s[mid - 1] + s[mid]) / 2`)}
<p><b>(d)</b> <code>len(L) // 2</code> es 0 y <code>L[0]</code> no existe en una lista vacía: <code>IndexError</code>. La función debería decidirlo de forma explícita, por ejemplo con <code>raise ValueError("empty list")</code> al inicio.</p>
<p><b>(e)</b> <code>L.sort()</code> ordena la lista de quien llamó, que quizá la necesitaba en su orden original. <code>sorted(L)</code> trabaja sobre una copia.</p>
<p><b>Puntos.</b> (a) 2. (b) 2. (c) caso par correcto 2, caso impar conservado 1. (d) 1. (e) identificar la mutación 1, usar <code>sorted</code> 1.</p>`],
[R`Write <code>number_lines(src, dst)</code> that copies the text file <code>src</code> into a new file <code>dst</code>, putting the line number, a colon and a space in front of each line (<code>1: </code>, <code>2: </code>, ...). Blank lines are numbered too. Show the exact contents of <code>dst</code> when <code>src</code> contains the four lines <code>roses</code>, <code>violets</code>, an empty line and <code>sugar</code>.`,10,
R`${code(R`def number_lines(src, dst):
    with open(src) as fin, open(dst, "w") as fout:
        n = 1
        for line in fin:
            fout.write(str(n) + ": " + line)
            n += 1`)}
<pre>1: roses
2: violets
3: 
4: sugar</pre>
<p>Cada <code>line</code> ya trae su <code>\n</code>, así que se escribe tal cual, sin agregar otro. Si hubieras hecho <code>strip()</code>, tendrías que volver a poner el salto. El número se convierte con <code>str</code> porque <code>write</code> solo acepta texto. Un mismo <code>with</code> puede abrir los dos archivos y cierra ambos al terminar.</p>
<p><b>Puntos.</b> Abrir origen para leer y destino con <code>"w"</code>: 2. Recorrer línea por línea: 2. Contador que empieza en 1 y avanza: 2. Texto escrito con el formato pedido y un solo salto por línea: 3. Contenido final correcto: 1.</p>`]
],
cards:[
[R`Tres formas de leer un archivo abierto <code>f</code>`,R`<code>f.read()</code>: todo en un texto. <code>for line in f</code>: línea por línea. <code>f.readlines()</code>: lista de líneas.`],
[R`Receta para cada línea leída`,R`Limpiar con <code>strip()</code>, partir con <code>split(",")</code>, convertir con <code>int</code> o <code>float</code>.`],
[R`¿En qué momento borra <code>"w"</code> el contenido?`,R`Al abrir el archivo, antes de cualquier <code>write</code>.`],
[R`Dos diferencias entre <code>f.write</code> y <code>print</code>`,R`<code>write</code> solo acepta <code>str</code> y no agrega el salto de línea.`],
[R`<code>TypeError</code> contra <code>ValueError</code>`,R`<code>TypeError</code>: la operación no acepta ese tipo (<code>"5" - 2</code>). <code>ValueError</code>: el tipo sirve pero el valor no (<code>int("3.0")</code>).`],
[R`Las tres clases de error`,R`Sintaxis: no arranca. Ejecución: se detiene con traceback. Lógica: termina y da un resultado equivocado sin avisar.`],
[R`¿Qué pasa con el resto del <code>try</code> cuando una línea falla?`,R`Se salta. La ejecución pasa al <code>except</code> que nombre ese tipo; si no hay, la excepción sigue subiendo.`],
[R`<code>else</code> y <code>finally</code> en un <code>try</code>`,R`<code>else</code> corre solo si el <code>try</code> no lanzó nada. <code>finally</code> corre siempre, incluso con un <code>return</code> de por medio.`],
[R`¿Qué dice cada parte de un traceback?`,R`Última línea: tipo y mensaje. Justo encima: la línea donde ocurrió. Más arriba: la cadena de llamadas que llevó hasta ahí.`],
[R`¿Por qué un segundo <code>f.read()</code> devuelve <code>""</code>?`,R`El cursor quedó al final después del primero. Hay que volver a abrir el archivo o guardar lo leído.`]
],
q:[
[R`Which exception does <code>len(5)</code> raise?`,[R`TypeError`,R`ValueError`,R`AttributeError`,R`IndexError`],R`<code>len</code> solo acepta secuencias y colecciones. Un entero es el tipo equivocado para esa operación, sea cual sea su valor.`],
[R`With <code>d = {"a": 1}</code>, what does <code>d["b"]</code> do?`,[R`Raises KeyError`,R`Raises IndexError`,R`Returns None`,R`Returns 0`],R`Pedir con corchetes una clave que no existe lanza <code>KeyError</code>. <code>d.get("b")</code> es el que devuelve <code>None</code>.`],
[R`A text file has 3 lines. What does <code>f.readlines()</code> return?`,[R`A list of 3 strings`,R`One string with 3 lines`,R`The number 3`,R`A list of 3 lists`],R`Una lista con un texto por línea, cada uno con su <code>\n</code>. Un solo texto es lo que da <code>read()</code>.`],
[R`<code>nums.txt</code> has three lines: <code>3</code>, <code>4</code> and <code>5</code>. What prints?${code(R`s = ""
with open("nums.txt") as f:
    for line in f:
        s += line.strip()
print(s)`)}`,[R`345`,R`12`,R`3 4 5`,R`3, 4 and 5 on separate lines`],R`Cada línea es texto, y <code>+=</code> entre textos pega. <code>strip()</code> quitó los saltos. Para sumar habría que convertir con <code>int</code>.`],
[R`What does the file contain afterwards?${code(R`with open("out.txt", "w") as f:
    for word in ["a", "b"]:
        f.write(word + "\n")
        f.write(word)`)}`,[R`Three lines: a, ab, b`,R`Four lines: a, a, b, b`,R`Two lines: aa, bb`,R`One line: aabb`],R`Solo hay salto donde se escribe <code>"\n"</code>. La secuencia de caracteres es a, salto, a, b, salto, b: la segunda <code>a</code> y la primera <code>b</code> quedan en la misma línea.`],
[R`What prints?${code(R`try:
    x = int("4")
    y = x / 0
    print("A")
except ValueError:
    print("V")
except ZeroDivisionError:
    print("Z")
print("after")`)}`,[R`Z then after`,R`A, Z, then after`,R`V then after`,R`Z only`],R`La división falla, <code>print("A")</code> se salta y corre el <code>except</code> que coincide. Después el programa continúa.`],
[R`Which of these is a logic error?`,[R`The program runs but prints a wrong total`,R`A missing colon at the end of an if line`,R`Opening a file that does not exist`,R`Using a variable that was never assigned`],R`Un error de lógica no produce mensaje. Los otros son de sintaxis, <code>FileNotFoundError</code> y <code>NameError</code>.`],
[R`In a traceback with several <code>File ..., line ...</code> entries, which one shows the line where the exception was raised?`,[R`The last one`,R`The first one`,R`The one with the smallest line number`,R`None; only the message does`],R`Las llamadas se listan de la más antigua a la más reciente. El error ocurrió en la última, justo encima del mensaje.`],
[R`What prints?${code(R`def h(s):
    try:
        return int(s)
    except ValueError:
        return 0
    finally:
        print("done")

print(h("x"))`)}`,[R`done then 0`,R`0 then done`,R`0 only`,R`done only`],R`El <code>finally</code> corre antes de que la función termine de devolver. El 0 lo imprime el <code>print</code> de afuera, después.`],
[R`What happens?${code(R`try:
    n = int("0")
    r = 100 // n
except ValueError:
    r = -1
print(r)`)}`,[R`ZeroDivisionError`,R`It prints -1`,R`It prints 0`,R`It prints 100`],R`<code>int("0")</code> funciona. La división lanza <code>ZeroDivisionError</code>, y el <code>except</code> solo atrapa <code>ValueError</code>: el programa termina ahí.`],
[R`<code>data.txt</code> contains exactly <code>hello</code>. What prints?${code(R`with open("data.txt") as f:
    a = f.read()
    b = f.read()
print(len(b))`)}`,[R`0`,R`5`,R`10`,R`ValueError`],R`El primer <code>read()</code> consumió todo. El segundo empieza al final del archivo y devuelve el texto vacío, sin error.`],
[R`What prints?${code(R`line = "7\n"
print(line == "7", int(line) == 7)`)}`,[R`False True`,R`True True`,R`False False`,R`ValueError`],R`El texto incluye el salto de línea, así que no es igual a <code>"7"</code>. Pero <code>int</code> ignora espacios y saltos alrededor del número y convierte sin problema.`]
]
};
PLUS.c6={
d:R`<h3>Tres preguntas para escribir cualquier función recursiva</h3>
<ol><li><b>¿Cuál es la entrada más pequeña y cuánto vale ahí?</b> Ese es el caso base (base case): lista vacía, texto vacío, <code>n == 0</code>.</li>
<li><b>¿Cómo achico el problema?</b> Quitando un elemento (<code>n - 1</code>, <code>L[1:]</code>, <code>s[1:]</code>) o partiéndolo (<code>n // 2</code>).</li>
<li><b>Si ya tuviera la respuesta del problema achicado, ¿qué me falta?</b> Esa es la línea del <code>return</code>.</li></ol>
<p>Para sumar una lista: la lista vacía suma 0; achico quitando el primero; a la suma del resto le falta sumarle el primero.</p>
${code(R`def suma(L):
    if L == []:
        return 0
    return L[0] + suma(L[1:])`)}
<p>No hace falta seguir todas las llamadas para escribirla. Basta con que el caso base sea correcto y que el paso sea correcto suponiendo que la llamada interna funciona. Es el mismo razonamiento de una demostración por inducción.</p>
<h3>Cómo se ejecuta: bajada y subida</h3>
<p>Cada llamada tiene su propio marco, con su propio valor de <code>n</code>, y se queda <b>en pausa</b> esperando a la llamada interna. Con <code>s(n)</code> que devuelve <code>n + s(n - 1)</code> y caso base <code>s(0) = 0</code>:</p>
<svg viewBox="0 0 340 190" role="img" aria-label="Las llamadas s(3), s(2), s(1) y s(0) se apilan hacia abajo; luego los valores 0, 1, 3 y 6 regresan hacia arriba">
<rect x="14" y="14" width="150" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="89" y="34" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">s(3) = 3 + s(2)</text>
<rect x="38" y="56" width="150" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="113" y="76" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">s(2) = 2 + s(1)</text>
<rect x="62" y="98" width="150" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="137" y="118" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">s(1) = 1 + s(0)</text>
<rect x="86" y="140" width="150" height="30" rx="7" fill="none" stroke="#6db5ff" stroke-width="2"/><text x="161" y="160" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">s(0) = 0</text>
<path d="M50 44 V54 M74 86 V96 M98 128 V138" fill="none" stroke="#6db5ff" stroke-width="2"/>
<path d="M46 50 L50 56 L54 50 M70 92 L74 98 L78 92 M94 134 L98 140 L102 134" fill="none" stroke="#6db5ff" stroke-width="2"/>
<text font-size="13" fill="#a2e8a6" stroke="none"><tspan x="172" y="34">devuelve 6</tspan><tspan x="196" y="76">devuelve 3</tspan><tspan x="220" y="118">devuelve 1</tspan><tspan x="244" y="160">devuelve 0</tspan></text>
<text x="14" y="184" font-size="13" fill="#6db5ff" stroke="none">baja llamando</text><text x="326" y="184" font-size="13" text-anchor="end" fill="#a2e8a6" stroke="none">sube devolviendo</text>
</svg>
<p>Nada se suma en la bajada. Al tocar el caso base empieza la subida: cada marco recibe el valor de abajo, completa su cuenta y devuelve. Los marcos en pausa se guardan en la pila de llamadas (call stack).</p>
<h3>Antes o después de la llamada</h3>
<p>El código escrito <b>antes</b> de la llamada recursiva corre en la bajada; el escrito <b>después</b> corre en la subida, o sea, en orden inverso. Una función que hace <code>print(n)</code> y luego se llama con <code>n - 1</code> imprime 3, 2, 1. Si primero se llama y después imprime, sale 1, 2, 3. Es la pregunta de traza más común sobre recursión.</p>
<h3>Cuánto cuesta</h3>
<p>Si cada llamada hace <b>una</b> llamada interna, el total es proporcional a cuánto tarda la entrada en llegar al caso base: <code>n</code> llamadas restando 1, y solo unas \(\log_2 n\) dividiendo entre 2. Si cada llamada hace <b>dos</b>, las llamadas forman un árbol que se duplica en cada nivel.</p>
<svg viewBox="0 0 340 200" role="img" aria-label="Árbol de llamadas de fib(4): nueve llamadas en total, con fib(2) calculada dos veces">
<path d="M170 34 L95 60 M170 34 L265 60 M95 80 L55 106 M95 80 L140 106 M265 80 L230 106 M265 80 L300 106 M55 126 L30 152 M55 126 L80 152" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text font-size="14" text-anchor="middle" fill="currentColor" stroke="none"><tspan x="170" y="29">fib(4)</tspan><tspan x="95" y="75">fib(3)</tspan><tspan x="140" y="121">fib(1)</tspan><tspan x="230" y="121">fib(1)</tspan><tspan x="300" y="121">fib(0)</tspan><tspan x="30" y="167">fib(1)</tspan><tspan x="80" y="167">fib(0)</tspan></text>
<text font-size="14" text-anchor="middle" fill="#ffc07a" stroke="none"><tspan x="265" y="75">fib(2)</tspan><tspan x="55" y="121">fib(2)</tspan></text>
<text x="170" y="194" font-size="13" text-anchor="middle" fill="#ffc07a" stroke="none">fib(2) se calcula dos veces</text>
</svg>
<p>Con <code>fib</code>, la cantidad de llamadas cumple \(C(n) = C(n-1) + C(n-2) + 1\): son 9 para <code>fib(4)</code>, 177 para <code>fib(10)</code> y 2,692,537 para <code>fib(30)</code>. El trabajo crece de forma exponencial porque los mismos subproblemas se recalculan una y otra vez.</p>
<h3>Memoization</h3>
<p>La solución es guardar cada resultado la primera vez que se calcula:</p>
${code(R`memo = {}
def fib(n):
    if n in memo:
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]`)}
<p>Ahora cada valor se calcula una sola vez y <code>fib(30)</code> necesita 59 llamadas. Sirve siempre que la función dependa solo de sus argumentos y los subproblemas se repitan.</p>
<h3>Revisar una función recursiva sin ejecutarla</h3>
<p>Tres chequeos bastan para decidir si una función recursiva está bien, y sirven también cuando el examen pregunta "is this function correct?":</p>
<ol><li>El caso base devuelve un valor del mismo tipo que el paso recursivo: si el paso devuelve una lista, el caso base devuelve <code>[]</code> y no 0.</li>
<li>Cada llamada interna recibe una entrada estrictamente más pequeña, y esa cadena pasa por el caso base sin saltárselo.</li>
<li>Suponiendo que la llamada interna devuelve lo correcto, la línea del <code>return</code> arma la respuesta correcta para la entrada actual.</li></ol>
<h3>El límite de la pila</h3>
<p>Python permite alrededor de 1000 llamadas anidadas. Una recursión correcta que baja de uno en uno, como <code>s(5000)</code>, lanza <code>RecursionError</code> igual que una sin caso base. Para repeticiones lineales simples conviene un bucle. La recursión rinde cuando el problema se parte en mitades o tiene forma anidada: listas dentro de listas, carpetas dentro de carpetas.</p>
<h3>Cómo aparece en el examen</h3>
<p>"What does <code>mystery(n)</code> return?": escribe la cadena de llamadas hacia abajo hasta el caso base y luego resuelve de abajo hacia arriba, anotando cada valor devuelto. "How many calls are made?": cuenta los nodos del árbol, incluida la primera llamada. "Write a recursive function, no loops allowed": responde las tres preguntas por escrito antes de programar, y revisa que cada camino termine en <code>return</code>.</p>`,
ex:[
[R`Traza de bajada y subida`,R`What does <code>sd(472)</code> return? Show every call.${code(R`def sd(n):
    if n < 10:
        return n
    return n % 10 + sd(n // 10)`)}`,
R`<p><b>Bajada.</b> Cada llamada separa el último dígito y pasa el resto:</p>
<ul><li><code>sd(472)</code> queda esperando: 2 + <code>sd(47)</code></li>
<li><code>sd(47)</code> queda esperando: 7 + <code>sd(4)</code></li>
<li><code>sd(4)</code> es caso base: devuelve 4</li></ul>
<p><b>Subida.</b> <code>sd(47)</code> devuelve 7 + 4 = 11. <code>sd(472)</code> devuelve 2 + 11 = <b>13</b>.</p>
<p>Es la suma de los dígitos, con tres llamadas: una por dígito. Las tres preguntas: el caso más pequeño es un número de un dígito; se achica con <code>n // 10</code>; al resultado del resto le falta sumar el último dígito, <code>n % 10</code>.</p>`],
[R`Imprimir antes y después`,R`What does <code>f(3)</code> print?${code(R`def f(n):
    if n == 0:
        return
    print(n)
    f(n - 1)
    print(n)`)}`,
R`<p>Cada llamada imprime su <code>n</code> dos veces: una antes de bajar y otra cuando la llamada interna ya volvió.</p>
<ol><li><code>f(3)</code> imprime 3 y llama a <code>f(2)</code>.</li>
<li><code>f(2)</code> imprime 2 y llama a <code>f(1)</code>.</li>
<li><code>f(1)</code> imprime 1 y llama a <code>f(0)</code>, que vuelve sin hacer nada.</li>
<li><code>f(1)</code> continúa: imprime 1 y termina.</li>
<li><code>f(2)</code> continúa: imprime 2. Luego <code>f(3)</code> imprime 3.</li></ol>
<p>Salida, una por línea: <b>3 2 1 1 2 3</b>. La primera mitad es la bajada y la segunda, la subida. Cada marco conservó su propio <code>n</code> mientras esperaba.</p>`],
[R`Escribir con las tres preguntas`,R`Without loops, write <code>rev(s)</code>, which returns the string <code>s</code> reversed, and <code>count(L, x)</code>, which returns how many times <code>x</code> appears in the list <code>L</code>.`,
R`<p><b>rev.</b> Lo más pequeño: el texto vacío, que invertido es él mismo. Se achica quitando la primera letra. Si ya tengo el resto invertido, falta poner la primera letra <b>al final</b>.</p>
${code(R`def rev(s):
    if s == "":
        return ""
    return rev(s[1:]) + s[0]`)}
<p><code>rev("abc")</code> es <code>rev("bc") + "a"</code>, que es <code>"cb" + "a"</code>.</p>
<p><b>count.</b> Lo más pequeño: la lista vacía, donde hay 0 apariciones. Se achica quitando el primero. Al conteo del resto le falta sumar 1 si el primero es <code>x</code>.</p>
${code(R`def count(L, x):
    if L == []:
        return 0
    if L[0] == x:
        return 1 + count(L[1:], x)
    return count(L[1:], x)`)}
<p><code>count([3, 1, 3, 3, 2], 3)</code> devuelve 3. Fíjate en que <code>x</code> viaja sin cambios en cada llamada: solo se achica la lista.</p>`],
[R`Función misteriosa`,R`What does <code>m(7, 13)</code> return, and how many calls are made in total? What does <code>m</code> compute in general?${code(R`def m(a, b):
    if b == 0:
        return 0
    if b % 2 == 0:
        return m(a + a, b // 2)
    return a + m(a + a, b // 2)`)}`,
R`<p>Escribe la cadena. En cada paso <code>a</code> se duplica y <code>b</code> se divide entre 2; cuando <code>b</code> es impar, además se suma <code>a</code>.</p>
<table><thead><tr><th>llamada</th><th>b</th><th>aporta</th></tr></thead><tbody>
<tr><td>m(7, 13)</td><td>impar</td><td>7</td></tr><tr><td>m(14, 6)</td><td>par</td><td>nada</td></tr><tr><td>m(28, 3)</td><td>impar</td><td>28</td></tr><tr><td>m(56, 1)</td><td>impar</td><td>56</td></tr><tr><td>m(112, 0)</td><td>caso base</td><td>0</td></tr></tbody></table>
<p>Subiendo: 0, 56, 84, 84, 91. Devuelve <b>91</b> con <b>5</b> llamadas.</p>
<p>91 es 7 × 13: la función multiplica usando solo sumas y mitades. Como <code>b</code> se divide entre 2 en cada llamada, el número de llamadas crece como \(\log_2 b\), no como \(b\).</p>`],
[R`Contar llamadas y memoizar`,R`You climb a staircase of <code>n</code> steps taking 1 or 2 steps at a time. <code>ways(n)</code> counts the different ways.${code(R`def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)`)}(a) Why is the recursive step correct? (b) Compute <code>ways(5)</code>. (c) How many calls does <code>ways(5)</code> make? (d) Add memoization.`,
R`<p><b>(a)</b> El primer movimiento es de 1 escalón (quedan <code>n - 1</code>) o de 2 (quedan <code>n - 2</code>). Son casos que no se pisan y cubren todo, así que se suman.</p>
<p><b>(b)</b> De abajo hacia arriba: ways(0) = 1, ways(1) = 1, luego 2, 3, 5 y <b>8</b>.</p>
<p><b>(c)</b> Las llamadas cumplen \(C(n) = C(n-1) + C(n-2) + 1\) con \(C(0)=C(1)=1\): 1, 1, 3, 5, 9 y <b>15</b>.</p>
<p><b>(d)</b></p>
${code(R`memo = {}
def ways(n):
    if n <= 1:
        return 1
    if n not in memo:
        memo[n] = ways(n - 1) + ways(n - 2)
    return memo[n]`)}
<p>Con el diccionario, <code>ways(5)</code> hace 9 llamadas en vez de 15. Para <code>n = 30</code> la diferencia es de 59 contra más de dos millones.</p>`]
],
mist:[
[R`Olvidar el <code>return</code> en el paso recursivo`,R`Escribir <code>L[0] + total(L[1:])</code> sin <code>return</code> calcula el valor y lo bota: la función devuelve <code>None</code>. Un nivel más arriba aparece un <code>TypeError</code> al intentar sumar un entero con <code>None</code>. Cada camino de la función, base y recursivo, termina en <code>return</code>.`],
[R`Un paso que salta por encima del caso base`,R`Con caso base <code>n == 0</code> y paso <code>g(n - 2)</code>, una entrada impar pasa de 1 a −1 y sigue bajando hasta el <code>RecursionError</code>. Revisa que <b>toda</b> entrada válida llegue al caso base, o hazlo más amplio: <code>n &lt;= 0</code>.`],
[R`Poner un solo caso base cuando el paso necesita dos`,R`Si <code>fib</code> se llama con <code>n - 1</code> y <code>n - 2</code>, hacen falta respuestas directas para 0 y para 1. Con solo <code>if n == 0</code>, la llamada <code>fib(1)</code> pide <code>fib(-1)</code> y no termina. Por eso el caso base se escribe <code>n &lt; 2</code>.`],
[R`Creer que todas las llamadas comparten las mismas variables`,R`Cada llamada tiene su propio <code>n</code>. Cuando la llamada interna vuelve, el <code>n</code> de este marco sigue valiendo lo mismo que antes de llamar. Si en tu traza "el <code>n</code>" queda en 0 después de bajar, estás usando una sola columna para lo que son varios marcos.`],
[R`Llamar dos veces a lo mismo`,R`<code>return q(n - 1) + q(n - 1)</code> vuelve exponencial una función que podía ser lineal: para <code>n = 5</code> son 31 llamadas, contra 5 con <code>return 2 * q(n - 1)</code>. Si necesitas el mismo resultado dos veces, guárdalo en una variable.`]
],
fr:[
[R`(a) Write a recursive function <code>binary(n)</code> that returns the binary representation of a non-negative integer as a string, without loops and without <code>bin</code>. Example: <code>binary(13)</code> returns <code>"1101"</code>.<br>(b) Trace <code>binary(13)</code>, showing each call and each returned value.<br>(c) How many calls does <code>binary(n)</code> make, roughly, as a function of <code>n</code>?`,10,
R`<p><b>(a)</b> El último dígito binario de <code>n</code> es <code>n % 2</code>, y los anteriores son la representación de <code>n // 2</code>. Los casos más pequeños son 0 y 1, que ya son su propia representación.</p>
${code(R`def binary(n):
    if n < 2:
        return str(n)
    return binary(n // 2) + str(n % 2)`)}
<p><b>(b)</b></p>
<table><thead><tr><th>llamada</th><th>espera</th><th>devuelve</th></tr></thead><tbody>
<tr><td>binary(13)</td><td>binary(6) + "1"</td><td>"1101"</td></tr>
<tr><td>binary(6)</td><td>binary(3) + "0"</td><td>"110"</td></tr>
<tr><td>binary(3)</td><td>binary(1) + "1"</td><td>"11"</td></tr>
<tr><td>binary(1)</td><td>caso base</td><td>"1"</td></tr></tbody></table>
<p><b>(c)</b> <code>n</code> se divide entre 2 en cada llamada, así que son alrededor de \(\log_2 n\) llamadas: 4 para 13, y solo unas 20 para un millón.</p>
<p><b>Puntos.</b> Caso base que cubre 0 y 1: 2. Achicar con <code>n // 2</code>: 2. Pegar el dígito <b>después</b> de la llamada, como texto: 2. Traza con los cuatro valores devueltos: 3. Orden logarítmico: 1.</p>`],
[R`${code(R`def mystery(L):
    if len(L) == 0:
        return 0
    if L[0] % 2 == 0:
        return L[0] + mystery(L[1:])
    return mystery(L[1:])`)}(a) What does <code>mystery([4, 7, 10, 3, 2])</code> return? Show the chain of calls.<br>(b) How many calls are made in total?<br>(c) Describe in one sentence what the function computes.<br>(d) What would it return if the first <code>return 0</code> were changed to <code>return 1</code>?`,10,
R`<p><b>(a)</b> La lista pierde su primer elemento en cada llamada, y solo los pares aportan:</p>
<ul><li><code>mystery([4, 7, 10, 3, 2])</code>: 4 + lo que siga</li>
<li><code>mystery([7, 10, 3, 2])</code>: no aporta</li>
<li><code>mystery([10, 3, 2])</code>: 10 + lo que siga</li>
<li><code>mystery([3, 2])</code>: no aporta</li>
<li><code>mystery([2])</code>: 2 + lo que siga</li>
<li><code>mystery([])</code>: 0</li></ul>
<p>Subiendo: 0, 2, 2, 12, 12, <b>16</b>.</p>
<p><b>(b)</b> <b>6</b>: una por cada elemento y una más para la lista vacía.</p>
<p><b>(c)</b> Devuelve la suma de los elementos pares de la lista.</p>
<p><b>(d)</b> El caso base se alcanza exactamente una vez, al final de la cadena, así que todo resultado subiría en 1: devolvería 17.</p>
<p><b>Puntos.</b> Cadena de llamadas: 3. Valor 16: 2. Seis llamadas: 2. Descripción: 2. Efecto del cambio en el caso base: 1.</p>`],
[R`${code(R`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)`)}(a) Let \(C(n)\) be the total number of calls made by <code>fib(n)</code>, counting the first one. Write a recurrence for \(C(n)\) and use it to find \(C(5)\) and \(C(6)\).<br>(b) Rewrite <code>fib</code> with memoization, using a dictionary.<br>(c) Explain why the memoized version makes a number of calls proportional to <code>n</code>.`,10,
R`<p><b>(a)</b> Una llamada con \(n \ge 2\) se cuenta a sí misma y a todo lo que generan sus dos llamadas internas: \(C(n) = 1 + C(n-1) + C(n-2)\), con \(C(0) = C(1) = 1\).</p>
<table><thead><tr><th>n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>C(n)</td><td>1</td><td>1</td><td>3</td><td>5</td><td>9</td><td>15</td><td>25</td></tr></tbody></table>
<p><b>(b)</b></p>
${code(R`memo = {}
def fib(n):
    if n in memo:
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]`)}
<p><b>(c)</b> Cada valor de 2 a <code>n</code> se calcula de verdad una sola vez. Cuando <code>fib(k)</code> pide <code>fib(k - 2)</code>, ese valor ya quedó guardado durante el cálculo de <code>fib(k - 1)</code>, así que la segunda llamada responde de inmediato sin abrir otra rama. Cada nivel hace a lo sumo dos llamadas. Con esta versión, <code>fib(6)</code> hace 11 llamadas en lugar de 25.</p>
<p><b>Puntos.</b> Recurrencia con el +1 y los casos base: 3. \(C(5) = 15\) y \(C(6) = 25\): 2. Versión memoizada: consultar antes de calcular 1, guardar antes de devolver 1, casos base 1. Explicación: 2.</p>`],
[R`(a) Write a recursive function <code>maximum(L, lo, hi)</code> that returns the largest element of <code>L</code> between positions <code>lo</code> and <code>hi</code> inclusive, by splitting the range in two halves. No loops, no <code>max</code>.<br>(b) How many calls are made for a list of 8 elements?<br>(c) For a list of 5000 elements, a version that recurses on <code>L[1:]</code> raises <code>RecursionError</code>, but this one does not. Explain why.`,10,
R`<p><b>(a)</b> Lo más pequeño es un rango de un solo elemento. El rango se parte por la mitad, y el máximo del total es el mayor entre los máximos de las dos mitades.</p>
${code(R`def maximum(L, lo, hi):
    if lo == hi:
        return L[lo]
    mid = (lo + hi) // 2
    left = maximum(L, lo, mid)
    right = maximum(L, mid + 1, hi)
    if left > right:
        return left
    return right`)}
<p>Se llama con <code>maximum(L, 0, len(L) - 1)</code>. Cada resultado se guarda en una variable para no repetir la llamada.</p>
<p><b>(b)</b> El árbol tiene 8 hojas (rangos de un elemento), y encima 4, 2 y 1 llamadas: <b>15</b> en total. En general son \(2n - 1\).</p>
<p><b>(c)</b> Lo que limita Python es la <b>profundidad</b>: cuántas llamadas están en pausa al mismo tiempo. Quitando un elemento por llamada, la profundidad llega a 5000 y supera el límite cercano a 1000. Partiendo en mitades, el rango se reduce a la mitad en cada nivel y la profundidad es de unos 13 niveles, aunque el total de llamadas sea 9999. Cuando una mitad termina, sus marcos se liberan antes de empezar con la otra.</p>
<p><b>Puntos.</b> Caso base de un elemento: 2. Mitades <code>lo..mid</code> y <code>mid + 1..hi</code> sin solaparse: 2. Combinar con una comparación: 1. 15 llamadas: 2. Distinguir profundidad de total de llamadas: 3.</p>`]
],
cards:[
[R`Las tres preguntas para escribir una función recursiva`,R`¿Cuál es la entrada más pequeña y su respuesta? ¿Cómo achico el problema? Con la respuesta del achicado, ¿qué me falta?`],
[R`¿Qué código corre en la bajada y cuál en la subida?`,R`Lo escrito antes de la llamada recursiva corre en la bajada. Lo escrito después corre en la subida, en orden inverso.`],
[R`Formas comunes de achicar la entrada`,R`<code>n - 1</code>, <code>n // 2</code>, <code>n // 10</code>, <code>L[1:]</code>, <code>s[1:-1]</code>, o un rango <code>lo..hi</code> partido en mitades.`],
[R`Recurrencia de las llamadas de <code>fib(n)</code> sin memoization`,R`\(C(n) = C(n-1) + C(n-2) + 1\), con \(C(0)=C(1)=1\). Da 9 para n = 4, 15 para n = 5 y crece de forma exponencial.`],
[R`Patrón de memoization con diccionario`,R`Si el argumento ya está en <code>memo</code>, devuelve lo guardado. Si no, calcula, guarda en <code>memo[n]</code> y devuelve.`],
[R`Dos causas de <code>RecursionError</code>`,R`El caso base nunca se alcanza, o la recursión es correcta pero necesita más de unas 1000 llamadas anidadas.`],
[R`Profundidad al restar 1 y al dividir entre 2`,R`Restando 1: profundidad <code>n</code>. Dividiendo entre 2: alrededor de \(\log_2 n\).`],
[R`¿Qué devuelve una función recursiva si olvidas el <code>return</code> del paso?`,R`<code>None</code>. El valor se calcula y se pierde, y el nivel de arriba suele fallar con <code>TypeError</code>.`],
[R`¿Cuándo conviene recursión y cuándo un bucle?`,R`Recursión: el problema se parte en mitades o tiene forma anidada. Bucle: una repetición lineal simple, sobre todo si es larga.`]
],
q:[
[R`What does <code>h(2024)</code> return?${code(R`def h(n):
    if n < 10:
        return 1
    return 1 + h(n // 10)`)}`,[R`4`,R`3`,R`8`,R`202`],R`Cuenta un 1 por cada dígito: 2024, 202, 20 y 2. La suma de dígitos sería 8, pero aquí nunca se suma <code>n % 10</code>.`],
[R`What does <code>up(2)</code> print?${code(R`def up(n):
    if n == 0:
        print("go")
        return
    up(n - 1)
    print(n)`)}`,[R`go, 1, 2`,R`2, 1, go`,R`1, 2, go`,R`go, 2, 1`],R`Nada se imprime en la bajada. El caso base imprime primero, y después cada llamada imprime su <code>n</code> al volver, de la más profunda a la primera.`],
[R`What is <code>p(5)</code>?${code(R`def p(n):
    if n == 0:
        return 1
    return 2 * p(n - 1)`)}`,[R`32`,R`10`,R`16`,R`64`],R`Duplica una vez por cada nivel desde el caso base, que vale 1: \(2^5\).`],
[R`What does <code>w(4)</code> return?${code(R`def w(n):
    if n == 0:
        return ""
    return w(n - 1) + str(n)`)}`,[R`"1234"`,R`"4321"`,R`"10"`,R`"4"`],R`El texto de la llamada interna va primero y el <code>n</code> propio se pega al final: "1", "12", "123", "1234".`],
[R`What does <code>k(48, 18)</code> return?${code(R`def k(a, b):
    if b == 0:
        return a
    return k(b, a % b)`)}`,[R`6`,R`0`,R`18`,R`12`],R`La cadena es k(48, 18), k(18, 12), k(12, 6), k(6, 0). Es el algoritmo de Euclides en versión recursiva.`],
[R`What does <code>t(10)</code> return?${code(R`def t(n):
    if n <= 0:
        return 0
    return n + t(n - 3)`)}`,[R`22`,R`21`,R`18`,R`55`],R`10 + 7 + 4 + 1. La llamada con −2 es el caso base y aporta 0; el 1 sí se suma.`],
[R`What does <code>a(4)</code> return?${code(R`def a(n):
    if n == 0:
        return []
    return a(n - 1) + [n * n]`)}`,[R`[1, 4, 9, 16]`,R`[16, 9, 4, 1]`,R`[0, 1, 4, 9]`,R`30`],R`Cada nivel agrega su cuadrado al final de lo que devuelve el nivel de abajo. El caso base aporta una lista vacía, no un 0.`],
[R`What does <code>e(64)</code> return?${code(R`def e(n):
    if n == 1:
        return 0
    return 1 + e(n // 2)`)}`,[R`6`,R`7`,R`32`,R`5`],R`Cuenta cuántas veces se divide 64 entre 2 hasta llegar a 1. Hay 7 llamadas, pero la última devuelve 0.`],
[R`What does <code>x(5)</code> print?${code(R`def x(n):
    print(n)
    if n > 1:
        x(n // 2)
    print(n)`)}`,[R`5, 2, 1, 1, 2, 5`,R`5, 2, 1`,R`1, 2, 5`,R`5, 2, 1, 2, 5`],R`Cada llamada imprime su <code>n</code> al entrar y al salir. La más profunda, con 1, también imprime dos veces.`],
[R`What prints?${code(R`def total(L):
    if L == []:
        return 0
    L[0] + total(L[1:])

print(total([4]))`)}`,[R`None`,R`4`,R`0`,R`TypeError`],R`La suma 4 + 0 se calcula, pero falta el <code>return</code>. Con dos o más elementos sí habría <code>TypeError</code>, al sumar con <code>None</code>.`],
[R`How many calls does <code>q(5)</code> make in total, counting the first?${code(R`def q(n):
    if n <= 1:
        return 1
    return q(n - 1) + q(n - 1)`)}`,[R`31`,R`16`,R`9`,R`5`],R`Cada llamada con \(n \gt 1\) genera dos: 1 + 2 + 4 + 8 + 16. El valor devuelto es 16, pero las llamadas son 31.`],
[R`What happens when <code>g(6)</code> is called?${code(R`def g(n):
    if n == 1:
        return 1
    return n * g(n - 2)`)}`,[R`RecursionError`,R`It returns 48`,R`It returns 0`,R`It returns 46`],R`6, 4, 2, 0, −2... El caso base exige exactamente 1 y un número par nunca pasa por ahí.`]
]
};
PLUS.c7={
d:R`<h3>Qué mide Big O</h3>
<p>Para comparar algoritmos se cuenta cuántos pasos básicos hacen en función del tamaño de la entrada, \(n\), y se mira cómo <b>crece</b> esa cuenta. El tiempo en segundos depende de la computadora; la forma del crecimiento depende solo del algoritmo. La prueba práctica es duplicar \(n\) y ver qué le pasa al trabajo.</p>
<table><thead><tr><th>Orden</th><th>Al duplicar n</th><th>Pasos con n = 1,000,000</th></tr></thead><tbody>
<tr><td>\(\Theta(1)\)</td><td>no cambia</td><td>1</td></tr>
<tr><td>\(\Theta(\log n)\)</td><td>suma un paso</td><td>20</td></tr>
<tr><td>\(\Theta(n)\)</td><td>se duplica</td><td>un millón</td></tr>
<tr><td>\(\Theta(n \log n)\)</td><td>algo más del doble</td><td>20 millones</td></tr>
<tr><td>\(\Theta(n^2)\)</td><td>se cuadruplica</td><td>un billón (\(10^{12}\))</td></tr></tbody></table>
<svg viewBox="0 0 340 220" role="img" aria-label="Curvas de crecimiento: log n casi plana, n recta, n log n curvándose hacia arriba y n al cuadrado disparándose">
<path d="M40 20 V190 H325" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M57.5 190 L75 187.5 L92.5 186 L110 185 L127.5 184.2 L145 183.5 L162.5 183 L180 182.5 L197.5 182.1 L215 181.7 L232.5 181.4 L250 181 L267.5 180.7 L285 180.5 L302.5 180.2 L320 180" fill="none" stroke="#a2e8a6" stroke-width="2.5"/>
<path d="M40 190 L320 150" fill="none" stroke="#6db5ff" stroke-width="2.5"/>
<path d="M57.5 190 L75 185 L92.5 178.1 L110 170 L127.5 161 L145 151.2 L162.5 140.9 L180 130 L197.5 118.7 L215 107 L232.5 94.9 L250 82.5 L267.5 69.7 L285 56.7 L302.5 43.5 L320 30" fill="none" stroke="#d09bff" stroke-width="2.5"/>
<path d="M40 190 L48.8 189.4 L57.5 187.5 L66.2 184.4 L75 180 L83.8 174.4 L92.5 167.5 L101.2 159.4 L110 150 L118.8 139.4 L127.5 127.5 L136.2 114.4 L145 100 L153.8 84.4 L162.5 67.5 L171.2 49.4 L180 30" fill="none" stroke="#ffc07a" stroke-width="2.5"/>
<text x="150" y="34" font-size="14" text-anchor="end" fill="#ffc07a" stroke="none">n²</text>
<text x="300" y="30" font-size="14" text-anchor="end" fill="#d09bff" stroke="none">n log n</text>
<text x="322" y="142" font-size="14" text-anchor="end" fill="#6db5ff" stroke="none">n</text>
<text x="322" y="174" font-size="14" text-anchor="end" fill="#a2e8a6" stroke="none">log n</text>
<text x="44" y="14" font-size="13" fill="currentColor" stroke="none">pasos</text>
<text x="182" y="210" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">tamaño de la entrada n</text>
</svg>
<p>\(O\) es una cota superior: decir que la búsqueda lineal es \(O(n^2)\) es cierto pero inútil. En los exámenes se pide la cota <b>más ajustada</b> (tightest bound), que se escribe \(\Theta\).</p>
<h3>Reglas para analizar código</h3>
<ul><li><b>Se descartan constantes y términos menores.</b> \(3n^2 + 5n + 100\) es \(\Theta(n^2)\): para \(n\) grande, el término mayor domina.</li>
<li><b>Bloques seguidos se suman</b>, y gana el mayor. Un bucle de \(n\) y luego otro de \(n\) son \(2n\), o sea \(\Theta(n)\).</li>
<li><b>Bucles anidados se multiplican</b>, pero solo si las vueltas del de adentro dependen de \(n\). Un bucle interno de 100 vueltas es una constante.</li>
<li><b>Si la variable se multiplica o divide por una constante</b> en cada vuelta, ese bucle da \(\Theta(\log n)\) vueltas.</li>
<li>Un bucle interno <code>range(i)</code> suma \(0 + 1 + \dots + (n-1) = \frac{n(n-1)}{2}\), que sigue siendo \(\Theta(n^2)\).</li></ul>
<h3>Costos escondidos en Python</h3>
<p>Algunas operaciones parecen un solo paso y por dentro recorren los datos: <code>x in lista</code>, <code>lista.index(x)</code>, <code>lista.insert(0, x)</code>, <code>lista.pop(0)</code>, <code>min</code>, <code>sum</code> y los cortes como <code>L[1:]</code> son \(\Theta(n)\). En cambio <code>lista.append(x)</code>, <code>lista[i]</code>, <code>len(lista)</code> y <code>x in conjunto</code> o <code>x in diccionario</code> son \(\Theta(1)\). Un único <code>for</code> con un <code>x in lista</code> adentro ya es \(\Theta(n^2)\).</p>
<h3>Búsqueda lineal y binaria</h3>
<p>La búsqueda lineal (linear search) revisa uno por uno: \(\Theta(n)\) en el peor caso, y funciona con cualquier lista. La binaria (binary search) exige datos ordenados y mantiene un rango donde todavía puede estar el objetivo:</p>
<pre>set lo to the first position and hi to the last
while lo is not past hi:
    mid is the middle position between lo and hi
    if the element at mid is the target: answer mid
    if it is smaller than the target: lo becomes mid + 1
    otherwise: hi becomes mid - 1
the target is not in the list</pre>
<p>Cada comparación descarta la mitad del rango, así que el máximo de comparaciones es \(\lfloor \log_2 n \rfloor + 1\). Los detalles que se pierden en examen son el <code>+ 1</code> y el <code>- 1</code>: sin ellos el rango puede dejar de achicarse y el bucle no termina.</p>
<h3>Tres ordenamientos</h3>
<ul><li><b>Selection sort.</b> En la pasada \(i\) busca el mínimo de la parte sin ordenar y lo intercambia a la posición \(i\). Hace siempre \(\frac{n(n-1)}{2}\) comparaciones, esté como esté la lista: \(\Theta(n^2)\).</li>
<li><b>Insertion sort.</b> Toma el siguiente elemento y lo desliza hacia la izquierda hasta su lugar entre los ya ordenados. Peor caso (lista al revés): \(\Theta(n^2)\). Mejor caso (ya ordenada): \(n-1\) comparaciones, \(\Theta(n)\).</li>
<li><b>Merge sort.</b> Parte en dos mitades, ordena cada una de forma recursiva y las mezcla (merge) en una pasada lineal. Hay \(\log_2 n\) niveles con \(n\) de trabajo en cada uno: \(\Theta(n \log n)\) siempre, a cambio de memoria extra.</li></ul>
<h3>Mejor y peor caso</h3>
<p>Un mismo algoritmo puede tardar distinto según la entrada: la búsqueda lineal encuentra el objetivo en 1 paso si está primero y en \(n\) si está último. Si el enunciado no dice nada, se pregunta por el <b>peor caso</b> (worst case).</p>
<h3>Cómo aparece en el examen</h3>
<p>"Give the tightest bound": cuenta las vueltas de cada bucle con las reglas de arriba y busca llamadas con costo escondido. "Show the list after each pass": aplica el algoritmo de forma mecánica, una pasada por línea, sin saltarte las pasadas en que nada cambia. "How many comparisons?": usa las fórmulas, \(\frac{n(n-1)}{2}\) para selection sort y \(\lfloor \log_2 n \rfloor + 1\) para el máximo de la búsqueda binaria. Y la pregunta de escala: si un algoritmo \(\Theta(n^2)\) tarda 2 segundos con \(n\) datos, con \(4n\) tarda \(4^2 = 16\) veces más.</p>`,
ex:[
[R`Clasificar fragmentos`,R`Give the tightest bound, in terms of <code>n</code>, for the number of times <code>work()</code> runs.${code(R`# (a)
for i in range(n):
    work()
for j in range(n):
    work()

# (b)
for i in range(n):
    for j in range(100):
        work()

# (c)
for i in range(n):
    for j in range(i):
        work()

# (d)
for i in range(0, n, 2):
    for j in range(n):
        work()`)}`,
R`<p><b>(a)</b> Dos bucles seguidos: \(n + n = 2n\). La constante se descarta: \(\Theta(n)\).</p>
<p><b>(b)</b> El bucle interno siempre da 100 vueltas, no depende de \(n\): \(100n\), que es \(\Theta(n)\).</p>
<p><b>(c)</b> Las vueltas internas son 0, 1, 2, ..., \(n-1\). Suman \(\frac{n(n-1)}{2}\): \(\Theta(n^2)\). Hacer la mitad del trabajo no cambia el orden.</p>
<p><b>(d)</b> El bucle de afuera da \(n/2\) vueltas y el de adentro \(n\): \(\frac{n^2}{2}\), que es \(\Theta(n^2)\).</p>`],
[R`Traza de búsqueda binaria`,R`Trace binary search on <code>[3, 8, 12, 17, 21, 30, 42, 56, 77]</code> looking for 30, and then for 60. Show <code>lo</code>, <code>hi</code> and <code>mid</code> at each step.`,
R`<p>Las posiciones van de 0 a 8 y <code>mid = (lo + hi) // 2</code>.</p>
<p><b>Buscando 30.</b></p>
<table><thead><tr><th>lo</th><th>hi</th><th>mid</th><th>L[mid]</th><th>decisión</th></tr></thead><tbody>
<tr><td>0</td><td>8</td><td>4</td><td>21</td><td>menor que 30: lo = 5</td></tr>
<tr><td>5</td><td>8</td><td>6</td><td>42</td><td>mayor que 30: hi = 5</td></tr>
<tr><td>5</td><td>5</td><td>5</td><td>30</td><td>encontrado en la posición 5</td></tr></tbody></table>
<p><b>Buscando 60.</b></p>
<table><thead><tr><th>lo</th><th>hi</th><th>mid</th><th>L[mid]</th><th>decisión</th></tr></thead><tbody>
<tr><td>0</td><td>8</td><td>4</td><td>21</td><td>lo = 5</td></tr>
<tr><td>5</td><td>8</td><td>6</td><td>42</td><td>lo = 7</td></tr>
<tr><td>7</td><td>8</td><td>7</td><td>56</td><td>lo = 8</td></tr>
<tr><td>8</td><td>8</td><td>8</td><td>77</td><td>mayor que 60: hi = 7</td></tr></tbody></table>
<p>Ahora <code>lo</code> (8) pasó a <code>hi</code> (7): el rango está vacío y 60 no está. Fueron 4 comparaciones, el máximo para 9 elementos: \(\lfloor \log_2 9 \rfloor + 1 = 4\).</p>`],
[R`Pasada por pasada`,R`Show the list after each pass of selection sort and of insertion sort on <code>[29, 10, 14, 37, 13]</code>.`,
R`<p><b>Selection sort.</b> En cada pasada, el mínimo de lo que falta va a su posición con un intercambio.</p>
<table><thead><tr><th>pasada</th><th>mínimo del resto</th><th>lista</th></tr></thead><tbody>
<tr><td>1</td><td>10, se cambia con 29</td><td>[10, 29, 14, 37, 13]</td></tr>
<tr><td>2</td><td>13, se cambia con 29</td><td>[10, 13, 14, 37, 29]</td></tr>
<tr><td>3</td><td>14, ya está en su lugar</td><td>[10, 13, 14, 37, 29]</td></tr>
<tr><td>4</td><td>29, se cambia con 37</td><td>[10, 13, 14, 29, 37]</td></tr></tbody></table>
<p>Comparaciones: 4 + 3 + 2 + 1 = 10.</p>
<p><b>Insertion sort.</b> En cada pasada, el siguiente elemento se desliza a su lugar entre los de la izquierda.</p>
<table><thead><tr><th>pasada</th><th>se inserta</th><th>lista</th></tr></thead><tbody>
<tr><td>1</td><td>10</td><td>[10, 29, 14, 37, 13]</td></tr>
<tr><td>2</td><td>14</td><td>[10, 14, 29, 37, 13]</td></tr>
<tr><td>3</td><td>37, no se mueve</td><td>[10, 14, 29, 37, 13]</td></tr>
<tr><td>4</td><td>13, cruza tres elementos</td><td>[10, 13, 14, 29, 37]</td></tr></tbody></table>
<p>Para distinguirlos en un examen: selection deja ordenado y <b>definitivo</b> el principio de la lista desde la primera pasada; insertion mantiene ordenado el principio, pero con elementos que todavía pueden moverse.</p>`],
[R`Bucles que engañan`,R`Give the tightest bound for the number of times <code>work()</code> runs in each fragment.${code(R`# (a)
i = 1
while i < n:
    for j in range(i):
        work()
    i *= 2

# (b)
for i in range(n):
    j = 1
    while j < n:
        work()
        j *= 2`)}`,
R`<p><b>(a)</b> Parece "bucle logarítmico por bucle lineal", pero el de adentro no da \(n\) vueltas: da <code>i</code> vueltas, y <code>i</code> vale 1, 2, 4, 8, ... El total es \(1 + 2 + 4 + \dots\) hasta la última potencia de 2 menor que \(n\). Esa suma es menor que \(2n\): cada término es igual a todos los anteriores juntos más uno. Resultado: \(\Theta(n)\). Con \(n = 1024\) son 1023 llamadas.</p>
<p><b>(b)</b> Aquí el bucle interno sí hace lo mismo en cada vuelta del externo: <code>j</code> se duplica hasta llegar a \(n\), unas \(\log_2 n\) veces. Total: \(n \log_2 n\), es decir \(\Theta(n \log n)\). Con \(n = 1024\) son 10,240 llamadas.</p>
<p>La regla "anidados se multiplican" solo vale tal cual cuando el bucle interno da la misma cantidad de vueltas cada vez. Si no, hay que sumar.</p>`],
[R`El costo que no se ve`,R`<code>A</code> and <code>B</code> are lists of 100,000 ticker symbols each. This code finds the symbols that appear in both. Give its worst-case tightest bound, estimate the number of comparisons, and make it faster.${code(R`common = []
for x in A:
    if x in B:
        common.append(x)`)}`,
R`<p>Hay un solo <code>for</code> visible, pero <code>x in B</code> sobre una lista es una búsqueda lineal. Con tamaños \(n\) y \(m\), el peor caso es \(\Theta(n \cdot m)\). Aquí son hasta \(10^5 \times 10^5 = 10^{10}\) comparaciones.</p>
<p>Arreglo: convertir <code>B</code> en un set una sola vez. Construirlo cuesta \(\Theta(m)\) y cada consulta pasa a tiempo constante en promedio.</p>
${code(R`in_b = set(B)
common = []
for x in A:
    if x in in_b:
        common.append(x)`)}
<p>Total: \(\Theta(n + m)\), unas 200,000 operaciones en vez de diez mil millones. Cambió una línea y el orden de crecimiento bajó de cuadrático a lineal.</p>`]
],
mist:[
[R`Dejar constantes y términos menores en la respuesta`,R`\(O(2n)\) y \(O(n^2 + n)\) no se dan como respuesta final. Se simplifican a \(\Theta(n)\) y \(\Theta(n^2)\): Big O describe la forma del crecimiento, y una constante o un término menor no la cambian.`],
[R`Asumir que dos bucles anidados siempre son \(n^2\)`,R`Depende de cuántas vueltas da el de adentro. Si son 100 fijas, el total es \(\Theta(n)\). Si su variable se duplica en cada vuelta, es \(\Theta(n \log n)\). Cuenta las vueltas de cada bucle antes de multiplicar.`],
[R`Contar solo los bucles que se ven`,R`<code>x in lista</code>, <code>lista.insert(0, x)</code>, <code>lista.pop(0)</code>, <code>sum</code>, <code>min</code> y los cortes recorren la lista por dentro. Un <code>for</code> con cualquiera de ellos adentro es \(\Theta(n^2)\).`],
[R`Dar una cota verdadera pero floja`,R`La búsqueda binaria "es \(O(n)\)" en sentido estricto, porque \(O\) solo dice "no crece más que". Pero la pregunta pide la cota más ajustada: \(\Theta(\log n)\). Elige siempre el orden exacto.`],
[R`Ordenar para hacer una sola búsqueda`,R`Ordenar cuesta \(\Theta(n \log n)\) y una búsqueda lineal cuesta \(\Theta(n)\). Ordenar primero solo conviene si después vas a buscar muchas veces: el costo de ordenar se reparte entre todas las búsquedas de \(\Theta(\log n)\).`]
],
fr:[
[R`A sorted list may contain duplicates. Write <code>first_occurrence(L, x)</code> that returns the index of the <b>first</b> position where <code>x</code> appears, or −1 if it is absent, in \(\Theta(\log n)\) time in the worst case. Trace it on <code>[1, 3, 3, 3, 5, 8, 8]</code> with <code>x = 3</code>. Explain why "find any occurrence with binary search, then walk left" does not meet the time requirement.`,10,
R`<p>La idea: al encontrar <code>x</code>, no detenerse. Se anota la posición como mejor candidata y se sigue buscando en la mitad izquierda.</p>
${code(R`def first_occurrence(L, x):
    lo = 0
    hi = len(L) - 1
    ans = -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if L[mid] == x:
            ans = mid
            hi = mid - 1
        elif L[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`)}
<table><thead><tr><th>lo</th><th>hi</th><th>mid</th><th>L[mid]</th><th>acción</th></tr></thead><tbody>
<tr><td>0</td><td>6</td><td>3</td><td>3</td><td>ans = 3, hi = 2</td></tr>
<tr><td>0</td><td>2</td><td>1</td><td>3</td><td>ans = 1, hi = 0</td></tr>
<tr><td>0</td><td>0</td><td>0</td><td>1</td><td>menor: lo = 1</td></tr></tbody></table>
<p>El rango queda vacío y devuelve <b>1</b>.</p>
<p>"Caminar hacia la izquierda" es un recorrido lineal. Si la lista tiene \(n\) copias del mismo valor, la búsqueda binaria cae en el medio y luego camina \(n/2\) pasos: el peor caso es \(\Theta(n)\).</p>
<p><b>Puntos.</b> Estructura de la búsqueda binaria con <code>lo</code>, <code>hi</code>, <code>mid</code>: 3. Seguir hacia la izquierda al encontrar, guardando el candidato: 3. Devolver −1 si no aparece: 1. Traza: 2. Contraejemplo para la variante lineal: 1.</p>`],
[R`Use the list <code>[5, 2, 9, 1, 6]</code>.<br>(a) Show the list after each pass of selection sort.<br>(b) Show the list after each pass of insertion sort.<br>(c) How many comparisons does selection sort make on 5 elements? On 1000 elements?<br>(d) If the input is already sorted, which of the two algorithms does less work, and how many comparisons does each make for 5 elements?`,10,
R`<p><b>(a)</b> Selection sort:</p>
<ol><li>mínimo 1, se cambia con 5: <code>[1, 2, 9, 5, 6]</code></li>
<li>mínimo 2, ya está: <code>[1, 2, 9, 5, 6]</code></li>
<li>mínimo 5, se cambia con 9: <code>[1, 2, 5, 9, 6]</code></li>
<li>mínimo 6, se cambia con 9: <code>[1, 2, 5, 6, 9]</code></li></ol>
<p><b>(b)</b> Insertion sort:</p>
<ol><li>inserta 2: <code>[2, 5, 9, 1, 6]</code></li>
<li>inserta 9, no se mueve: <code>[2, 5, 9, 1, 6]</code></li>
<li>inserta 1, cruza todo: <code>[1, 2, 5, 9, 6]</code></li>
<li>inserta 6, cruza el 9: <code>[1, 2, 5, 6, 9]</code></li></ol>
<p><b>(c)</b> \(\frac{n(n-1)}{2}\): 10 para 5 elementos y 499,500 para 1000.</p>
<p><b>(d)</b> Insertion sort. Con la lista ordenada, cada elemento se compara una vez con su vecino izquierdo y se queda: 4 comparaciones. Selection sort no puede saber que el mínimo ya está en su lugar sin revisar todo el resto, así que hace las 10 de siempre.</p>
<p><b>Puntos.</b> (a) 3. (b) 3. (c) fórmula 1, valores 1. (d) algoritmo y razón 1, las dos cantidades 1.</p>`],
[R`For each fragment, give the tightest bound for the running time in terms of <code>n</code> and justify it in one or two sentences.${code(R`# (a)
for i in range(n):
    for j in range(n):
        for k in range(5):
            work()

# (b)
i = n
while i > 0:
    work()
    i //= 2
for j in range(n):
    work()

# (c)
L = []
for i in range(n):
    L.insert(0, i)

# (d)
i = 1
while i * i <= n:
    work()
    i += 1`)}`,10,
R`<p><b>(a)</b> \(\Theta(n^2)\). El bucle más interno da 5 vueltas fijas: \(5n^2\), y la constante se descarta.</p>
<p><b>(b)</b> \(\Theta(n)\). Son bloques seguidos: el <code>while</code> hace unas \(\log_2 n\) vueltas y el <code>for</code> hace \(n\). En \(\log n + n\) domina \(n\).</p>
<p><b>(c)</b> \(\Theta(n^2)\). Insertar en la posición 0 obliga a correr un lugar todos los elementos que ya están. Los corrimientos suman \(0 + 1 + \dots + (n-1) = \frac{n(n-1)}{2}\). Con <code>append</code> sería \(\Theta(n)\).</p>
<p><b>(d)</b> \(\Theta(\sqrt{n})\). El bucle sigue mientras \(i^2 \le n\), es decir, mientras \(i \le \sqrt{n}\). Con \(n = 1024\) da 32 vueltas.</p>
<p><b>Puntos.</b> (a) 2. (b) 2: uno por sumar en vez de multiplicar. (c) 3: uno por notar el costo de <code>insert</code>, uno por la suma, uno por el orden. (d) 3: condición reescrita 2, orden 1.</p>`],
[R`(a) Write <code>merge(A, B)</code>, which receives two sorted lists and returns one sorted list with all their elements, in time proportional to <code>len(A) + len(B)</code>. Do not call <code>sort</code> or <code>sorted</code>.<br>(b) Trace it on <code>[2, 5, 9]</code> and <code>[1, 6, 7, 10]</code>. How many comparisons between elements are made?<br>(c) Merge sort is applied to <code>[38, 27, 43, 3, 9, 82, 10, 5]</code>. Show the sorted pieces produced at each level of merging.<br>(d) Use (c) to explain why merge sort is \(\Theta(n \log n)\).`,10,
R`<p><b>(a)</b> Un índice por lista. En cada paso se compara el frente de cada una y se pasa el menor al resultado.</p>
${code(R`def merge(A, B):
    out = []
    i = 0
    j = 0
    while i < len(A) and j < len(B):
        if A[i] <= B[j]:
            out.append(A[i])
            i += 1
        else:
            out.append(B[j])
            j += 1
    return out + A[i:] + B[j:]`)}
<p>Cuando una lista se agota, lo que queda de la otra ya está ordenado y se pega al final.</p>
<p><b>(b)</b> Se comparan 2 con 1 (sale 1), 2 con 6 (sale 2), 5 con 6 (sale 5), 9 con 6 (sale 6), 9 con 7 (sale 7) y 9 con 10 (sale 9). <code>A</code> se agotó y el 10 se pega al final: <code>[1, 2, 5, 6, 7, 9, 10]</code>, con <b>6</b> comparaciones.</p>
<p><b>(c)</b> Pares: <code>[27, 38]</code>, <code>[3, 43]</code>, <code>[9, 82]</code>, <code>[5, 10]</code>. Cuartetos: <code>[3, 27, 38, 43]</code> y <code>[5, 9, 10, 82]</code>. Final: <code>[3, 5, 9, 10, 27, 38, 43, 82]</code>.</p>
<p><b>(d)</b> Hubo 3 niveles de mezcla porque 8 se puede partir a la mitad 3 veces: \(\log_2 8 = 3\). En cada nivel, entre todas las mezclas, cada uno de los 8 elementos se copia una vez: trabajo proporcional a \(n\). Total: \(n\) por nivel, por \(\log_2 n\) niveles.</p>
<p><b>Puntos.</b> Bucle con dos índices y comparación: 3. Pegar el sobrante: 1. Traza y 6 comparaciones: 2. Tres niveles correctos: 2. Argumento de niveles por trabajo: 2.</p>`]
],
cards:[
[R`¿Qué pasa con el trabajo al duplicar \(n\) en cada orden?`,R`\(\Theta(\log n)\): suma un paso. \(\Theta(n)\): se duplica. \(\Theta(n \log n)\): algo más del doble. \(\Theta(n^2)\): se cuadruplica.`],
[R`Órdenes de crecimiento, del menor al mayor`,R`\(1,\ \log n,\ \sqrt{n},\ n,\ n \log n,\ n^2,\ 2^n\)`],
[R`Reglas para bloques seguidos y bucles anidados`,R`Seguidos: se suman y gana el mayor. Anidados: se multiplican, si el interno da siempre las mismas vueltas; si no, se suma fila por fila.`],
[R`¿Cuándo un bucle da \(\Theta(\log n)\) vueltas?`,R`Cuando su variable se multiplica o se divide por una constante en cada vuelta: <code>i *= 2</code>, <code>n //= 2</code>.`],
[R`Diferencia entre \(O\) y \(\Theta\)`,R`\(O\) es una cota superior, que puede quedar floja. \(\Theta\) es la cota ajustada: el orden exacto de crecimiento.`],
[R`Máximo de comparaciones de la búsqueda binaria en \(n\) elementos`,R`\(\lfloor \log_2 n \rfloor + 1\). Para 9 elementos son 4; para un millón, 20.`],
[R`Comparaciones de selection sort`,R`Siempre \(\frac{n(n-1)}{2}\), sin importar el orden inicial. Para 5 elementos, 10.`],
[R`Mejor y peor caso de insertion sort`,R`Mejor: lista ya ordenada, \(n-1\) comparaciones, \(\Theta(n)\). Peor: lista al revés, \(\Theta(n^2)\).`],
[R`¿Por qué merge sort es \(\Theta(n \log n)\)?`,R`Hay \(\log_2 n\) niveles de mezcla y en cada nivel se recorre cada elemento una vez.`],
[R`Operaciones de lista que cuestan \(\Theta(n)\) aunque parezcan un paso`,R`<code>x in L</code>, <code>L.index(x)</code>, <code>L.insert(0, x)</code>, <code>L.pop(0)</code>, <code>min</code>, <code>sum</code>, cortes. En sets y diccionarios, <code>in</code> es \(\Theta(1)\) en promedio.`]
],
q:[
[R`What is the tightest bound for the number of calls to <code>work()</code>?${code(R`for i in range(n):
    work()
for i in range(n):
    for j in range(3):
        work()`)}`,[R`\(\Theta(n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(n^3)\)`,R`\(\Theta(n \log n)\)`],R`El primer bloque hace \(n\) llamadas y el segundo \(3n\), porque su bucle interno da 3 vueltas fijas. Total \(4n\), y la constante se descarta.`],
[R`Which of these functions grows fastest as \(n\) becomes large?`,[R`\(n^2\)`,R`\(1000n\)`,R`\(n \log_2 n\)`,R`\(50n + 10^6\)`],R`Las constantes grandes no cambian el orden. Para \(n\) suficientemente grande, \(n^2\) supera a cualquier función lineal y a \(n \log n\).`],
[R`How many comparisons does selection sort make on a list of 6 elements?`,[R`15`,R`30`,R`36`,R`5`],R`\(5 + 4 + 3 + 2 + 1 = \frac{6 \cdot 5}{2}\). No depende del orden de la lista.`],
[R`Binary search looks for 56 in <code>[3, 8, 12, 17, 21, 30, 42, 56, 77]</code>, using <code>mid = (lo + hi) // 2</code>. Which elements are compared with 56, in order?`,[R`21, 42, 56`,R`21, 42, 77, 56`,R`21, 30, 56`,R`17, 42, 56`],R`mid = 4 (21), luego el rango 5 a 8 con mid = 6 (42), luego 7 a 8 con mid = 7 (56).`],
[R`After two passes of selection sort (smallest element moved to the front) on <code>[7, 3, 9, 1, 5]</code>, the list is`,[R`[1, 3, 9, 7, 5]`,R`[3, 7, 9, 1, 5]`,R`[3, 1, 5, 7, 9]`,R`[1, 3, 5, 7, 9]`],R`Pasada 1: el 1 se cambia con el 7. Pasada 2: el mínimo del resto es 3 y ya está en su lugar. <code>[3, 7, 9, 1, 5]</code> es lo que deja insertion sort después de dos pasadas.`],
[R`What is the tightest bound for the number of calls to <code>work()</code>?${code(R`i = n
while i > 1:
    i = i // 2
    for j in range(n):
        work()`)}`,[R`\(\Theta(n \log n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(n)\)`,R`\(\Theta(\log n)\)`],R`El <code>while</code> divide <code>i</code> entre 2, así que da unas \(\log_2 n\) vueltas, y en cada una el <code>for</code> da \(n\) vueltas completas.`],
[R`A \(\Theta(n^2)\) algorithm takes 3 seconds on 20,000 items. About how long will it take on 60,000 items?`,[R`27 seconds`,R`9 seconds`,R`18 seconds`,R`81 seconds`],R`La entrada crece 3 veces y el trabajo \(3^2 = 9\) veces: 3 × 9. Los 9 segundos serían de un algoritmo lineal.`],
[R`What is the tightest bound for insertion sort when the input list is already sorted?`,[R`\(\Theta(n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(n \log n)\)`,R`\(\Theta(1)\)`],R`Cada elemento se compara una vez con su vecino izquierdo y no se mueve: \(n - 1\) comparaciones.`],
[R`What is the tightest bound for the number of calls to <code>work()</code>?${code(R`i = n
while i >= 1:
    for j in range(i):
        work()
    i //= 2`)}`,[R`\(\Theta(n)\)`,R`\(\Theta(n \log n)\)`,R`\(\Theta(n^2)\)`,R`\(\Theta(\log n)\)`],R`El bucle interno da \(n\), \(n/2\), \(n/4\), ... vueltas. Esa suma es menor que \(2n\). No se multiplica \(n\) por \(\log n\) porque el interno se achica a la mitad cada vez.`],
[R`What is the worst-case tightest bound for this function on a list of <code>n</code> items?${code(R`def has_dup(L):
    for i in range(len(L)):
        if L[i] in L[i + 1:]:
            return True
    return False`)}`,[R`\(\Theta(n^2)\)`,R`\(\Theta(n)\)`,R`\(\Theta(n \log n)\)`,R`\(\Theta(\log n)\)`],R`El corte y el <code>in</code> recorren el resto de la lista en cada vuelta. Sin duplicados, eso suma \(\frac{n(n-1)}{2}\).`],
[R`You need to search an unsorted list of <code>n</code> items exactly once. Which approach has the best worst-case running time?`,[R`Linear search`,R`Sort it, then binary search`,R`Binary search directly`,R`Insertion sort, then binary search`],R`La búsqueda lineal es \(\Theta(n)\). Ordenar primero ya cuesta \(\Theta(n \log n)\) o más, y la binaria sin ordenar da respuestas incorrectas.`],
[R`What is the maximum number of element comparisons needed to merge two sorted lists of 4 elements each?`,[R`7`,R`8`,R`16`,R`4`],R`Cada comparación coloca un elemento, y el último de los 8 se coloca sin comparar. El máximo ocurre cuando se van alternando, como <code>[1, 3, 5, 7]</code> y <code>[2, 4, 6, 8]</code>.`]
]
};
