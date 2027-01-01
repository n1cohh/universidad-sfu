# Universidad SFU

App de estudio en una sola página: 14 cursos y 108 módulos, desde precálculo hasta entrevistas quant y tech. No es un sitio oficial de Simon Fraser University.

- Lecciones, ejemplos resueltos, 40 laboratorios interactivos, videos incrustados y lecturas
- 1702 preguntas escritas, exámenes con reloj y problemas de desarrollo
- Programa de 18 semanas (4 de enero a 9 de mayo de 2027): 117 problemas con solución y puntaje, hojas para el tutor, 18 proyectos, textos en inglés, finales escritos y nota calculada
- Plan día por día que sigue ese programa, tarjetas con repaso espaciado y cuaderno de errores
- 71 problemas de Python y 30 de SQL que se corrigen en el navegador (Pyodide)
- Página "Tu primer ciclo": horario publicado y calculadora de créditos del IB
- 12 proyectos de portafolio y 10 entrevistas de práctica

El progreso se guarda solo en tu navegador.

## Segundo cerebro

En `cerebro/` hay un cuaderno de notas conectadas, con estilo de vidrio: 139 notas ilustradas sobre los mejores recursos de cada tema, grafo, buscador, diario, apuntes propios y exportación a una bóveda de Obsidian. Lo que escribes se guarda solo en tu navegador; haz copias desde Ajustes.

Las notas están en `src/cerebro/notas/` y siguen `tools/CONTRATO_NOTAS.md`. Se revisan con `node tools/notas.js` y la página se prueba con `node tools/e2e_cerebro.js`.

## Usarla en tu computadora

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Con doble clic en el archivo, YouTube no deja incrustar los videos.

## Cambiar el contenido

Los cursos están en `src/data.js` y `src/data2.js`; las lecciones a fondo, en `src/plus/`; el programa de enero a mayo, en `src/programa/` (`a.js`, `b.js` y `c.js` son las semanas). Después de editar:

```bash
python3 build.py
```

Para revisar que el contenido no tenga errores de formato:

```bash
node tools/check.js
```
