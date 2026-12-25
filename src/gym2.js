// ============================================================================
// gym2.js  -  práctica de código, SQL, proyectos y entrevistas simuladas
// Se carga después de data2.js (usa R = String.raw, code() y GYM) y antes de app.js.
//
// 1) GYM.push(...)   50 problemas de Python más, con la misma forma que en data2.js:
//      [id, nivel, título, enunciado, código inicial, pruebas, pista, tema]
//      id       'g_xxx', único, minúsculas
//      nivel    0 fácil, 1 medio, 2 difícil
//      enunciado, pista   HTML en español (p, b, i, code, pre, ul, li, table)
//      pruebas  una instrucción de Python por línea (separadas por \n). Casi todas son
//               "assert ..."; unas pocas preparan datos ("import random", "a = [...]").
//               Se ejecutan en orden y en el mismo espacio de nombres que el código,
//               tal como ya hace runPy().
//      tema     (posición 7, opcional; los 21 problemas viejos no lo tienen) una de:
//               'arreglos','pilas','listas','arboles','grafos','heaps','busqueda','dp',
//               'voraz','backtracking','bits','quant','datos'. Sirve para agrupar o filtrar.
//      Solo biblioteca estándar. Con la solución de referencia cada problema corre en
//      menos de 0.5 s en Pyodide 0.26.4. g_racha y g_mccall son simulaciones: una solución
//      correcta puede fallar por azar menos de 1 vez en 5,000 corridas.
//      En listas y árboles, el código inicial trae la clase (Nodo, Arbol) que usan las pruebas.
//
// 2) SQLGYM = [{id, lvl, t, p, schema, sol, order, h}]      30 problemas de SQL
//      id     'sql_xxx'            lvl  0, 1 o 2            t  título
//      p      enunciado, HTML en español. Dice qué columnas devolver y en qué orden.
//      schema SQL que crea y llena las tablas (varias sentencias: usar executescript).
//             Es corto y legible: conviene mostrarlo tal cual en un <pre> (escápalo con code()).
//      sol    consulta de referencia (un solo SELECT, puede empezar con WITH).
//      order  true: el orden de las filas cuenta. false: se comparan como conjuntos (multiset).
//      h      pista, HTML.
//    Cómo corregir, con el sqlite3 de Pyodide (await P.loadPackage('sqlite3')):
//        con = sqlite3.connect(':memory:'); con.executescript(schema)
//        filas = con.execute(consulta).fetchall()
//      Compara filas del estudiante con las de sol: mismo número de columnas y mismos valores,
//      columna por columna (el orden de las columnas sí cuenta; sus nombres no). Antes de
//      comparar, convierte todo número a float redondeado a 6 decimales (así 60 y 60.0 son
//      iguales). Si order es false, ordena ambas listas antes (por ejemplo con key=repr,
//      porque puede haber NULL). Usa una base nueva en cada corrida y acepta solo un SELECT
//      (o WITH ... SELECT). Las soluciones usan funciones que existen desde SQLite 3.25.
//      Hay 7 tablas pequeñas repartidas en tres mundos (juego, empresa, mercado); cada
//      problema trae en schema solo las que necesita.
//
// 3) PROJECTS = [{id, t, lvl, hours, why, skills, steps, deliver, cv}]   12 proyectos
//      id      'p_xxx'      t  título      lvl  0, 1 o 2      hours  horas totales (número)
//      why     HTML: por qué este proyecto y qué demuestra
//      skills  ['texto corto', ...]
//      steps   [[título, detalle HTML], ...]  en orden; cada uno cabe en una sesión de trabajo
//      deliver ['qué tiene que existir para llamarlo terminado', ...]  (texto con HTML simple)
//      cv      una línea de CV en inglés con ____ donde van los números reales de quien lo hizo
//
// 4) MOCKS = [{id, t, kind, min, qs}]     10 entrevistas simuladas
//      id    'mock_xxx'     t  título     min  duración sugerida en minutos
//      kind  'quant' | 'prob' | 'mm' | 'code' | 'sql' | 'stats' | 'econ' | 'case' | 'beh'
//      qs    [[pregunta (inglés, como la harían), qué tiene una respuesta fuerte (HTML en
//             español), pregunta de seguimiento (inglés)], ...]
//      Uso previsto: mostrar la pregunta, dejar responder en voz alta con reloj, y solo
//      después abrir la respuesta fuerte y el seguimiento.
//
// Las fórmulas van entre \( \) y \[ \] (KaTeX), igual que en el resto de la app.
// Todo se verifica con: python3 tools/gym_solutions.py
// ============================================================================
GYM.push(
// ---------------------------------------------------------------- arreglos, hashing, punteros, ventanas
['g_prod',1,'Producto de todos menos uno',R`<p><code>productos(a)</code> devuelve una lista donde la posición <code>i</code> es el producto de todos los elementos de <code>a</code> menos <code>a[i]</code>. Prohibido dividir: con un cero en la lista la división no funciona.</p><p>Ejemplo: <code>[1,2,3,4]</code> da <code>[24,12,8,6]</code>. La prueba grande tiene 30,000 números, así que recorrer la lista una vez por cada posición no termina a tiempo.</p>`,R`def productos(a):
    `,R`assert productos([1,2,3,4])==[24,12,8,6]
assert productos([0,4,5])==[20,0,0]
assert productos([0,0,3])==[0,0,0]
assert productos([7])==[1]
r=productos([1,-1]*15000+[2])
assert r[0]==2 and r[1]==-2 and r[-1]==1`,R`El resultado en <code>i</code> es (producto de todo lo que está a su izquierda) por (producto de todo lo que está a su derecha). Dos pasadas: una de ida guardando el acumulado de la izquierda y una de vuelta multiplicando por el acumulado de la derecha.`,'arreglos'],

['g_conse',1,'La racha de números seguidos',R`<p><code>racha(a)</code> devuelve cuántos enteros consecutivos (como 4, 5, 6, 7) se pueden formar con los valores de <code>a</code>, sin importar en qué posición estén. Los repetidos cuentan una sola vez.</p><p>Ejemplo: <code>[100,4,200,1,3,2]</code> da 4, por 1, 2, 3, 4. Se espera tiempo lineal.</p>`,R`def racha(a):
    `,R`assert racha([100,4,200,1,3,2])==4
assert racha([])==0
assert racha([1,2,2,3])==3
assert racha([-1,0,1])==3
assert racha([5,5,5])==1
assert racha(list(range(0,200000,2)))==1
assert racha(list(range(100000,0,-1)))==100000`,R`Mete todo en un <code>set</code>. Un número <code>x</code> empieza una racha solo si <code>x-1</code> no está; desde ahí cuenta hacia arriba. Si cuentas desde cualquier número, una racha de 100,000 te cuesta 100,000 al cuadrado.`,'arreglos'],

['g_subk',1,'Subarreglos que suman k',R`<p><code>cuantos_suman(a, k)</code> cuenta los tramos contiguos de <code>a</code> (de largo 1 o más) cuya suma es exactamente <code>k</code>. Puede haber negativos y ceros.</p><p>Ejemplo: en <code>[1,2,3]</code> con <code>k = 3</code> hay 2: <code>[1,2]</code> y <code>[3]</code>.</p>`,R`def cuantos_suman(a, k):
    `,R`assert cuantos_suman([1,1,1],2)==2
assert cuantos_suman([1,2,3],3)==2
assert cuantos_suman([1,-1,0],0)==3
assert cuantos_suman([],0)==0
assert cuantos_suman([3,4,7,2,-3,1,4,2],7)==4
assert cuantos_suman([0]*20000,0)==200010000`,R`Suma acumulada: el tramo de <code>i</code> a <code>j</code> suma <code>S[j] - S[i]</code>. Mientras avanzas, guarda en un dict cuántas veces viste cada suma acumulada y pregunta cuántas veces apareció <code>S - k</code>. Empieza con <code>{0: 1}</code>. La ventana deslizante falla aquí porque con negativos la suma no crece al agrandar la ventana.`,'arreglos'],

['g_trios',1,'Tríos que suman cero',R`<p><code>trios(a)</code> devuelve todos los tríos de valores de <code>a</code> (tres posiciones distintas) que suman 0, sin tríos repetidos. Cada trío es una tupla o lista de tres números; el orden no importa.</p><p>Ejemplo: <code>[-1,0,1,2,-1,-4]</code> da <code>(-1,-1,2)</code> y <code>(-1,0,1)</code>.</p>`,R`def trios(a):
    `,R`norm=lambda r: sorted(tuple(sorted(t)) for t in r)
assert norm(trios([-1,0,1,2,-1,-4]))==[(-1,-1,2),(-1,0,1)]
assert norm(trios([0,0,0,0]))==[(0,0,0)]
assert trios([1,2])==[]
assert norm(trios([3,-2,-1,0]))==[(-2,-1,3)]
r=trios(list(range(-500,501)))
assert len(r)==125000 and len(set(tuple(sorted(t)) for t in r))==125000`,R`Ordena. Fija el primero y busca los otros dos con dos punteros, uno en cada punta: si la suma es negativa mueve el izquierdo, si es positiva el derecho. Para no repetir, sáltate los valores iguales al anterior.`,'arreglos'],

['g_agua',2,'Agua atrapada',R`<p><code>agua(h)</code>: <code>h</code> son alturas de muros de ancho 1 puestos uno al lado del otro. Después de llover, ¿cuántas unidades de agua quedan atrapadas entre ellos?</p><p>Ejemplo: <code>[0,1,0,2,1,0,1,3,2,1,2,1]</code> atrapa 6.</p>`,R`def agua(h):
    `,R`assert agua([0,1,0,2,1,0,1,3,2,1,2,1])==6
assert agua([4,2,0,3,2,5])==9
assert agua([])==0
assert agua([3,3,3])==0
assert agua([5,0,0,1])==2
assert agua(list(range(50000,0,-1))+list(range(1,50001)))==2499950000`,R`Sobre cada posición el agua llega hasta <code>min(máximo a la izquierda, máximo a la derecha)</code>. Con dos punteros no hace falta guardar esos máximos: avanza siempre el lado más bajo, porque su nivel ya no depende del otro.`,'arreglos'],

['g_minvent',2,'La ventana más corta',R`<p><code>ventana_minima(s, t)</code> devuelve el tramo más corto de <code>s</code> que contiene todas las letras de <code>t</code>, contando repeticiones (si <code>t</code> tiene dos <code>a</code>, el tramo necesita dos). Si no existe, devuelve <code>""</code>. Si hay empate, el que empieza antes.</p><p>Ejemplo: <code>("ADOBECODEBANC", "ABC")</code> da <code>"BANC"</code>.</p>`,R`def ventana_minima(s, t):
    `,R`assert ventana_minima("ADOBECODEBANC","ABC")=="BANC"
assert ventana_minima("a","aa")==""
assert ventana_minima("aa","aa")=="aa"
assert ventana_minima("xyz","z")=="z"
assert ventana_minima("abcba","ab")=="ab"
assert ventana_minima("ab"*50000+"c","abc")=="abc"
assert len(ventana_minima("a"*30000+"b"+"a"*30000,"a"*20000+"b"))==20001`,R`Ventana deslizante con dos índices. Agranda por la derecha hasta que la ventana sea válida; mientras lo sea, anota su tamaño y encoge por la izquierda. Para saber si es válida en O(1), lleva un contador de cuántas letras faltan en total.`,'arreglos'],

['g_ventmax',2,'Máximo de cada ventana',R`<p><code>maximos(a, k)</code> devuelve el máximo de cada tramo de <code>k</code> elementos seguidos, de izquierda a derecha. Si <code>k</code> es mayor que el largo, devuelve <code>[]</code>.</p><p>Ejemplo: <code>([1,3,-1,-3,5,3,6,7], 3)</code> da <code>[3,3,5,5,6,7]</code>. Es lo que hace un indicador de "máximo de los últimos k días".</p>`,R`def maximos(a, k):
    `,R`assert maximos([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7]
assert maximos([4],1)==[4]
assert maximos([9,8,7,6],2)==[9,8,7]
assert maximos([1,2],5)==[]
assert maximos([2,2,1,2],2)==[2,2,2]
r=maximos(list(range(100000,0,-1)),50000)
assert len(r)==50001 and r[0]==100000 and r[-1]==50000`,R`Guarda en un <code>deque</code> los índices de los candidatos a máximo, con valores de mayor a menor. Cuando entra un valor, saca por atrás todos los que sean menores o iguales: ya no pueden ganar. El de adelante es el máximo; sácalo cuando salga de la ventana.`,'arreglos'],

// ---------------------------------------------------------------- pilas
['g_rpn',0,'Calculadora en notación polaca inversa',R`<p><code>rpn(tokens)</code> evalúa una expresión en notación polaca inversa: el operador va después de sus dos operandos. <code>tokens</code> es una lista de textos: enteros (pueden ser negativos) y <code>+ - * /</code>. La división trunca hacia cero: <code>6 / -4</code> es <code>-1</code>.</p><p>Ejemplo: <code>["2","1","+","3","*"]</code> es (2 + 1) * 3 = 9.</p>`,R`def rpn(tokens):
    `,R`assert rpn(["2","1","+","3","*"])==9
assert rpn(["4","13","5","/","+"])==6
assert rpn(["7"])==7
assert rpn(["5","3","-"])==2
assert rpn(["6","-4","/"])==-1
assert rpn(["10","6","9","3","+","-11","*","/","*","17","+","5","+"])==22`,R`Pila: un número se apila; un operador saca dos, opera y apila el resultado. El primero que sale es el operando de la <b>derecha</b>. En Python <code>6 // -4</code> da -2 (redondea hacia abajo); para truncar hacia cero usa <code>int(a / b)</code>.`,'pilas'],

['g_temp',1,'Días hasta que suba la temperatura',R`<p><code>espera(t)</code>: para cada día, cuántos días faltan hasta uno estrictamente más cálido. Si nunca llega, 0.</p><p>Ejemplo: <code>[73,74,75,71,69,72,76,73]</code> da <code>[1,1,4,2,1,1,0,0]</code>. El mismo patrón responde "¿cuándo vuelve el precio a superar el de hoy?".</p>`,R`def espera(t):
    `,R`assert espera([73,74,75,71,69,72,76,73])==[1,1,4,2,1,1,0,0]
assert espera([])==[]
assert espera([30,30,30])==[0,0,0]
assert espera([50,40,60])==[2,1,0]
r=espera(list(range(100000,0,-1))+[100001])
assert r[0]==100000 and r[-2]==1 and r[-1]==0`,R`Pila con los índices de los días que siguen esperando. Cuando llega un día más cálido que el del tope, ese tope ya tiene respuesta: sácalo y repite. Cada índice entra y sale una sola vez, por eso es O(n).`,'pilas'],

['g_pilamin',1,'Pila con mínimo',R`<p>Escribe la clase <code>PilaMin</code> con <code>push(x)</code>, <code>pop()</code> (devuelve lo que saca), <code>tope()</code> y <code>minimo()</code>. Las cuatro en tiempo constante: <code>minimo()</code> no puede recorrer la pila.</p>`,R`class PilaMin:
    def __init__(self):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def tope(self):
        pass

    def minimo(self):
        `,R`p=PilaMin(); p.push(5); p.push(2); p.push(8)
assert p.minimo()==2 and p.tope()==8
assert p.pop()==8 and p.pop()==2 and p.minimo()==5
p.push(5); p.push(5); p.pop()
assert p.minimo()==5 and p.tope()==5
q=PilaMin()
for i in range(60000,0,-1): q.push(i)
assert all(q.minimo()==i and q.pop()==i for i in range(1,60000))
assert q.minimo()==60000`,R`Guarda junto a cada elemento el mínimo de la pila hasta ese momento, por ejemplo como pares <code>(valor, mínimo)</code>. Al sacar el tope, el mínimo anterior vuelve solo.`,'pilas'],

// ---------------------------------------------------------------- listas enlazadas
['g_rev',0,'Invertir una lista enlazada',R`<p><code>invertir(cabeza)</code> recibe el primer nodo de una lista enlazada (o <code>None</code>) y devuelve el primer nodo de la lista invertida. Reutiliza los mismos nodos cambiando sus enlaces <code>sig</code>; no crees nodos nuevos. La lista puede tener miles de nodos: hazlo con un bucle, no con recursión.</p>`,R`class Nodo:
    def __init__(self, v, sig=None):
        self.v = v
        self.sig = sig

def invertir(cabeza):
    `,R`L=lambda v: None if not v else Nodo(v[0], L(v[1:]))
V=lambda n: [] if n is None else [n.v]+V(n.sig)
assert V(invertir(L([1,2,3,4])))==[4,3,2,1]
assert invertir(None) is None
assert V(invertir(L([7])))==[7]
a=L([1,2,3]); b=invertir(a)
assert b.v==3 and b.sig.sig is a and a.sig is None
g=None
for i in range(5000): g=Nodo(i,g)
g=invertir(g)
assert g.v==0 and g.sig.v==1`,R`Tres variables: <code>previo</code>, <code>actual</code> y <code>siguiente</code>. En cada vuelta guarda <code>actual.sig</code>, apunta <code>actual.sig</code> a <code>previo</code> y avanza las dos. Dibuja tres nodos en papel antes de escribir.`,'listas'],

['g_ciclo',1,'Lista con ciclo',R`<p><code>ciclo(cabeza)</code> devuelve <code>True</code> si al seguir los enlaces <code>sig</code> se vuelve a pasar por un nodo ya visitado, y <code>False</code> si la lista termina en <code>None</code>. Los valores pueden repetirse: lo que importa es el nodo, no su valor. Intenta hacerlo sin memoria extra.</p>`,R`class Nodo:
    def __init__(self, v, sig=None):
        self.v = v
        self.sig = sig

def ciclo(cabeza):
    `,R`L=lambda v: None if not v else Nodo(v[0], L(v[1:]))
assert ciclo(L([1,2,3]))==False
assert ciclo(None)==False
assert ciclo(L([4,4,4]))==False
a=L([1,2,3,4]); a.sig.sig.sig.sig=a.sig
assert ciclo(a)==True
b=Nodo(1); b.sig=b
assert ciclo(b)==True
g=None
for i in range(50000): g=Nodo(i,g)
assert ciclo(g)==False`,R`Liebre y tortuga: un puntero avanza de a uno y otro de a dos. Si hay ciclo, el rápido alcanza al lento por detrás; si no, el rápido llega a <code>None</code>. Compara con <code>is</code>, no con <code>==</code>.`,'listas'],

['g_lru',2,'Caché LRU',R`<p>Escribe la clase <code>LRU</code>: una caché con capacidad fija que, al llenarse, descarta lo que lleva más tiempo sin usarse (least recently used).</p><ul><li><code>LRU(cap)</code>: caché vacía con capacidad <code>cap</code> (1 o más).</li><li><code>get(k)</code>: el valor de <code>k</code>, o <code>-1</code> si no está. Cuenta como uso.</li><li><code>put(k, v)</code>: guarda o actualiza. También cuenta como uso. Si la clave es nueva y la caché está llena, primero saca la menos usada recientemente.</li></ul><p>Las dos operaciones en tiempo constante. Es una de las preguntas de diseño más repetidas en entrevistas.</p>`,R`class LRU:
    def __init__(self, cap):
        pass

    def get(self, k):
        pass

    def put(self, k, v):
        `,R`c=LRU(2); c.put(1,1); c.put(2,2)
assert c.get(1)==1
c.put(3,3)
assert c.get(2)==-1
c.put(4,4)
assert c.get(1)==-1 and c.get(3)==3 and c.get(4)==4
d=LRU(2); d.put(1,1); d.put(2,2); d.put(1,10); d.put(3,3)
assert d.get(1)==10 and d.get(2)==-1
e=LRU(30000)
for i in range(150000): e.put(i*7%40000, i); e.get(i*13%40000)
assert sum(e.get(k) for k in range(40000))==4027183074`,R`Un dict de clave a nodo, más una lista doblemente enlazada con los nodos en orden de uso: usar algo lo mueve al final, y se descarta el del principio. Con dos nodos centinela (inicio y fin) no hay casos especiales. <code>collections.OrderedDict</code> con <code>move_to_end</code> hace lo mismo; en una entrevista te pedirán la versión a mano.`,'listas'],

// ---------------------------------------------------------------- árboles
['g_bst',1,'¿Es un árbol binario de búsqueda?',R`<p><code>es_bst(raiz)</code> devuelve <code>True</code> si en cada nodo todo el subárbol izquierdo tiene valores estrictamente menores y todo el derecho estrictamente mayores. El árbol vacío (<code>None</code>) cuenta como válido.</p>`,R`class Arbol:
    def __init__(self, v, izq=None, der=None):
        self.v = v
        self.izq = izq
        self.der = der

def es_bst(raiz):
    `,R`assert es_bst(Arbol(2,Arbol(1),Arbol(3)))==True
assert es_bst(None)==True
assert es_bst(Arbol(5,Arbol(1),Arbol(7,Arbol(4),Arbol(8))))==False
assert es_bst(Arbol(2,Arbol(2)))==False
assert es_bst(Arbol(10,Arbol(5,None,Arbol(12)),Arbol(15)))==False
assert es_bst(Arbol(10,Arbol(5,Arbol(1),Arbol(7)),Arbol(15,Arbol(12))))==True`,R`Comparar cada nodo solo con sus hijos no alcanza: en el tercer caso el 4 es menor que su padre 7 pero está a la derecha del 5. Baja pasando un rango permitido <code>(lo, hi)</code> que se va cerrando, o recorre en inorden y verifica que la secuencia sea creciente.`,'arboles'],

['g_trie',1,'Autocompletar con un trie',R`<p>Escribe la clase <code>Trie</code> (árbol de prefijos) con:</p><ul><li><code>agregar(p)</code>: guarda la palabra.</li><li><code>contiene(p)</code>: <code>True</code> si esa palabra exacta fue agregada.</li><li><code>con_prefijo(pre)</code>: cuántas palabras agregadas empiezan con <code>pre</code> (el prefijo vacío las cuenta todas).</li></ul><p>La prueba grande agrega 20,000 palabras y hace 20,000 consultas de prefijo: revisar todas las palabras en cada consulta no termina a tiempo.</p>`,R`class Trie:
    def __init__(self):
        pass

    def agregar(self, p):
        pass

    def contiene(self, p):
        pass

    def con_prefijo(self, pre):
        `,R`t=Trie()
for w in ["casa","caso","cama","sol"]: t.agregar(w)
assert t.contiene("casa") and not t.contiene("cas") and not t.contiene("casas")
assert t.con_prefijo("ca")==3 and t.con_prefijo("cas")==2 and t.con_prefijo("x")==0
assert t.con_prefijo("")==4 and t.con_prefijo("sol")==1
u=Trie()
for i in range(20000): u.agregar(str(i*7919%100003))
assert u.contiene("7919") and not u.contiene("791")
assert sum(u.con_prefijo(str(i)) for i in range(20000))==81783`,R`Cada nodo tiene un dict de letra a nodo hijo, una marca de "aquí termina una palabra" y un contador de cuántas palabras pasan por él. Agregar una palabra baja letra por letra sumando 1 a cada contador; <code>con_prefijo</code> baja por el prefijo y lee el contador.`,'arboles'],

['g_cammax',2,'Camino de suma máxima en un árbol',R`<p><code>camino_maximo(raiz)</code>: un camino es una secuencia de nodos unidos por enlaces padre-hijo, sin repetir nodos; puede empezar y terminar en cualquier nodo y no tiene que pasar por la raíz. Devuelve la mayor suma de valores entre todos los caminos (con al menos un nodo). Hay valores negativos. El árbol no está vacío.</p>`,R`class Arbol:
    def __init__(self, v, izq=None, der=None):
        self.v = v
        self.izq = izq
        self.der = der

def camino_maximo(raiz):
    `,R`assert camino_maximo(Arbol(1,Arbol(2),Arbol(3)))==6
assert camino_maximo(Arbol(-10,Arbol(9),Arbol(20,Arbol(15),Arbol(7))))==42
assert camino_maximo(Arbol(-3))==-3
assert camino_maximo(Arbol(2,Arbol(-1)))==2
assert camino_maximo(Arbol(-5,Arbol(-2),Arbol(-8)))==-2
assert camino_maximo(Arbol(1,Arbol(4,Arbol(5),Arbol(6)),Arbol(-9)))==15`,R`Una función recursiva que devuelve el mejor camino que <b>empieza</b> en el nodo y baja por una sola rama (una rama con suma negativa se cambia por 0). Dentro de ella, prueba el camino que dobla en ese nodo: valor + rama izquierda + rama derecha, y guarda el mejor que hayas visto.`,'arboles'],

// ---------------------------------------------------------------- grafos
['g_lab',1,'Salir del laberinto',R`<p><code>pasos(m)</code>: <code>m</code> es una cuadrícula con 0 (libre) y 1 (pared). Empiezas arriba a la izquierda y quieres llegar abajo a la derecha moviéndote una celda por vez hacia arriba, abajo, izquierda o derecha. Devuelve el mínimo de movimientos, o <code>-1</code> si no se puede (también si la salida o la entrada son pared).</p>`,R`def pasos(m):
    `,R`assert pasos([[0,0,0],[1,1,0],[0,0,0]])==4
assert pasos([[0,1],[1,0]])==-1
assert pasos([[0]])==0
assert pasos([[1,0],[0,0]])==-1
assert pasos([[0,0,0,0],[1,1,1,0],[0,0,0,0],[0,1,1,1],[0,0,0,0]])==13
assert pasos([[0,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0]])==10
assert pasos([[0]*300 for _ in range(300)])==598`,R`Búsqueda en anchura (BFS) con <code>collections.deque</code>: como explora por capas, la primera vez que llega a una celda lo hace por el camino más corto. Marca la celda como visitada al meterla en la cola, no al sacarla.`,'grafos'],

['g_comp',1,'Grupos conectados',R`<p><code>componentes(n, aristas)</code>: hay <code>n</code> nodos numerados de 0 a n-1 y una lista de pares <code>[a, b]</code> que los unen (puede haber pares repetidos). Devuelve cuántos grupos conectados hay. Un nodo suelto es un grupo.</p><p>Piensa en jugadores y solicitudes de amistad: ¿cuántas comunidades separadas existen?</p>`,R`def componentes(n, aristas):
    `,R`assert componentes(5,[[0,1],[1,2],[3,4]])==2
assert componentes(3,[])==3
assert componentes(1,[])==1
assert componentes(4,[[0,1],[1,0],[0,1]])==3
assert componentes(100000,[[i,i+1] for i in range(99999)])==1
assert componentes(100000,[[i,i+2] for i in range(99998)])==2`,R`Union-find: cada nodo apunta a un padre y la raíz identifica al grupo. Para unir, busca las dos raíces; si son distintas, cuelga una de la otra y resta 1 al número de grupos. Acorta los caminos al subir. Un DFS recursivo se queda sin pila en la cadena de 100,000.`,'grafos'],

['g_arbi',2,'Arbitraje entre monedas',R`<p><code>arbitraje(tasas)</code>: <code>tasas[(a, b)] = r</code> significa que 1 unidad de la moneda <code>a</code> se cambia por <code>r</code> unidades de <code>b</code>. Devuelve <code>True</code> si existe alguna vuelta (a, luego b, ..., de regreso a a) cuyo producto de tasas supera 1, es decir, si se puede terminar con más de lo que se empezó. Cuenta como arbitraje solo si el producto pasa de 1 por más de 1e-9.</p><p>Ejemplo: USD a EUR 0.9, EUR a GBP 0.9, GBP a USD 1.25 da 1.0125: hay arbitraje.</p>`,R`from math import log

def arbitraje(tasas):
    `,R`assert arbitraje({("USD","EUR"):0.9,("EUR","USD"):1.12})==True
assert arbitraje({("USD","EUR"):0.9,("EUR","USD"):1.1})==False
assert arbitraje({("USD","EUR"):0.9,("EUR","GBP"):0.9,("GBP","USD"):1.25})==True
assert arbitraje({("USD","EUR"):0.9,("EUR","GBP"):0.9,("GBP","USD"):1.2})==False
assert arbitraje({})==False
assert arbitraje({("A","B"):1.0,("C","D"):2.0,("D","C"):0.6})==True
pr={chr(65+i): 1+(i*37%17)/7 for i in range(15)}
t={(a,b): pr[a]/pr[b]*0.999 for a in pr for b in pr if a!=b}
assert arbitraje(t)==False
t[("C","K")]*=1.01
assert arbitraje(t)==True`,R`Un producto mayor que 1 es una suma de logaritmos mayor que 0. Si el peso de cada arista es <code>-log(tasa)</code>, buscas un ciclo de peso negativo: Bellman-Ford. Relaja todas las aristas V-1 veces; si después alguna todavía mejora, hay ciclo. Empieza con distancia 0 en <b>todas</b> las monedas para no depender de un origen.`,'grafos'],

// ---------------------------------------------------------------- heaps
['g_salas',1,'Salas de reunión',R`<p><code>salas(reuniones)</code>: cada reunión es <code>[inicio, fin]</code>. Devuelve el mínimo de salas para que ninguna se pise. Una reunión que termina a las 10 y otra que empieza a las 10 pueden usar la misma sala.</p><p>Es la misma pregunta que "¿cuántos servidores necesito en el pico?" o "¿cuántos jugadores hubo conectados a la vez?".</p>`,R`import heapq

def salas(reuniones):
    `,R`assert salas([[0,30],[5,10],[15,20]])==2
assert salas([[7,10],[2,4]])==1
assert salas([])==0
assert salas([[1,5],[5,9]])==1
assert salas([[1,10],[2,9],[3,8],[4,7]])==4
assert salas([[1,10],[2,3],[4,5],[6,7]])==2
assert salas([[i,i+1000] for i in range(100000)])==1000`,R`Ordena por inicio y guarda en un min-heap las horas de fin de las salas ocupadas. Si la que termina antes ya terminó cuando empieza la nueva, reutilízala; si no, abre otra. Alternativa: lista de eventos (+1 al empezar, -1 al terminar) ordenada, con los finales antes que los inicios en caso de empate.`,'heaps'],

['g_medianas',2,'Mediana en vivo',R`<p><code>medianas(a)</code> devuelve una lista del mismo largo: la posición <code>i</code> es la mediana de <code>a[0..i]</code>. Con cantidad par, la mediana es el promedio de los dos centrales.</p><p>Ejemplo: <code>[5,15,1,3]</code> da <code>[5, 10, 5, 4]</code>. La prueba grande tiene 40,000 números: ordenar de nuevo en cada paso no termina a tiempo.</p>`,R`import heapq

def medianas(a):
    `,R`assert medianas([5,15,1,3])==[5,10,5,4]
assert medianas([])==[]
assert medianas([2,2,2])==[2,2,2]
assert medianas([1,2,3,4])==[1,1.5,2,2.5]
b=[(i*7919+13)*104729%1000003 for i in range(40000)]
r=medianas(b)
assert len(r)==40000 and r[999]==sum(sorted(b[:1000])[499:501])/2
assert r[-1]==499939.5 and sum(r)==19990049350.5`,R`Dos heaps: uno con la mitad baja (max-heap: guarda los números con signo cambiado) y otro con la mitad alta (min-heap). Mantén los tamaños iguales o con uno de diferencia; la mediana está en los topes.`,'heaps'],

// ---------------------------------------------------------------- búsqueda binaria
['g_raiz',0,'Raíz cuadrada entera',R`<p><code>raiz(n)</code> devuelve el mayor entero <code>r</code> con <code>r*r &lt;= n</code>, para <code>n</code> entero no negativo que puede tener 40 dígitos. Sin <code>math</code> y sin decimales: un <code>float</code> solo guarda unos 16 dígitos y da respuestas equivocadas con números grandes.</p>`,R`def raiz(n):
    `,R`assert raiz(0)==0
assert raiz(1)==1
assert raiz(15)==3
assert raiz(16)==4
assert raiz(10**40+1)==10**20
assert raiz((10**20+7)**2-1)==10**20+6`,R`Búsqueda binaria sobre la respuesta. Mantén dos enteros con <code>lo*lo &lt;= n &lt; hi*hi</code> y prueba el punto medio; unas 135 vueltas alcanzan para 40 dígitos. Probar 1, 2, 3... no termina nunca.`,'busqueda'],

['g_envio',1,'Capacidad mínima del barco',R`<p><code>capacidad(pesos, dias)</code>: los paquetes salen <b>en el orden dado</b>; cada día el barco carga paquetes seguidos mientras no pase su capacidad. Devuelve la menor capacidad con la que todo sale en <code>dias</code> días o menos.</p><p>Ejemplo: <code>([1,2,3,4,5,6,7,8,9,10], 5)</code> da 15: los días cargan [1..5], [6,7], [8], [9], [10].</p>`,R`def capacidad(pesos, dias):
    `,R`assert capacidad([1,2,3,4,5,6,7,8,9,10],5)==15
assert capacidad([3,2,2,4,1,4],3)==6
assert capacidad([1,2,3,1,1],4)==3
assert capacidad([5],1)==5
assert capacidad([7,7,7],3)==7
assert capacidad([7,7,7],1)==21
assert capacidad(list(range(1,20001)),100)==2006568`,R`No busques la respuesta en la lista: búscala en los números. Dada una capacidad <code>c</code>, simular cuántos días toma es fácil, y si <code>c</code> alcanza, cualquier capacidad mayor también. Esa monotonía permite búsqueda binaria entre <code>max(pesos)</code> y <code>sum(pesos)</code>.`,'busqueda'],

// ---------------------------------------------------------------- programación dinámica
['g_robo',0,'Cofres vecinos',R`<p><code>botin(v)</code>: hay cofres en fila con <code>v[i]</code> monedas (0 o más). Si abres dos cofres vecinos suena la alarma. Devuelve el máximo que puedes llevarte.</p><p>Ejemplo: <code>[2,7,9,3,1]</code> da 12 (2 + 9 + 1).</p>`,R`def botin(v):
    `,R`assert botin([2,7,9,3,1])==12
assert botin([])==0
assert botin([5])==5
assert botin([2,1,1,2])==4
assert botin([1,100,1])==100
assert botin(list(range(1,101)))==2550`,R`En cada cofre hay dos opciones: abrirlo (y sumar lo mejor que tenías <b>sin</b> el anterior) o saltarlo (y quedarte con lo mejor hasta el anterior). Solo necesitas dos números. Elegir "pares o impares" falla con <code>[2,1,1,2]</code>.`,'dp'],

['g_mochila',1,'La mochila',R`<p><code>mochila(items, cap)</code>: cada objeto es <code>(peso, valor)</code>, con pesos enteros positivos, y puedes llevar cada uno una vez como máximo. Devuelve el mayor valor total con peso total menor o igual a <code>cap</code>.</p><p>Ejemplo: <code>([(1,1),(3,4),(4,5),(5,7)], 7)</code> da 9 (los de peso 3 y 4).</p>`,R`def mochila(items, cap):
    `,R`assert mochila([(1,1),(3,4),(4,5),(5,7)],7)==9
assert mochila([],10)==0
assert mochila([(5,10)],4)==0
assert mochila([(10,60),(20,100),(30,120)],50)==220
assert mochila([(2,3),(2,3),(2,3)],4)==6
assert mochila([(i%23+1,(i*37)%101+1) for i in range(100)],1000)==5017`,R`<code>mejor[c]</code> = mayor valor con capacidad <code>c</code>. Por cada objeto, actualiza <code>c</code> desde <code>cap</code> hacia abajo: <code>mejor[c] = max(mejor[c], mejor[c-peso] + valor)</code>. Ir hacia abajo impide usar el mismo objeto dos veces. Ordenar por valor/peso falla en el cuarto caso.`,'dp'],

['g_edit',2,'Distancia de edición',R`<p><code>distancia(a, b)</code>: mínimo de operaciones para convertir el texto <code>a</code> en <code>b</code>. Cada operación inserta, borra o cambia una letra (distancia de Levenshtein).</p><p>Ejemplo: de <code>"kitten"</code> a <code>"sitting"</code> son 3. Es lo que hay detrás de un corrector, de un <code>diff</code> y de emparejar nombres mal escritos en dos tablas.</p>`,R`def distancia(a, b):
    `,R`assert distancia("kitten","sitting")==3
assert distancia("","abc")==3
assert distancia("abc","abc")==0
assert distancia("horse","ros")==3
assert distancia("intention","execution")==5
assert distancia("ab"*200,"ba"*200)==2
assert distancia("a"*150,"b"*200)==200`,R`<code>d[i][j]</code> = distancia entre los primeros <code>i</code> caracteres de <code>a</code> y los primeros <code>j</code> de <code>b</code>. Si las últimas letras coinciden, es <code>d[i-1][j-1]</code>; si no, 1 + el mínimo de borrar (<code>d[i-1][j]</code>), insertar (<code>d[i][j-1]</code>) y cambiar (<code>d[i-1][j-1]</code>). La primera fila y la primera columna son 0, 1, 2, ...`,'dp'],

// ---------------------------------------------------------------- voraz
['g_salto',1,'¿Llegas al final?',R`<p><code>llega(a)</code>: estás en la posición 0 y <code>a[i]</code> es el salto máximo que puedes dar desde <code>i</code> (puedes saltar menos). Devuelve <code>True</code> si puedes alcanzar la última posición. La lista tiene al menos un elemento.</p>`,R`def llega(a):
    `,R`assert llega([2,3,1,1,4])==True
assert llega([3,2,1,0,4])==False
assert llega([0])==True
assert llega([1,0,1])==False
assert llega([2,0,0])==True
assert llega([2,5,0,0])==True
assert llega(list(range(30000,-1,-1)))==True
assert llega(list(range(20000,0,-1))+[0,0])==False`,R`Recorre de izquierda a derecha llevando un solo número: la posición más lejana que puedes alcanzar. Si el índice actual la supera, te quedaste atascado. No hace falta decidir qué salto dar.`,'voraz'],

// ---------------------------------------------------------------- backtracking
['g_combsuma',1,'Combinaciones que suman',R`<p><code>combinaciones(nums, total)</code>: <code>nums</code> son enteros positivos distintos y cada uno se puede usar las veces que quieras. Devuelve todas las combinaciones que suman <code>total</code>, cada una como lista. <code>[2,2,3]</code> y <code>[3,2,2]</code> son la misma: devuélvela una sola vez. El orden no importa.</p><p>Ejemplo: <code>([2,3,6,7], 7)</code> da <code>[2,2,3]</code> y <code>[7]</code>.</p>`,R`def combinaciones(nums, total):
    `,R`norm=lambda r: sorted(tuple(sorted(c)) for c in r)
assert norm(combinaciones([2,3,6,7],7))==[(2,2,3),(7,)]
assert norm(combinaciones([2,3,5],8))==[(2,2,2,2),(2,3,3),(3,5)]
assert combinaciones([2],1)==[]
assert norm(combinaciones([1],3))==[(1,1,1)]
r=norm(combinaciones([2,3,5,7,11],60))
assert len(r)==531 and len(set(r))==531`,R`Backtracking: elige un número, resta y sigue; al volver, deshaz la elección. Para no generar permutaciones, en cada nivel solo permite números desde la posición actual en adelante (la misma posición sí, porque se puede repetir).`,'backtracking'],

['g_reinas',2,'N reinas',R`<p><code>reinas(n)</code>: cuántas formas hay de poner <code>n</code> reinas en un tablero de <code>n</code> por <code>n</code> sin que dos compartan fila, columna ni diagonal.</p>`,R`def reinas(n):
    `,R`assert reinas(1)==1
assert reinas(2)==0
assert reinas(3)==0
assert reinas(4)==2
assert reinas(5)==10
assert reinas(6)==4
assert reinas(8)==92
assert reinas(9)==352`,R`Pon una reina por fila. Lleva tres conjuntos de lo ya ocupado: columnas, diagonales (<code>fila - columna</code> es constante en una) y antidiagonales (<code>fila + columna</code>). Si la casilla está libre, márcala, baja a la fila siguiente y al volver desmárcala.`,'backtracking'],

// ---------------------------------------------------------------- bits
['g_unico',0,'El que no tiene pareja',R`<p><code>unico(a)</code>: en <code>a</code> todos los números aparecen exactamente dos veces, menos uno que aparece una sola vez. Devuelve ese. Intenta hacerlo en una pasada y sin memoria extra.</p>`,R`def unico(a):
    `,R`assert unico([4,1,2,1,2])==4
assert unico([7])==7
assert unico([0,5,5])==0
assert unico([-3,2,2])==-3
assert unico(list(range(1,100001))*2+[123456789])==123456789`,R`El operador XOR (<code>^</code>) cumple <code>x ^ x == 0</code> y <code>x ^ 0 == x</code>, y no importa el orden. Si haces XOR de todo, las parejas se cancelan y queda el solitario.`,'bits'],

// ---------------------------------------------------------------- numérico y quant
['g_vwap',0,'VWAP',R`<p><code>vwap(ops)</code>: <code>ops</code> es una lista de operaciones <code>(precio, cantidad)</code>. Devuelve el precio promedio ponderado por volumen (volume-weighted average price): el total pagado dividido entre el total de unidades. Si no hay volumen, devuelve <code>None</code>.</p><p>Es la referencia con la que se juzga si una orden grande se ejecutó bien o mal.</p>`,R`def vwap(ops):
    `,R`assert vwap([(10,100),(11,300)])==10.75
assert vwap([]) is None
assert vwap([(5,0)]) is None
assert vwap([(10,1),(20,3)])==17.5
assert abs(vwap([(100.5,3),(99.5,1)])-100.25)<1e-9`,R`Suma de <code>precio * cantidad</code> entre suma de <code>cantidad</code>. El promedio simple de precios trata igual una operación de 1 unidad y una de 1,000.`,'quant'],

['g_newton',0,'Método de Newton',R`<p><code>raiz_newton(f, df, x0)</code> busca un cero de <code>f</code> empezando en <code>x0</code>, donde <code>df</code> es la derivada. Repite \(x \leftarrow x - \dfrac{f(x)}{f'(x)}\) hasta que \(|f(x)| \lt 10^{-12}\) o hasta 100 vueltas, y devuelve <code>x</code>.</p><p>Geométricamente: reemplazas la curva por su tangente y miras dónde corta al eje. Cerca de la raíz, cada paso duplica los dígitos correctos.</p>`,R`def raiz_newton(f, df, x0):
    `,R`import math
assert abs(raiz_newton(lambda x: x*x-2, lambda x: 2*x, 1)-2**0.5)<1e-9
assert abs(raiz_newton(lambda x: x*x-2, lambda x: 2*x, -1)+2**0.5)<1e-9
assert abs(raiz_newton(lambda x: math.cos(x)-x, lambda x: -math.sin(x)-1, 1)-0.7390851332151607)<1e-9
assert abs(raiz_newton(lambda x: x**3-27, lambda x: 3*x*x, 10)-3)<1e-9
assert raiz_newton(lambda x: x-5, lambda x: 1, 5)==5`,R`Un bucle <code>for</code> de 100 vueltas: calcula <code>f(x)</code>; si ya es casi cero, termina; si no, actualiza <code>x</code>. Mira el segundo caso: el punto de partida decide a cuál de las dos raíces llegas.`,'quant'],

['g_tir',1,'Tasa interna de retorno',R`<p><code>tir(flujos)</code>: <code>flujos[0]</code> es negativo (lo que inviertes hoy) y los siguientes son lo que recibes al final de cada año. Devuelve la tasa <code>r</code> que hace cero el valor presente neto:</p>\[\sum_{t=0}^{n}\frac{\text{flujos}[t]}{(1+r)^t}=0\]<p>La tasa está entre -0.99 y 10. Precisión pedida: 1e-6. Para un bono, esta tasa es su rendimiento al vencimiento (yield to maturity).</p>`,R`def tir(flujos):
    `,R`assert abs(tir([-100,110])-0.10)<1e-6
assert abs(tir([-100,60,60])-0.130662386)<1e-6
assert abs(tir([-950,50,50,50,1050])-0.064581244)<1e-6
assert abs(tir([-100,50,40])+0.069926475)<1e-6
assert abs(tir([-1000,0,0,0,0,2000])-(2**0.2-1))<1e-6`,R`No hay fórmula cerrada, pero el valor presente neto baja cuando <code>r</code> sube: en -0.99 es positivo y en 10 es negativo. Bisección: prueba el punto medio y quédate con la mitad donde cambia el signo. Con 60 vueltas sobra.`,'quant'],

['g_racha',1,'Montecarlo: rachas de caras',R`<p><code>prob_racha(n, k)</code> estima <b>por simulación</b> la probabilidad de que en <code>n</code> lanzamientos de una moneda justa aparezca al menos una racha de <code>k</code> o más caras seguidas. El error tiene que ser menor que 0.01.</p><p>Casi todo el mundo subestima esta probabilidad: en 20 lanzamientos, una racha de 4 caras sale casi la mitad de las veces.</p>`,R`import random

def prob_racha(n, k):
    `,R`assert abs(prob_racha(20,4)-0.478019)<0.01
assert abs(prob_racha(10,3)-0.507813)<0.01
assert abs(prob_racha(5,5)-0.03125)<0.005
assert abs(prob_racha(12,2)-0.907959)<0.01`,R`Simula la secuencia llevando un contador de caras seguidas que vuelve a 0 con cada cruz. El error típico de una proporción estimada con N simulaciones es \(\sqrt{p(1-p)/N}\): con N = 40,000 es como mucho 0.0025, cuatro veces menor que la tolerancia. Con N = 1,000 fallarías una de cada dos veces.`,'quant'],

['g_markov',1,'Cadena de Markov: a la larga',R`<p><code>estacionaria(P)</code>: <code>P[i][j]</code> es la probabilidad de pasar del estado <code>i</code> al <code>j</code> (cada fila suma 1). Devuelve la distribución estacionaria: el vector \(\pi\) con \(\pi P=\pi\) y suma 1, con error menor que 1e-7. Las cadenas de las pruebas tienen una sola.</p><p>Ejemplo: un jugador activo sigue activo mañana con probabilidad 0.9 y uno inactivo vuelve con probabilidad 0.5. A la larga, 5/6 de los días está activo.</p>`,R`def estacionaria(P):
    `,R`ok=lambda P,r: abs(sum(r)-1)<1e-9 and all(abs(sum(r[i]*P[i][j] for i in range(len(P)))-r[j])<1e-7 for j in range(len(P)))
r=estacionaria([[0.9,0.1],[0.5,0.5]])
assert abs(r[0]-5/6)<1e-6 and abs(r[1]-1/6)<1e-6
assert abs(estacionaria([[1.0]])[0]-1)<1e-9
A=[[0.5,0.25,0.25],[0.5,0,0.5],[0.25,0.25,0.5]]
r=estacionaria(A)
assert ok(A,r) and abs(r[0]-0.4)<1e-6 and abs(r[1]-0.2)<1e-6
B=[[0.999,0.001],[0.002,0.998]]
r=estacionaria(B)
assert ok(B,r) and abs(r[0]-2/3)<1e-6`,R`Empieza con cualquier distribución y multiplícala por <code>P</code> una y otra vez: <code>nueva[j] = suma de pi[i] * P[i][j]</code> (el vector va a la izquierda de la matriz). Para cuando deje de cambiar, no después de un número fijo de vueltas: la última cadena es pegajosa y necesita miles.`,'quant'],

['g_ruina',1,'La ruina del jugador',R`<p><code>prob_ganar(i, n, p)</code>: tienes <code>i</code> fichas. En cada ronda apuestas una: con probabilidad <code>p</code> ganas una y con <code>1-p</code> pierdes una. Juegas hasta quedarte en 0 o llegar a <code>n</code>. Devuelve la probabilidad exacta de llegar a <code>n</code> (error menor que 1e-9: simular no alcanza).</p><p>Un caso para mirar con calma: con <code>p = 0.45</code>, empezar con 90 de las 100 fichas que necesitas te deja solo 13% de probabilidad.</p>`,R`def prob_ganar(i, n, p):
    `,R`assert abs(prob_ganar(5,10,0.5)-0.5)<1e-9
assert abs(prob_ganar(3,10,0.5)-0.3)<1e-9
assert abs(prob_ganar(0,10,0.3))<1e-9 and abs(prob_ganar(10,10,0.3)-1)<1e-9
assert abs(prob_ganar(1,2,0.7)-0.7)<1e-9
assert abs(prob_ganar(5,10,0.6)-0.8836363636363636)<1e-9
assert abs(prob_ganar(50,100,0.49)-0.11917491985551996)<1e-9
assert abs(prob_ganar(90,100,0.45)-0.13443063108097283)<1e-9`,R`Si \(x_i\) es la probabilidad de ganar con <code>i</code> fichas, entonces \(x_i = p\,x_{i+1} + (1-p)\,x_{i-1}\), con \(x_0=0\) y \(x_n=1\). La solución es \(x_i=\dfrac{1-r^i}{1-r^n}\) con \(r=\dfrac{1-p}{p}\). Con <code>p = 0.5</code> esa fórmula divide entre cero: ahí la respuesta es <code>i/n</code>.`,'quant'],

['g_bs',1,'Black-Scholes',R`<p><code>bs_call(S, K, r, sigma, T)</code>: precio de una opción call europea sin dividendos.</p>\[C=S\,N(d_1)-K e^{-rT}N(d_2),\qquad d_1=\frac{\ln(S/K)+(r+\sigma^2/2)\,T}{\sigma\sqrt{T}},\qquad d_2=d_1-\sigma\sqrt{T}\]<p><code>S</code> es el precio de la acción, <code>K</code> el strike, <code>r</code> la tasa libre de riesgo anual, <code>sigma</code> la volatilidad anual y <code>T</code> los años al vencimiento. \(N\) es la distribución normal estándar acumulada: \(N(x)=\tfrac12\left(1+\operatorname{erf}(x/\sqrt2)\right)\).</p>`,R`from math import log, sqrt, exp, erf

def bs_call(S, K, r, sigma, T):
    `,R`assert abs(bs_call(100,100,0.05,0.2,1)-10.450584)<1e-5
assert abs(bs_call(100,120,0,0.3,0.5)-2.503775)<1e-5
assert abs(bs_call(50,40,0.02,0.25,2)-13.603055)<1e-5
assert abs(bs_call(100,100,0,0.2,1)-7.965567)<1e-5
assert abs(bs_call(100,50,0.03,0.2,1)-51.478232)<1e-5`,R`Escribe primero una función <code>N(x)</code> y después copia la fórmula tal cual. Los dos errores de siempre: olvidar el descuento \(e^{-rT}\) en el strike y confundir \(\sigma^2 T\) con \(\sigma\sqrt{T}\). Con <code>r = 0</code>, vol 20% y un año, una call en el dinero vale cerca de \(0.4\,\sigma\sqrt{T}\,S\): unos 8.`,'quant'],

['g_iv',2,'Volatilidad implícita',R`<p><code>vol_implicita(precio, S, K, r, T)</code>: el mercado te da el precio de una call; devuelve la <code>sigma</code> (entre 0.0001 y 5) con la que Black-Scholes da ese precio, con error menor que 1e-5. Pega arriba tu <code>bs_call</code> del problema anterior.</p><p>Si el precio es imposible sin arbitraje, devuelve <code>None</code>: una call vale siempre más que \(\max(S-Ke^{-rT},\,0)\) y menos que \(S\).</p><p>En los mercados de opciones no se habla de precios sino de volatilidades implícitas: esta función es la traducción.</p>`,R`from math import log, sqrt, exp, erf

def vol_implicita(precio, S, K, r, T):
    `,R`assert abs(vol_implicita(10.450583572185565,100,100,0.05,1)-0.2)<1e-5
assert abs(vol_implicita(0.7547653407334662,50,60,0.01,0.25)-0.35)<1e-5
assert abs(vol_implicita(0.7112738244938805,100,150,0,0.1)-0.8)<1e-5
assert abs(vol_implicita(20.57127549346388,100,90,0,1)-0.4)<1e-5
assert vol_implicita(5,100,90,0,1) is None
assert vol_implicita(100,100,100,0,1) is None
assert vol_implicita(0,100,100,0.05,1) is None`,R`El precio de una call sube siempre que sube sigma, así que la bisección entre 0.0001 y 5 no puede fallar. Newton con la vega es más rápido, pero lejos del dinero la vega es casi cero y los pasos se disparan: por eso en producción se combina con bisección.`,'quant'],

['g_mccall',2,'Montecarlo: precio de una call',R`<p><code>call_mc(S, K, r, sigma, T)</code> estima por simulación el precio de una call europea. Bajo la medida neutral al riesgo, el precio final es</p>\[S_T=S\,\exp\!\left((r-\tfrac{\sigma^2}{2})\,T+\sigma\sqrt{T}\,Z\right),\qquad Z\sim N(0,1)\]<p>y el precio de la opción es \(e^{-rT}\) por el promedio de \(\max(S_T-K,\,0)\). El resultado tiene que quedar a menos de 0.3 del valor de Black-Scholes.</p>`,R`import random
from math import exp, sqrt

def call_mc(S, K, r, sigma, T):
    `,R`assert abs(call_mc(100,100,0.05,0.2,1)-10.4506)<0.3
assert abs(call_mc(100,120,0,0.3,0.5)-2.5038)<0.3
assert abs(call_mc(50,40,0.02,0.25,2)-13.6031)<0.3`,R`<code>random.gauss(0, 1)</code> da cada \(Z\). Con 100,000 simulaciones el error típico es la desviación del pago (unos 15) entre \(\sqrt{100000}\): cerca de 0.05. El término \(-\sigma^2/2\) no es opcional: sin él, el precio esperado de la acción crece más rápido que la tasa libre de riesgo y la call sale cara. Mejora barata: usar cada \(Z\) junto con \(-Z\) (variables antitéticas).`,'quant'],

['g_caida2',1,'La peor caída, con fechas',R`<p><code>caida_detalle(p)</code>: <code>p</code> son precios positivos. Devuelve <code>(caida, i_pico, i_valle)</code>: la mayor caída desde un máximo previo como fracción positiva, y los índices donde empezó y donde tocó fondo. El pico siempre va antes que el valle. Si el precio nunca baja, devuelve <code>(0, None, None)</code>.</p><p>Ejemplo: <code>[100,120,90,130,65,140]</code> da <code>(0.5, 3, 4)</code>. La prueba grande tiene 200,000 precios.</p>`,R`def caida_detalle(p):
    `,R`r=caida_detalle([100,120,90,130,65,140])
assert abs(r[0]-0.5)<1e-9 and tuple(r[1:])==(3,4)
r=caida_detalle([100,50,200,120])
assert abs(r[0]-0.5)<1e-9 and tuple(r[1:])==(0,1)
r=caida_detalle([10,9,12,6,11,3])
assert abs(r[0]-0.75)<1e-9 and tuple(r[1:])==(2,5)
assert tuple(caida_detalle([1,2,3]))==(0,None,None)
assert tuple(caida_detalle([]))==(0,None,None)
p=[1000+(i*7919)%1000-i//400 for i in range(200000)]
r=caida_detalle(p)
assert abs(r[0]-0.7488744372186094)<1e-9 and tuple(r[1:])==(321,199679)`,R`Una pasada llevando el índice del máximo visto hasta ahora. En cada precio calcula <code>1 - precio / máximo</code>; si supera el récord, guarda la caída, el índice del máximo y el actual. Tomar el máximo y el mínimo globales falla cuando el mínimo ocurre antes que el máximo.`,'quant'],

['g_bt',2,'Backtest sin mirar el futuro',R`<p><code>backtest(p, n, costo=0.0)</code> simula esta regla sobre los cierres diarios <code>p</code>, empezando con capital 1 y fuera del mercado:</p><ul><li>Al cierre de cada día <code>t</code>, desde <code>t = n-1</code>, calculas la media de los últimos <code>n</code> cierres, incluido el de hoy.</li><li>Si <code>p[t]</code> es mayor que esa media, quieres estar invertido durante el día siguiente; si no, en efectivo.</li><li>Estar invertido de <code>t</code> a <code>t+1</code> multiplica el capital por <code>p[t+1] / p[t]</code>.</li><li>Cada cambio de estado (entrar o salir) multiplica el capital por <code>1 - costo</code>.</li><li>El último día no decides nada: no hay día siguiente.</li></ul><p>Devuelve el capital final. El error clásico es cobrar el retorno del mismo día que usaste para decidir (look-ahead): mira el tercer caso, donde la versión honesta pierde 17% y la tramposa "gana" 33%.</p>`,R`def backtest(p, n, costo=0.0):
    `,R`assert backtest([100,100,100],2)==1
assert abs(backtest([1,2,3,4,5],2)-2.5)<1e-9
assert abs(backtest([10,11,10,11,10,11],2)-(10/11)**2)<1e-9
assert abs(backtest([1,2,3,4,5],2,0.01)-2.475)<1e-9
assert abs(backtest([10,11,10,11,10,11],2,0.001)-(10/11)**2*0.999**4)<1e-9
assert backtest([],3)==1 and backtest([5,6],2)==1
assert abs(backtest([5,6,7],2)-7/6)<1e-9
p=[5000+abs(i%7000-3500)+(i*37)%11 for i in range(100000)]
assert abs(backtest(p,20000)/0.9321696623055701-1)<1e-6
assert abs(backtest(p,20000,0.001)/0.8366960004915234-1)<1e-6`,R`Un bucle sobre <code>t</code> de <code>n-1</code> a <code>len(p)-2</code>. Dentro, en este orden: decide con datos hasta <code>t</code>, paga el costo si cambias de estado y, si quedas invertido, aplica <code>p[t+1]/p[t]</code>. Para la media no vuelvas a sumar la ventana entera: lleva la suma y actualízala con el que entra y el que sale.`,'quant'],

['g_libro',2,'Libro de órdenes',R`<p><code>casar(ordenes)</code> procesa órdenes límite que llegan una tras otra: cada una es <code>(lado, precio, cantidad)</code> con lado <code>"B"</code> (compra) o <code>"S"</code> (venta), precios y cantidades enteros. Reglas de un mercado real:</p><ul><li>Una compra se cruza con las ventas que esperan en el libro a un precio menor o igual al suyo; una venta, con las compras a un precio mayor o igual.</li><li>Prioridad: primero el mejor precio (la venta más barata, la compra más cara); a igual precio, la orden que llegó antes.</li><li>Cada operación se hace al precio de la orden que estaba <b>esperando</b>, por la menor de las dos cantidades.</li><li>Lo que no se ejecuta queda esperando en el libro.</li></ul><p>Devuelve la lista de operaciones <code>(precio, cantidad)</code> en el orden en que ocurren.</p>`,R`import heapq

def casar(ordenes):
    `,R`T=lambda r: [tuple(x) for x in r]
assert casar([])==[]
assert casar([("S",101,5),("B",100,5)])==[]
assert T(casar([("S",101,5),("S",100,3),("B",101,6)]))==[(100,3),(101,3)]
assert T(casar([("B",99,2),("B",100,4),("B",100,1),("S",99,6)]))==[(100,4),(100,1),(99,1)]
assert T(casar([("S",100,5),("B",102,2),("B",100,10),("S",99,4)]))==[(100,2),(100,3),(100,4)]
o=[("B" if x%2 else "S", 1000+x%21-(13 if x%2 else 7), x%9+1) for x in ((i*7919+17)%10007 for i in range(40000))]
r=T(casar(o))
assert len(r)==20609 and r[:3]==[(1004,8),(1004,1),(994,7)]
assert sum(q for _,q in r)==57398 and sum(a*q for a,q in r)==57397204`,R`Dos heaps: ventas por <code>(precio, orden de llegada)</code> y compras por <code>(-precio, orden de llegada)</code>. Al llegar una orden, mientras le quede cantidad y el tope del lado contrario cruce, opera contra ese tope; si el tope se agota, sácalo. Guarda la cantidad restante dentro de una lista para poder modificarla sin rehacer el heap.`,'quant'],

// ---------------------------------------------------------------- manejo de datos
['g_csv',0,'Leer un CSV a mano',R`<p><code>leer(texto)</code> recibe el contenido de un CSV sencillo (primera línea con los nombres de columna, campos separados por comas, sin comillas) y devuelve una lista de diccionarios, uno por fila.</p><ul><li>Quita los espacios alrededor de cada campo y sáltate las líneas en blanco.</li><li>Convierte cada valor: entero si se puede, si no decimal, si no texto.</li><li>Un campo vacío es <code>None</code>.</li></ul>`,R`def leer(texto):
    `,R`t="nombre,precio,stock\nEspada, 250 ,3\n\nEscudo,89.5,\n"
r=leer(t)
assert r==[{"nombre":"Espada","precio":250,"stock":3},{"nombre":"Escudo","precio":89.5,"stock":None}]
assert type(r[0]["precio"]) is int and type(r[1]["precio"]) is float
assert leer("a,b\n")==[]
assert leer("id,nota\n7,-3\nx,1e3")==[{"id":7,"nota":-3},{"id":"x","nota":1000.0}]`,R`<code>split("\n")</code> y <code>split(",")</code>, con <code>strip()</code> en cada campo. Para convertir, intenta <code>int(s)</code> dentro de un <code>try</code>; si lanza <code>ValueError</code>, intenta <code>float(s)</code>; si también falla, deja el texto. <code>dict(zip(columnas, valores))</code> arma cada fila.`,'datos'],

['g_group',0,'Agrupar y resumir',R`<p><code>resumen(ventas)</code>: <code>ventas</code> es una lista de <code>(categoria, monto)</code>. Devuelve una lista de tuplas <code>(categoria, cantidad, total, promedio)</code>, ordenada por total de mayor a menor y, si empatan, por nombre de categoría.</p><p>Es un <code>GROUP BY</code> con <code>COUNT</code>, <code>SUM</code> y <code>AVG</code> escrito a mano.</p>`,R`def resumen(ventas):
    `,R`v=[("espada",250),("mascota",400),("espada",150),("pocion",400),("pocion",30)]
assert [tuple(x) for x in resumen(v)]==[("pocion",2,430,215.0),("espada",2,400,200.0),("mascota",1,400,400.0)]
assert resumen([])==[]
assert [tuple(x) for x in resumen([("a",1)])]==[("a",1,1,1.0)]
assert [x[0] for x in resumen([("b",5),("a",5),("c",9)])]==["c","a","b"]`,R`Un dict de categoría a <code>[cantidad, total]</code> que actualizas en una pasada. Para ordenar con dos criterios: <code>sorted(filas, key=lambda f: (-f[2], f[0]))</code>.`,'datos'],

['g_movil',0,'Media móvil',R`<p><code>media_movil(a, k)</code> devuelve la media de cada tramo de <code>k</code> valores seguidos: <code>len(a) - k + 1</code> resultados. Si <code>k</code> es mayor que el largo, devuelve <code>[]</code>.</p><p>Ejemplo: <code>([1,2,3,4,5], 2)</code> da <code>[1.5, 2.5, 3.5, 4.5]</code>. La prueba grande usa una ventana de 50,000 sobre 100,000 valores.</p>`,R`def media_movil(a, k):
    `,R`assert media_movil([1,2,3,4,5],2)==[1.5,2.5,3.5,4.5]
assert media_movil([4,8],5)==[]
assert media_movil([3],1)==[3]
assert media_movil([2,4,6],3)==[4]
r=media_movil(list(range(100000)),50000)
assert len(r)==50001 and r[0]==24999.5 and r[-1]==74999.5`,R`No sumes cada ventana desde cero. Calcula la suma de la primera y, para pasar a la siguiente, suma el valor que entra y resta el que sale.`,'datos'],

['g_join',1,'Un JOIN a mano',R`<p><code>unir(izq, der, clave)</code> hace un <b>left join</b> de dos tablas (listas de diccionarios) por la columna <code>clave</code>:</p><ul><li>Por cada fila de <code>izq</code>, en orden, una fila de salida por cada fila de <code>der</code> con la misma clave (en el orden de <code>der</code>), con las columnas de ambas.</li><li>Si no hay ninguna, la fila de <code>izq</code> sale igual, con las demás columnas de <code>der</code> en <code>None</code>.</li><li>No modifiques las tablas de entrada.</li></ul><p>La prueba grande une 20,000 filas con 20,000: comparar todas contra todas no termina a tiempo.</p>`,R`def unir(izq, der, clave):
    `,R`J=[{"id":1,"n":"ana"},{"id":2,"n":"leo"},{"id":3,"n":"mia"}]
C=[{"id":1,"robux":50},{"id":3,"robux":20},{"id":1,"robux":5}]
assert unir(J,C,"id")==[{"id":1,"n":"ana","robux":50},{"id":1,"n":"ana","robux":5},{"id":2,"n":"leo","robux":None},{"id":3,"n":"mia","robux":20}]
assert unir([],C,"id")==[]
assert unir(J,[],"id")==J
assert J[0]=={"id":1,"n":"ana"} and C[0]=={"id":1,"robux":50}
A=[{"id":i,"a":i} for i in range(20000)]
B=[{"id":i*2,"b":i} for i in range(20000)]
r=unir(A,B,"id")
assert len(r)==20000 and r[10]=={"id":10,"a":10,"b":5} and r[11]=={"id":11,"a":11,"b":None}`,R`Primero arma un índice de <code>der</code>: un dict de valor de la clave a lista de filas. Después recorre <code>izq</code> y consulta el índice. Eso es un hash join, lo mismo que hace una base de datos. <code>{**a, **b}</code> crea un diccionario nuevo con las columnas de los dos.`,'datos'],

['g_sesiones',1,'Cortar eventos en sesiones',R`<p><code>sesiones(eventos, hueco)</code>: <code>eventos</code> es una lista desordenada de <code>(jugador, t)</code>, con <code>t</code> en segundos. Dos eventos seguidos del mismo jugador pertenecen a la misma sesión si los separan <code>hueco</code> segundos o menos; si pasa más tiempo, empieza una sesión nueva.</p><p>Devuelve un dict de jugador a lista de sesiones <code>(inicio, fin)</code> en orden. Así se calcula "tiempo de juego por sesión" a partir de un registro de eventos.</p>`,R`def sesiones(eventos, hueco):
    `,R`r=sesiones([("a",0),("a",100),("a",2000),("b",50)],1800)
assert {k:[tuple(s) for s in v] for k,v in r.items()}=={"a":[(0,100),(2000,2000)],"b":[(50,50)]}
r=sesiones([("a",900),("a",0),("a",300),("a",600)],300)
assert [tuple(s) for s in r["a"]]==[(0,900)]
r=sesiones([("a",0),("a",301)],300)
assert [tuple(s) for s in r["a"]]==[(0,0),(301,301)]
assert sesiones([],60)=={}
big=[(i%50,i*10) for i in range(50000)]
assert all(len(v)==1000 for v in sesiones(big,499).values())
assert all(len(v)==1 for v in sesiones(big,500).values())`,R`Ordena los eventos por jugador y tiempo. Recorre: si el evento es del mismo jugador y está a <code>hueco</code> o menos del <b>último evento</b> de la sesión abierta (no de su inicio), extiende la sesión; si no, abre una nueva.`,'datos'],

['g_retencion',1,'Retención día N',R`<p><code>retencion(logins, d)</code>: <code>logins</code> es una lista de <code>(jugador, dia)</code> con el número de día en que entró (puede haber repetidos). El día 0 de cada jugador es su primer día. Devuelve la fracción de jugadores que entraron exactamente en su día <code>d</code>.</p><p>Con una condición que casi todos olvidan: un jugador solo cuenta si su día <code>d</code> ya pasó, es decir, si <code>primer día + d</code> no es posterior al último día que aparece en los datos. Si nadie cuenta, devuelve <code>None</code>.</p>`,R`def retencion(logins, d):
    `,R`L=[("a",1),("a",2),("b",1),("b",3),("c",2),("c",3),("d",3),("a",2)]
assert abs(retencion(L,1)-2/3)<1e-9
assert retencion(L,2)==0.5
assert retencion(L,0)==1
assert retencion(L,5) is None
assert retencion([],1) is None
G=[(j,j%30+k) for j in range(20000) for k in [0]+[1]*(j%2==0)+[7]*(j%5==0)]+[("nuevo",40)]
assert retencion(G,1)==0.5 and retencion(G,7)==0.2`,R`Arma un dict de jugador a conjunto de días. Para cada uno: su primer día es el mínimo; si <code>primero + d</code> es mayor que el último día de los datos, sáltalo; si no, suma 1 al denominador y, si ese día está en su conjunto, 1 al numerador. Sin esa regla, los jugadores que llegaron ayer hunden la retención de día 7 sin haber tenido la oportunidad de volver.`,'datos'],

['g_atip',1,'Valores atípicos',R`<p><code>atipicos(a)</code> devuelve, en orden, los índices de los valores atípicos (outliers) usando la regla robusta:</p><ul><li><code>med</code> = mediana de los datos.</li><li><code>MAD</code> = mediana de las distancias <code>|x - med|</code>.</li><li>Un valor es atípico si <code>|x - med| / (1.4826 * MAD)</code> es mayor que 3.</li></ul><p>Si <code>MAD</code> es 0 o no hay datos, devuelve <code>[]</code>. La mediana de una cantidad par es el promedio de los dos centrales. El 1.4826 hace que, con datos normales, <code>1.4826 * MAD</code> estime la desviación estándar.</p>`,R`def atipicos(a):
    `,R`assert atipicos([10,11,9,10,12,10,95])==[6]
assert atipicos([1,2,3,4,100,-50])==[4,5]
assert atipicos([5,5,5,5,100])==[]
assert atipicos([])==[]
assert atipicos(list(range(1,11)))==[]
assert atipicos([10.1,9.9,10.0,10.2,9.8,10.0,13.0,10.1])==[6]`,R`Escribe una función <code>mediana</code> y úsala dos veces. Prueba la regla clásica (media y desviación estándar, más de 3 desviaciones) en el primer caso: no marca el 95, porque ese valor infla la desviación con la que lo mides. Con 7 datos ningún valor puede quedar a más de 2.27 desviaciones de la media.`,'datos'],

['g_velas',1,'De ticks a velas',R`<p><code>velas(ticks, tam)</code>: <code>ticks</code> es una lista de <code>(t, precio)</code> ordenada por tiempo, con <code>t</code> entero en segundos. Agrupa en intervalos de <code>tam</code> segundos: el intervalo que empieza en <code>k * tam</code> contiene los ticks con <code>k*tam &lt;= t &lt; (k+1)*tam</code>.</p><p>Devuelve una lista de <code>(inicio, apertura, maximo, minimo, cierre)</code>, una por cada intervalo con al menos un tick, en orden. Los intervalos vacíos no aparecen.</p>`,R`def velas(ticks, tam):
    `,R`r=velas([(0,10),(30,12),(59,9),(60,11),(185,11.5)],60)
assert [tuple(v) for v in r]==[(0,10,12,9,9),(60,11,11,11,11),(180,11.5,11.5,11.5,11.5)]
assert velas([],60)==[]
assert [tuple(v) for v in velas([(125,7)],60)]==[(120,7,7,7,7)]
r=velas([(i,(i*7)%13) for i in range(100000)],100)
assert len(r)==1000 and tuple(r[0])==(0,0,12,0,4) and tuple(r[-1])[0]==99900`,R`El inicio del intervalo de un tick es <code>t // tam * tam</code>. Recorre los ticks: si el inicio coincide con el de la última vela, actualiza su máximo, su mínimo y su cierre; si no, abre una vela nueva con los cuatro precios iguales.`,'datos']
);

// ============================================================================ SQL
const SQLGYM=(()=>{
// Tres mundos pequeños: un juego (jugadores, items, compras, sesiones), una empresa y un mercado.
const jug=R`CREATE TABLE jugadores (id INTEGER PRIMARY KEY, nombre TEXT, pais TEXT, alta TEXT);
INSERT INTO jugadores VALUES
 (1,'ana','AR','2027-03-01'), (2,'leo','CA','2027-03-01'),
 (3,'mia','AR','2027-03-02'), (4,'sam','US','2027-03-02'),
 (5,'kai',NULL,'2027-03-03'), (6,'zoe','CA','2027-03-03'),
 (7,'teo','US','2027-03-04'), (8,'lua','AR','2027-03-05');
`,
ite=R`CREATE TABLE items (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio INTEGER);
INSERT INTO items VALUES
 (1,'Espada de fuego','arma',250), (2,'Escudo','arma',90),
 (3,'Dragon bebe','mascota',400), (4,'Gato ninja','mascota',150),
 (5,'Pocion x2','consumible',25), (6,'Alas doradas','cosmetico',800);
`,
com=R`CREATE TABLE compras (id INTEGER PRIMARY KEY, jugador_id INTEGER, item_id INTEGER, dia TEXT, robux INTEGER);
INSERT INTO compras VALUES
 (1,1,5,'2027-03-01',25),  (2,1,1,'2027-03-02',250), (3,2,4,'2027-03-02',150),
 (4,3,5,'2027-03-02',25),  (5,1,5,'2027-03-03',25),  (6,4,3,'2027-03-03',400),
 (7,2,5,'2027-03-04',20),  (8,6,2,'2027-03-04',90),  (9,4,1,'2027-03-05',200),
 (10,3,5,'2027-03-05',25), (11,1,3,'2027-03-06',400), (12,6,5,'2027-03-06',25);
`,
ses=R`CREATE TABLE sesiones (jugador_id INTEGER, dia TEXT, minutos INTEGER);
INSERT INTO sesiones VALUES
 (1,'2027-03-01',30), (2,'2027-03-01',10), (1,'2027-03-02',45), (2,'2027-03-02',25),
 (3,'2027-03-02',40), (4,'2027-03-02',15), (1,'2027-03-03',20), (1,'2027-03-03',15),
 (4,'2027-03-03',50), (5,'2027-03-03',5),  (6,'2027-03-03',22), (2,'2027-03-04',30),
 (6,'2027-03-04',18), (7,'2027-03-04',12), (3,'2027-03-05',35), (4,'2027-03-05',20),
 (7,'2027-03-05',8),  (1,'2027-03-06',60), (6,'2027-03-06',40);
`,
emp=R`CREATE TABLE empleados (id INTEGER PRIMARY KEY, nombre TEXT, depto TEXT, salario INTEGER, jefe_id INTEGER);
INSERT INTO empleados VALUES
 (1,'Vera','Trading',200,NULL), (2,'Omar','Trading',200,1), (3,'Ines','Trading',150,1),
 (4,'Raul','Trading',160,3),    (5,'Dana','Datos',120,1),   (6,'Hugo','Datos',130,5),
 (7,'Lia','Datos',95,5),        (8,'Noa','Riesgo',110,1),   (9,'Gael','Riesgo',110,8),
 (10,'Sol','Riesgo',70,8);
`,
pre=R`CREATE TABLE precios (ticker TEXT, dia TEXT, cierre REAL, volumen INTEGER);
INSERT INTO precios VALUES
 ('AAA','2027-05-03',100.0,1000), ('AAA','2027-05-04',102.0,1200), ('AAA','2027-05-05',99.0,1500),
 ('AAA','2027-05-06',104.0,900),  ('AAA','2027-05-07',104.0,800),  ('AAA','2027-05-10',110.0,2000),
 ('BBB','2027-05-03',50.0,500),   ('BBB','2027-05-04',48.0,700),   ('BBB','2027-05-05',45.0,900),
 ('BBB','2027-05-06',47.0,600),   ('BBB','2027-05-07',40.0,1500),  ('BBB','2027-05-10',44.0,800);
`,
ope=R`CREATE TABLE operaciones (id INTEGER PRIMARY KEY, ticker TEXT, lado TEXT, cantidad INTEGER, precio REAL, hora TEXT);
INSERT INTO operaciones VALUES
 (1,'AAA','B',100,100.5,'09:31'), (2,'AAA','B',50,101.0,'09:45'), (3,'BBB','S',200,49.0,'10:02'),
 (4,'AAA','S',120,102.5,'11:15'), (5,'BBB','B',80,47.5,'13:30'),  (6,'AAA','B',30,103.0,'14:05'),
 (7,'BBB','S',40,46.0,'15:20'),   (8,'CCC','B',10,20.0,'15:55');
`;
return[
// ------------------------------------------------------------ nivel 0: una tabla
{id:'sql_sel',lvl:0,t:'Filtrar y ordenar',
p:R`<p>Devuelve <code>nombre</code> y <code>alta</code> de los jugadores de Argentina (<code>pais = 'AR'</code>), del más antiguo al más nuevo.</p>`,
schema:jug,sol:R`SELECT nombre, alta
FROM jugadores
WHERE pais = 'AR'
ORDER BY alta`,order:true,
h:R`<code>SELECT columnas FROM tabla WHERE condición ORDER BY columna</code>. El texto va entre comillas simples y distingue mayúsculas: <code>'ar'</code> no es <code>'AR'</code>.`},

{id:'sql_null',lvl:0,t:'El NULL no es igual a nada',
p:R`<p>Devuelve el <code>nombre</code> de los jugadores que <b>no</b> son de Argentina, incluidos los que no tienen país registrado. El orden no importa.</p>`,
schema:jug,sol:R`SELECT nombre
FROM jugadores
WHERE pais <> 'AR' OR pais IS NULL`,order:false,
h:R`Comparar con <code>NULL</code> no da verdadero ni falso: da <code>NULL</code>, y <code>WHERE</code> descarta esa fila. Por eso <code>pais &lt;&gt; 'AR'</code> pierde a kai. Se pregunta con <code>IS NULL</code>.`},

{id:'sql_entre',lvl:0,t:'Rangos y listas',
p:R`<p>Devuelve <code>nombre</code> y <code>precio</code> de los items que son arma o mascota y cuestan entre 90 y 400 robux, ambos incluidos. Del más caro al más barato.</p>`,
schema:ite,sol:R`SELECT nombre, precio
FROM items
WHERE categoria IN ('arma', 'mascota')
  AND precio BETWEEN 90 AND 400
ORDER BY precio DESC`,order:true,
h:R`<code>BETWEEN a AND b</code> incluye los dos extremos. <code>IN ('x', 'y')</code> evita encadenar <code>OR</code>. Si mezclas <code>AND</code> y <code>OR</code>, usa paréntesis: <code>AND</code> se evalúa primero.`},

{id:'sql_top',lvl:0,t:'Los primeros N',
p:R`<p>Devuelve <code>id</code> y <code>robux</code> de las 3 compras más grandes. Primero la de más robux; si empatan, la de menor <code>id</code>.</p>`,
schema:com,sol:R`SELECT id, robux
FROM compras
ORDER BY robux DESC, id
LIMIT 3`,order:true,
h:R`<code>ORDER BY robux DESC, id LIMIT 3</code>. Sin el segundo criterio, la base puede devolver cualquiera de las filas empatadas: un resultado que cambia de una corrida a otra es un error difícil de encontrar.`},

{id:'sql_cnt',lvl:0,t:'Tres formas de contar',
p:R`<p>Devuelve una sola fila con tres números: cuántos jugadores hay, cuántos tienen país registrado y cuántos países distintos aparecen.</p>`,
schema:jug,sol:R`SELECT COUNT(*), COUNT(pais), COUNT(DISTINCT pais)
FROM jugadores`,order:false,
h:R`<code>COUNT(*)</code> cuenta filas. <code>COUNT(columna)</code> cuenta las filas donde esa columna no es <code>NULL</code>. <code>COUNT(DISTINCT columna)</code> cuenta valores diferentes.`},

{id:'sql_agg',lvl:0,t:'Resumen de ventas',
p:R`<p>Devuelve una fila con: número de compras, total de robux, compra promedio redondeada a 2 decimales y compra más grande.</p>`,
schema:com,sol:R`SELECT COUNT(*), SUM(robux), ROUND(AVG(robux), 2), MAX(robux)
FROM compras`,order:false,
h:R`<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> y <code>MAX</code> resumen todas las filas en una. <code>ROUND(x, 2)</code> redondea. Si calculas el promedio a mano, <code>SUM(robux) / COUNT(*)</code> divide dos enteros y pierde los decimales; <code>AVG</code> no tiene ese problema.`},

{id:'sql_grp',lvl:0,t:'Agrupar',
p:R`<p>Cuántos jugadores hay en cada país. Devuelve <code>pais</code> y la cantidad, sin la fila de los que no tienen país. Primero el país con más jugadores; en empate, por orden alfabético.</p>`,
schema:jug,sol:R`SELECT pais, COUNT(*) AS n
FROM jugadores
WHERE pais IS NOT NULL
GROUP BY pais
ORDER BY n DESC, pais`,order:true,
h:R`<code>GROUP BY pais</code> hace un grupo por país y las funciones de resumen se calculan dentro de cada grupo. Puedes ordenar por el alias: <code>COUNT(*) AS n ... ORDER BY n DESC</code>.`},

{id:'sql_case',lvl:0,t:'Etiquetas con CASE',
p:R`<p>Devuelve <code>nombre</code> y una etiqueta para cada item: <code>'barato'</code> si cuesta menos de 100, <code>'medio'</code> si cuesta de 100 a 399 y <code>'caro'</code> si cuesta 400 o más. Ordena por precio de menor a mayor.</p>`,
schema:ite,sol:R`SELECT nombre,
       CASE WHEN precio < 100 THEN 'barato'
            WHEN precio < 400 THEN 'medio'
            ELSE 'caro' END AS nivel
FROM items
ORDER BY precio`,order:true,
h:R`<code>CASE WHEN condición THEN valor WHEN ... ELSE valor END</code>. Las condiciones se prueban en orden y gana la primera que se cumple; por eso la segunda no necesita repetir "100 o más".`},

// ------------------------------------------------------------ nivel 1: joins, subconsultas, agregados con trampa
{id:'sql_hav',lvl:1,t:'Filtrar grupos',
p:R`<p>Jugadores que gastaron más de 200 robux en total. Devuelve <code>jugador_id</code>, número de compras y total gastado, del que más gastó al que menos.</p>`,
schema:com,sol:R`SELECT jugador_id, COUNT(*) AS compras, SUM(robux) AS total
FROM compras
GROUP BY jugador_id
HAVING SUM(robux) > 200
ORDER BY total DESC`,order:true,
h:R`<code>WHERE</code> filtra filas antes de agrupar; <code>HAVING</code> filtra grupos después. <code>WHERE robux &gt; 200</code> respondería otra pregunta: compras individuales de más de 200.`},

{id:'sql_join',lvl:1,t:'Unir tres tablas',
p:R`<p>Para cada compra de más de 100 robux devuelve: nombre del jugador, nombre del item y <code>robux</code>. Primero las más grandes; en empate, la de menor <code>id</code> de compra.</p>`,
schema:jug+ite+com,sol:R`SELECT j.nombre, i.nombre, c.robux
FROM compras c
JOIN jugadores j ON j.id = c.jugador_id
JOIN items i ON i.id = c.item_id
WHERE c.robux > 100
ORDER BY c.robux DESC, c.id`,order:true,
h:R`Empieza por la tabla de hechos (<code>compras</code>) y cuelga las otras con <code>JOIN tabla alias ON clave = clave</code>. Con alias cortos (<code>c</code>, <code>j</code>, <code>i</code>) queda claro de dónde sale cada columna; aquí es obligatorio porque dos tablas tienen <code>nombre</code>.`},

{id:'sql_left',lvl:1,t:'Que no se pierda nadie',
p:R`<p>Para <b>todos</b> los jugadores, también los que nunca compraron: <code>nombre</code>, número de compras y total gastado (0 si no compró). Del que más gastó al que menos; en empate, por nombre.</p>`,
schema:jug+com,sol:R`SELECT j.nombre, COUNT(c.id) AS compras, COALESCE(SUM(c.robux), 0) AS total
FROM jugadores j
LEFT JOIN compras c ON c.jugador_id = j.id
GROUP BY j.id, j.nombre
ORDER BY total DESC, j.nombre`,order:true,
h:R`<code>LEFT JOIN</code> conserva las filas de la izquierda aunque no tengan pareja; las columnas de la derecha quedan en <code>NULL</code>. Dos detalles: <code>COUNT(c.id)</code> cuenta 0 para quien no compró, mientras que <code>COUNT(*)</code> contaría 1; y <code>SUM</code> de nada es <code>NULL</code>, que <code>COALESCE(x, 0)</code> convierte en 0.`},

{id:'sql_anti',lvl:1,t:'Los que no',
p:R`<p>Devuelve el <code>nombre</code> de los jugadores que jugaron alguna vez (tienen al menos una sesión) pero nunca compraron nada. El orden no importa.</p>`,
schema:jug+com+ses,sol:R`SELECT nombre
FROM jugadores j
WHERE EXISTS (SELECT 1 FROM sesiones s WHERE s.jugador_id = j.id)
  AND NOT EXISTS (SELECT 1 FROM compras c WHERE c.jugador_id = j.id)`,order:false,
h:R`<code>EXISTS (subconsulta)</code> es verdadero si la subconsulta devuelve alguna fila; la subconsulta puede usar columnas de la fila de afuera. La otra forma: <code>LEFT JOIN compras ... WHERE compras.id IS NULL</code>. Cuidado con <code>NOT IN</code>: si la lista contiene un <code>NULL</code>, no devuelve nada.`},

{id:'sql_cat',lvl:1,t:'Ingresos por categoría',
p:R`<p>Para cada categoría de item, incluidas las que no vendieron nada: <code>categoria</code>, unidades vendidas y robux cobrados (0 si no hubo ventas). Ordena por robux de mayor a menor.</p><p>Usa lo que se cobró (<code>compras.robux</code>), no el precio de lista: hubo descuentos.</p>`,
schema:ite+com,sol:R`SELECT i.categoria, COUNT(c.id) AS unidades, COALESCE(SUM(c.robux), 0) AS robux
FROM items i
LEFT JOIN compras c ON c.item_id = i.id
GROUP BY i.categoria
ORDER BY robux DESC`,order:true,
h:R`Para que aparezcan las categorías sin ventas, la tabla de la izquierda tiene que ser <code>items</code>. Después agrupas por <code>categoria</code>, no por item.`},

{id:'sql_self',lvl:1,t:'Ganar más que tu jefe',
p:R`<p>Empleados que ganan más que su jefe directo. Devuelve nombre del empleado, su salario, nombre del jefe y salario del jefe, ordenado por nombre del empleado.</p>`,
schema:emp,sol:R`SELECT e.nombre, e.salario, j.nombre, j.salario
FROM empleados e
JOIN empleados j ON j.id = e.jefe_id
WHERE e.salario > j.salario
ORDER BY e.nombre`,order:true,
h:R`Une la tabla consigo misma con dos alias: <code>empleados e JOIN empleados j ON j.id = e.jefe_id</code>. Piensa en <code>e</code> como "el empleado" y en <code>j</code> como "su jefe".`},

{id:'sql_seg',lvl:1,t:'El segundo salario más alto',
p:R`<p>Devuelve una fila con el segundo salario más alto de la empresa. Si varios empleados comparten el salario más alto, el segundo es el siguiente valor distinto.</p>`,
schema:emp,sol:R`SELECT MAX(salario)
FROM empleados
WHERE salario < (SELECT MAX(salario) FROM empleados)`,order:false,
h:R`El máximo de los que están por debajo del máximo. La subconsulta entre paréntesis devuelve un solo valor y se usa como un número. <code>ORDER BY salario DESC LIMIT 1 OFFSET 1</code> falla aquí porque dos personas ganan 200; necesitaría <code>SELECT DISTINCT salario</code>.`},

{id:'sql_conv',lvl:1,t:'Conversión a pago por país',
p:R`<p>Para cada país (sin los jugadores sin país): <code>pais</code>, número de jugadores, número de jugadores que compraron al menos una vez y el porcentaje que representan, redondeado a 1 decimal. Ordena por país.</p>`,
schema:jug+com,sol:R`SELECT j.pais,
       COUNT(DISTINCT j.id) AS jugadores,
       COUNT(DISTINCT c.jugador_id) AS pagadores,
       ROUND(100.0 * COUNT(DISTINCT c.jugador_id) / COUNT(DISTINCT j.id), 1) AS pct
FROM jugadores j
LEFT JOIN compras c ON c.jugador_id = j.id
WHERE j.pais IS NOT NULL
GROUP BY j.pais
ORDER BY j.pais`,order:true,
h:R`Después del <code>LEFT JOIN</code> un jugador con cuatro compras ocupa cuatro filas: <code>COUNT(*)</code> contaría compras, no jugadores. Usa <code>COUNT(DISTINCT ...)</code>. Y multiplica por <code>100.0</code>: entre enteros, <code>2 / 3</code> da 0.`},

{id:'sql_dau',lvl:1,t:'Jugadores activos por día',
p:R`<p>Para cada día con actividad: <code>dia</code>, jugadores activos distintos (DAU, daily active users) y minutos jugados en total. Ordena por día.</p>`,
schema:ses,sol:R`SELECT dia, COUNT(DISTINCT jugador_id) AS dau, SUM(minutos) AS minutos
FROM sesiones
GROUP BY dia
ORDER BY dia`,order:true,
h:R`Un jugador puede tener varias sesiones el mismo día (mira a ana el 3 de marzo): cuenta jugadores con <code>COUNT(DISTINCT jugador_id)</code>, no filas.`},

{id:'sql_cte',lvl:1,t:'Ballenas',
p:R`<p>Entre los jugadores que compraron, los que gastaron más que el gasto promedio <b>por comprador</b>. Devuelve <code>nombre</code> y total gastado, de mayor a menor.</p>`,
schema:jug+com,sol:R`WITH gasto AS (
  SELECT jugador_id, SUM(robux) AS total
  FROM compras
  GROUP BY jugador_id
)
SELECT j.nombre, g.total
FROM gasto g
JOIN jugadores j ON j.id = g.jugador_id
WHERE g.total > (SELECT AVG(total) FROM gasto)
ORDER BY g.total DESC`,order:true,
h:R`Son dos pasos: primero el total por jugador, después comparar cada total con el promedio de esos totales. <code>WITH nombre AS (consulta)</code> le pone nombre al primer paso para usarlo dos veces. Ojo: <code>AVG(robux)</code> sobre <code>compras</code> es el promedio por compra, otra cosa.`},

{id:'sql_vwap',lvl:1,t:'VWAP por ticker',
p:R`<p>Para cada ticker, el precio promedio ponderado por cantidad (VWAP) de sus operaciones, redondeado a 4 decimales. Devuelve <code>ticker</code> y el VWAP, ordenado por ticker.</p>`,
schema:ope,sol:R`SELECT ticker, ROUND(SUM(cantidad * precio) / SUM(cantidad), 4) AS vwap
FROM operaciones
GROUP BY ticker
ORDER BY ticker`,order:true,
h:R`Total negociado en dinero entre total de unidades: <code>SUM(cantidad * precio) / SUM(cantidad)</code>. <code>AVG(precio)</code> le da el mismo peso a una operación de 30 unidades que a una de 120.`},

{id:'sql_pos',lvl:1,t:'Posición y caja',
p:R`<p>Para cada ticker: <code>ticker</code>, posición neta (unidades compradas menos vendidas; <code>lado</code> es <code>'B'</code> para compra y <code>'S'</code> para venta) y flujo de caja (lo cobrado por ventas menos lo pagado por compras). Ordena por ticker.</p>`,
schema:ope,sol:R`SELECT ticker,
       SUM(CASE WHEN lado = 'B' THEN cantidad ELSE -cantidad END) AS posicion,
       SUM(CASE WHEN lado = 'S' THEN cantidad * precio ELSE -cantidad * precio END) AS caja
FROM operaciones
GROUP BY ticker
ORDER BY ticker`,order:true,
h:R`Un <code>CASE</code> dentro de <code>SUM</code> le pone signo a cada fila: es la forma de calcular varios totales condicionales en una sola pasada. La posición y la caja llevan signos opuestos: comprar sube la posición y baja la caja.`},

// ------------------------------------------------------------ nivel 2: ventanas, cohortes, series
{id:'sql_rank',lvl:2,t:'Puesto dentro del departamento',
p:R`<p>Para cada empleado: <code>depto</code>, <code>nombre</code>, <code>salario</code> y su puesto dentro del departamento por salario (1 = el más alto). Los empates comparten puesto y el siguiente salario distinto recibe el puesto siguiente, sin saltos. Ordena por departamento, puesto y nombre.</p>`,
schema:emp,sol:R`SELECT depto, nombre, salario,
       DENSE_RANK() OVER (PARTITION BY depto ORDER BY salario DESC) AS puesto
FROM empleados
ORDER BY depto, puesto, nombre`,order:true,
h:R`Una función de ventana calcula algo para cada fila mirando a sus vecinas, sin juntar filas como <code>GROUP BY</code>. <code>PARTITION BY</code> define el grupo y <code>ORDER BY</code> el orden dentro de él. Con empates: <code>ROW_NUMBER</code> da 1, 2, 3; <code>RANK</code> da 1, 1, 3; <code>DENSE_RANK</code> da 1, 1, 2.`},

{id:'sql_topn',lvl:2,t:'Los dos mejor pagados de cada departamento',
p:R`<p>Exactamente dos empleados por departamento: los de mayor salario, desempatando por nombre en orden alfabético. Devuelve <code>depto</code>, <code>nombre</code> y <code>salario</code>, ordenado por departamento, salario de mayor a menor y nombre.</p>`,
schema:emp,sol:R`SELECT depto, nombre, salario
FROM (
  SELECT depto, nombre, salario,
         ROW_NUMBER() OVER (PARTITION BY depto ORDER BY salario DESC, nombre) AS n
  FROM empleados
) t
WHERE n <= 2
ORDER BY depto, salario DESC, nombre`,order:true,
h:R`No se puede filtrar por una función de ventana en el mismo <code>WHERE</code>, porque las ventanas se calculan después. Numera en una subconsulta con <code>ROW_NUMBER()</code> y filtra afuera con <code>n &lt;= 2</code>. "Los N primeros de cada grupo" siempre se resuelve así.`},

{id:'sql_primera',lvl:2,t:'La primera compra de cada jugador',
p:R`<p>Para cada jugador que compró: <code>nombre</code>, día de su primera compra, nombre del item y <code>robux</code>. Si compró dos cosas el mismo día, la primera es la de menor <code>id</code>. Ordena por nombre del jugador.</p>`,
schema:jug+ite+com,sol:R`SELECT j.nombre, t.dia, i.nombre, t.robux
FROM (
  SELECT c.*, ROW_NUMBER() OVER (PARTITION BY jugador_id ORDER BY dia, id) AS n
  FROM compras c
) t
JOIN jugadores j ON j.id = t.jugador_id
JOIN items i ON i.id = t.item_id
WHERE t.n = 1
ORDER BY j.nombre`,order:true,
h:R`El mismo patrón de "primero de cada grupo": <code>ROW_NUMBER() OVER (PARTITION BY jugador_id ORDER BY dia, id)</code> y te quedas con <code>n = 1</code>. Con <code>MIN(dia)</code> y <code>GROUP BY</code> sabes el día, pero no qué compró.`},

{id:'sql_acum',lvl:2,t:'Ingresos acumulados',
p:R`<p>Para cada día con ventas: <code>dia</code>, robux del día y robux acumulados desde el primer día hasta ese día. Ordena por día.</p>`,
schema:com,sol:R`SELECT dia,
       SUM(robux) AS del_dia,
       SUM(SUM(robux)) OVER (ORDER BY dia) AS acumulado
FROM compras
GROUP BY dia
ORDER BY dia`,order:true,
h:R`<code>SUM(x) OVER (ORDER BY dia)</code> suma desde la primera fila hasta la actual. Primero agrupa por día (en una subconsulta o un <code>WITH</code>) y después acumula sobre ese resultado. La forma compacta <code>SUM(SUM(robux)) OVER (...)</code> funciona porque las ventanas se calculan después del <code>GROUP BY</code>.`},

{id:'sql_pct',lvl:2,t:'Parte del total',
p:R`<p>Para cada categoría con ventas: <code>categoria</code>, robux cobrados y qué porcentaje del total de ingresos representa, redondeado a 1 decimal. De mayor a menor.</p>`,
schema:ite+com,sol:R`SELECT i.categoria,
       SUM(c.robux) AS robux,
       ROUND(100.0 * SUM(c.robux) / SUM(SUM(c.robux)) OVER (), 1) AS pct
FROM compras c
JOIN items i ON i.id = c.item_id
GROUP BY i.categoria
ORDER BY robux DESC`,order:true,
h:R`Una ventana vacía, <code>OVER ()</code>, abarca todas las filas: <code>SUM(x) OVER ()</code> pone el total general en cada fila, listo para dividir. También sirve una subconsulta: <code>(SELECT SUM(robux) FROM compras)</code>.`},

{id:'sql_lag',lvl:2,t:'Retorno diario',
p:R`<p>Para cada ticker y día, menos el primer día de cada ticker: <code>ticker</code>, <code>dia</code> y el retorno porcentual frente al cierre anterior, <code>100 * (cierre / cierre_anterior - 1)</code>, redondeado a 2 decimales. Ordena por ticker y día.</p>`,
schema:pre,sol:R`SELECT ticker, dia, ROUND(100 * (cierre / anterior - 1), 2) AS retorno
FROM (
  SELECT ticker, dia, cierre,
         LAG(cierre) OVER (PARTITION BY ticker ORDER BY dia) AS anterior
  FROM precios
) t
WHERE anterior IS NOT NULL
ORDER BY ticker, dia`,order:true,
h:R`<code>LAG(cierre) OVER (PARTITION BY ticker ORDER BY dia)</code> trae el cierre de la fila anterior del mismo ticker; en la primera no hay anterior y devuelve <code>NULL</code>. Sin <code>PARTITION BY</code>, el primer día de BBB se compararía con el último de AAA.`},

{id:'sql_mm',lvl:2,t:'Media móvil de 3 días',
p:R`<p>Para el ticker <code>'AAA'</code>: <code>dia</code>, <code>cierre</code> y la media de los últimos 3 cierres (el de ese día y los dos anteriores), redondeada a 2 decimales. Solo los días que ya tienen 3 cierres. Ordena por día.</p>`,
schema:pre,sol:R`SELECT dia, cierre, ROUND(media, 2) AS media
FROM (
  SELECT dia, cierre,
         AVG(cierre) OVER (ORDER BY dia ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS media,
         COUNT(*)    OVER (ORDER BY dia ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS n
  FROM precios
  WHERE ticker = 'AAA'
) t
WHERE n = 3
ORDER BY dia`,order:true,
h:R`El marco <code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> limita la ventana a tres filas. En los dos primeros días la ventana tiene menos de tres: cuenta las filas con <code>COUNT(*)</code> sobre el mismo marco y filtra afuera. Promediar 1 o 2 días y llamarlo "media de 3" es un error silencioso frecuente.`},

{id:'sql_dd',lvl:2,t:'La peor caída de cada ticker',
p:R`<p>Para cada ticker, su máxima caída (drawdown): el mayor valor de <code>100 * (1 - cierre / máximo_hasta_ese_día)</code>, redondeado a 2 decimales. Devuelve <code>ticker</code> y la caída, ordenado por ticker.</p>`,
schema:pre,sol:R`SELECT ticker, ROUND(MAX(100 * (1 - cierre / pico)), 2) AS caida
FROM (
  SELECT ticker, cierre,
         MAX(cierre) OVER (PARTITION BY ticker ORDER BY dia) AS pico
  FROM precios
) t
GROUP BY ticker
ORDER BY ticker`,order:true,
h:R`<code>MAX(cierre) OVER (PARTITION BY ticker ORDER BY dia)</code> es el máximo acumulado: el pico más alto visto hasta cada día. Con eso calculas la caída de cada día en una subconsulta y afuera te quedas con la mayor por ticker.`},

{id:'sql_ret',lvl:2,t:'Retención de día 1 por cohorte',
p:R`<p>Agrupa a los jugadores por su día de <code>alta</code> (su cohorte). Para cada cohorte: <code>alta</code>, jugadores, cuántos jugaron al día siguiente de su alta y el porcentaje que representan, redondeado a 1 decimal. Ordena por <code>alta</code>.</p><p>Las fechas son texto <code>'AAAA-MM-DD'</code>; <code>date(alta, '+1 day')</code> devuelve el día siguiente.</p>`,
schema:jug+ses,sol:R`SELECT j.alta,
       COUNT(DISTINCT j.id) AS jugadores,
       COUNT(DISTINCT s.jugador_id) AS volvieron,
       ROUND(100.0 * COUNT(DISTINCT s.jugador_id) / COUNT(DISTINCT j.id), 1) AS d1
FROM jugadores j
LEFT JOIN sesiones s
       ON s.jugador_id = j.id
      AND s.dia = date(j.alta, '+1 day')
GROUP BY j.alta
ORDER BY j.alta`,order:true,
h:R`La condición del día va dentro del <code>ON</code> del <code>LEFT JOIN</code>, no en el <code>WHERE</code>: así los que no volvieron siguen en el denominador, con <code>NULL</code> a la derecha. Un jugador con dos sesiones ese día se cuenta una vez gracias a <code>DISTINCT</code>.`},

{id:'sql_racha',lvl:2,t:'Racha de días seguidos',
p:R`<p>Para cada jugador con sesiones: <code>nombre</code> y su racha más larga de días consecutivos jugando. Ordena por racha de mayor a menor y, en empate, por nombre.</p><p><code>julianday(dia)</code> convierte una fecha en un número de días, con el que se puede restar.</p>`,
schema:jug+ses,sol:R`WITH dias AS (
  SELECT DISTINCT jugador_id, dia FROM sesiones
),
grupos AS (
  SELECT jugador_id,
         julianday(dia) - ROW_NUMBER() OVER (PARTITION BY jugador_id ORDER BY dia) AS g
  FROM dias
),
rachas AS (
  SELECT jugador_id, COUNT(*) AS largo
  FROM grupos
  GROUP BY jugador_id, g
)
SELECT j.nombre, MAX(r.largo) AS racha
FROM rachas r
JOIN jugadores j ON j.id = r.jugador_id
GROUP BY j.id, j.nombre
ORDER BY racha DESC, j.nombre`,order:true,
h:R`El truco se llama "gaps and islands". Quédate con un día por jugador (<code>DISTINCT</code>) y numéralos con <code>ROW_NUMBER()</code>. En una racha, la fecha y el número de fila suben juntos, así que <code>julianday(dia) - número</code> es constante dentro de la racha y cambia al romperse. Agrupa por esa diferencia, cuenta, y toma el máximo por jugador.`}
]})();

// ============================================================================ Proyectos
const PROJECTS=[
{id:'p_telemetria',t:'Telemetría para tu juego de Roblox',lvl:0,hours:15,
why:R`<p>Casi todos los proyectos de datos de esta lista necesitan una tabla de eventos limpia, y nadie te la va a dar: la construyes tú. Diseñar qué se registra, con qué nombre y con qué campos es el trabajo de un analytics engineer, y hacerlo sobre un juego con jugadores reales te da algo que la mayoría de los candidatos no tiene: datos propios.</p><p>Es el primero porque alimenta a los de retención, economía, precios y dashboard.</p>`,
skills:['Luau','diseño de esquemas','SQLite','calidad de datos','privacidad'],
steps:[
[R`Escribe las cinco preguntas que quieres responder`,R`<p>Antes de registrar nada: ¿cuántos vuelven al día siguiente?, ¿en qué paso del tutorial se van?, ¿qué item se compra primero?, ¿cuánto dura una sesión?, ¿de dónde sale y a dónde va la moneda del juego? Cada evento que agregues tiene que servir para alguna. <b>Listo cuando</b> tienes la lista en el README.</p>`],
[R`Diseña el esquema de eventos`,R`<p>Una sola tabla larga: <code>evento, jugador, sesion, t (hora del servidor en UTC), version_del_juego</code> y dos o tres campos libres (<code>item, cantidad, paso</code>). Entre 8 y 12 eventos alcanzan: <code>sesion_inicio, sesion_fin, tutorial_paso, nivel_completado, moneda_ganada, moneda_gastada, compra_robux, error</code>. Escribe un diccionario de datos: nombre, cuándo se dispara y qué significa cada campo. <b>Listo cuando</b> otra persona puede leerlo y saber qué fila genera cada acción.</p>`],
[R`Registra desde el servidor`,R`<p>Dispara los eventos en scripts del servidor, nunca desde el cliente (un cliente modificado puede mentir). Acumula en una tabla en memoria y envía por lotes cada cierto tiempo, y también al cerrar el servidor. Revisa qué ofrece hoy Roblox para analítica propia (eventos personalizados, de economía y de embudo) y decide si te alcanza o si además quieres mandar los lotes por HTTP a un servicio tuyo. <b>Listo cuando</b> una sesión de prueba produce las filas que esperabas, en orden.</p>`],
[R`Cuida la privacidad desde el diseño`,R`<p>Muchos jugadores son menores. No guardes nombres de usuario, texto de chat ni nada que no necesites: usa un identificador transformado (un hash con una sal secreta) y nada más. Lee las reglas vigentes de Roblox sobre datos de usuarios antes de sacar datos de la plataforma, y escribe en el README qué guardas y qué no.</p>`],
[R`Carga a SQLite y valida`,R`<p>Un script de Python que toma los lotes (JSON o CSV), los inserta en SQLite y corre controles: sin duplicados, sin tiempos en el futuro, cada <code>sesion_fin</code> con su <code>sesion_inicio</code>, y la cantidad de sesiones del día parecida a la que muestra el panel de Roblox. <b>Listo cuando</b> el script imprime un reporte de calidad y falla con un mensaje claro si algo no cuadra.</p>`],
[R`Responde una pregunta con SQL`,R`<p>Elige una de las cinco y contéstala con una consulta y un gráfico. Con una basta: el punto es demostrar que el camino completo funciona, de la acción en el juego al número en pantalla.</p>`]],
deliver:[R`Repositorio con el módulo de Luau, el script de carga y el diccionario de datos`,R`Reporte de calidad de datos de al menos 7 días seguidos`,R`Una pregunta respondida con consulta, gráfico y dos frases de conclusión`,R`Sección de privacidad: qué se guarda, qué no y por qué`],
cv:R`Designed and shipped an event telemetry pipeline (Luau to SQLite) for a Roblox game with ____ daily players; ____ event types, ____ events/day, automated data-quality checks`},

{id:'p_retencion',t:'Retención por cohortes de tu juego',lvl:1,hours:20,
why:R`<p>La retención decide si un juego crece o se vacía, y es el análisis que más se pide en entrevistas de datos y de producto. Hacerlo bien exige cuidar detalles que separan a quien copió una fórmula de quien entiende: qué cuenta como "volver", qué jugadores todavía no tuvieron la oportunidad de volver, y cuánta incertidumbre tiene un porcentaje calculado con 40 personas.</p>`,
skills:['SQL','pandas','cohortes','intervalos de confianza','visualización'],
steps:[
[R`Define las métricas por escrito`,R`<p>Día 0 = primer día con una sesión. Retención D1 = fracción de la cohorte que juega exactamente en su día 1; lo mismo para D7 y D30. Decide la zona horaria (UTC es lo habitual) y anótala: mover el corte del día cambia los números.</p>`],
[R`Arma la tabla base`,R`<p>Con SQL, una fila por jugador y día activo, y de ahí el primer día de cada jugador. Es el problema <code>sql_ret</code> del gimnasio con tus datos. <b>Listo cuando</b> el total de jugadores nuevos por día coincide con lo que muestra tu panel.</p>`],
[R`Calcula el triángulo de cohortes`,R`<p>Cohortes semanales (las diarias tienen poca gente). Filas = semana de llegada, columnas = días desde la llegada, celda = porcentaje que volvió. Deja vacías las celdas que todavía no pueden observarse: una cohorte de hace 3 días no tiene D7. Ese es el error que más infla o hunde una retención.</p>`],
[R`Ponle incertidumbre`,R`<p>Para cada porcentaje calcula un intervalo de confianza de 95% (Wilson funciona bien con muestras chicas). Si D7 es 12% con intervalo de 5% a 24%, no puedes afirmar que la cohorte siguiente, con 15%, sea mejor.</p>`],
[R`Busca una diferencia que importe`,R`<p>Compara dos grupos: antes y después de una actualización, o jugadores que completaron el tutorial contra los que no. Escribe qué ves y por qué <b>no</b> prueba causa: los que terminan el tutorial ya eran distintos antes de terminarlo.</p>`],
[R`Escribe el informe de una página`,R`<p>Un mapa de calor del triángulo, la curva de retención promedio, tres hallazgos con su número y su intervalo, y una recomendación concreta para el juego. Los métodos van al final.</p>`]],
deliver:[R`Notebook o script reproducible que va de la tabla de eventos al triángulo`,R`Mapa de calor de cohortes y curva de retención con intervalos`,R`Informe de una página con tres hallazgos y una recomendación`,R`Nota de método: definición de cada métrica, zona horaria y celdas excluidas`],
cv:R`Built a cohort retention analysis for a Roblox game (____ players, ____ weekly cohorts): D1 ____%, D7 ____% with Wilson intervals; identified ____ as the largest drop-off point`},

{id:'p_dashboard',t:'Dashboard de métricas del juego',lvl:1,hours:20,
why:R`<p>Un dashboard obliga a decidir qué cinco números importan, y esa decisión es más difícil que programarlo. Es además lo más fácil de mostrar: un enlace que alguien abre en una entrevista y entiende en un minuto.</p>`,
skills:['SQL','Python','diseño de gráficos','despliegue','definición de métricas'],
steps:[
[R`Elige una pregunta por pantalla`,R`<p>Pantalla 1: ¿cómo está el juego hoy? (jugadores activos, nuevos, retención D1, ingresos por jugador activo). Pantalla 2: ¿dónde se pierden los nuevos? (embudo del tutorial). Si un gráfico no cambia ninguna decisión, sácalo.</p>`],
[R`Escribe las consultas`,R`<p>Una consulta SQL por métrica, guardada en un archivo con su definición en un comentario. Prueba cada una contra un caso chico calculado a mano. <b>Listo cuando</b> correr todas produce una tabla por métrica sin tocar nada a mano.</p>`],
[R`Construye la página`,R`<p>Dos caminos razonables: Streamlit, si quieres todo en Python, o una página estática que lee un JSON generado por tu script, igual que esta app. Números grandes arriba con su variación frente a la semana anterior; debajo, las series de tiempo.</p>`],
[R`Diseña para que no engañe`,R`<p>Ejes que empiezan en cero en los gráficos de barras, la misma escala al comparar, días incompletos marcados (el día de hoy siempre parece una caída), y el tamaño de muestra visible junto a cada porcentaje.</p>`],
[R`Automatiza la actualización`,R`<p>Un comando que carga los datos nuevos, recalcula y publica. Si usas GitHub Pages, un flujo programado puede hacerlo cada día. Agrega la fecha de la última actualización en la página.</p>`],
[R`Pruébalo con alguien`,R`<p>Muéstraselo a una persona que no conozca el juego y pídele que te diga, sin ayuda, cómo va. Lo que no entienda en 30 segundos se rediseña.</p>`]],
deliver:[R`Enlace público al dashboard (con datos reales o, si prefieres no publicarlos, con datos anonimizados y escalados)`,R`Archivo de consultas con la definición de cada métrica`,R`Un solo comando que actualiza todo`,R`Captura en el README y una nota de dos decisiones de diseño que tomaste`],
cv:R`Built and deployed a live metrics dashboard for a Roblox game (____ DAU): ____ KPIs from ____ SQL queries, refreshed daily by an automated pipeline`},

{id:'p_economia',t:'Simulador de la economía de tu juego',lvl:1,hours:30,
why:R`<p>La moneda de un juego es una economía pequeña con banco central: tú. Si entra más de la que sale, hay inflación y los premios dejan de importar; si entra menos, los jugadores nuevos se frustran. Simularla antes de cambiar precios es lo que hace un diseñador de economía, y usa las mismas ideas que verás en macro: oferta de dinero, velocidad, fuentes y sumideros.</p><p>Para alguien de Economics que quiere quant, este proyecto une las dos cosas.</p>`,
skills:['Python','simulación','diseño de economías','Montecarlo','análisis de sensibilidad'],
steps:[
[R`Haz el inventario de fuentes y sumideros`,R`<p>Lista todo lo que crea moneda (misiones, premio diario, venta de items) y todo lo que la destruye (tienda, mejoras, impuestos al intercambio). Para cada uno: cuánto y con qué frecuencia. <b>Listo cuando</b> tienes una tabla con cada flujo y su tamaño por hora de juego.</p>`],
[R`Modela a los jugadores`,R`<p>Tres o cuatro tipos (casual, constante, intenso, pagador) con minutos por día, probabilidad de volver mañana y reglas simples de gasto ("compra la mejora más barata que le alcance"). Si tienes telemetría, saca esos parámetros de tus datos; si no, anota que son supuestos.</p>`],
[R`Escribe la simulación`,R`<p>Un bucle por días: llegan jugadores nuevos, cada jugador activo gana y gasta según su tipo, algunos se van. Guarda por día: moneda total en circulación, moneda por jugador activo, mediana y percentil 90 del saldo, y días que tarda un jugador nuevo en comprar el item clave. Fija la semilla para que se pueda reproducir.</p>`],
[R`Valida contra algo real`,R`<p>Si tienes datos, compara la distribución de saldos simulada con la real. Si no, valida casos límite donde sabes la respuesta: sin sumideros, la moneda por jugador crece sin parar; sin fuentes, llega a cero.</p>`],
[R`Corre experimentos`,R`<p>Cambia una cosa a la vez: precio del item clave +20%, premio diario a la mitad, un sumidero nuevo. Corre cada escenario 200 veces con semillas distintas y reporta la media y el rango, no una sola corrida.</p>`],
[R`Recomienda un cambio`,R`<p>Elige el ajuste que mantiene estable la moneda por jugador sin alargar demasiado el tiempo hasta la primera compra. Explica el intercambio entre las dos metas con un gráfico.</p>`],
[R`Si puedes, compruébalo en el juego`,R`<p>Aplica el cambio y, dos semanas después, compara lo que pasó con lo que predijo el modelo. Que el modelo falle en algo y expliques por qué vale más que un modelo que nunca se puso a prueba.</p>`]],
deliver:[R`Simulador en Python con semilla fija y pruebas de los casos límite`,R`Gráficos de moneda por jugador en el tiempo para tres escenarios o más`,R`Recomendación de una página con el intercambio entre inflación y progreso`,R`Lista explícita de supuestos y cuáles salen de datos reales`],
cv:R`Modeled a Roblox game economy as an agent-based simulation (____ player archetypes, ____ faucets and sinks); tested ____ rebalancing scenarios and recommended one that moved simulated currency inflation from ____% to ____% per month`},

{id:'p_ab',t:'Experimento de precios u ofertas',lvl:2,hours:30,
why:R`<p>Un experimento aleatorio es la única forma limpia de saber si un cambio causó un resultado, y diseñar uno bien es lo que diferencia a un analista de un científico de datos. Aquí lo haces con dinero real en juego: qué precio u oferta de un producto de tu juego deja más ingresos por jugador.</p><p>Requiere tráfico. Si tu juego tiene pocos jugadores, el proyecto sigue valiendo: el entregable honesto es el diseño, el cálculo de cuánta muestra haría falta y un resultado que dice "no concluyente".</p>`,
skills:['diseño experimental','pruebas de hipótesis','poder estadístico','bootstrap','Luau'],
steps:[
[R`Revisa las reglas y elige qué variar`,R`<p>Lee las normas vigentes de Roblox sobre precios y monetización antes de mostrar precios distintos a jugadores distintos. Si no está permitido o no te convence, varía otra cosa con la misma lógica: el contenido de un paquete, el orden de la tienda o el momento en que aparece la oferta.</p>`],
[R`Escribe el plan antes de mirar datos`,R`<p>Una página: hipótesis, métrica principal (ingresos por jugador expuesto, no solo tasa de compra: un precio más bajo puede vender más y dejar menos), métricas de control (retención D1), duración y regla de decisión. Guárdala con fecha en el repositorio. Decidir después de ver los datos es cómo se fabrican resultados falsos.</p>`],
[R`Calcula el tamaño de muestra`,R`<p>Con tu tasa de compra actual y el efecto mínimo que te importaría detectar, calcula cuántos jugadores por grupo necesitas para 80% de poder. Con tasas de 2% suelen ser miles. Si no llegas, escríbelo y alarga la duración o agranda el efecto mínimo.</p>`],
[R`Asigna al azar y de forma estable`,R`<p>El grupo sale del identificador del jugador (por ejemplo, su resto al dividir un hash entre 2), calculado en el servidor: el mismo jugador ve siempre la misma variante. Registra un evento de exposición cuando realmente ve la oferta; el análisis se hace sobre los expuestos.</p>`],
[R`Verifica la asignación`,R`<p>Antes de mirar resultados: ¿los grupos tienen tamaños parecidos? ¿Se parecen en variables previas (país, antigüedad)? Un 50/50 que sale 55/45 indica un error en el registro, y con ese error el resultado no vale.</p>`],
[R`Analiza`,R`<p>Diferencia de ingresos por jugador con intervalo de confianza por bootstrap (los ingresos tienen muchos ceros y pocos valores enormes: la prueba t simple engaña). Aparte, prueba de dos proporciones para la tasa de compra. No mires el resultado cada día para parar cuando te guste.</p>`],
[R`Escribe la conclusión honesta`,R`<p>Tres finales posibles: gana una variante, pierde, o no se puede distinguir. El tercero es el más común y está bien escribirlo. Incluye qué harías distinto en el siguiente experimento.</p>`]],
deliver:[R`Plan de análisis con fecha anterior al inicio del experimento`,R`Código de asignación y registro de exposición`,R`Notebook con control de asignación, efecto estimado e intervalo`,R`Resumen de media página con la decisión y sus límites`],
cv:R`Designed and ran a randomized pricing experiment on a Roblox game (____ players per arm, ____ days): estimated a ____% change in revenue per user (95% CI ____ to ____) using bootstrap inference`},

{id:'p_scraper',t:'Recolector de datos que respeta las reglas',lvl:0,hours:15,
why:R`<p>Los datos interesantes rara vez vienen en un CSV. Saber recolectarlos sin romper nada ni a nadie es una habilidad básica de datos, y el resultado, una serie de tiempo que no existía antes de que tú la juntaras, sirve de materia prima para otro proyecto.</p>`,
skills:['HTTP','Python','SQLite','automatización','ética de datos'],
steps:[
[R`Elige fuente y pregunta`,R`<p>Algo público que cambie con el tiempo y te interese: precios de un producto, jugadores conectados en juegos de tu género, tarifas, horarios. Si la fuente ofrece una API documentada, úsala en vez de leer el HTML: es más estable y es lo que el sitio prefiere.</p>`],
[R`Lee las reglas antes de escribir código`,R`<p>Abre el <code>robots.txt</code> del sitio y sus condiciones de uso. Si prohíben la recolección automática de esas páginas, cambia de fuente. En Python, <code>urllib.robotparser</code> comprueba cada URL contra el <code>robots.txt</code>. Anota en el README qué leíste y qué concluiste.</p>`],
[R`Sé un buen visitante`,R`<p>Una petición cada varios segundos, nunca en paralelo; un <code>User-Agent</code> que diga qué es tu programa y cómo contactarte; reintentos con espera creciente cuando el servidor responde con error; y caché local para no pedir dos veces lo mismo. Nada de saltarse inicios de sesión, captchas ni muros de pago.</p>`],
[R`Separa descargar de interpretar`,R`<p>Guarda la respuesta cruda con su fecha y, en un paso aparte, extrae los campos. Cuando el sitio cambie su formato (va a pasar), corriges el extractor y reprocesas sin volver a descargar.</p>`],
[R`Guarda con esquema`,R`<p>SQLite con una tabla de observaciones: <code>fuente, objeto, t, campo, valor</code>, y una restricción que impida duplicados. Agrega controles: valores dentro de rangos razonables y aviso si una corrida trae muchas menos filas que la anterior.</p>`],
[R`Prográmalo y déjalo correr`,R`<p>Una tarea programada que corre una o dos veces al día durante al menos tres semanas. Al final, un gráfico y un párrafo sobre algo que solo se ve con tus datos.</p>`]],
deliver:[R`Código con límite de velocidad, caché, reintentos y comprobación de <code>robots.txt</code>`,R`Base SQLite con al menos tres semanas de observaciones`,R`Nota sobre las reglas de la fuente y cómo las cumples`,R`Un hallazgo con su gráfico`],
cv:R`Built a rate-limited, robots.txt-compliant data collector in Python; gathered ____ observations over ____ weeks into SQLite and used them to show ____`},

{id:'p_backtest',t:'Un backtest honesto',lvl:1,hours:30,
why:R`<p>Cualquiera puede producir una curva que sube: basta con probar suficientes reglas sobre el mismo pasado. Lo que una firma de trading quiere ver es lo contrario: que sabes de cuántas formas un backtest se miente a sí mismo y que las cerraste una por una. El resultado más probable es una estrategia que no gana después de costos. Ese resultado, bien documentado, es un buen proyecto.</p>`,
skills:['Python','pandas','series de tiempo','estadística','control de sesgos'],
steps:[
[R`Elige una idea simple y escribe la hipótesis`,R`<p>Momentum de 12 meses, cruce de medias o reversión a la media en un índice o en una canasta de ETF. Antes de tocar datos, escribe la regla exacta, por qué debería funcionar y qué resultado te haría abandonarla.</p>`],
[R`Consigue datos y desconfía de ellos`,R`<p>Precios diarios ajustados por dividendos y divisiones (por ejemplo con la librería <code>yfinance</code> o los CSV de Stooq). Anota fuente y fecha de descarga. Revisa huecos, saltos imposibles y fechas repetidas. Si usas acciones individuales, la lista de hoy excluye a las que quebraron (sesgo de supervivencia): con un índice o ETF lo evitas.</p>`],
[R`Parte los datos antes de mirar`,R`<p>Reserva el último 30% del período y no lo toques hasta el final. Todo lo que ajustes (ventanas, umbrales) se decide con el primer 70%.</p>`],
[R`Escribe el motor sin mirar el futuro`,R`<p>La señal del día <code>t</code> usa datos hasta el cierre de <code>t</code>; la posición se toma después y cobra el retorno de <code>t+1</code>. Es el problema <code>g_bt</code> del gimnasio. Prueba de humo: si desplazas la señal un día hacia el futuro a propósito, el resultado tiene que volverse absurdamente bueno; si no cambia, algo está mal.</p>`],
[R`Cobra costos`,R`<p>Comisión más medio spread en cada cambio de posición. Reporta el resultado con costo cero, con un costo realista y con el doble. Muchas estrategias mueren aquí.</p>`],
[R`Mide como se mide`,R`<p>Retorno y volatilidad anualizados, Sharpe, máxima caída y su duración, rotación, porcentaje del tiempo invertido. Compara siempre con comprar y mantener el mismo activo.</p>`],
[R`Cuantifica la suerte`,R`<p>Cuenta cuántas variantes probaste y dilo. Calcula el error estándar del Sharpe (con 10 años de datos diarios ronda 0.3) y haz un bootstrap por bloques de los retornos. Si el intervalo incluye cero, escríbelo así.</p>`],
[R`Abre la muestra reservada una sola vez`,R`<p>Corre la regla final sobre el 30% reservado y reporta lo que salga, sin retoques. Si se cae, explica por qué crees que pasó.</p>`]],
deliver:[R`Motor de backtest con pruebas, incluida la del desplazamiento de la señal`,R`Tabla de métricas dentro y fuera de muestra, con tres niveles de costo`,R`Curva de capital frente a comprar y mantener`,R`Informe de dos páginas que diga cuántas variantes probaste y cuál es la conclusión, aunque sea "no funciona"`],
cv:R`Built an event-driven backtester in Python with look-ahead guards and transaction costs; tested a ____ strategy on ____ years of daily data: out-of-sample Sharpe ____ vs ____ in-sample (buy-and-hold ____)`},

{id:'p_opciones',t:'Valorador de opciones por tres caminos',lvl:1,hours:25,
why:R`<p>Valorar la misma opción con un árbol binomial, con la fórmula de Black-Scholes y con Montecarlo, y ver que los tres números coinciden, enseña más finanzas cuantitativas que leer un capítulo entero. Además deja una pequeña librería con pruebas, que es como se escribe código en una mesa de trading.</p>`,
skills:['Python','probabilidad','métodos numéricos','pruebas unitarias','derivados'],
steps:[
[R`Empieza por el árbol binomial`,R`<p>Call y put europeas con el modelo de Cox-Ross-Rubinstein. Verifica a mano el caso de un paso. Después agrega el ejercicio anticipado para opciones americanas: en cada nodo, el máximo entre ejercer y esperar.</p>`],
[R`Agrega Black-Scholes y las griegas`,R`<p>La fórmula cerrada para call y put, y delta, gamma, vega y theta. Comprueba cada griega contra una diferencia finita: sube el precio un poco, vuelve a valorar y divide.</p>`],
[R`Agrega Montecarlo`,R`<p>Simula precios finales bajo la medida neutral al riesgo y promedia los pagos descontados. Reporta siempre el error estándar junto al precio. Implementa variables antitéticas y mide cuánto baja el error con el mismo número de simulaciones.</p>`],
[R`Haz que los tres se vigilen entre sí`,R`<p>Pruebas automáticas: el árbol converge a Black-Scholes al aumentar los pasos; Montecarlo queda a menos de tres errores estándar; se cumple la paridad put-call; el precio crece con la volatilidad. Estas propiedades atrapan errores que una prueba con un número fijo no ve.</p>`],
[R`Volatilidad implícita`,R`<p>Dado un precio de mercado, encuentra la volatilidad que lo explica (bisección o Newton con respaldo). Toma una cadena de opciones real de cualquier fuente pública, copia unos 20 precios con su fecha y dibuja la volatilidad implícita contra el strike. Vas a ver que no es plana: explica en un párrafo qué dice eso sobre el modelo.</p>`],
[R`Extiende a algo que la fórmula no cubre`,R`<p>Una opción asiática (pago sobre el precio promedio) o una barrera, con Montecarlo. Aquí no hay fórmula simple contra la cual comparar: valida con casos límite.</p>`]],
deliver:[R`Librería con tres métodos de valoración, griegas y volatilidad implícita`,R`Batería de pruebas basada en propiedades, todas en verde`,R`Gráfico de convergencia del árbol y de Montecarlo hacia Black-Scholes`,R`Gráfico de volatilidad implícita contra strike con datos reales y un párrafo de interpretación`],
cv:R`Implemented an option pricing library in Python (binomial, Black-Scholes, Monte Carlo with variance reduction) with ____ property-based tests; cut Monte Carlo standard error by ____% using antithetic variates`},

{id:'p_libro',t:'Motor de órdenes y un creador de mercado simulado',lvl:2,hours:40,
why:R`<p>Un libro de órdenes es la estructura de datos sobre la que funciona todo mercado electrónico. Implementarlo te obliga a combinar heaps, colas y diccionarios con reglas exactas, que es justo lo que se pregunta en entrevistas de trading y de sistemas. La segunda mitad, un creador de mercado que cotiza contra flujo simulado, te hace sentir en números el problema central del oficio: cobrar el spread mientras cargas inventario que se mueve en tu contra.</p>`,
skills:['estructuras de datos','Python','simulación','microestructura de mercado','medición de rendimiento'],
steps:[
[R`Especifica las reglas`,R`<p>Órdenes límite y de mercado, cancelaciones, prioridad precio-tiempo, ejecución al precio de la orden que esperaba. Escribe diez casos a mano con su resultado antes de programar: serán tus primeras pruebas.</p>`],
[R`Implementa el libro`,R`<p>Parte del problema <code>g_libro</code> y agrégale identificador por orden, cancelación en tiempo constante (un diccionario de id a orden y borrado perezoso en el heap) y consulta del mejor precio de cada lado.</p>`],
[R`Prueba contra una versión lenta`,R`<p>Escribe una implementación obvia e ineficiente y compara las dos con miles de secuencias aleatorias de órdenes. Cuando difieran, reduce la secuencia hasta el caso mínimo que falla. Esta técnica (prueba diferencial) encuentra errores que no se te ocurriría buscar.</p>`],
[R`Mide el rendimiento`,R`<p>Órdenes procesadas por segundo con un millón de órdenes, y cómo cambia con la profundidad del libro. Usa un perfilador para encontrar la línea más cara y mejora solo esa.</p>`],
[R`Simula flujo de órdenes`,R`<p>Un precio "justo" que sigue un paseo aleatorio; operadores sin información que compran o venden al azar; y una fracción de operadores informados que saben hacia dónde irá el precio. Esa fracción es la perilla que vuelve difícil el problema.</p>`],
[R`Escribe el creador de mercado`,R`<p>Cotiza compra y venta alrededor de su estimación del precio. Primera versión: spread fijo. Segunda: mueve las dos cotizaciones en contra de su inventario para volver a cero. Tercera: ensancha el spread cuando sube la volatilidad reciente.</p>`],
[R`Descompón el resultado`,R`<p>Separa la ganancia en spread cobrado y resultado del inventario. Grafica cómo cambian las dos partes al subir la fracción de informados: verás la selección adversa en tus propios números. Reporta media y dispersión sobre muchas semillas.</p>`]],
deliver:[R`Motor de órdenes con pruebas unitarias y prueba diferencial`,R`Medición de órdenes por segundo y nota de la optimización que hiciste`,R`Simulador con tres versiones del creador de mercado`,R`Gráfico de ganancias descompuestas contra la fracción de operadores informados`],
cv:R`Built a price-time-priority limit order book in Python (____ orders/sec, verified by differential testing over ____ random sequences) and a simulated market maker; measured how inventory skew changed P&L volatility (____%) under informed order flow`},

{id:'p_churn',t:'Predecir quién no vuelve',lvl:2,hours:35,
why:R`<p>Es un proyecto de machine learning completo en pequeño: definir la etiqueta, construir variables sin filtrar información del futuro, partir los datos en el tiempo, comparar contra una línea base tonta y decidir si el modelo sirve para algo. La mayoría de los proyectos de estudiantes fallan en el segundo o tercer punto; hacerlos bien es lo que se nota.</p>`,
skills:['scikit-learn','ingeniería de variables','validación temporal','calibración','SQL'],
steps:[
[R`Define el problema con fechas`,R`<p>Ejemplo: con lo que hizo un jugador en sus primeras 24 horas, predecir si jugará algún día entre el día 2 y el día 7. Dibuja la línea de tiempo: ventana de observación, ventana de resultado, y nada de la segunda puede entrar en las variables.</p>`],
[R`Construye las variables con SQL`,R`<p>Minutos jugados, número de sesiones, pasos del tutorial completados, si compró, hora de llegada, día de la semana. Una fila por jugador. Deja fuera a quienes todavía no completaron su ventana de resultado.</p>`],
[R`Parte en el tiempo`,R`<p>Entrena con los jugadores que llegaron en las primeras semanas y evalúa con los de las últimas. Una partición al azar mezcla pasado y futuro y da números mejores de los que tendrás en uso real.</p>`],
[R`Pon dos líneas base`,R`<p>Predecir para todos la tasa promedio, y una regla de una sola variable ("vuelve si jugó más de X minutos"). Tu modelo tiene que ganarles por un margen que justifique su complejidad.</p>`],
[R`Entrena simple primero`,R`<p>Regresión logística con variables estandarizadas; después, si quieres, un modelo de árboles con gradient boosting. Reporta AUC y, sobre todo, la curva de calibración: cuando el modelo dice 30%, ¿vuelve el 30%?</p>`],
[R`Interpreta sin confundir predicción con causa`,R`<p>Mira coeficientes o importancia por permutación. "Los que terminan el tutorial vuelven más" es una asociación; obligar a todos a terminarlo no garantiza que vuelvan. Escribe qué experimento lo comprobaría.</p>`],
[R`Di para qué serviría`,R`<p>Si el modelo marca al 20% con más riesgo de irse, ¿qué fracción de los que realmente se van queda ahí? ¿Qué harías con esa lista? Sin una acción posible, el modelo es un ejercicio.</p>`]],
deliver:[R`Consultas que generan la tabla de variables, con la línea de tiempo documentada`,R`Notebook con líneas base, modelo, AUC y curva de calibración en datos posteriores`,R`Tabla de cuánto mejora frente a cada línea base`,R`Media página sobre qué se haría con el modelo y qué experimento falta`],
cv:R`Trained a churn model on ____ Roblox players using first-day behaviour (time-based split, no leakage): AUC ____ vs ____ for a one-feature baseline; top-risk quintile captured ____% of churners`},

{id:'p_econ',t:'Un hecho económico comprobado con datos públicos',lvl:1,hours:25,
why:R`<p>Las pasantías de investigación en economía, bancos centrales y consultoras piden lo mismo: bajar datos oficiales, correr una regresión bien especificada y escribir con cuidado qué se puede concluir. Replicar una relación conocida, por ejemplo la ley de Okun (cuando el PIB crece más rápido, el desempleo baja), es un primer trabajo empírico de tamaño realista para alguien de primer año.</p>`,
skills:['regresión lineal','pandas','statsmodels','series de tiempo','redacción técnica'],
steps:[
[R`Elige la relación y léela primero`,R`<p>Ley de Okun, curva de Phillips, o cuánto del cambio en la tasa de política pasa a las tasas hipotecarias. Lee cómo la explica tu libro de macro y escribe la ecuación que vas a estimar y el signo que esperas.</p>`],
[R`Baja los datos de la fuente oficial`,R`<p>Oficinas de estadística y bancos centrales publican series descargables (en Canadá, Statistics Canada y el Bank of Canada; para Estados Unidos, FRED). Guarda el identificador de cada serie, la fecha de descarga y el archivo crudo sin modificar.</p>`],
[R`Prepara las series`,R`<p>Misma frecuencia, mismas fechas, variables transformadas como dice la teoría (crecimiento porcentual, cambio en puntos). Grafica cada serie sola antes de cruzarlas: los errores de unidades se ven a simple vista.</p>`],
[R`Estima y diagnostica`,R`<p>Regresión por mínimos cuadrados con <code>statsmodels</code>. Reporta coeficiente, error estándar e intervalo. Grafica los residuos en el tiempo: si tienen rachas largas, usa errores estándar robustos a autocorrelación y dilo.</p>`],
[R`Comprueba si es estable`,R`<p>Estima por separado en dos mitades del período, y con y sin 2020. Si el coeficiente cambia mucho, ese es tu hallazgo principal.</p>`],
[R`Escribe la nota`,R`<p>Cuatro páginas como máximo: pregunta, datos, método, resultado, límites. Una tabla y dos gráficos. Separa con cuidado lo que los datos muestran (una asociación de cierto tamaño) de lo que no pueden mostrar (que una variable causa la otra).</p>`]],
deliver:[R`Nota de cuatro páginas en PDF, en inglés`,R`Código que reproduce cada número y cada gráfico desde los archivos crudos`,R`Tabla de la regresión con intervalos y prueba de estabilidad`,R`Lista de fuentes con identificadores de serie y fecha de descarga`],
cv:R`Replicated ____ for ____ using ____ quarters of official data: estimated coefficient ____ (95% CI ____ to ____) and tested its stability across sub-periods in a reproducible research note`},

{id:'p_oss',t:'Tu primera contribución a código abierto',lvl:1,hours:20,
why:R`<p>Un cambio tuyo aceptado en una librería que usa mucha gente demuestra cosas que un proyecto personal no puede: que lees código ajeno, que sigues las normas de un equipo y que tu trabajo pasó la revisión de desconocidos exigentes. Es pequeño en líneas y grande en señal.</p>`,
skills:['Git','lectura de código','pruebas','revisión de código','comunicación escrita'],
steps:[
[R`Elige un proyecto que ya uses`,R`<p>Una librería de Python de datos, una herramienta del ecosistema de Roblox o cualquier proyecto activo: con commits recientes, guía de contribución y mantenedores que responden. Evita los gigantes para el primer intento; uno mediano responde más rápido.</p>`],
[R`Instálalo desde el código y corre sus pruebas`,R`<p>Clona, sigue la guía para desarrolladores y logra que la batería de pruebas pase en tu máquina. Suele tomar una tarde y es la mitad del aprendizaje.</p>`],
[R`Encuentra algo pequeño y real`,R`<p>Issues marcados para principiantes, un ejemplo de la documentación que no funciona, un mensaje de error confuso que tú mismo sufriste, un caso límite sin prueba. Comenta en el issue que lo vas a tomar y espera respuesta antes de trabajar.</p>`],
[R`Haz el cambio mínimo`,R`<p>Una rama, un cambio, con su prueba. Respeta el estilo del proyecto aunque no sea el tuyo. No mezcles arreglos que nadie pidió.</p>`],
[R`Escribe un buen pull request`,R`<p>Qué problema resuelve, cómo lo comprobaste, qué decidiste no tocar. Enlaza el issue. Un mantenedor que entiende tu cambio en un minuto lo revisa antes.</p>`],
[R`Responde a la revisión`,R`<p>Te pedirán cambios: es lo normal. Responde cada comentario, corrige y agradece. Si pasan dos semanas sin respuesta, un recordatorio amable está bien.</p>`]],
deliver:[R`Un pull request aceptado (o en revisión activa con comentarios respondidos)`,R`Enlace al issue y al cambio en tu CV y en tu perfil de GitHub`,R`Nota corta de lo que aprendiste del proceso de revisión`],
cv:R`Contributed ____ to ____ (open-source, ____ GitHub stars): fixed ____ with tests; merged after code review by project maintainers`}
];

// ============================================================================ Entrevistas simuladas
const MOCKS=[
{id:'mock_quant',t:'Trading cuantitativo: primera ronda',kind:'quant',min:30,qs:[
[R`Quick ones, no paper: 17 times 23? 35% of 480? One seventh as a decimal?`,
R`<ul><li><b>391</b>: (20 - 3)(20 + 3) = 400 - 9. <b>168</b>: 10% es 48, 30% es 144, 5% es 24. <b>0.143</b>.</li><li>Lo que miran es que tengas un método y lo digas en voz alta en una frase, no que adivines rápido.</li><li>Si te equivocas, corrige sin drama y sigue. Quedarse callado diez segundos es peor que un error corregido.</li></ul>`,
R`What is 0.98 squared? And roughly the square root of 50?`],
[R`You roll two fair dice and I pay you their product in dollars. What is the game worth?`,
R`<ul><li><b>12.25</b>. Los dados son independientes, así que el valor esperado del producto es el producto de los valores esperados: 3.5 por 3.5.</li><li>Di la palabra "independientes": sin eso la regla no vale.</li><li>"Worth" es el valor esperado. Lo que pagarías tú es un poco menos; cuánto menos depende de cuántas veces puedas jugar.</li></ul>`,
R`Same dice, but I pay you the larger of the two numbers.`],
[R`I flip a fair coin until the first head. If it comes on flip n you get 2 to the n dollars, but the payout is capped at 1,024. What is the expected payout, and what would you actually pay to play once?`,
R`<ul><li>Cada resultado de los primeros 10 lanzamientos aporta \(2^{-n}\cdot 2^{n}=1\): son 10. Queda la probabilidad \(2^{-10}\) de no haber sacado cara en 10 lanzamientos, que paga el tope de 1,024 y aporta 1 más. Total: <b>11</b>.</li><li>Sin tope el valor esperado es infinito (paradoja de San Petersburgo); con cualquier tope real es pequeño.</li><li>Pagarías menos de 11: la mitad de las veces cobras 2 y casi todo el valor viene de resultados raros. Con muchas repeticiones y capital suficiente, te acercas a 11.</li></ul>`,
R`If you could play this 10,000 times at a price of 10, would you? What could still go wrong?`],
[R`Give me a 90% confidence interval for the number of seconds in a year. Then compute it.`,
R`<ul><li>Primero el intervalo, sin calcular: por ejemplo "entre 20 y 50 millones". Un intervalo de 90% tiene que ser lo bastante ancho para acertar 9 de cada 10 veces; casi todos los dan demasiado estrechos.</li><li>Después el cálculo: 365 por 24 es 8,760 horas; por 3,600 da <b>31.5 millones</b> (31,536,000). Truco: es cerca de \(\pi\times10^{7}\).</li><li>Evalúan calibración: saber cuánto no sabes es lo que permite poner precio a algo.</li></ul>`,
R`Now a 90% interval for something you cannot compute: the number of piano tuners in Vancouver. How do you build it?`],
[R`I draw two cards from a standard deck. Probability that both are aces? That at least one is an ace?`,
R`<ul><li>Dos ases: \(\frac{4}{52}\cdot\frac{3}{51}=\frac{1}{221}\), cerca de 0.45%.</li><li>Al menos uno: por el complemento. Ninguno: \(\frac{48}{52}\cdot\frac{47}{51}=\frac{188}{221}\). Entonces \(\frac{33}{221}\), cerca de <b>15%</b>.</li><li>"Al menos uno" casi siempre se calcula como 1 menos "ninguno". Sumar 4/52 + 4/51 es el error típico.</li></ul>`,
R`Without computing: is the chance of at least one ace in five cards more or less than a third?`],
[R`You can bet repeatedly on a coin that lands in your favour 60% of the time, at even money. What fraction of your bankroll do you bet each time?`,
R`<ul><li>Criterio de Kelly: maximizar el crecimiento esperado del logaritmo del capital. A pago 1 a 1, \(f=2p-1=\) <b>20%</b>.</li><li>Apostar todo maximiza el valor esperado de una ronda y garantiza la ruina a la larga: basta perder una vez.</li><li>Apostar más del doble de Kelly (aquí, más de 40%) da crecimiento negativo aunque el juego sea favorable.</li><li>En la práctica se apuesta una fracción de Kelly (la mitad, por ejemplo), porque la probabilidad de 60% es una estimación y sobreapostar cuesta más que quedarse corto.</li></ul>`,
R`Now the bet pays 2 to 1 and you win 40% of the time. What fraction?`],
[R`A stock is at 100. Tomorrow it will be either 120 or 90. Interest rates are zero. What is a call option with strike 100 worth?`,
R`<ul><li><b>6.67</b>. Réplica: comprar 2/3 de acción y pedir prestados 60. Si sube vale 80 - 60 = 20; si baja, 60 - 60 = 0: lo mismo que la call. Armar eso hoy cuesta 66.67 - 60.</li><li>Atajo: la probabilidad neutral al riesgo de subir es \(q=\frac{100-90}{120-90}=\frac13\), y el precio es \(\frac13\cdot 20\).</li><li>La probabilidad real de que suba no aparece. Si la call cotizara a otro precio, habría arbitraje sin importar lo que opines de la acción.</li></ul>`,
R`I tell you the true probability of 120 is 90%. Does your price change? What would you do if the call traded at 10?`],
[R`How many times do you expect to roll a die until you have seen all six faces?`,
R`<ul><li><b>14.7</b>. Divide en etapas: con \(k\) caras ya vistas, la probabilidad de ver una nueva es \(\frac{6-k}{6}\) y la espera promedio es \(\frac{6}{6-k}\).</li><li>Suma: \(6\left(1+\frac12+\frac13+\frac14+\frac15+\frac16\right)=14.7\).</li><li>La idea que se reutiliza: partir una espera larga en esperas geométricas y sumar valores esperados (la linealidad no necesita independencia).</li></ul>`,
R`Roughly how does this grow for a 100-sided die?`]]},

{id:'mock_prob',t:'Probabilidad a fondo',kind:'prob',min:45,qs:[
[R`Flip a fair coin until you see two heads in a row. What is the expected number of flips?`,
R`<ul><li><b>6</b>. Define estados: \(E_0\) sin racha y \(E_1\) con una cara. \(E_0=1+\tfrac12E_1+\tfrac12E_0\) y \(E_1=1+\tfrac12\cdot 0+\tfrac12E_0\). Resolviendo, \(E_1=4\) y \(E_0=6\).</li><li>El método (condicionar en el primer paso y escribir una ecuación por estado) resuelve toda esta familia de preguntas.</li><li>Di los estados antes de escribir ecuaciones: el entrevistador sigue tu razonamiento y te corrige a tiempo.</li></ul>`,
R`And until you see heads followed by tails? Why is that answer smaller?`],
[R`There are three cards in a hat: one is red on both sides, one is blue on both sides, one is red on one side and blue on the other. You draw a card and see a red face. What is the probability the other side is red?`,
R`<ul><li><b>2/3</b>. Cuenta caras, no cartas: hay tres caras rojas igual de probables, y dos de ellas pertenecen a la carta roja-roja.</li><li>Con Bayes: \(P(RR\mid \text{rojo})=\dfrac{\frac13\cdot 1}{\frac13\cdot 1+\frac13\cdot\frac12}=\frac23\).</li><li>El error es responder 1/2 "porque quedan dos cartas posibles": son posibles, pero no igual de probables después de lo que viste.</li></ul>`,
R`How is this related to the Monty Hall problem?`],
[R`A disease affects 1% of people. A test detects it 99% of the time and gives a false positive 5% of the time. You test positive. How likely is it that you are sick?`,
R`<ul><li><b>1/6</b>, cerca de 17%. De 10,000 personas, 100 están enfermas y 99 dan positivo; de las 9,900 sanas, 495 dan positivo. \(99/(99+495)=1/6\).</li><li>Usar frecuencias en vez de la fórmula evita errores y se explica mejor.</li><li>La intuición que hay que nombrar: cuando la condición es rara, los falsos positivos de la mayoría sana superan a los verdaderos positivos.</li></ul>`,
R`You take the test again, independently, and it is positive again. Now?`],
[R`You break a stick at two uniformly random points. What is the probability that the three pieces can form a triangle?`,
R`<ul><li><b>1/4</b>. Tres piezas forman un triángulo cuando ninguna mide más de la mitad del total.</li><li>Geometría: los dos cortes \((x,y)\) son un punto uniforme en el cuadrado unitario. Dibuja las regiones donde alguna pieza supera 1/2; lo que queda son dos triángulos de área 1/8 cada uno.</li><li>Otra forma: la probabilidad de que una pieza en particular sea mayor que 1/2 es 1/4, los tres sucesos no pueden ocurrir a la vez, así que \(1-3\cdot\frac14=\frac14\).</li></ul>`,
R`What is the expected length of the shortest piece?`],
[R`X and Y are independent and uniform on [0, 1]. What is the expected value of the larger one?`,
R`<ul><li><b>2/3</b>. \(P(\max\le t)=t^2\), la densidad es \(2t\) y \(\int_0^1 t\cdot 2t\,dt=\frac23\).</li><li>Por simetría, \(n\) puntos uniformes parten el intervalo en \(n+1\) tramos con el mismo largo esperado: el máximo de \(n\) está en \(\frac{n}{n+1}\) y el mínimo en \(\frac{1}{n+1}\).</li><li>De ahí sale gratis que \(E|X-Y|=\frac23-\frac13=\frac13\).</li></ul>`,
R`What is the expected value of the larger of two fair dice, and why is it not 2/3 of the way from 1 to 6?`],
[R`A plane has 100 seats and 100 passengers with assigned seats. The first passenger lost their boarding pass and sits in a random seat. Each later passenger takes their own seat if it is free, otherwise a random free seat. What is the probability the last passenger gets their own seat?`,
R`<ul><li><b>1/2</b>. El proceso se decide en el momento en que alguien elige al azar el asiento del primer pasajero o el del último; hasta entonces, ninguno de los dos está ocupado.</li><li>Cada vez que alguien elige al azar, esos dos asientos son igual de probables. Por simetría, la mitad.</li><li>Comprueba con un caso chico: con 2 pasajeros es 1/2 de forma evidente; con 3 también sale 1/2. Probar casos pequeños es una buena forma de empezar cuando no ves la idea.</li></ul>`,
R`What is the probability that the second-to-last passenger gets their own seat?`],
[R`You have a coin with an unknown bias. How do you use it to generate a fair coin flip?`,
R`<ul><li>Lanza dos veces. Cara-cruz cuenta como "cara", cruz-cara como "cruz"; si salen dos iguales, descarta y repite (von Neumann).</li><li>Funciona porque las dos secuencias tienen la misma probabilidad, \(p(1-p)\), sea cual sea \(p\).</li><li>Costo: cada par sirve con probabilidad \(2p(1-p)\), así que en promedio usas \(\frac{1}{p(1-p)}\) lanzamientos: 4 si la moneda es justa, y más cuanto más sesgada.</li><li>Supuesto que hay que decir: lanzamientos independientes y con el mismo sesgo.</li></ul>`,
R`How would you generate an event with probability 1/3 from a fair coin?`],
[R`X and Y are independent standard normal variables. What is P(X > 2Y)? What is the correlation between X and X + Y?`,
R`<ul><li>\(X-2Y\) es normal con media 0 (varianza 5), simétrica alrededor de 0: la probabilidad es <b>1/2</b>. No hace falta ninguna tabla.</li><li>\(\operatorname{Cov}(X,X+Y)=\operatorname{Var}(X)=1\) y la desviación de \(X+Y\) es \(\sqrt2\). Correlación: \(\frac{1}{\sqrt2}\approx\) <b>0.71</b>.</li><li>Dos hechos que conviene tener a mano: la suma de normales independientes es normal y sus varianzas se suman.</li></ul>`,
R`If two stocks each have 20% volatility and correlation 0.5, what is the volatility of a 50/50 portfolio?`]]},

{id:'mock_mm',t:'Hacer mercado',kind:'mm',min:30,qs:[
[R`Make me a market on the sum of three dice. One dollar per point.`,
R`<ul><li>Valor justo: 3 por 3.5 = <b>10.5</b>. Desviación estándar: la varianza de un dado es 35/12, la de tres es 8.75, raíz cerca de 3.</li><li>Un mercado razonable: <b>10 a 11</b>. "Compro a 10, vendo a 11." Di las dos puntas con números; un mercado sin precio no es un mercado.</li><li>El ancho refleja tu incertidumbre y el riesgo de que el otro sepa más. Aquí nadie sabe nada todavía, así que puede ser estrecho.</li><li>Ganas medio punto esperado por operación y cargas un riesgo de unos 3 puntos: por eso el tamaño importa.</li></ul>`,
R`I buy from you at 11. Make me another market.`],
[R`After I bought at 11, where is your next market and why?`,
R`<ul><li>Súbelo: por ejemplo <b>10.5 a 11.5</b>. Dos razones distintas, y conviene decir las dos.</li><li>Inventario: estás corto y prefieres recomprar antes que vender más; mover las cotizaciones hacia arriba atrae vendedores.</li><li>Información: alguien quiso comprar a 11. Si existe la posibilidad de que sepa algo, tu estimación del valor justo sube un poco.</li><li>Lo que no se hace: repetir el mismo mercado como si nada, o ensancharlo tanto que nadie opere.</li></ul>`,
R`The first die is revealed: it is a 6. What is your market now, and how is your position doing?`],
[R`I roll one die and look at it; you do not. Make me a market on its value. I can buy or sell.`,
R`<ul><li>El valor esperado es 3.5, pero cotizar 3 a 4 pierde: te compro a 4 cuando salió 5 o 6 y te vendo a 3 cuando salió 1 o 2. Pierdes 1.5 en promedio en dos de cada tres rondas: <b>1 por ronda</b>.</li><li>Contra alguien que sabe el resultado, cualquier mercado dentro de 1 a 6 pierde dinero en valor esperado. El único que no pierde es 1 a 6, que tampoco gana.</li><li>La respuesta fuerte nombra el problema, <b>selección adversa</b>, y pregunta: ¿quién más opera? Un creador de mercado vive de quienes operan sin información y se protege de quienes la tienen con el ancho del spread.</li></ul>`,
R`Suppose half of your customers are like me and half trade at random. How wide do you need to be?`],
[R`An asset is worth either 0 or 100, equally likely. A customer arrives: with probability 20% they know the true value and trade accordingly; otherwise they buy or sell at random. What bid and ask break even?`,
R`<ul><li>La venta justa es el valor esperado <b>dado que te compran</b>. Con \(\alpha=0.2\): \(P(\text{compra}\mid V=100)=0.2+0.4=0.6\) y \(P(\text{compra}\mid V=0)=0.4\).</li><li>\(P(V=100\mid\text{compra})=\frac{0.6}{0.6+0.4}=0.6\). Venta: <b>60</b>. Por simetría, compra: <b>40</b>.</li><li>En general el spread es \(100\alpha\): crece con la fracción de informados. Si todos saben, el mercado es 0 a 100 y no hay negocio.</li><li>Es el modelo de Glosten y Milgrom en miniatura: el spread existe aunque el creador de mercado no tenga costos ni quiera ganancia.</li></ul>`,
R`A second customer also buys. What is your new ask?`],
[R`You are long 1,000 shares. The market is 49.90 bid, 50.10 offered, with 300 shares on each side. Bad news hits. How do you think about getting out?`,
R`<ul><li>Primero las preguntas: ¿la noticia ya está en el precio?, ¿qué tan urgente es salir?, ¿cuánta profundidad hay debajo de 49.90?</li><li>El intercambio: vender ya contra las compras asegura la salida, pero 1,000 acciones contra 300 visibles recorren varios niveles y mueven el precio (impacto). Poner una venta límite ahorra el spread y puede no ejecutarse mientras el precio cae.</li><li>Respuesta razonable: si la noticia es grave y aún no se refleja, cruzar el spread con una parte de inmediato y trabajar el resto; si ya se reflejó, no hay apuro.</li><li>Evalúan que distingas precio en pantalla de precio al que realmente puedes operar tu tamaño.</li></ul>`,
R`How would your answer change if you held 100 shares? 100,000?`],
[R`You bought a call option on 100 shares with a delta of 0.4. How do you hedge it, and what happens as the stock moves?`,
R`<ul><li>Vendes <b>40 acciones</b>: la opción se mueve como 40 acciones para cambios pequeños del precio.</li><li>Si la acción sube, la delta sube (a 0.5, por ejemplo) y vendes 10 más; si baja, recompras. Siempre vendes caro y compras barato: eso es estar largo de gamma.</li><li>No es gratis: la opción pierde valor cada día (theta). Ganas si la acción se mueve más de lo que el precio de la opción suponía, es decir, si la volatilidad realizada supera a la implícita.</li><li>Decir "comprar una opción cubierta es una apuesta sobre volatilidad, no sobre dirección" resume todo.</li></ul>`,
R`Overnight the stock gaps up 10%. Did your hedged position make or lose money?`],
[R`We play a game: I will sell you a sealed envelope containing a uniformly random amount between 0 and 100 dollars. I know the amount; you do not. If you buy it, a third party will pay you 1.5 times its content. What do you bid, given that I only sell if your bid exceeds the content?`,
R`<ul><li><b>Cero</b>. Si ofreces \(b\), solo te venden cuando el contenido es menor que \(b\): en promedio \(b/2\). Recibes 1.5 por \(b/2\) = \(0.75\,b\) y pagaste \(b\). Pierdes un cuarto de cualquier oferta.</li><li>El error es calcular con el promedio sin condicionar: "vale 50, por 1.5 son 75, ofrezco 60".</li><li>Es la maldición del ganador: que acepten tu oferta ya es una mala noticia sobre lo que compraste. La misma lógica explica por qué te ejecutan justo las órdenes que no querías.</li></ul>`,
R`What multiplier would make a positive bid worthwhile?`]]},

{id:'mock_arreglos',t:'Código: arreglos, hashing y ventanas',kind:'code',min:45,qs:[
[R`Given a list of integers and a target, return the indices of two numbers that add up to the target.`,
R`<ul><li>Antes de programar, pregunta: ¿siempre hay solución?, ¿puede haber repetidos?, ¿qué devuelvo si no hay?</li><li>Nombra la fuerza bruta (todos los pares, O(n²)) y mejora: para cada número, ¿ya vi su complemento? Un diccionario lo responde en O(1). Total O(n) en tiempo y en memoria.</li></ul>`+code(R`def two_sum(nums, target):
    seen = {}                       # value -> index
    for i, x in enumerate(nums):
        if target - x in seen:
            return seen[target - x], i
        seen[x] = i
    return None`)+R`<ul><li>Prueba en voz alta con <code>[3, 3]</code> y objetivo 6: funciona porque buscas antes de guardar.</li></ul>`,
R`The list is sorted and you may not use extra memory. Now what?`],
[R`Given a string, return the index of the first character that appears only once, or -1.`,
R`<ul><li>Dos pasadas: una cuenta, la otra busca el primero con cuenta 1. O(n).</li><li>Di por qué no sirve un conjunto: necesitas saber <b>cuántas</b> veces, no solo si apareció.</li></ul>`+code(R`from collections import Counter

def first_unique(s):
    count = Counter(s)
    for i, c in enumerate(s):
        if count[c] == 1:
            return i
    return -1`)+R`<ul><li>Casos borde que conviene mencionar sin que te los pidan: texto vacío, todos repetidos, mayúsculas contra minúsculas.</li></ul>`,
R`The characters arrive one at a time in a stream and I can ask for the answer at any moment. How do you keep it up to date?`],
[R`Given a list of intervals [start, end], merge all that overlap.`,
R`<ul><li>La idea es ordenar por inicio: después, cada intervalo o se pega al último de la salida o empieza uno nuevo. O(n log n) por el ordenamiento.</li><li>Pregunta si <code>[1,4]</code> y <code>[4,5]</code> se consideran solapados (aquí sí).</li></ul>`+code(R`def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out`)+R`<ul><li>El <code>max</code> es el detalle que más se olvida: <code>[1,10]</code> seguido de <code>[2,3]</code> no debe acortar el final.</li></ul>`,
R`The intervals are already sorted and merged, and one new interval arrives. Insert it in O(n).`],
[R`Given daily prices, find the best profit from buying once and selling once later. Then: what if you may trade as many times as you like, holding at most one share?`,
R`<ul><li>Una operación: recorre llevando el mínimo visto y la mejor diferencia. O(n), O(1) de memoria.</li><li>Varias operaciones: suma todas las subidas de un día al siguiente. Cualquier tramo creciente equivale a la suma de sus pasos.</li></ul>`+code(R`def best_one(prices):
    low, best = float("inf"), 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best

def best_many(prices):
    return sum(max(b - a, 0) for a, b in zip(prices, prices[1:]))`)+R`<ul><li>Comentario que suma en una firma de trading: esto supone conocer todos los precios de antemano y operar sin costos; es un ejercicio de algoritmos, no una estrategia.</li></ul>`,
R`Each trade now costs a fixed fee. Does summing the daily rises still work?`],
[R`Find the length of the longest substring that contains at most k distinct characters.`,
R`<ul><li>Ventana deslizante: agranda por la derecha; cuando hay más de <code>k</code> letras distintas, encoge por la izquierda hasta volver a cumplir. Cada índice entra y sale una vez: O(n).</li></ul>`+code(R`def longest_k_distinct(s, k):
    count = {}
    best = left = 0
    for right, c in enumerate(s):
        count[c] = count.get(c, 0) + 1
        while len(count) > k:
            d = s[left]
            count[d] -= 1
            if count[d] == 0:
                del count[d]
            left += 1
        best = max(best, right - left + 1)
    return best`)+R`<ul><li>Explica el invariante: al terminar cada vuelta, la ventana <code>[left, right]</code> es válida. Con el invariante dicho, el código casi se escribe solo.</li><li>Casos: <code>k = 0</code> da 0; texto vacío da 0.</li></ul>`,
R`How do you recognise that a problem is a sliding-window problem?`],
[R`You have a log file with one word per line, too many lines to sort comfortably. Return the k most frequent words.`,
R`<ul><li>Contar con un diccionario es O(n). Para sacar los <code>k</code> mayores no hace falta ordenar todo: un heap de tamaño <code>k</code> cuesta O(m log k), con <code>m</code> palabras distintas.</li></ul>`+code(R`import heapq
from collections import Counter

def top_k(words, k):
    count = Counter(words)
    return heapq.nsmallest(k, count, key=lambda w: (-count[w], w))`)+R`<ul><li>Define el desempate (aquí, alfabético) antes de que te lo pregunten: sin él, el resultado no es reproducible.</li><li>Lee el archivo línea por línea; no lo cargues entero.</li></ul>`,
R`The counts no longer fit in memory on one machine. What are your options?`]]},

{id:'mock_grafos',t:'Código: grafos, programación dinámica y diseño',kind:'code',min:45,qs:[
[R`Given a grid of 0s (open) and 1s (walls), find the length of the shortest path from the top-left to the bottom-right cell, moving in four directions.`,
R`<ul><li>Camino más corto con pasos de igual costo: <b>BFS</b>. DFS encuentra un camino, no el más corto.</li><li>O(filas por columnas) en tiempo y memoria.</li></ul>`+code(R`from collections import deque

def shortest(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return -1
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return dist[r, c]
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and not grid[nr][nc] and (nr, nc) not in dist:
                dist[nr, nc] = dist[r, c] + 1
                queue.append((nr, nc))
    return -1`)+R`<ul><li>Marca como visitada al encolar, no al desencolar; si no, la misma celda entra varias veces.</li></ul>`,
R`Each cell now has a cost to enter. Which algorithm, and what changes in the code?`],
[R`There are n courses and a list of prerequisite pairs. Can you finish all courses?`,
R`<ul><li>Es detectar un ciclo en un grafo dirigido. Dos caminos: orden topológico de Kahn, o DFS con tres estados (sin visitar, en curso, terminado).</li><li>Kahn: cuenta cuántos requisitos le faltan a cada curso; procesa los que tienen cero; al procesar uno, réstale a sus dependientes. Si al final procesaste <code>n</code>, no hay ciclo.</li></ul>`+code(R`from collections import deque

def can_finish(n, prereqs):
    needs = [0] * n
    unlocks = [[] for _ in range(n)]
    for course, pre in prereqs:
        needs[course] += 1
        unlocks[pre].append(course)
    queue = deque(i for i in range(n) if needs[i] == 0)
    done = 0
    while queue:
        x = queue.popleft()
        done += 1
        for y in unlocks[x]:
            needs[y] -= 1
            if needs[y] == 0:
                queue.append(y)
    return done == n`)+R`<ul><li>Complejidad: O(cursos + requisitos).</li></ul>`,
R`Return a valid order in which to take them. Then: the minimum number of terms if you can take any number of courses per term.`],
[R`Given coin denominations and an amount, return the fewest coins needed to make that amount, or -1.`,
R`<ul><li>Empieza mostrando que la estrategia voraz falla: con monedas 1, 3 y 4 y monto 6, tomar la mayor da 4 + 1 + 1 (tres monedas) y lo óptimo es 3 + 3.</li><li>Programación dinámica: <code>best[a]</code> = mínimo de monedas para el monto <code>a</code>; se calcula probando cada moneda como la última. O(monto por número de monedas).</li></ul>`+code(R`def min_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and best[a - c] + 1 < best[a]:
                best[a] = best[a - c] + 1
    return -1 if best[amount] == INF else best[amount]`)+R`<ul><li>Di la recurrencia en una frase antes de escribirla; es lo que el entrevistador quiere oír.</li></ul>`,
R`Now count the number of different ways to make the amount. What changes?`],
[R`Design a cache with a fixed capacity that evicts the least recently used item. Both get and put must run in constant time.`,
R`<ul><li>Dos estructuras que se complementan: un diccionario para encontrar en O(1) y una lista doblemente enlazada para mantener el orden de uso y mover o quitar en O(1).</li><li>En Python, <code>OrderedDict</code> ya combina las dos. Dilo, úsalo y ofrece escribir la lista a mano si lo prefieren.</li></ul>`+code(R`from collections import OrderedDict

class LRU:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)          # most recent at the end
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)   # drop the oldest`)+R`<ul><li>Preguntas de diseño que muestran oficio: ¿<code>get</code> cuenta como uso?, ¿qué pasa con capacidad 0?, ¿lo usan varios hilos a la vez?</li></ul>`,
R`Why a doubly linked list and not a singly linked one?`],
[R`Implement a rate limiter: each user may make at most N requests in any window of T seconds.`,
R`<ul><li>Por usuario, una cola con los tiempos de sus últimas peticiones aceptadas. Al llegar una: descarta las que ya salieron de la ventana; si quedan menos de N, acepta y guarda.</li><li>Tiempo amortizado O(1) por petición; memoria O(N) por usuario activo.</li></ul>`+code(R`from collections import defaultdict, deque

class RateLimiter:
    def __init__(self, limit, window):
        self.limit, self.window = limit, window
        self.hits = defaultdict(deque)      # user -> timestamps

    def allow(self, user, now):
        q = self.hits[user]
        while q and q[0] <= now - self.window:
            q.popleft()
        if len(q) >= self.limit:
            return False
        q.append(now)
        return True`)+R`<ul><li>Discute alternativas: un contador por ventana fija usa menos memoria pero deja pasar el doble en el borde entre dos ventanas; el "token bucket" permite ráfagas controladas.</li><li>Recibir <code>now</code> como argumento, en vez de leer el reloj adentro, hace que se pueda probar.</li></ul>`,
R`Millions of users, most of whom never come back. How do you stop memory from growing forever?`],
[R`Numbers arrive one at a time. After each one, report the median of everything seen so far.`,
R`<ul><li>Dos heaps: un max-heap con la mitad menor y un min-heap con la mitad mayor, con tamaños iguales o con uno de diferencia. La mediana está en los topes.</li><li>Insertar cuesta O(log n) y consultar O(1). Ordenar cada vez costaría O(n log n) por número.</li><li>En Python <code>heapq</code> solo ofrece min-heap: para el max-heap se guardan los valores con signo cambiado.</li><li>Explica el paso de rebalanceo con un ejemplo de tres números; es donde aparecen los errores.</li></ul>`,
R`What if you only need the median of the last 1,000 numbers?`]]},

{id:'mock_sql',t:'SQL para analista de datos',kind:'sql',min:40,qs:[
[R`Tables: users(id, signup_date, country) and orders(id, user_id, amount, created_at). Write a query for total revenue and number of paying users per country, highest revenue first.`,
code(R`SELECT u.country,
       SUM(o.amount)             AS revenue,
       COUNT(DISTINCT o.user_id) AS payers
FROM orders o
JOIN users u ON u.id = o.user_id
GROUP BY u.country
ORDER BY revenue DESC;`)+R`<ul><li><code>COUNT(DISTINCT user_id)</code>: un usuario con cinco pedidos es un solo pagador.</li><li>Di en voz alta el orden lógico: <code>FROM</code> y <code>JOIN</code>, <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>SELECT</code>, <code>ORDER BY</code>.</li><li>Pregunta qué hacer con países <code>NULL</code> y con pedidos reembolsados antes de dar la consulta por terminada.</li></ul>`,
R`Include countries that have users but no orders, showing zero.`],
[R`List the users who have never placed an order.`,
code(R`SELECT u.id
FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);`)+R`<ul><li>Alternativa equivalente: <code>LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL</code>.</li><li>Advierte sobre <code>NOT IN (SELECT user_id FROM orders)</code>: si la subconsulta devuelve algún <code>NULL</code>, el resultado queda vacío. Saber esto distingue a quien ha trabajado con datos sucios.</li></ul>`,
R`What fraction of users who signed up in January never ordered?`],
[R`For each user, return their most recent order: user_id, amount and created_at.`,
code(R`SELECT user_id, amount, created_at
FROM (
  SELECT o.*,
         ROW_NUMBER() OVER (PARTITION BY user_id
                            ORDER BY created_at DESC, id DESC) AS n
  FROM orders o
) t
WHERE n = 1;`)+R`<ul><li>El desempate por <code>id</code> importa: dos pedidos con la misma fecha harían que <code>ROW_NUMBER</code> eligiera cualquiera.</li><li>Sin ventanas: unir <code>orders</code> con <code>(SELECT user_id, MAX(created_at) ... GROUP BY user_id)</code>; devuelve duplicados si hay empate.</li></ul>`,
R`Now the top 3 orders by amount for each country.`],
[R`Compute monthly revenue and its month-over-month growth in percent.`,
code(R`WITH m AS (
  SELECT strftime('%Y-%m', created_at) AS month,
         SUM(amount) AS revenue
  FROM orders
  GROUP BY 1
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
                   / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM m
ORDER BY month;`)+R`<ul><li>La función para truncar fechas cambia según el motor: <code>strftime</code> en SQLite, <code>DATE_TRUNC('month', ...)</code> en PostgreSQL. Dilo y sigue; nadie espera que recuerdes cada dialecto.</li><li>El primer mes no tiene anterior: su crecimiento es <code>NULL</code>, y está bien.</li><li>Dos avisos de analista: un mes sin pedidos no aparece (y el crecimiento siguiente se calcula contra el mes equivocado), y el mes en curso está incompleto.</li></ul>`,
R`How would you make sure months with no orders still appear?`],
[R`A column has NULLs in it. What do COUNT(*), COUNT(col), AVG(col) and WHERE col = NULL do?`,
R`<ul><li><code>COUNT(*)</code> cuenta filas; <code>COUNT(col)</code> solo las que no son <code>NULL</code>.</li><li><code>AVG(col)</code> ignora los <code>NULL</code>: divide entre las filas con valor, no entre todas. Si un <code>NULL</code> significa "cero compras", ese promedio está inflado; <code>AVG(COALESCE(col, 0))</code> da el otro.</li><li><code>col = NULL</code> nunca es verdadero: devuelve cero filas. Se pregunta con <code>IS NULL</code>.</li><li>La respuesta fuerte agrega la pregunta de fondo: ¿qué <b>significa</b> un <code>NULL</code> en esta columna: desconocido, no aplica o cero?</li></ul>`,
R`What is the difference between WHERE and HAVING? Give an example where you need both.`],
[R`There is also a table events(user_id, event_date) with one row per user per active day. Compute day-7 retention by signup week.`,
code(R`SELECT strftime('%Y-%W', u.signup_date) AS week,
       COUNT(DISTINCT u.id)       AS users,
       COUNT(DISTINCT e.user_id)  AS back_d7,
       ROUND(100.0 * COUNT(DISTINCT e.user_id) / COUNT(DISTINCT u.id), 1) AS d7_pct
FROM users u
LEFT JOIN events e
       ON e.user_id = u.id
      AND e.event_date = DATE(u.signup_date, '+7 day')
WHERE u.signup_date <= DATE((SELECT MAX(event_date) FROM events), '-7 day')
GROUP BY 1
ORDER BY 1;`)+R`<ul><li>La condición del día 7 va en el <code>ON</code>; en el <code>WHERE</code> convertiría el <code>LEFT JOIN</code> en uno interno y la retención daría 100%.</li><li>El <code>WHERE</code> excluye a quienes todavía no cumplieron 7 días: sin él, las cohortes recientes parecen peores de lo que son.</li><li>Define antes de escribir: ¿"día 7" es exactamente el séptimo día o cualquier día de la segunda semana? Las dos definiciones existen y dan números distintos.</li></ul>`,
R`Retention dropped for the latest week. Name three explanations that have nothing to do with the product.`],
[R`Find the users whose second order came within 7 days of their first.`,
code(R`SELECT user_id
FROM (
  SELECT user_id, created_at,
         LEAD(created_at) OVER (PARTITION BY user_id ORDER BY created_at, id) AS next_at,
         ROW_NUMBER()     OVER (PARTITION BY user_id ORDER BY created_at, id) AS n
  FROM orders
) t
WHERE n = 1
  AND julianday(next_at) - julianday(created_at) <= 7;`)+R`<ul><li><code>LEAD</code> trae la fila siguiente del mismo usuario; con <code>n = 1</code> te quedas con el par primer pedido y segundo pedido.</li><li>Quien solo tiene un pedido tiene <code>next_at</code> en <code>NULL</code>, la comparación da <code>NULL</code> y queda fuera sin hacer nada especial.</li><li>La resta de fechas depende del motor (<code>julianday</code> en SQLite; en PostgreSQL se restan directamente).</li></ul>`,
R`How would you check that your query is right when the table has 50 million rows?`],
[R`A dashboard query that used to take two seconds now takes two minutes. How do you investigate?`,
R`<ul><li>Primero, qué cambió: ¿más datos?, ¿una consulta distinta?, ¿otro proceso compitiendo por la base?</li><li>Pide el plan de ejecución (<code>EXPLAIN</code>) y busca recorridos completos de tablas grandes y joins que multiplican filas.</li><li>Causas frecuentes: falta un índice en la columna del <code>JOIN</code> o del <code>WHERE</code>; una función aplicada a la columna filtrada impide usar el índice (<code>WHERE DATE(created_at) = ...</code>); un join que duplica filas antes de agregar; <code>SELECT *</code> sobre tablas anchas.</li><li>Arreglos en orden de costo: filtrar por fecha lo antes posible, agregar antes de unir, crear el índice, o precalcular una tabla resumen diaria.</li><li>Comprueba que el resultado sigue siendo el mismo después de optimizar.</li></ul>`,
R`When can adding an index make things worse?`]]},

{id:'mock_stats',t:'Estadística y experimentos',kind:'stats',min:40,qs:[
[R`Explain what a p-value is to a product manager.`,
R`<ul><li>"Si el cambio no tuviera ningún efecto, ¿con qué frecuencia veríamos por pura casualidad una diferencia tan grande como esta o mayor?" Eso es el valor p.</li><li>Lo que <b>no</b> es: la probabilidad de que el cambio no funcione, ni la probabilidad de que el resultado sea casualidad.</li><li>Un valor p pequeño dice que la diferencia es difícil de explicar por azar; no dice que sea grande ni que importe. Por eso se reporta junto con el tamaño del efecto y su intervalo.</li><li>Evalúan que puedas decirlo sin jerga y sin decir algo falso.</li></ul>`,
R`The PM asks: so there is a 95% chance the new version is better? What do you answer?`],
[R`An A/B test: control had 1,000 users and 100 conversions; treatment had 1,000 users and 125. Is the difference significant?`,
R`<ul><li>Tasas: 10.0% y 12.5%, diferencia de 2.5 puntos.</li><li>Error estándar con la tasa conjunta 11.25%: \(\sqrt{0.1125\cdot0.8875\cdot\frac{2}{1000}}\approx0.0141\).</li><li>\(z\approx1.77\), valor p a dos colas cerca de <b>0.08</b>: no es significativo al 5%.</li><li>Intervalo de 95% para la diferencia: de -0.3 a +5.3 puntos. Incluye el cero y también un efecto enorme: el experimento es demasiado chico para decidir.</li><li>Conclusión correcta: "no concluyente", que no es lo mismo que "no hay efecto".</li></ul>`,
R`How many users per group would you need to detect a lift from 10% to 12.5% reliably?`],
[R`The team checked the results every morning and stopped the test the first day p went below 0.05. What is the problem?`,
R`<ul><li>Cada mirada es una oportunidad más de cruzar el umbral por azar. Con miradas diarias durante semanas, la tasa real de falsos positivos puede pasar de 5% a 20% o 30%.</li><li>Además, parar en un pico exagera el efecto estimado.</li><li>Soluciones: fijar de antemano el tamaño de muestra y analizar una vez; o usar un método secuencial con umbrales corregidos para cada mirada.</li><li>Mirar para detectar errores (grupos desbalanceados, una caída grave) está bien; lo que no se puede es decidir el éxito con esa mirada.</li></ul>`,
R`The test reached its planned size with p = 0.06. The PM wants to run it one more week. Your call?`],
[R`You track 20 metrics in an experiment. One of them is significant at the 5% level. Do you ship?`,
R`<ul><li>Sin ningún efecto real, la probabilidad de que al menos una de 20 métricas independientes salga significativa es \(1-0.95^{20}\approx\) <b>64%</b>. Un acierto entre veinte es lo esperable por azar.</li><li>Lo correcto era declarar <b>una</b> métrica principal antes de empezar. Las demás son exploratorias.</li><li>Si hay que evaluar varias, se corrige el umbral: Bonferroni usa 0.05/20 = 0.0025.</li><li>Pregunta útil: ¿la métrica que salió tiene sentido con el cambio que se hizo, o es una cualquiera?</li></ul>`,
R`The significant metric is the one you cared about most. Does that change anything?`],
[R`Players who buy the starter pack have twice the 30-day retention of those who do not. The designer wants to give the pack to everyone for free. What do you say?`,
R`<ul><li>Es una asociación con una explicación más simple: los jugadores más enganchados compran más <b>y</b> vuelven más. El compromiso previo causa las dos cosas (sesgo de selección).</li><li>Regalar el pack no convierte a un jugador tibio en uno enganchado.</li><li>Cómo saberlo: un experimento. A un grupo al azar se le regala el pack y se compara su retención con la del grupo de control.</li><li>Si no se puede experimentar, comparar jugadores parecidos en su actividad <b>previa</b> a la compra ayuda, sabiendo que no elimina el problema.</li></ul>`,
R`Design that experiment. What is the metric, and what could go wrong?`],
[R`You want to estimate a conversion rate to within plus or minus 2 percentage points with 95% confidence. How many users do you need?`,
R`<ul><li>Margen de error: \(1.96\sqrt{\frac{p(1-p)}{n}}\). El peor caso es \(p=0.5\).</li><li>\(n=\frac{1.96^2\cdot0.25}{0.02^2}\approx\) <b>2,400</b>.</li><li>Regla rápida: el margen es más o menos \(\frac{1}{\sqrt{n}}\). Para bajar el error a la mitad hace falta cuatro veces más muestra.</li><li>Si la tasa esperada es baja, por ejemplo 5%, alcanza con menos (unos 460), pero entonces 2 puntos es un margen enorme en términos relativos.</li></ul>`,
R`Why does comparing two groups need so many more users than estimating one rate?`],
[R`Average revenue per user went up 15% this week. Before celebrating, what do you check?`,
R`<ul><li>Los ingresos por usuario tienen cola pesada: la mayoría paga cero y unos pocos pagan muchísimo. Un solo comprador grande mueve el promedio.</li><li>Mira la mediana, la fracción que paga y el gasto de quienes pagan, por separado. ¿Subió la cantidad de pagadores o el gasto del 1% superior?</li><li>Ponle intervalo con bootstrap; con colas pesadas, una variación de 15% entre semanas puede ser ruido.</li><li>Revisa el denominador: si entraron menos jugadores nuevos (que casi nunca pagan), el promedio sube sin que nadie gaste más.</li></ul>`,
R`When is the mean still the right number to report, despite the heavy tail?`],
[R`In a regression of game revenue on advertising spend, the coefficient is positive and significant with an R-squared of 0.6. What can and can't you conclude?`,
R`<ul><li>Se puede decir: en estos datos, más gasto en publicidad va acompañado de más ingresos, y una recta explica 60% de la variación.</li><li>No se puede decir que la publicidad <b>cause</b> esos ingresos. Explicaciones alternativas: se gasta más cuando ya se esperan buenas semanas (causalidad inversa), o una tercera variable, como una actualización o las vacaciones, mueve las dos (variable omitida).</li><li>Un R² alto no valida el modelo y uno bajo no lo invalida: mide ajuste, no causalidad ni utilidad.</li><li>Revisa los residuos en el tiempo: en series de tiempo suelen estar autocorrelacionados y los errores estándar salen demasiado optimistas.</li></ul>`,
R`How would you measure the causal effect of advertising?`]]},

{id:'mock_econ',t:'Razonamiento económico',kind:'econ',min:30,qs:[
[R`The central bank unexpectedly raises its policy rate by 50 basis points. Walk me through what happens to bond prices, the currency and stocks.`,
R`<ul><li>La palabra clave es <b>inesperadamente</b>: los precios ya incluyen lo que se esperaba; solo la sorpresa los mueve.</li><li>Bonos: los rendimientos suben, sobre todo los de corto plazo, y los precios bajan. Los de largo plazo dependen de qué diga el anuncio sobre inflación y crecimiento futuros.</li><li>Moneda: tiende a apreciarse, porque los activos en esa moneda pagan más que antes frente a los del resto.</li><li>Acciones: tienden a caer. Las ganancias futuras se descuentan a una tasa mayor y el crédito se encarece.</li><li>Una respuesta fuerte dice "tiende a" y da el mecanismo; un mercado puede reaccionar al revés si la subida convence de que la inflación está controlada.</li></ul>`,
R`The bank raises by 25 basis points but markets expected 50. What happens?`],
[R`A 10-year zero-coupon bond yields 4%. The yield rises to 5%. Roughly how much does its price change?`,
R`<ul><li>Aproximación por duración: la duración modificada es \(\frac{10}{1.04}\approx9.6\), así que un punto de rendimiento cuesta cerca de <b>9.6%</b>.</li><li>Exacto: el precio pasa de \(1.04^{-10}=0.676\) a \(1.05^{-10}=0.614\): baja <b>9.1%</b>.</li><li>La diferencia es la convexidad: la relación entre precio y rendimiento es curva, y la aproximación lineal exagera las caídas.</li><li>Regla para recordar: cambio de precio \(\approx-\)duración por cambio de rendimiento.</li></ul>`,
R`Which loses more when yields rise by one point: a 2-year or a 30-year bond? Why would anyone hold the 30-year?`],
[R`You raise the price of an item in your game by 10% and the quantity sold falls by 25%. What is the elasticity, and what happened to revenue?`,
R`<ul><li>Elasticidad: \(\frac{-25\%}{10\%}=\) <b>-2.5</b>. Demanda elástica.</li><li>Ingresos: \(1.10\times0.75=0.825\): cayeron <b>17.5%</b>.</li><li>Regla: si la demanda es elástica (valor absoluto mayor que 1), subir el precio baja los ingresos; si es inelástica, los sube.</li><li>Como el item digital no tiene costo por unidad, maximizar ingresos es maximizar ganancia: el precio óptimo está donde la elasticidad vale -1. Con -2.5 estabas por encima; conviene bajar.</li><li>Cautela: es una sola observación; pudo cambiar otra cosa esa semana.</li></ul>`,
R`What would make demand for a game item less elastic?`],
[R`A restaurant is losing money every month but stays open. Is the owner being irrational?`,
R`<ul><li>No necesariamente. El alquiler ya firmado y el equipo comprado son costos que se pagan igual, abra o no: no cuentan para la decisión de hoy.</li><li>Lo relevante en el corto plazo: ¿los ingresos cubren los costos <b>variables</b> (comida, sueldos por hora)? Si sí, abrir pierde menos que cerrar.</li><li>En el largo plazo, cuando toca renovar el contrato, todos los costos son evitables: si no cubre el costo total, debería cerrar.</li><li>Nombrar "costo hundido" y separar corto de largo plazo es toda la respuesta.</li></ul>`,
R`Give me an example of the sunk cost fallacy in trading.`],
[R`Inflation is 6% and your savings account pays 4%. What is your real return? The bank raises the rate to 7%: is saving now attractive?`,
R`<ul><li>Aproximado: 4% - 6% = <b>-2%</b>. Exacto: \(\frac{1.04}{1.06}-1=-1.9\%\). Tu dinero compra menos cada año.</li><li>Con 7%: cerca de +1% real (exacto, 0.9%), antes de impuestos sobre el interés nominal.</li><li>Lo que importa para decidir es la inflación <b>esperada</b> durante el plazo, no la del año pasado.</li><li>"Atractivo" depende de las alternativas: se compara con otras opciones de riesgo parecido, no con cero.</li></ul>`,
R`Who gains and who loses from unexpectedly high inflation?`],
[R`Two gas stations on the same corner charge exactly the same price. Is that evidence that they are colluding?`,
R`<ul><li>Por sí solo, no. Con un producto idéntico y clientes que ven los dos precios, la competencia también lleva a precios iguales: quien cobra un centavo más pierde las ventas.</li><li>La pregunta útil es <b>a qué nivel</b> coinciden: cerca del costo (competencia) o muy por encima (posible acuerdo, explícito o tácito).</li><li>Evidencia que distingue: márgenes frente al costo mayorista, cómo reaccionan cuando el costo sube y cuando baja (subidas rápidas y bajadas lentas hacen sospechar), y qué pasa cuando entra un tercero.</li><li>Evalúan que no saltes del dato a la conclusión y que propongas qué mirar.</li></ul>`,
R`Why are cartels hard to sustain, and what makes them easier?`],
[R`I offer you a coin flip: heads you win 1,100 dollars, tails you lose 1,000. Do you take it? What if I offer it 100 times?`,
R`<ul><li>Valor esperado: +50 por lanzamiento. Mucha gente rechaza una sola apuesta: perder 1,000 duele más de lo que alegra ganar 1,100 (aversión a la pérdida).</li><li>Para alguien cuyo patrimonio es mucho mayor que 1,000, rechazarla es difícil de justificar con aversión al riesgo razonable; una firma la toma siempre.</li><li>Cien veces: ganancia esperada de 5,000 con desviación cerca de 10,500; terminas perdiendo aproximadamente una de cada tres veces. Sigue siendo buena, pero no es "dinero seguro".</li><li>La respuesta de trading: sí, del tamaño que mi capital aguante, y busco la forma de repetirla muchas veces.</li></ul>`,
R`How does your answer change if the stakes are 100 times larger?`]]},

{id:'mock_caso',t:'Caso de producto: la retención cayó',kind:'case',min:35,qs:[
[R`Day-1 retention in your game dropped from 30% to 25% this week. How do you investigate?`,
R`<ul><li>Una estructura dicha de entrada, en este orden: <b>¿es real?</b>, <b>¿es un error de datos?</b>, <b>¿dónde está concentrada?</b>, <b>¿qué cambió?</b></li><li>¿Es real?: tamaño de muestra y variación normal entre semanas.</li><li>¿Datos?: cambios en el registro de eventos, en la definición de la métrica, zona horaria, filas duplicadas.</li><li>¿Dónde?: cortar por plataforma, país, fuente de tráfico, versión del juego y día de llegada. Una caída pareja en todos los cortes sugiere datos o un cambio global; una concentrada señala la causa.</li><li>¿Qué cambió?: actualizaciones, eventos que terminaron, la mezcla de jugadores nuevos, vacaciones.</li><li>No propongas soluciones hasta saber la causa.</li></ul>`,
R`Which of those cuts would you look at first, and why?`],
[R`The game gets about 2,000 new players per day. Could a drop from 30% to 25% be noise?`,
R`<ul><li>Error estándar de una proporción con 2,000 jugadores: \(\sqrt{\frac{0.3\cdot0.7}{2000}}\approx0.010\), un punto.</li><li>La diferencia entre dos días tiene error de unos 1.4 puntos: 5 puntos son más de 3 errores estándar. Con la semana entera (14,000 jugadores por lado) son más de 9.</li><li>Conclusión: no es ruido de muestreo. Puede seguir siendo un cambio en quién llega y no en el juego, que es otra pregunta.</li><li>Hacer este cálculo de cabeza, redondeando, es justo lo que buscan.</li></ul>`,
R`With only 100 new players per day, how long before you could detect that drop?`],
[R`You find that a large YouTube channel featured the game on Tuesday and new players tripled. Now what?`,
R`<ul><li>Hipótesis: cambió la mezcla. Los jugadores que llegan por un video tienen menos intención que los que buscan el juego, y retienen peor.</li><li>Comprobación: retención por fuente de tráfico. Si cada fuente retiene igual que antes y solo cambió la proporción, el producto no empeoró (es la paradoja de Simpson en acción).</li><li>Consecuencia: en números absolutos, hay más jugadores volviendo que la semana anterior. La métrica bajó y el negocio mejoró.</li><li>Recomendación: reportar la retención separada por fuente y mirar si la primera experiencia sirve para quien llega sin contexto.</li></ul>`,
R`How would you decide whether to pay for more traffic like that?`],
[R`If you could track only one number for this game, which would it be?`,
R`<ul><li>No hay una única respuesta correcta; evalúan el criterio. Una buena métrica refleja valor para el jugador, anticipa ingresos, es difícil de inflar con trucos y el equipo puede moverla.</li><li>Candidatas: jugadores activos semanales que juegan 3 días o más (capta hábito); retención D7 de los nuevos; minutos jugados por jugador activo.</li><li>Por qué no los ingresos: llegan tarde y se pueden subir a corto plazo dañando el juego.</li><li>Nombra el riesgo de la que elijas y qué métrica de control la acompaña: si optimizas minutos, vigila que no sea a costa de frustrar.</li></ul>`,
R`How could a team hit that number while making the game worse?`],
[R`You want to test a new tutorial. Design the experiment.`,
R`<ul><li>Unidad: el jugador nuevo, asignado al azar y de forma estable al llegar. Los jugadores antiguos no entran.</li><li>Métrica principal: retención D1 (o completar el tutorial, si D1 necesita demasiada muestra). Controles: D7, duración de la primera sesión, errores.</li><li>Tamaño: para detectar 2 puntos sobre 30% con 80% de poder hacen falta unos 8,400 jugadores por grupo; a 2,000 por día, cerca de 9 días más uno para observar el último D1.</li><li>Correr semanas completas para cubrir el efecto del día de la semana.</li><li>Decidir antes: qué resultado lleva a lanzar, cuál a descartar y cuál a seguir probando.</li></ul>`,
R`The new tutorial is longer. What metric might improve while the experience gets worse?`],
[R`The test finishes: D1 retention is up 2 points with p = 0.04, but D7 is unchanged. Do you ship the new tutorial?`,
R`<ul><li>Lo que se sabe: una mejora en D1 con evidencia justa, y ninguna señal en D7.</li><li>Lecturas posibles: el tutorial retiene un día a jugadores que se habrían ido igual (el efecto se diluye), o el experimento no tiene poder para ver D7, que tiene menos gente y más ruido. Mira el intervalo de D7: si es ancho, "sin cambio" significa "no sabemos".</li><li>Decisión razonable: lanzar si no cuesta nada mantenerlo y no empeora ningún control, dejando un grupo de control pequeño para seguir midiendo D7 y D30.</li><li>Evalúan que separes "estadísticamente significativo" de "importante", y que tomes una decisión con sus condiciones en vez de pedir más datos para siempre.</li></ul>`,
R`What would you want to know about the players who were retained on day 1 but gone by day 7?`]]},

{id:'mock_beh',t:'Conducta y motivación',kind:'beh',min:30,qs:[
[R`Tell me about yourself.`,
R`<ul><li>De 60 a 90 segundos, con tres partes: qué estudias y qué haces ahora, la experiencia que mejor te representa, y qué buscas y por qué aquí.</li><li>Un hecho concreto con número vale más que cinco adjetivos: "construí un juego en Roblox que llegó a N jugadores y aprendí a medir retención" (con tu número real).</li><li>Termina con una frase que conecte con el puesto, para que la siguiente pregunta salga de ahí.</li><li>Errores: recitar el CV en orden cronológico, empezar por la infancia, pasar de dos minutos.</li></ul>`,
R`What is not on your résumé that I should know?`],
[R`Why trading? (Or: why data, why this firm?)`,
R`<ul><li>La respuesta tiene que poder comprobarse con lo que hiciste: problemas de probabilidad por gusto, un proyecto con datos, competencias, juegos de estrategia, la economía de tu propio juego.</li><li>Di qué te atrae del trabajo diario: decidir con información incompleta, recibir respuesta rápida y medible, competir.</li><li>Sobre la firma: algo específico que leíste o que te contó alguien de ahí, no una frase de su página.</li><li>Evita "me apasionan los mercados desde niño" sin ninguna evidencia, y evita que el dinero sea la primera razón.</li></ul>`,
R`What do you think you would dislike about this job?`],
[R`Tell me about a project you are proud of.`,
R`<ul><li>Estructura: situación en una frase, tu tarea, lo que <b>tú</b> hiciste (dos o tres decisiones concretas) y el resultado con número.</li><li>Elige una decisión difícil y explica las alternativas que descartaste: muestra criterio, que es lo que buscan.</li><li>Cierra con lo que harías distinto hoy.</li><li>Prepárate para dos niveles más de detalle técnico: si dices "optimicé la tienda", te preguntarán cómo mediste que mejoró.</li></ul>`,
R`What was the hardest bug or setback, and how did you find the cause?`],
[R`Tell me about a time you failed.`,
R`<ul><li>Un fracaso de verdad, con consecuencias, del que fuiste responsable. "Trabajo demasiado" no cuenta.</li><li>Tres partes: qué pasó y cuál fue tu parte, qué hiciste en el momento, y qué cambiaste después (un hábito concreto, no "aprendí mucho").</li><li>Sin culpar a otros y sin dramatizar. El tono es el de alguien que revisa una jugada.</li><li>Las firmas de trading preguntan esto porque todos pierden dinero alguna vez; quieren saber si lo reconoces rápido.</li></ul>`,
R`How do you tell a bad decision from a good decision with a bad outcome?`],
[R`Tell me about a time you disagreed with a teammate.`,
R`<ul><li>Un desacuerdo sobre el trabajo (un diseño, una prioridad), no un choque personal.</li><li>Muestra que entendiste la postura de la otra persona: descríbela de una forma que ella aceptaría.</li><li>Cómo se resolvió: con datos, una prueba pequeña, o cediendo. Si resultó que el otro tenía razón, mejor historia todavía.</li><li>Lo que evalúan: si defiendes una idea sin pelear y si cambias de opinión ante evidencia.</li></ul>`,
R`What do you do when you still disagree after the decision is made?`],
[R`Describe a decision you made with incomplete information.`,
R`<ul><li>Explica el proceso: qué sabías, qué no, qué habría costado averiguar más y por qué decidiste en ese momento.</li><li>Di cómo limitaste el daño si te equivocabas: una prueba pequeña primero, una decisión reversible, un punto de revisión.</li><li>Separa la calidad de la decisión del resultado: pudo salir bien por suerte o mal a pesar de estar bien pensada.</li><li>En trading esto es el trabajo diario; pensar en probabilidades y tamaños en vez de certezas es la señal que buscan.</li></ul>`,
R`When has waiting for more information been the wrong choice?`],
[R`You realise that a mistake you made an hour ago is costing the team money. Nobody has noticed. What do you do?`,
R`<ul><li>Avisar de inmediato a quien pueda actuar, con los hechos: qué pasó, cuánto se sabe del daño, qué sigue expuesto.</li><li>Primero detener la pérdida; después entender la causa. No intentar arreglarlo a escondidas: un error tapado crece.</li><li>Luego, por escrito: qué falló en el proceso y qué control lo habría evitado.</li><li>Es una pregunta eliminatoria en trading: un error cuesta dinero, ocultarlo cuesta el puesto.</li></ul>`,
R`Tell me about a real time you had to own up to a mistake.`],
[R`Do you have any questions for us?`,
R`<ul><li>Siempre sí. Dos o tres preparadas, que muestren que piensas en hacer el trabajo.</li><li>Buenas: "¿Cómo es la primera semana de un pasante y quién le da feedback?", "¿Qué distingue a los pasantes que reciben oferta?", "¿En qué problema está trabajando tu equipo ahora?"</li><li>Malas: lo que se responde con una búsqueda, o sueldo y vacaciones en la primera ronda.</li><li>Escucha la respuesta y haz una repregunta: convierte el cierre en conversación.</li></ul>`,
R`Is there anything you wish I had asked you?`]]}
];
