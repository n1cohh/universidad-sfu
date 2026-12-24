# Universidad SFU

App de estudio en una sola página: 12 cursos y 90 módulos, desde precálculo hasta entrevistas quant y tech. No es un sitio oficial de Simon Fraser University.

- Lecciones, ejemplos resueltos, videos incrustados, lecturas y tests
- Exámenes con reloj y cuaderno de errores con repaso espaciado
- 21 problemas de código que se corrigen en el navegador (Pyodide)
- Cálculo mental, fórmulas y una ruta por término

El progreso se guarda solo en tu navegador.

## Usarla en tu computadora

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Con doble clic en el archivo, YouTube no deja incrustar los videos.

## Cambiar el contenido

Los cursos están en `src/data.js` y `src/data2.js`. Después de editar:

```bash
python3 build.py
```
