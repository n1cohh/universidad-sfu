# Universidad SFU

App de estudio en una sola página: 14 cursos y 108 módulos, desde precálculo hasta entrevistas quant y tech. No es un sitio oficial de Simon Fraser University.

- Lecciones, ejemplos resueltos, 40 laboratorios interactivos, videos incrustados y lecturas
- 1702 preguntas escritas, exámenes con reloj y problemas de desarrollo
- Plan día por día, tarjetas con repaso espaciado y cuaderno de errores
- 71 problemas de Python y 30 de SQL que se corrigen en el navegador (Pyodide)
- 12 proyectos de portafolio y 10 entrevistas de práctica

El progreso se guarda solo en tu navegador.

## Usarla en tu computadora

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Con doble clic en el archivo, YouTube no deja incrustar los videos.

## Cambiar el contenido

Los cursos están en `src/data.js` y `src/data2.js`; las lecciones a fondo, en `src/plus/`. Después de editar:

```bash
python3 build.py
```

Para revisar que el contenido no tenga errores de formato:

```bash
node tools/check.js
```
