#!/usr/bin/env python3
"""Soluciones de referencia y verificador de src/gym2.js.

Uso:
    python3 tools/gym_solutions.py              verifica todo (Python, SQL, proyectos, entrevistas)
    python3 tools/gym_solutions.py g_lru sql_lag   solo esos problemas
    python3 tools/gym_solutions.py --lento      además comprueba que las soluciones ingenuas no terminan a tiempo
    python3 tools/gym_solutions.py --pyodide    además corre todo en Pyodide (el mismo Python del navegador)
    python3 tools/gym_solutions.py --ver g_lru  imprime la solución de un problema

Qué comprueba de cada problema de Python:
    1. la solución de referencia pasa todas las pruebas, línea por línea, igual que la app;
    2. tarda poco (aviso si pasa de 0.6 s aquí: en Pyodide todo va unas 3 veces más lento);
    3. el código inicial sin tocar (devuelve None) falla;
    4. la solución equivocada típica (MAL) falla al menos una prueba.
De cada problema de SQL:
    1. el esquema se crea y la consulta de referencia devuelve filas;
    2. el resultado no depende del orden físico de las filas (PRAGMA reverse_unordered_selects);
    3. la consulta equivocada típica (MALSQL) da otro resultado.
"""
import json, os, re, signal, sqlite3, subprocess, sys, time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SOL, MAL, LENTO, MALSQL = {}, {}, {}, {}

# =============================================================================
# Arreglos, hashing, dos punteros, ventanas
# =============================================================================
SOL['g_prod'] = r'''
def productos(a):
    n = len(a)
    r = [1] * n
    izq = 1
    for i in range(n):              # r[i] = producto de todo lo que está a la izquierda
        r[i] = izq
        izq *= a[i]
    der = 1
    for i in range(n - 1, -1, -1):  # ...por todo lo que está a la derecha
        r[i] *= der
        der *= a[i]
    return r
'''
MAL['g_prod'] = r'''
def productos(a):                   # divide: se rompe con un cero
    t = 1
    for x in a: t *= x
    return [t // x if x else 0 for x in a]
'''
LENTO['g_prod'] = r'''
def productos(a):
    r = []
    for i in range(len(a)):
        t = 1
        for j in range(len(a)):
            if i != j: t *= a[j]
        r.append(t)
    return r
'''

SOL['g_conse'] = r'''
def racha(a):
    s = set(a)
    mejor = 0
    for x in s:
        if x - 1 not in s:          # solo cuento desde el inicio de cada racha
            y = x
            while y + 1 in s:
                y += 1
            mejor = max(mejor, y - x + 1)
    return mejor
'''
MAL['g_conse'] = r'''
def racha(a):                       # ordena pero no descarta repetidos
    if not a: return 0
    a = sorted(a); mejor = act = 1
    for i in range(1, len(a)):
        act = act + 1 if a[i] == a[i-1] + 1 else 1
        mejor = max(mejor, act)
    return mejor
'''
LENTO['g_conse'] = r'''
def racha(a):
    s = set(a); mejor = 0
    for x in s:                     # sin la condición "x-1 no está": cuadrático
        y = x
        while y + 1 in s: y += 1
        mejor = max(mejor, y - x + 1)
    return mejor
'''

SOL['g_subk'] = r'''
def cuantos_suman(a, k):
    vistos = {0: 1}                 # cuántas veces apareció cada suma acumulada
    s = total = 0
    for x in a:
        s += x
        total += vistos.get(s - k, 0)
        vistos[s] = vistos.get(s, 0) + 1
    return total
'''
MAL['g_subk'] = r'''
def cuantos_suman(a, k):            # ventana deslizante: no sirve con negativos ni ceros
    i = s = total = 0
    for j, x in enumerate(a):
        s += x
        while s > k and i < j:
            s -= a[i]; i += 1
        if s == k: total += 1
    return total
'''
LENTO['g_subk'] = r'''
def cuantos_suman(a, k):
    total = 0
    for i in range(len(a)):
        s = 0
        for j in range(i, len(a)):
            s += a[j]
            if s == k: total += 1
    return total
'''

SOL['g_trios'] = r'''
def trios(a):
    a = sorted(a)
    n, r = len(a), []
    for i in range(n - 2):
        if i and a[i] == a[i - 1]:
            continue                # mismo primer número: ya lo conté
        j, k = i + 1, n - 1
        while j < k:
            s = a[i] + a[j] + a[k]
            if s < 0:
                j += 1
            elif s > 0:
                k -= 1
            else:
                r.append((a[i], a[j], a[k]))
                j += 1
                k -= 1
                while j < k and a[j] == a[j - 1]:
                    j += 1
    return r
'''
MAL['g_trios'] = r'''
def trios(a):                       # no quita los tríos repetidos
    a = sorted(a); r = []
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            for k in range(j + 1, len(a)):
                if a[i] + a[j] + a[k] == 0: r.append((a[i], a[j], a[k]))
    return r
'''
LENTO['g_trios'] = r'''
def trios(a):
    a = sorted(a); r = set()
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            for k in range(j + 1, len(a)):
                if a[i] + a[j] + a[k] == 0: r.add((a[i], a[j], a[k]))
    return list(r)
'''

SOL['g_agua'] = r'''
def agua(h):
    i, j = 0, len(h) - 1
    izq = der = total = 0           # muro más alto visto desde cada lado
    while i < j:
        if h[i] < h[j]:             # el lado bajo decide: su agua ya no depende del otro
            izq = max(izq, h[i])
            total += izq - h[i]
            i += 1
        else:
            der = max(der, h[j])
            total += der - h[j]
            j -= 1
    return total
'''
MAL['g_agua'] = r'''
def agua(h):                        # llena hasta el menor de los dos muros de los extremos
    if not h: return 0
    nivel = min(h[0], h[-1])
    return sum(max(0, nivel - x) for x in h)
'''
LENTO['g_agua'] = r'''
def agua(h):
    return sum(max(0, min(max(h[:i + 1]), max(h[i:])) - h[i]) for i in range(len(h)))
'''

SOL['g_minvent'] = r'''
from collections import Counter

def ventana_minima(s, t):
    falta = Counter(t)              # cuántas de cada letra me faltan (negativo = me sobran)
    pendientes = len(t)
    mejor = None
    i = 0
    for j, c in enumerate(s):
        if falta[c] > 0:
            pendientes -= 1
        falta[c] -= 1
        while pendientes == 0:      # ventana válida: la encojo por la izquierda
            if mejor is None or j - i < mejor[1] - mejor[0]:
                mejor = (i, j)
            falta[s[i]] += 1
            if falta[s[i]] > 0:
                pendientes += 1
            i += 1
    return "" if mejor is None else s[mejor[0]:mejor[1] + 1]
'''
MAL['g_minvent'] = r'''
def ventana_minima(s, t):           # ignora que t puede repetir letras
    need = set(t); mejor = ""
    for i in range(len(s)):
        for j in range(i + 1, min(len(s), i + 40) + 1):
            if need <= set(s[i:j]):
                if not mejor or j - i < len(mejor): mejor = s[i:j]
                break
    return mejor
'''
LENTO['g_minvent'] = r'''
from collections import Counter
def ventana_minima(s, t):
    need = Counter(t); mejor = ""
    for i in range(len(s)):
        have = Counter()
        for j in range(i, len(s)):
            have[s[j]] += 1
            if all(have[c] >= need[c] for c in need):
                if not mejor or j - i + 1 < len(mejor): mejor = s[i:j + 1]
                break
    return mejor
'''

SOL['g_ventmax'] = r'''
from collections import deque

def maximos(a, k):
    q = deque()                     # índices; sus valores van de mayor a menor
    r = []
    for i, x in enumerate(a):
        while q and a[q[-1]] <= x:  # los menores que x ya nunca serán el máximo
            q.pop()
        q.append(i)
        if q[0] <= i - k:           # el de adelante salió de la ventana
            q.popleft()
        if i >= k - 1:
            r.append(a[q[0]])
    return r
'''
MAL['g_ventmax'] = r'''
def maximos(a, k):                  # ventanas que no se solapan
    return [max(a[i:i + k]) for i in range(0, len(a) - k + 1, k)]
'''
LENTO['g_ventmax'] = r'''
def maximos(a, k):
    return [max(a[i:i + k]) for i in range(len(a) - k + 1)]
'''

# =============================================================================
# Pilas
# =============================================================================
SOL['g_rpn'] = r'''
def rpn(tokens):
    pila = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b = pila.pop()          # ojo al orden: el segundo operando sale primero
            a = pila.pop()
            if t == "+":
                pila.append(a + b)
            elif t == "-":
                pila.append(a - b)
            elif t == "*":
                pila.append(a * b)
            else:
                q = abs(a) // abs(b)            # truncar hacia cero, sin pasar por float
                pila.append(q if (a < 0) == (b < 0) else -q)
        else:
            pila.append(int(t))
    return pila[0]
'''
MAL['g_rpn'] = r'''
def rpn(tokens):                    # usa // (redondea hacia abajo, no hacia cero)
    p = []
    for t in tokens:
        if t in "+-*/" and len(t) == 1:
            b = p.pop(); a = p.pop()
            p.append({"+": a + b, "-": a - b, "*": a * b, "/": a // b if b else 0}[t])
        else: p.append(int(t))
    return p[0]
'''

SOL['g_temp'] = r'''
def espera(t):
    r = [0] * len(t)
    pila = []                       # días que siguen esperando un día más cálido
    for i, x in enumerate(t):
        while pila and t[pila[-1]] < x:
            j = pila.pop()
            r[j] = i - j
        pila.append(i)
    return r
'''
MAL['g_temp'] = r'''
def espera(t):                      # acepta "igual" como más cálido
    r = [0] * len(t); p = []
    for i, x in enumerate(t):
        while p and t[p[-1]] <= x:
            j = p.pop(); r[j] = i - j
        p.append(i)
    return r
'''
LENTO['g_temp'] = r'''
def espera(t):
    r = [0] * len(t)
    for i in range(len(t)):
        for j in range(i + 1, len(t)):
            if t[j] > t[i]:
                r[i] = j - i; break
    return r
'''

SOL['g_pilamin'] = r'''
class PilaMin:
    def __init__(self):
        self.datos = []             # pares (valor, mínimo de la pila hasta aquí)

    def push(self, x):
        m = x if not self.datos else min(x, self.datos[-1][1])
        self.datos.append((x, m))

    def pop(self):
        return self.datos.pop()[0]

    def tope(self):
        return self.datos[-1][0]

    def minimo(self):
        return self.datos[-1][1]
'''
MAL['g_pilamin'] = r'''
class PilaMin:                      # guarda el mínimo solo si es estrictamente menor
    def __init__(self): self.d = []; self.m = []
    def push(self, x):
        self.d.append(x)
        if not self.m or x < self.m[-1]: self.m.append(x)
    def pop(self):
        x = self.d.pop()
        if x == self.m[-1]: self.m.pop()
        return x
    def tope(self): return self.d[-1]
    def minimo(self): return self.m[-1]
'''
LENTO['g_pilamin'] = r'''
class PilaMin:
    def __init__(self): self.d = []
    def push(self, x): self.d.append(x)
    def pop(self): return self.d.pop()
    def tope(self): return self.d[-1]
    def minimo(self): return min(self.d)
'''

# =============================================================================
# Listas enlazadas y estructuras con clases
# =============================================================================
NODO = r'''
class Nodo:
    def __init__(self, v, sig=None):
        self.v = v
        self.sig = sig
'''
SOL['g_rev'] = NODO + r'''
def invertir(cabeza):
    previo = None
    while cabeza:
        siguiente = cabeza.sig      # guardo el resto antes de cortar el enlace
        cabeza.sig = previo
        previo = cabeza
        cabeza = siguiente
    return previo
'''
MAL['g_rev'] = NODO + r'''
def invertir(cabeza):               # crea nodos nuevos y con recursión
    def f(n, acc):
        return acc if n is None else f(n.sig, Nodo(n.v, acc))
    return f(cabeza, None)
'''

SOL['g_ciclo'] = NODO + r'''
def ciclo(cabeza):
    lento = rapido = cabeza
    while rapido and rapido.sig:
        lento = lento.sig
        rapido = rapido.sig.sig
        if lento is rapido:         # solo se encuentran si la pista es circular
            return True
    return False
'''
MAL['g_ciclo'] = NODO + r'''
def ciclo(cabeza):                  # compara valores en vez de nodos
    vistos = set()
    while cabeza:
        if cabeza.v in vistos: return True
        vistos.add(cabeza.v); cabeza = cabeza.sig
    return False
'''

SOL['g_lru'] = r'''
class _N:
    __slots__ = ("k", "v", "ant", "sig")

class LRU:
    """dict clave -> nodo, más una lista doblemente enlazada ordenada por uso.
    ini y fin son centinelas: así nunca hay que preguntar si un vecino existe."""

    def __init__(self, cap):
        self.cap = cap
        self.d = {}
        self.ini, self.fin = _N(), _N()
        self.ini.sig, self.fin.ant = self.fin, self.ini

    def _sacar(self, n):
        n.ant.sig, n.sig.ant = n.sig, n.ant

    def _al_final(self, n):         # el final es lo más reciente
        u = self.fin.ant
        u.sig = n
        n.ant, n.sig = u, self.fin
        self.fin.ant = n

    def get(self, k):
        n = self.d.get(k)
        if n is None:
            return -1
        self._sacar(n)
        self._al_final(n)
        return n.v

    def put(self, k, v):
        n = self.d.get(k)
        if n is not None:
            n.v = v
            self._sacar(n)
            self._al_final(n)
            return
        if len(self.d) == self.cap: # saco el menos reciente: el primero
            viejo = self.ini.sig
            self._sacar(viejo)
            del self.d[viejo.k]
        n = _N()
        n.k, n.v = k, v
        self.d[k] = n
        self._al_final(n)
'''
MAL['g_lru'] = r'''
class LRU:                          # saca el más antiguo en entrar (FIFO), no el menos usado
    def __init__(self, cap): self.cap = cap; self.d = {}
    def get(self, k): return self.d.get(k, -1)
    def put(self, k, v):
        if k not in self.d and len(self.d) == self.cap: del self.d[next(iter(self.d))]
        self.d[k] = v
'''
LENTO['g_lru'] = r'''
class LRU:
    def __init__(self, cap): self.cap = cap; self.d = {}; self.o = []
    def get(self, k):
        if k not in self.d: return -1
        self.o.remove(k); self.o.append(k); return self.d[k]
    def put(self, k, v):
        if k in self.d: self.o.remove(k)
        elif len(self.d) == self.cap: del self.d[self.o.pop(0)]
        self.d[k] = v; self.o.append(k)
'''

# =============================================================================
# Árboles
# =============================================================================
ARBOL = r'''
class Arbol:
    def __init__(self, v, izq=None, der=None):
        self.v = v
        self.izq = izq
        self.der = der
'''
SOL['g_bst'] = ARBOL + r'''
def es_bst(raiz, lo=None, hi=None):
    if raiz is None:
        return True
    if lo is not None and raiz.v <= lo:     # cada nodo hereda un rango de sus ancestros
        return False
    if hi is not None and raiz.v >= hi:
        return False
    return es_bst(raiz.izq, lo, raiz.v) and es_bst(raiz.der, raiz.v, hi)
'''
MAL['g_bst'] = ARBOL + r'''
def es_bst(raiz):                   # compara solo con los hijos directos
    if raiz is None: return True
    if raiz.izq and raiz.izq.v >= raiz.v: return False
    if raiz.der and raiz.der.v <= raiz.v: return False
    return es_bst(raiz.izq) and es_bst(raiz.der)
'''

SOL['g_trie'] = r'''
class Trie:
    def __init__(self):
        self.hijos = {}
        self.pasan = 0              # palabras que pasan por este nodo
        self.fin = False

    def agregar(self, p):
        n = self
        n.pasan += 1
        for c in p:
            if c not in n.hijos:
                n.hijos[c] = Trie()
            n = n.hijos[c]
            n.pasan += 1
        n.fin = True

    def _bajar(self, p):
        n = self
        for c in p:
            n = n.hijos.get(c)
            if n is None:
                return None
        return n

    def contiene(self, p):
        n = self._bajar(p)
        return n is not None and n.fin

    def con_prefijo(self, pre):
        n = self._bajar(pre)
        return 0 if n is None else n.pasan
'''
MAL['g_trie'] = r'''
class Trie:                         # contiene() acepta cualquier prefijo
    def __init__(self): self.w = []
    def agregar(self, p): self.w.append(p)
    def contiene(self, p): return any(x.startswith(p) for x in self.w)
    def con_prefijo(self, pre): return sum(x.startswith(pre) for x in self.w)
'''
LENTO['g_trie'] = r'''
class Trie:
    def __init__(self): self.w = []
    def agregar(self, p): self.w.append(p)
    def contiene(self, p): return p in self.w
    def con_prefijo(self, pre): return sum(x.startswith(pre) for x in self.w)
'''

SOL['g_cammax'] = ARBOL + r'''
def camino_maximo(raiz):
    mejor = raiz.v

    def baja(n):                    # mejor camino que empieza en n y solo baja
        nonlocal mejor
        if n is None:
            return 0
        a = max(baja(n.izq), 0)     # una rama negativa no se toma
        b = max(baja(n.der), 0)
        mejor = max(mejor, n.v + a + b)     # camino que dobla en n
        return n.v + max(a, b)              # hacia arriba solo puede seguir una rama

    baja(raiz)
    return mejor
'''
MAL['g_cammax'] = ARBOL + r'''
def camino_maximo(raiz):            # obliga a pasar por la raíz y a tomar ramas negativas
    def baja(n):
        return 0 if n is None else n.v + max(baja(n.izq), baja(n.der))
    return raiz.v + baja(raiz.izq) + baja(raiz.der)
'''

# =============================================================================
# Grafos
# =============================================================================
SOL['g_lab'] = r'''
from collections import deque

def pasos(m):
    f, c = len(m), len(m[0])
    if m[0][0] or m[f - 1][c - 1]:
        return -1
    dist = [[-1] * c for _ in range(f)]
    dist[0][0] = 0
    q = deque([(0, 0)])
    while q:                        # BFS: la primera vez que llego a una celda es por el camino más corto
        i, j = q.popleft()
        if i == f - 1 and j == c - 1:
            return dist[i][j]
        for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= a < f and 0 <= b < c and not m[a][b] and dist[a][b] < 0:
                dist[a][b] = dist[i][j] + 1
                q.append((a, b))
    return -1
'''
MAL['g_lab'] = r'''
def pasos(m):                       # solo se mueve a la derecha y abajo
    f, c = len(m), len(m[0]); INF = 10**9
    d = [[INF] * c for _ in range(f)]
    if not m[0][0]: d[0][0] = 0
    for i in range(f):
        for j in range(c):
            if m[i][j]: continue
            if i and d[i-1][j] + 1 < d[i][j]: d[i][j] = d[i-1][j] + 1
            if j and d[i][j-1] + 1 < d[i][j]: d[i][j] = d[i][j-1] + 1
    return -1 if d[-1][-1] >= INF else d[-1][-1]
'''

SOL['g_comp'] = r'''
def componentes(n, aristas):
    padre = list(range(n))

    def raiz(x):
        while padre[x] != x:
            padre[x] = padre[padre[x]]      # acorta el camino mientras sube
            x = padre[x]
        return x

    grupos = n
    for a, b in aristas:
        ra, rb = raiz(a), raiz(b)
        if ra != rb:
            padre[ra] = rb
            grupos -= 1             # cada unión real quita un grupo
    return grupos
'''
MAL['g_comp'] = r'''
def componentes(n, aristas):        # resta una por arista, aunque no una nada nuevo
    return max(1, n - len(aristas))
'''
LENTO['g_comp'] = r'''
import sys
def componentes(n, aristas):        # DFS recursivo: revienta la pila en una cadena larga
    g = [[] for _ in range(n)]
    for a, b in aristas: g[a].append(b); g[b].append(a)
    visto = [False] * n
    def dfs(x):
        visto[x] = True
        for y in g[x]:
            if not visto[y]: dfs(y)
    c = 0
    for i in range(n):
        if not visto[i]: c += 1; dfs(i)
    return c
'''

SOL['g_arbi'] = r'''
from math import log

def arbitraje(tasas):
    # Un ciclo con producto > 1 es un ciclo de peso negativo si el peso es -log(tasa).
    monedas = {m for par in tasas for m in par}
    aristas = [(a, b, -log(r)) for (a, b), r in tasas.items()]
    dist = dict.fromkeys(monedas, 0.0)      # todas en 0: como un origen ficticio unido a todas
    for _ in range(len(monedas) - 1):
        cambio = False
        for a, b, w in aristas:
            if dist[a] + w < dist[b] - 1e-12:
                dist[b] = dist[a] + w
                cambio = True
        if not cambio:
            return False
    return any(dist[a] + w < dist[b] - 1e-9 for a, b, w in aristas)
'''
MAL['g_arbi'] = r'''
def arbitraje(tasas):               # solo mira ida y vuelta entre dos monedas
    return any(r * tasas.get((b, a), 0) > 1 + 1e-9 for (a, b), r in tasas.items())
'''
LENTO['g_arbi'] = r'''
def arbitraje(tasas):               # prueba todos los ciclos simples
    g = {}
    for (a, b), r in tasas.items(): g.setdefault(a, []).append((b, r))
    def dfs(ini, x, prod, vis):
        for y, r in g.get(x, []):
            if y == ini:
                if prod * r > 1 + 1e-9: return True
            elif y not in vis:
                vis.add(y)
                if dfs(ini, y, prod * r, vis): return True
                vis.discard(y)
        return False
    return any(dfs(a, a, 1.0, {a}) for a in list(g))
'''

# =============================================================================
# Heaps
# =============================================================================
SOL['g_salas'] = r'''
import heapq

def salas(reuniones):
    finales = []                    # heap con la hora de fin de cada sala ocupada
    for ini, fin in sorted(reuniones):
        if finales and finales[0] <= ini:
            heapq.heapreplace(finales, fin)     # reutilizo la sala que se libera antes
        else:
            heapq.heappush(finales, fin)
    return len(finales)
'''
MAL['g_salas'] = r'''
def salas(reuniones):               # cuenta solapes entre vecinas, y trata "tocarse" como solape
    r = sorted(reuniones); c = 1 if r else 0; act = 1
    for i in range(1, len(r)):
        act = act + 1 if r[i][0] <= r[i-1][1] else 1
        c = max(c, act)
    return c
'''
LENTO['g_salas'] = r'''
def salas(reuniones):
    mejor = 0
    for a, _ in reuniones:          # para cada inicio, cuántas reuniones están abiertas
        mejor = max(mejor, sum(1 for x, y in reuniones if x <= a < y))
    return mejor
'''

SOL['g_medianas'] = r'''
import heapq

def medianas(a):
    bajos, altos = [], []           # bajos: max-heap (con signo cambiado); altos: min-heap
    r = []
    for x in a:
        heapq.heappush(bajos, -x)
        heapq.heappush(altos, -heapq.heappop(bajos))    # el mayor de los bajos sube
        if len(altos) > len(bajos):
            heapq.heappush(bajos, -heapq.heappop(altos))
        if len(bajos) > len(altos):
            r.append(-bajos[0])
        else:
            r.append((-bajos[0] + altos[0]) / 2)
    return r
'''
MAL['g_medianas'] = r'''
def medianas(a):                    # con cantidad par devuelve el central de arriba, no el promedio
    r = []; s = []
    import bisect
    for x in a:
        bisect.insort(s, x); r.append(s[len(s) // 2])
    return r
'''
LENTO['g_medianas'] = r'''
def medianas(a):
    r = []
    for i in range(1, len(a) + 1):
        s = sorted(a[:i]); m = i // 2
        r.append(s[m] if i % 2 else (s[m - 1] + s[m]) / 2)
    return r
'''

# =============================================================================
# Búsqueda binaria
# =============================================================================
SOL['g_raiz'] = r'''
def raiz(n):
    lo, hi = 0, n + 1               # invariante: lo*lo <= n < hi*hi
    while hi - lo > 1:
        m = (lo + hi) // 2
        if m * m <= n:
            lo = m
        else:
            hi = m
    return lo
'''
MAL['g_raiz'] = r'''
def raiz(n):                        # float: pierde precisión con números grandes
    return int(n ** 0.5)
'''
LENTO['g_raiz'] = r'''
def raiz(n):
    r = 0
    while (r + 1) * (r + 1) <= n: r += 1
    return r
'''

SOL['g_envio'] = r'''
def capacidad(pesos, dias):
    def alcanza(c):                 # ¿con capacidad c termino en "dias" días o menos?
        usados, carga = 1, 0
        for p in pesos:
            if carga + p > c:
                usados += 1
                carga = 0
            carga += p
        return usados <= dias

    lo, hi = max(pesos), sum(pesos) # la respuesta está entre el paquete más pesado y todo junto
    while lo < hi:
        m = (lo + hi) // 2
        if alcanza(m):
            hi = m
        else:
            lo = m + 1
    return lo
'''
MAL['g_envio'] = r'''
def capacidad(pesos, dias):         # reparte el peso total en partes iguales
    return max(max(pesos), -(-sum(pesos) // dias))
'''
LENTO['g_envio'] = r'''
def capacidad(pesos, dias):
    c = max(pesos)
    while True:
        u, carga = 1, 0
        for p in pesos:
            if carga + p > c: u += 1; carga = 0
            carga += p
        if u <= dias: return c
        c += 1
'''

# =============================================================================
# Programación dinámica, voraz, backtracking, bits
# =============================================================================
SOL['g_robo'] = r'''
def botin(v):
    con = sin = 0                   # mejor total tomando / sin tomar el cofre anterior
    for x in v:
        con, sin = sin + x, max(con, sin)
    return max(con, sin)
'''
MAL['g_robo'] = r'''
def botin(v):                       # pares contra impares
    return max(sum(v[::2]), sum(v[1::2]))
'''
LENTO['g_robo'] = r'''
def botin(v, i=0):
    if i >= len(v): return 0
    return max(v[i] + botin(v, i + 2), botin(v, i + 1))
'''

SOL['g_mochila'] = r'''
def mochila(items, cap):
    mejor = [0] * (cap + 1)         # mejor[c] = valor máximo con capacidad c
    for peso, valor in items:
        for c in range(cap, peso - 1, -1):      # de atrás hacia adelante: cada objeto una vez
            if mejor[c - peso] + valor > mejor[c]:
                mejor[c] = mejor[c - peso] + valor
    return mejor[cap]
'''
MAL['g_mochila'] = r'''
def mochila(items, cap):            # voraz por valor/peso
    t = 0
    for p, v in sorted(items, key=lambda x: -x[1] / x[0]):
        if p <= cap: cap -= p; t += v
    return t
'''
LENTO['g_mochila'] = r'''
def mochila(items, cap, i=0):
    if i == len(items): return 0
    r = mochila(items, cap, i + 1)
    if items[i][0] <= cap: r = max(r, items[i][1] + mochila(items, cap - items[i][0], i + 1))
    return r
'''

SOL['g_edit'] = r'''
def distancia(a, b):
    previa = list(range(len(b) + 1))            # distancia de "" a b[:j]
    for i, ca in enumerate(a, 1):
        fila = [i]
        for j, cb in enumerate(b, 1):
            if ca == cb:
                fila.append(previa[j - 1])
            else:
                fila.append(1 + min(previa[j],      # borrar ca
                                    fila[j - 1],    # insertar cb
                                    previa[j - 1])) # cambiar ca por cb
        previa = fila
    return previa[-1]
'''
MAL['g_edit'] = r'''
def distancia(a, b):                # cuenta posiciones distintas
    return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
'''
LENTO['g_edit'] = r'''
def distancia(a, b):
    if not a: return len(b)
    if not b: return len(a)
    if a[0] == b[0]: return distancia(a[1:], b[1:])
    return 1 + min(distancia(a[1:], b), distancia(a, b[1:]), distancia(a[1:], b[1:]))
'''

SOL['g_salto'] = r'''
def llega(a):
    lejos = 0                       # índice más lejano al que puedo llegar
    for i, x in enumerate(a):
        if i > lejos:
            return False
        lejos = max(lejos, i + x)
    return True
'''
MAL['g_salto'] = r'''
def llega(a):                       # siempre salta lo máximo
    i = 0
    while i < len(a) - 1:
        if a[i] == 0: return False
        i += a[i]
    return True
'''
LENTO['g_salto'] = r'''
def llega(a):
    ok = [False] * len(a); ok[0] = True
    for i in range(len(a)):
        if ok[i]:
            for j in range(i + 1, min(len(a), i + a[i] + 1)): ok[j] = True
    return ok[-1]
'''

SOL['g_combsuma'] = r'''
def combinaciones(nums, total):
    nums = sorted(nums)
    r = []

    def arma(desde, resto, actual):
        if resto == 0:
            r.append(list(actual))
            return
        for i in range(desde, len(nums)):
            if nums[i] > resto:
                break               # ordenados: los que siguen tampoco caben
            actual.append(nums[i])
            arma(i, resto - nums[i], actual)    # i y no i+1: se puede repetir
            actual.pop()

    arma(0, total, [])
    return r
'''
MAL['g_combsuma'] = r'''
def combinaciones(nums, total):     # devuelve también las permutaciones
    r = []
    def arma(resto, act):
        if resto == 0: r.append(sorted(act)); return
        for x in nums:
            if x <= resto: arma(resto - x, act + [x])
    arma(total, [])
    return r
'''

SOL['g_reinas'] = r'''
def reinas(n):
    cols, d1, d2 = set(), set(), set()

    def pon(f):                     # una reina por fila
        if f == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or f - c in d1 or f + c in d2:
                continue
            cols.add(c); d1.add(f - c); d2.add(f + c)
            total += pon(f + 1)
            cols.discard(c); d1.discard(f - c); d2.discard(f + c)
        return total

    return pon(0)
'''
MAL['g_reinas'] = r'''
def reinas(n):                      # olvida una de las diagonales
    cols, d1 = set(), set()
    def pon(f):
        if f == n: return 1
        t = 0
        for c in range(n):
            if c in cols or f - c in d1: continue
            cols.add(c); d1.add(f - c); t += pon(f + 1); cols.discard(c); d1.discard(f - c)
        return t
    return pon(0)
'''

SOL['g_unico'] = r'''
def unico(a):
    r = 0
    for x in a:
        r ^= x                      # las parejas se cancelan: x ^ x == 0
    return r
'''
MAL['g_unico'] = r'''
def unico(a):                       # 2 * suma de distintos - suma: correcto, pero aquí se le escapa el 0
    s = set(a)
    return 2 * sum(s) - sum(a) or None
'''
LENTO['g_unico'] = r'''
def unico(a):
    for x in a:
        if a.count(x) == 1: return x
'''

# =============================================================================
# Numérico y quant
# =============================================================================
SOL['g_vwap'] = r'''
def vwap(ops):
    volumen = sum(q for _, q in ops)
    if volumen == 0:
        return None
    return sum(p * q for p, q in ops) / volumen
'''
MAL['g_vwap'] = r'''
def vwap(ops):                      # promedio simple de precios
    return sum(p for p, _ in ops) / len(ops) if ops else None
'''

SOL['g_newton'] = r'''
def raiz_newton(f, df, x0):
    x = x0
    for _ in range(100):
        fx = f(x)
        if abs(fx) < 1e-12:
            break
        x = x - fx / df(x)          # donde la tangente corta al eje
    return x
'''
MAL['g_newton'] = r'''
def raiz_newton(f, df, x0):         # un solo paso
    return x0 - f(x0) / df(x0)
'''

SOL['g_tir'] = r'''
def tir(flujos):
    def van(r):
        return sum(f / (1 + r) ** t for t, f in enumerate(flujos))

    lo, hi = -0.99, 10.0            # van(lo) > 0 > van(hi)
    for _ in range(100):            # cada vuelta parte el intervalo a la mitad
        m = (lo + hi) / 2
        if van(m) > 0:
            lo = m
        else:
            hi = m
    return (lo + hi) / 2
'''
MAL['g_tir'] = r'''
def tir(flujos):                    # rendimiento simple promedio por año
    return (sum(flujos[1:]) / -flujos[0] - 1) / (len(flujos) - 1)
'''

SOL['g_racha'] = r'''
import random

def prob_racha(n, k):
    sims = 40000
    exitos = 0
    for _ in range(sims):
        seguidas = 0
        for _ in range(n):
            if random.random() < 0.5:
                seguidas += 1
                if seguidas == k:
                    exitos += 1
                    break
            else:
                seguidas = 0
    return exitos / sims
'''
MAL['g_racha'] = r'''
import random
def prob_racha(n, k):               # racha de exactamente k al principio
    sims = 40000
    return sum(all(random.random() < 0.5 for _ in range(k)) for _ in range(sims)) / sims
'''

SOL['g_markov'] = r'''
def estacionaria(P):
    n = len(P)
    pi = [1 / n] * n
    for _ in range(100000):
        nueva = [sum(pi[i] * P[i][j] for i in range(n)) for j in range(n)]    # pi por P
        cambio = max(abs(a - b) for a, b in zip(nueva, pi))
        pi = nueva
        if cambio < 1e-13:
            break
    return pi
'''
MAL['g_markov'] = r'''
def estacionaria(P):                # multiplica al revés (P por pi) y además pocas vueltas
    n = len(P); pi = [1 / n] * n
    for _ in range(50):
        pi = [sum(P[i][j] * pi[j] for j in range(n)) for i in range(n)]
    return pi
'''

SOL['g_ruina'] = r'''
def prob_ganar(i, n, p):
    if p == 0.5:
        return i / n
    r = (1 - p) / p
    return (1 - r ** i) / (1 - r ** n)
'''
MAL['g_ruina'] = r'''
def prob_ganar(i, n, p):            # usa la fórmula del juego justo siempre
    return i / n
'''

SOL['g_bs'] = r'''
from math import log, sqrt, exp, erf

def N(x):                           # distribución normal acumulada
    return 0.5 * (1 + erf(x / sqrt(2)))

def bs_call(S, K, r, sigma, T):
    d1 = (log(S / K) + (r + sigma * sigma / 2) * T) / (sigma * sqrt(T))
    d2 = d1 - sigma * sqrt(T)
    return S * N(d1) - K * exp(-r * T) * N(d2)
'''
MAL['g_bs'] = r'''
from math import log, sqrt, exp, erf
def bs_call(S, K, r, sigma, T):     # olvida descontar el strike
    N = lambda x: 0.5 * (1 + erf(x / sqrt(2)))
    d1 = (log(S / K) + (r + sigma * sigma / 2) * T) / (sigma * sqrt(T))
    return S * N(d1) - K * N(d1 - sigma * sqrt(T))
'''

SOL['g_iv'] = SOL['g_bs'] + r'''
def vol_implicita(precio, S, K, r, T):
    if precio <= max(S - K * exp(-r * T), 0) or precio >= S:
        return None                 # fuera de los límites sin arbitraje: ninguna sigma lo explica
    lo, hi = 1e-6, 5.0
    for _ in range(100):            # el precio crece con sigma: bisección
        m = (lo + hi) / 2
        if bs_call(S, K, r, m, T) < precio:
            lo = m
        else:
            hi = m
    return (lo + hi) / 2
'''
MAL['g_iv'] = SOL['g_bs'] + r'''
def vol_implicita(precio, S, K, r, T):      # no revisa los límites
    lo, hi = 1e-6, 5.0
    for _ in range(100):
        m = (lo + hi) / 2
        if bs_call(S, K, r, m, T) < precio: lo = m
        else: hi = m
    return (lo + hi) / 2
'''

SOL['g_mccall'] = r'''
import random
from math import exp, sqrt

def call_mc(S, K, r, sigma, T):
    n = 50000
    deriva = (r - sigma * sigma / 2) * T
    vol = sigma * sqrt(T)
    total = 0.0
    for _ in range(n):
        z = random.gauss(0, 1)
        # variables antitéticas: uso z y -z; mismo costo, menos ruido
        total += max(S * exp(deriva + vol * z) - K, 0) + max(S * exp(deriva - vol * z) - K, 0)
    return exp(-r * T) * total / (2 * n)
'''
MAL['g_mccall'] = r'''
import random
from math import exp, sqrt
def call_mc(S, K, r, sigma, T):     # olvida la corrección -sigma^2/2
    n = 100000; t = 0.0
    for _ in range(n):
        t += max(S * exp(r * T + sigma * sqrt(T) * random.gauss(0, 1)) - K, 0)
    return exp(-r * T) * t / n
'''

SOL['g_caida2'] = r'''
def caida_detalle(p):
    mejor = (0, None, None)
    pico = 0                        # índice del máximo visto hasta ahora
    for i, x in enumerate(p):
        if x > p[pico]:
            pico = i
        caida = 1 - x / p[pico]
        if caida > mejor[0]:
            mejor = (caida, pico, i)
    return mejor
'''
MAL['g_caida2'] = r'''
def caida_detalle(p):               # máximo y mínimo globales, sin mirar el orden
    if not p: return (0, None, None)
    a, b = p.index(max(p)), p.index(min(p))
    return (1 - p[b] / p[a], a, b) if p[b] < p[a] else (0, None, None)
'''
LENTO['g_caida2'] = r'''
def caida_detalle(p):
    mejor = (0, None, None)
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            c = 1 - p[j] / p[i]
            if c > mejor[0]: mejor = (c, i, j)
    return mejor
'''

SOL['g_bt'] = r'''
def backtest(p, n, costo=0.0):
    capital = 1.0
    dentro = False                  # ¿estoy invertido?
    suma = sum(p[:n])               # suma de los últimos n cierres (ventana móvil)
    for t in range(n - 1, len(p) - 1):
        if t >= n:
            suma += p[t] - p[t - n]
        quiero = p[t] > suma / n    # decido con lo que se sabe al cierre de t
        if quiero != dentro:
            capital *= 1 - costo
            dentro = quiero
        if dentro:
            capital *= p[t + 1] / p[t]      # el retorno que cobro es el del día siguiente
    return capital
'''
MAL['g_bt'] = r'''
def backtest(p, n, costo=0.0):      # look-ahead: decide con el cierre de hoy y cobra el retorno de hoy
    capital = 1.0; dentro = False
    for t in range(n - 1, len(p)):
        quiero = p[t] > sum(p[t - n + 1:t + 1]) / n
        if quiero != dentro: capital *= 1 - costo; dentro = quiero
        if dentro and t > 0: capital *= p[t] / p[t - 1]
    return capital
'''
LENTO['g_bt'] = r'''
def backtest(p, n, costo=0.0):
    capital = 1.0; dentro = False
    for t in range(n - 1, len(p) - 1):
        s = 0
        for x in p[t - n + 1:t + 1]: s += x
        quiero = p[t] > s / n
        if quiero != dentro: capital *= 1 - costo; dentro = quiero
        if dentro: capital *= p[t + 1] / p[t]
    return capital
'''

SOL['g_libro'] = r'''
import heapq

def casar(ordenes):
    compras, ventas = [], []        # heaps: (-precio, llegada, [cantidad]) y (precio, llegada, [cantidad])
    hechas = []
    for llegada, (lado, precio, cant) in enumerate(ordenes):
        if lado == "B":
            while cant and ventas and ventas[0][0] <= precio:
                mejor = ventas[0]
                q = min(cant, mejor[2][0])
                hechas.append((mejor[0], q))        # al precio de la orden que esperaba
                cant -= q
                mejor[2][0] -= q
                if mejor[2][0] == 0:
                    heapq.heappop(ventas)
            if cant:
                heapq.heappush(compras, (-precio, llegada, [cant]))
        else:
            while cant and compras and -compras[0][0] >= precio:
                mejor = compras[0]
                q = min(cant, mejor[2][0])
                hechas.append((-mejor[0], q))
                cant -= q
                mejor[2][0] -= q
                if mejor[2][0] == 0:
                    heapq.heappop(compras)
            if cant:
                heapq.heappush(ventas, (precio, llegada, [cant]))
    return hechas
'''
MAL['g_libro'] = r'''
import heapq
def casar(ordenes):                 # ejecuta al precio de la orden que llega, no al de la que esperaba
    compras, ventas, hechas = [], [], []
    for t, (lado, precio, cant) in enumerate(ordenes):
        if lado == "B":
            while cant and ventas and ventas[0][0] <= precio:
                m = ventas[0]; q = min(cant, m[2][0]); hechas.append((precio, q)); cant -= q; m[2][0] -= q
                if m[2][0] == 0: heapq.heappop(ventas)
            if cant: heapq.heappush(compras, (-precio, t, [cant]))
        else:
            while cant and compras and -compras[0][0] >= precio:
                m = compras[0]; q = min(cant, m[2][0]); hechas.append((precio, q)); cant -= q; m[2][0] -= q
                if m[2][0] == 0: heapq.heappop(compras)
            if cant: heapq.heappush(ventas, (precio, t, [cant]))
    return hechas
'''
LENTO['g_libro'] = r'''
def casar(ordenes):
    libro = []; hechas = []         # lista plana: busca el mejor recorriendo todo
    for t, (lado, precio, cant) in enumerate(ordenes):
        while cant:
            if lado == "B": c = [o for o in libro if o[0] == "S" and o[1] <= precio]
            else: c = [o for o in libro if o[0] == "B" and o[1] >= precio]
            if not c: break
            m = min(c, key=lambda o: (o[1] if lado == "B" else -o[1], o[3]))
            q = min(cant, m[2]); hechas.append((m[1], q)); cant -= q; m[2] -= q
            if m[2] == 0: libro.remove(m)
        if cant: libro.append([lado, precio, cant, t])
    return hechas
'''

# =============================================================================
# Manejo de datos
# =============================================================================
SOL['g_csv'] = r'''
def valor(s):
    s = s.strip()
    if s == "":
        return None
    for tipo in (int, float):
        try:
            return tipo(s)
        except ValueError:
            pass
    return s

def leer(texto):
    lineas = [l for l in texto.split("\n") if l.strip()]
    if not lineas:
        return []
    cols = [c.strip() for c in lineas[0].split(",")]
    return [dict(zip(cols, map(valor, l.split(",")))) for l in lineas[1:]]
'''
MAL['g_csv'] = r'''
def leer(texto):                    # deja todo como texto
    l = [x for x in texto.split("\n") if x.strip()]
    cols = l[0].split(",")
    return [dict(zip(cols, x.split(","))) for x in l[1:]]
'''

SOL['g_group'] = r'''
def resumen(ventas):
    g = {}
    for cat, monto in ventas:
        n, total = g.get(cat, (0, 0))
        g[cat] = (n + 1, total + monto)
    filas = [(cat, n, total, total / n) for cat, (n, total) in g.items()]
    filas.sort(key=lambda f: (-f[2], f[0]))
    return filas
'''
MAL['g_group'] = r'''
def resumen(ventas):                # no ordena por total ni desempata
    g = {}
    for c, m in ventas: g.setdefault(c, []).append(m)
    return [(c, len(v), sum(v), sum(v) / len(v)) for c, v in sorted(g.items())]
'''

SOL['g_movil'] = r'''
def media_movil(a, k):
    if k > len(a):
        return []
    s = sum(a[:k])
    r = [s / k]
    for i in range(k, len(a)):
        s += a[i] - a[i - k]        # entra uno, sale uno
        r.append(s / k)
    return r
'''
MAL['g_movil'] = r'''
def media_movil(a, k):              # una ventana de menos
    return [sum(a[i:i + k]) / k for i in range(len(a) - k)]
'''
LENTO['g_movil'] = r'''
def media_movil(a, k):
    return [sum(a[i:i + k]) / k for i in range(len(a) - k + 1)]
'''

SOL['g_join'] = r'''
def unir(izq, der, clave):
    indice = {}                     # valor de la clave -> filas de der que lo tienen
    for d in der:
        indice.setdefault(d[clave], []).append(d)
    vacia = {c: None for c in der[0] if c != clave} if der else {}
    r = []
    for fila in izq:
        parejas = indice.get(fila[clave])
        if parejas:
            for d in parejas:
                r.append({**fila, **d})
        else:
            r.append({**fila, **vacia})
    return r
'''
MAL['g_join'] = r'''
def unir(izq, der, clave):          # inner join con una sola pareja por fila
    idx = {d[clave]: d for d in der}
    return [{**f, **idx[f[clave]]} for f in izq if f[clave] in idx]
'''
LENTO['g_join'] = r'''
def unir(izq, der, clave):
    vacia = {c: None for c in der[0] if c != clave} if der else {}
    r = []
    for f in izq:
        m = [d for d in der if d[clave] == f[clave]]
        if m: r += [{**f, **d} for d in m]
        else: r.append({**f, **vacia})
    return r
'''

SOL['g_sesiones'] = r'''
def sesiones(eventos, hueco):
    r = {}
    for jugador, t in sorted(eventos):          # por jugador y, dentro, por tiempo
        lista = r.setdefault(jugador, [])
        if lista and t - lista[-1][1] <= hueco:
            lista[-1] = (lista[-1][0], t)       # sigue la misma sesión
        else:
            lista.append((t, t))
    return r
'''
MAL['g_sesiones'] = r'''
def sesiones(eventos, hueco):       # no ordena y mide el hueco desde el inicio de la sesión
    r = {}
    for j, t in eventos:
        l = r.setdefault(j, [])
        if l and t - l[-1][0] <= hueco: l[-1] = (l[-1][0], t)
        else: l.append((t, t))
    return r
'''

SOL['g_retencion'] = r'''
def retencion(logins, d):
    if not logins:
        return None
    dias = {}
    for jugador, dia in logins:
        dias.setdefault(jugador, set()).add(dia)
    ultimo = max(dia for _, dia in logins)
    vuelven = cuentan = 0
    for visto in dias.values():
        objetivo = min(visto) + d
        if objetivo > ultimo:
            continue                # todavía no tuvo la oportunidad de volver
        cuentan += 1
        vuelven += objetivo in visto
    return vuelven / cuentan if cuentan else None
'''
MAL['g_retencion'] = r'''
def retencion(logins, d):           # divide entre todos, también los que aún no pudieron volver
    dias = {}
    for j, x in logins: dias.setdefault(j, set()).add(x)
    if not dias: return None
    return sum(min(v) + d in v for v in dias.values()) / len(dias)
'''

SOL['g_atip'] = r'''
def mediana(v):
    v = sorted(v)
    m = len(v) // 2
    return v[m] if len(v) % 2 else (v[m - 1] + v[m]) / 2

def atipicos(a):
    if not a:
        return []
    med = mediana(a)
    mad = mediana([abs(x - med) for x in a])
    if mad == 0:
        return []
    return [i for i, x in enumerate(a) if abs(x - med) / (1.4826 * mad) > 3]
'''
MAL['g_atip'] = r'''
def atipicos(a):                    # z clásico con media y desviación: el atípico se esconde a sí mismo
    if len(a) < 2: return []
    m = sum(a) / len(a); s = (sum((x - m) ** 2 for x in a) / (len(a) - 1)) ** 0.5
    return [i for i, x in enumerate(a) if s and abs(x - m) / s > 3]
'''

SOL['g_velas'] = r'''
def velas(ticks, tam):
    r = []
    for t, precio in ticks:
        inicio = t // tam * tam
        if r and r[-1][0] == inicio:
            _, ap, mx, mn, _ = r[-1]
            r[-1] = (inicio, ap, max(mx, precio), min(mn, precio), precio)
        else:
            r.append((inicio, precio, precio, precio, precio))
    return r
'''
MAL['g_velas'] = r'''
def velas(ticks, tam):              # corta cada "tam" ticks en vez de por tiempo
    r = []
    for i in range(0, len(ticks), tam):
        v = [p for _, p in ticks[i:i + tam]]
        r.append((ticks[i][0], v[0], max(v), min(v), v[-1]))
    return r
'''

# =============================================================================
# Los 21 problemas que ya estaban en src/data2.js (para comprobar que sus pruebas se pueden pasar)
# =============================================================================
SOL['g_suma'] = r'''
def par(a, s):
    visto = {}
    for j, x in enumerate(a):
        if s - x in visto:
            return (visto[s - x], j)
        visto[x] = j
    return None
'''
SOL['g_anag'] = r'''
from collections import Counter
def anagrama(a, b):
    return Counter(a) == Counter(b)
'''
SOL['g_paren'] = r'''
def balanceado(s):
    pareja = {")": "(", "]": "[", "}": "{"}
    pila = []
    for c in s:
        if c in "([{":
            pila.append(c)
        elif c in pareja:
            if not pila or pila.pop() != pareja[c]:
                return False
    return not pila
'''
SOL['g_fib'] = r'''
def escaleras(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a
'''
SOL['g_venta'] = r'''
def mejor_venta(p):
    minimo, mejor = p[0], 0
    for x in p:
        minimo = min(minimo, x)
        mejor = max(mejor, x - minimo)
    return mejor
'''
SOL['g_gcd'] = r'''
def mcd(a, b):
    while b:
        a, b = b, a % b
    return a
'''
SOL['g_kad'] = r'''
def kadane(a):
    mejor = actual = a[0]
    for x in a[1:]:
        actual = max(x, actual + x)
        mejor = max(mejor, actual)
    return mejor
'''
SOL['g_vent'] = r'''
def sin_repetir(s):
    ultima, inicio, mejor = {}, 0, 0
    for i, c in enumerate(s):
        if c in ultima and ultima[c] >= inicio:
            inicio = ultima[c] + 1
        ultima[c] = i
        mejor = max(mejor, i - inicio + 1)
    return mejor
'''
SOL['g_criba'] = r'''
def cuantos(n):
    if n < 3:
        return 0
    primo = [True] * n
    primo[0] = primo[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if primo[i]:
            for j in range(i * i, n, i):
                primo[j] = False
    return sum(primo)
'''
SOL['g_inter'] = r'''
def unir(v):
    r = []
    for a, b in sorted(v):
        if r and a <= r[-1][1]:
            r[-1][1] = max(r[-1][1], b)
        else:
            r.append([a, b])
    return r
'''
SOL['g_topk'] = r'''
from collections import Counter
def top(a, k):
    return [x for x, _ in Counter(a).most_common(k)]
'''
SOL['g_grupo'] = r'''
def agrupar(p):
    g = {}
    for w in p:
        g.setdefault("".join(sorted(w)), []).append(w)
    return list(g.values())
'''
SOL['g_islas'] = r'''
def islas(m):
    f, c = len(m), len(m[0])
    visto = set()
    total = 0
    for i in range(f):
        for j in range(c):
            if m[i][j] == 1 and (i, j) not in visto:
                total += 1
                pila = [(i, j)]
                visto.add((i, j))
                while pila:
                    a, b = pila.pop()
                    for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                        if 0 <= x < f and 0 <= y < c and m[x][y] == 1 and (x, y) not in visto:
                            visto.add((x, y))
                            pila.append((x, y))
    return total
'''
SOL['g_monedas'] = r'''
def monedas(c, total):
    INF = float("inf")
    mejor = [0] + [INF] * total
    for t in range(1, total + 1):
        for m in c:
            if m <= t and mejor[t - m] + 1 < mejor[t]:
                mejor[t] = mejor[t - m] + 1
    return -1 if mejor[total] == INF else mejor[total]
'''
SOL['g_dijk'] = r'''
import heapq
def dijkstra(g, a, b):
    dist = {a: 0}
    heap = [(0, a)]
    while heap:
        d, x = heapq.heappop(heap)
        if x == b:
            return d
        if d > dist.get(x, float("inf")):
            continue
        for y, w in g.get(x, []):
            if d + w < dist.get(y, float("inf")):
                dist[y] = d + w
                heapq.heappush(heap, (d + w, y))
    return None
'''
SOL['g_lis'] = r'''
from bisect import bisect_left
def lis(a):
    colas = []                      # colas[k] = menor final posible de una subsecuencia de largo k+1
    for x in a:
        i = bisect_left(colas, x)
        if i == len(colas):
            colas.append(x)
        else:
            colas[i] = x
    return len(colas)
'''
SOL['g_topo'] = r'''
from collections import deque
def orden(n, req):
    faltan = [0] * n
    abre = [[] for _ in range(n)]
    for curso, pre in req:
        faltan[curso] += 1
        abre[pre].append(curso)
    cola = deque(i for i in range(n) if faltan[i] == 0)
    r = []
    while cola:
        x = cola.popleft()
        r.append(x)
        for y in abre[x]:
            faltan[y] -= 1
            if faltan[y] == 0:
                cola.append(y)
    return r if len(r) == n else []
'''
SOL['g_mc'] = r'''
import random
def prob():
    n = 100000
    return sum(random.randint(1, 6) + random.randint(1, 6) >= 7 for _ in range(n)) / n
'''
SOL['g_interes'] = r'''
def futuro(aporte, tasa, anios):
    total = 0.0
    for _ in range(anios):
        total = total * (1 + tasa) + aporte
    return total
'''
SOL['g_bin'] = r'''
def call(S, K, u, d, n):
    q = (1 - d) / (u - d)
    v = [max(S * u ** j * d ** (n - j) - K, 0) for j in range(n + 1)]
    for paso in range(n, 0, -1):
        v = [q * v[j + 1] + (1 - q) * v[j] for j in range(paso)]
    return v[0]
'''
SOL['g_sharpe'] = r'''
def caida(p):
    pico, peor = p[0], 0
    for x in p:
        pico = max(pico, x)
        peor = max(peor, 1 - x / pico)
    return peor
'''

# =============================================================================
# SQL: consultas equivocadas típicas que el corrector debe rechazar
# =============================================================================
MALSQL.update({
    'sql_sel': "SELECT nombre, alta FROM jugadores WHERE pais = 'ar' ORDER BY alta",
    'sql_null': "SELECT nombre FROM jugadores WHERE pais <> 'AR'",
    'sql_entre': "SELECT nombre, precio FROM items WHERE categoria = 'arma' OR categoria = 'mascota' AND precio > 90 AND precio < 400 ORDER BY precio DESC",
    'sql_top': "SELECT id, robux FROM compras ORDER BY robux LIMIT 3",
    'sql_cnt': "SELECT COUNT(*), COUNT(*), COUNT(pais) FROM jugadores",
    'sql_agg': "SELECT COUNT(*), SUM(robux), SUM(robux) / COUNT(*), MAX(robux) FROM compras",
    'sql_grp': "SELECT pais, COUNT(*) AS n FROM jugadores GROUP BY pais ORDER BY n DESC, pais",
    'sql_case': "SELECT nombre, CASE WHEN precio <= 100 THEN 'barato' WHEN precio <= 400 THEN 'medio' ELSE 'caro' END FROM items ORDER BY precio",
    'sql_hav': "SELECT jugador_id, COUNT(*), SUM(robux) AS total FROM compras WHERE robux > 200 GROUP BY jugador_id ORDER BY total DESC",
    'sql_join': "SELECT j.nombre, i.nombre, i.precio FROM compras c JOIN jugadores j ON j.id = c.jugador_id JOIN items i ON i.id = c.item_id WHERE c.robux > 100 ORDER BY c.robux DESC, c.id",
    'sql_left': ["SELECT j.nombre, COUNT(*), COALESCE(SUM(c.robux), 0) AS total FROM jugadores j LEFT JOIN compras c ON c.jugador_id = j.id GROUP BY j.id ORDER BY total DESC, j.nombre",
                 "SELECT j.nombre, COUNT(c.id), SUM(c.robux) AS total FROM jugadores j JOIN compras c ON c.jugador_id = j.id GROUP BY j.id ORDER BY total DESC, j.nombre"],
    'sql_anti': "SELECT nombre FROM jugadores WHERE id NOT IN (SELECT jugador_id FROM compras)",
    'sql_cat': ["SELECT i.categoria, COUNT(c.id), SUM(c.robux) AS r FROM items i JOIN compras c ON c.item_id = i.id GROUP BY i.categoria ORDER BY r DESC",
                "SELECT i.categoria, COUNT(c.id), COALESCE(SUM(i.precio), 0) AS r FROM items i LEFT JOIN compras c ON c.item_id = i.id GROUP BY i.categoria ORDER BY r DESC"],
    'sql_self': "SELECT e.nombre, e.salario, j.nombre, j.salario FROM empleados e JOIN empleados j ON j.id = e.jefe_id WHERE e.salario >= j.salario ORDER BY e.nombre",
    'sql_seg': "SELECT salario FROM empleados ORDER BY salario DESC LIMIT 1 OFFSET 1",
    'sql_conv': "SELECT j.pais, COUNT(*), COUNT(DISTINCT c.jugador_id), ROUND(100.0 * COUNT(DISTINCT c.jugador_id) / COUNT(*), 1) FROM jugadores j LEFT JOIN compras c ON c.jugador_id = j.id WHERE j.pais IS NOT NULL GROUP BY j.pais ORDER BY j.pais",
    'sql_dau': "SELECT dia, COUNT(*), SUM(minutos) FROM sesiones GROUP BY dia ORDER BY dia",
    'sql_cte': "SELECT j.nombre, SUM(c.robux) AS total FROM compras c JOIN jugadores j ON j.id = c.jugador_id GROUP BY j.id HAVING total > (SELECT AVG(robux) FROM compras) ORDER BY total DESC",
    'sql_vwap': "SELECT ticker, ROUND(AVG(precio), 4) FROM operaciones GROUP BY ticker ORDER BY ticker",
    'sql_pos': "SELECT ticker, SUM(cantidad), SUM(cantidad * precio) FROM operaciones GROUP BY ticker ORDER BY ticker",
    'sql_rank': ["SELECT depto, nombre, salario, RANK() OVER (PARTITION BY depto ORDER BY salario DESC) AS p FROM empleados ORDER BY depto, p, nombre",
                 "SELECT depto, nombre, salario, DENSE_RANK() OVER (ORDER BY salario DESC) AS p FROM empleados ORDER BY depto, p, nombre"],
    'sql_topn': "SELECT depto, nombre, salario FROM (SELECT *, DENSE_RANK() OVER (PARTITION BY depto ORDER BY salario DESC) AS n FROM empleados) t WHERE n <= 2 ORDER BY depto, salario DESC, nombre",
    'sql_primera': "SELECT j.nombre, MIN(c.dia), i.nombre, c.robux FROM compras c JOIN jugadores j ON j.id = c.jugador_id JOIN items i ON i.id = c.item_id GROUP BY j.id, i.id ORDER BY j.nombre",
    'sql_acum': "SELECT dia, SUM(robux), SUM(robux) OVER (ORDER BY dia) FROM compras GROUP BY dia ORDER BY dia",
    'sql_pct': "SELECT i.categoria, SUM(c.robux) AS r, ROUND(100 * SUM(c.robux) / (SELECT SUM(robux) FROM compras), 1) FROM compras c JOIN items i ON i.id = c.item_id GROUP BY i.categoria ORDER BY r DESC",
    'sql_lag': "SELECT ticker, dia, ROUND(100 * (cierre / anterior - 1), 2) FROM (SELECT ticker, dia, cierre, LAG(cierre) OVER (ORDER BY ticker, dia) AS anterior FROM precios) t WHERE anterior IS NOT NULL ORDER BY ticker, dia",
    'sql_mm': "SELECT dia, cierre, ROUND(AVG(cierre) OVER (ORDER BY dia ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) FROM precios WHERE ticker = 'AAA' ORDER BY dia",
    'sql_dd': "SELECT ticker, ROUND(100 * (1 - MIN(cierre) / MAX(cierre)), 2) FROM precios GROUP BY ticker ORDER BY ticker",
    'sql_ret': "SELECT j.alta, COUNT(DISTINCT j.id), COUNT(DISTINCT s.jugador_id), ROUND(100.0 * COUNT(DISTINCT s.jugador_id) / COUNT(DISTINCT j.id), 1) FROM jugadores j LEFT JOIN sesiones s ON s.jugador_id = j.id WHERE s.dia = date(j.alta, '+1 day') GROUP BY j.alta ORDER BY j.alta",
    'sql_racha': "SELECT j.nombre, COUNT(DISTINCT s.dia) AS r FROM sesiones s JOIN jugadores j ON j.id = s.jugador_id GROUP BY j.id ORDER BY r DESC, j.nombre",
})


# =============================================================================
# Verificador
# =============================================================================
NODE_DUMP = r'''
const fs=require('fs'),path=require('path'),root=process.argv[1];
const rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const viejos=new Function(rd('data.js')+'\n'+rd('data2.js')+'\nreturn GYM.map(g=>g[0])')();
const D=new Function([rd('data.js'),rd('data2.js'),rd('gym2.js'),'return{GYM,SQLGYM,PROJECTS,MOCKS}'].join('\n'))();
D.viejos=viejos;D.fuente=rd('gym2.js');
let katex=null;for(const p of ['katex',process.env.KATEX_DIR||'/nonexistent'])try{katex=require(p);break}catch(e){}
D.katex=[];D.hayKatex=!!katex;
if(katex){const ver=(donde,s)=>{if(typeof s!=='string')return;for(const m of s.matchAll(/\\\((.*?)\\\)|\\\[([\s\S]*?)\\\]/g)){const t=(m[1]??m[2]).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');try{katex.renderToString(t,{throwOnError:true,strict:false})}catch(e){D.katex.push(donde+': '+e.message.slice(0,120))}}};
 const rec=(donde,x)=>{if(typeof x==='string')ver(donde,x);else if(Array.isArray(x))x.forEach((y,i)=>rec(donde+'.'+i,y));else if(x&&typeof x==='object')for(const k in x)rec(donde+'.'+k,x[k])};
 D.GYM.forEach(g=>{rec(g[0],g[3]);rec(g[0],g[6])});D.SQLGYM.forEach(q=>{rec(q.id,q.p);rec(q.id,q.h)});D.PROJECTS.forEach(p=>rec(p.id,p));D.MOCKS.forEach(m=>rec(m.id,m))}
process.stdout.write(JSON.stringify(D));
'''


def cargar():
    env = dict(os.environ)
    for cand in (os.environ.get('KATEX_DIR'), '/tmp/claude-0/s/989661919477/scratchpad/node_modules/katex'):
        if cand and Path(cand).exists():
            env['KATEX_DIR'] = cand
            break
    out = subprocess.run(['node', '-e', NODE_DUMP, str(RAIZ / 'src')], capture_output=True, text=True, env=env)
    if out.returncode:
        sys.exit('gym2.js no carga:\n' + out.stderr[-1500:])
    return json.loads(out.stdout)


class Tarde(Exception):
    pass


def _alarma(*_):
    raise Tarde()


def correr(codigo, pruebas, limite=20):
    """Ejecuta como la app: el código y luego cada línea de prueba por separado, en el mismo
    espacio de nombres. Devuelve (líneas que pasan, total, segundos, primer error)."""
    ns = {'__name__': '__gym__'}
    lineas = pruebas.split('\n')
    bien, primero = 0, None
    signal.signal(signal.SIGALRM, _alarma)
    signal.alarm(limite)
    t0 = time.perf_counter()
    try:
        exec(compile(codigo, '<solucion>', 'exec'), ns)
        for l in lineas:
            try:
                exec(compile(l, '<prueba>', 'exec'), ns)
                bien += 1
            except Tarde:
                raise
            except BaseException as e:      # incluye RecursionError y AssertionError
                primero = primero or f'{l[:90]}  ->  {type(e).__name__}: {str(e)[:80]}'
    except Tarde:
        primero = f'no terminó en {limite} s'
    except BaseException as e:
        primero = f'{type(e).__name__}: {str(e)[:120]}'
    finally:
        signal.alarm(0)
    return bien, len(lineas), time.perf_counter() - t0, primero


PERMITIDAS = {'p', 'b', 'i', 'h3', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'pre', 'br', 'svg'}


def html(donde, s, errores, vacio_ok=False):
    if not isinstance(s, str) or (not s.strip() and not vacio_ok):
        errores.append(f'{donde}: texto vacío')
        return
    for m in re.finditer(r'<(/?)([a-zA-Z0-9]*)', s):
        if m.group(2).lower() not in PERMITIDAS:
            errores.append(f'{donde}: "<" suelto o etiqueta no permitida cerca de: {s[max(0, m.start() - 25):m.start() + 25]!r}')
    for t in PERMITIDAS - {'br'}:
        if len(re.findall(rf'<{t}[ >]', s)) != len(re.findall(rf'</{t}>', s)):
            errores.append(f'{donde}: <{t}> desbalanceada')
    if s.count('\\(') != s.count('\\)') or s.count('\\[') != s.count('\\]'):
        errores.append(f'{donde}: fórmula sin cerrar')
    sin = re.sub(r'<pre>[\s\S]*?</pre>|<code>[\s\S]*?</code>', '', s)
    sin_f = re.sub(r'\\\(.*?\\\)|\\\[[\s\S]*?\\\]', '', sin)
    if re.search(r'\\(frac|sqrt|sum|int|cdot|times|le|ge|sigma|mu)\b', sin_f):
        errores.append(f'{donde}: LaTeX fuera de \\( \\)')
    if '$' in re.sub(r'\$\s?\d', '', sin_f) and 'US$' not in sin_f:
        errores.append(f'{donde}: signo $ que no es dinero')
    if re.search('[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]', s):
        errores.append(f'{donde}: emoji o pictograma')
    for malo in ('undefined', 'NaN', 'TODO', 'XXX'):
        if malo in sin_f:
            errores.append(f'{donde}: aparece {malo}')


def filas_sql(esquema, consulta, al_reves=False):
    con = sqlite3.connect(':memory:')
    con.executescript(esquema)
    if al_reves:
        con.execute('PRAGMA reverse_unordered_selects=ON')
    cur = con.execute(consulta)
    filas = [tuple(round(float(v), 6) if isinstance(v, (int, float)) else v for v in f) for f in cur.fetchall()]
    con.close()
    return filas


def iguales(a, b, orden):
    """La misma regla que debe usar la app."""
    if orden:
        return a == b
    return sorted(a, key=repr) == sorted(b, key=repr)


TEMAS = {'arreglos', 'pilas', 'listas', 'arboles', 'grafos', 'heaps', 'busqueda', 'dp', 'voraz', 'backtracking', 'bits', 'quant', 'datos'}
KINDS = {'quant', 'prob', 'mm', 'code', 'sql', 'stats', 'econ', 'case', 'beh'}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    ops = {a for a in sys.argv[1:] if a.startswith('--')}
    if '--ver' in ops:
        for a in args:
            print(f'# {a}\n{SOL.get(a) or SQLSOL(a)}')
        return
    D = cargar()
    err, avisos = [], []
    quiero = lambda i: not args or i in args

    if '</' + 'script' in D['fuente'].lower():
        err.append('gym2.js contiene el cierre de script')
    if re.search('[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F]', D['fuente']):
        err.append('gym2.js contiene emoji')

    # ---------------- Python ----------------
    ids = [g[0] for g in D['GYM']]
    if len(set(ids)) != len(ids):
        err.append('ids de GYM repetidos: ' + str(sorted({i for i in ids if ids.count(i) > 1})))
    nuevos = [g for g in D['GYM'] if g[0] not in D['viejos']]
    titulos = [g[2] for g in D['GYM']]
    for t in {t for t in titulos if titulos.count(t) > 1}:
        err.append(f'título repetido en GYM: {t}')
    total_t = 0
    for g in D['GYM']:
        if g[0] in D['viejos'] and quiero(g[0]):    # problemas originales: solo que la referencia pase
            if g[0] not in SOL:
                avisos.append(f'{g[0]}: problema original sin solución de referencia')
                continue
            b, n, seg, e = correr(SOL[g[0]], g[5])
            if b != n:
                err.append(f'{g[0]} (original): la referencia pasa {b} de {n}: {e}')
    for g in nuevos:
        gid = g[0]
        if not quiero(gid):
            continue
        if len(g) != 8 or not re.fullmatch(r'g_[a-z0-9]+', gid) or g[1] not in (0, 1, 2) or g[7] not in TEMAS:
            err.append(f'{gid}: forma incorrecta')
            continue
        html(gid + ' enunciado', g[3], err)
        html(gid + ' pista', g[6], err)
        if not g[3].startswith('<p>'):
            avisos.append(f'{gid}: el enunciado no empieza con <p>')
        try:
            compile(g[4] + 'pass\n', gid, 'exec')
        except SyntaxError as e:
            err.append(f'{gid}: el código inicial no compila ({e})')
        lineas = g[5].split('\n')
        if sum(l.startswith('assert ') or '; assert ' in l for l in lineas) < 3:
            err.append(f'{gid}: menos de 3 asserts')
        for l in lineas:
            if not l.strip() or l != l.rstrip():
                err.append(f'{gid}: línea de prueba vacía o con espacios al final')
            try:
                compile(l, gid, 'exec')
            except SyntaxError as e:
                err.append(f'{gid}: la prueba no compila sola: {l[:60]}')
        if gid not in SOL:
            err.append(f'{gid}: falta solución de referencia')
            continue
        b, n, seg, e = correr(SOL[gid], g[5])
        total_t += seg
        if b != n:
            err.append(f'{gid}: la referencia pasa {b} de {n}: {e}')
        if seg > 0.6:
            avisos.append(f'{gid}: la referencia tarda {seg:.2f} s aquí')
        b, n, _, _ = correr(g[4] + 'pass\n', g[5])
        if b == n:
            err.append(f'{gid}: el código inicial sin tocar pasa todas las pruebas')
        if gid in MAL:
            b, n, _, _ = correr(MAL[gid], g[5])
            if b == n:
                err.append(f'{gid}: la solución equivocada pasa todas las pruebas')
        else:
            avisos.append(f'{gid}: sin solución equivocada de control')
        if '--lento' in ops and gid in LENTO:
            b, n, seg, e = correr(LENTO[gid], g[5], limite=6)
            if b == n:
                err.append(f'{gid}: la solución ingenua termina en {seg:.1f} s')
    sobran = set(SOL) - set(ids)
    if sobran and not args:
        err.append('soluciones sin problema: ' + ', '.join(sorted(sobran)))
    print(f'Python: {len(nuevos)} problemas nuevos ({len(D["GYM"])} en total), niveles '
          f'{[sum(g[1] == k for g in nuevos) for k in (0, 1, 2)]}, referencia completa en {total_t:.1f} s')

    # ---------------- SQL ----------------
    sids = [q['id'] for q in D['SQLGYM']]
    if len(set(sids)) != len(sids):
        err.append('ids de SQLGYM repetidos')
    for q in D['SQLGYM']:
        qid = q['id']
        if not quiero(qid):
            continue
        if set(q) != {'id', 'lvl', 't', 'p', 'schema', 'sol', 'order', 'h'} or not re.fullmatch(r'sql_[a-z0-9]+', qid) \
                or q['lvl'] not in (0, 1, 2) or not isinstance(q['order'], bool):
            err.append(f'{qid}: forma incorrecta')
            continue
        html(qid + ' enunciado', q['p'], err)
        html(qid + ' pista', q['h'], err)
        try:
            a = filas_sql(q['schema'], q['sol'])
            b = filas_sql(q['schema'], q['sol'], al_reves=True)
        except sqlite3.Error as e:
            err.append(f'{qid}: {e}')
            continue
        if not a:
            err.append(f'{qid}: la referencia no devuelve filas')
        if not iguales(a, b, q['order']):
            err.append(f'{qid}: el resultado depende del orden físico de las filas (falta desempate en ORDER BY)')
        if q['order'] and 'ORDER BY' not in q['sol'].upper():
            err.append(f'{qid}: order es true pero la referencia no ordena')
        if re.search(r'\b(FILTER|NULLS|IIF|RIGHT\s+JOIN|FULL\s+(OUTER\s+)?JOIN|GROUPS|EXCLUDE|CONCAT|STRING_AGG|UNIXEPOCH|FORMAT)\b', q['sol'], re.I):
            err.append(f'{qid}: la referencia usa algo posterior a SQLite 3.25')
        if iguales(a, filas_sql(q['schema'], 'SELECT 1'), q['order']):
            err.append(f'{qid}: SELECT 1 pasa')
        if qid in MALSQL:
            for mala in MALSQL[qid] if isinstance(MALSQL[qid], list) else [MALSQL[qid]]:
                try:
                    m = filas_sql(q['schema'], mala)
                except sqlite3.Error as e:
                    err.append(f'{qid}: la consulta equivocada no corre: {e}')
                    continue
                if iguales(a, m, q['order']):
                    err.append(f'{qid}: la consulta equivocada da lo mismo que la referencia: {mala[:70]}')
        else:
            avisos.append(f'{qid}: sin consulta equivocada de control')
    print(f'SQL: {len(D["SQLGYM"])} problemas, niveles {[sum(q["lvl"] == k for q in D["SQLGYM"]) for k in (0, 1, 2)]}')

    # ---------------- Proyectos ----------------
    for p in D['PROJECTS']:
        pid = p.get('id', '?')
        if not quiero(pid):
            continue
        if set(p) != {'id', 't', 'lvl', 'hours', 'why', 'skills', 'steps', 'deliver', 'cv'} or not re.fullmatch(r'p_[a-z0-9]+', pid) \
                or p['lvl'] not in (0, 1, 2) or not isinstance(p['hours'], (int, float)):
            err.append(f'{pid}: forma incorrecta')
            continue
        html(pid + ' why', p['why'], err)
        if not (3 <= len(p['skills']) <= 8) or not (4 <= len(p['steps']) <= 9) or not (3 <= len(p['deliver']) <= 6):
            err.append(f'{pid}: cantidad rara de skills/steps/deliver: {len(p["skills"])}/{len(p["steps"])}/{len(p["deliver"])}')
        for i, s in enumerate(p['steps']):
            if len(s) != 2:
                err.append(f'{pid}: paso {i} mal formado')
            else:
                html(f'{pid} paso {i} título', s[0], err)
                html(f'{pid} paso {i}', s[1], err)
        for i, d in enumerate(p['deliver']):
            html(f'{pid} entregable {i}', d, err)
        if '____' not in p['cv']:
            err.append(f'{pid}: la línea de CV no tiene espacios en blanco para los números')
        if re.search(r'\d', re.sub(r'D1|D7|D30|95% CI', '', p['cv'])):
            avisos.append(f'{pid}: la línea de CV trae un número escrito: {p["cv"]}')
    if len({p['id'] for p in D['PROJECTS']}) != len(D['PROJECTS']):
        err.append('ids de PROJECTS repetidos')
    print(f'Proyectos: {len(D["PROJECTS"])}, {sum(p["hours"] for p in D["PROJECTS"])} horas en total')

    # ---------------- Entrevistas ----------------
    nq = 0
    for m in D['MOCKS']:
        mid = m.get('id', '?')
        if not quiero(mid):
            continue
        if set(m) != {'id', 't', 'kind', 'min', 'qs'} or not re.fullmatch(r'mock_[a-z0-9]+', mid) or m['kind'] not in KINDS \
                or not isinstance(m['min'], int):
            err.append(f'{mid}: forma incorrecta')
            continue
        if not (5 <= len(m['qs']) <= 10):
            err.append(f'{mid}: {len(m["qs"])} preguntas')
        for i, q in enumerate(m['qs']):
            nq += 1
            if len(q) != 3:
                err.append(f'{mid}.{i}: [pregunta, respuesta fuerte, seguimiento]')
                continue
            for k, parte in enumerate(q):
                html(f'{mid}.{i}.{k}', parte, err)
    if len({m['id'] for m in D['MOCKS']}) != len(D['MOCKS']):
        err.append('ids de MOCKS repetidos')
    print(f'Entrevistas: {len(D["MOCKS"])} con {nq} preguntas')

    err += ['KaTeX ' + k for k in D['katex']]
    if not D['hayKatex']:
        avisos.append('no encontré katex (KATEX_DIR): fórmulas sin revisar')

    if '--pyodide' in ops:
        pyodide(D, err, avisos)

    if avisos:
        print('AVISOS\n  ' + '\n  '.join(avisos))
    print(f'ERRORES {len(err)}\n  ' + '\n  '.join(err[:80]) if err else 'SIN ERRORES')
    sys.exit(1 if err else 0)


NODE_PYODIDE = r'''
const {loadPyodide}=require(process.argv[1]);
(async()=>{const P=await loadPyodide();const casos=JSON.parse(require('fs').readFileSync(0,'utf8'));const res=[];
 for(const [id,codigo,pruebas] of casos){const ns=P.globals.get('dict')();let bien=0,primero=null;const t0=Date.now();
  try{P.runPython(codigo,{globals:ns});for(const l of pruebas.split('\n')){try{P.runPython(l,{globals:ns});bien++}catch(e){primero=primero||l.slice(0,80)+' -> '+String(e.message).trim().split('\n').pop()}}}catch(e){primero=String(e.message).trim().split('\n').pop()}
  ns.destroy();res.push([id,bien,pruebas.split('\n').length,(Date.now()-t0)/1000,primero])}
 console.log('@@'+JSON.stringify(res))})();
'''


def pyodide(D, err, avisos):
    carpeta = os.environ.get('PYODIDE_DIR', '/tmp/claude-0/s/989661919477/scratchpad/node_modules/pyodide')
    if not Path(carpeta).exists():
        avisos.append('no encontré Pyodide (PYODIDE_DIR): no se probó en el navegador simulado')
        return
    casos = [[g[0], SOL[g[0]], g[5]] for g in D['GYM'] if g[0] in SOL]
    out = subprocess.run(['node', '-e', NODE_PYODIDE, carpeta], input=json.dumps(casos), capture_output=True, text=True)
    m = re.search(r'@@(.*)', out.stdout)
    if not m:
        err.append('Pyodide no corrió: ' + out.stderr[-400:])
        return
    res = json.loads(m.group(1))
    lentos = sorted(res, key=lambda r: -r[3])[:6]
    print('Pyodide: los más lentos ' + ', '.join(f'{r[0]} {r[3]:.2f}s' for r in lentos))
    for gid, b, n, seg, e in res:
        if b != n:
            err.append(f'{gid} en Pyodide: pasa {b} de {n}: {e}')
        if seg > 2:
            err.append(f'{gid} en Pyodide tarda {seg:.2f} s')


def SQLSOL(qid):
    return next((q['sol'] for q in cargar()['SQLGYM'] if q['id'] == qid), 'no existe')


if __name__ == '__main__':
    main()
