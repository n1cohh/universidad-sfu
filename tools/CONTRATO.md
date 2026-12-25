# Contrato de contenido

La app es una página para una persona que entra a SFU (Economics, con la mira en quant, datos y tech). Sabe algo de Python y matemática de IB SL.
Lecciones y explicaciones en **español** simple, de tú, directo. Preguntas y problemas de examen en **inglés**, como en SFU. Términos técnicos en inglés entre paréntesis la primera vez.

## Archivo por curso: `src/plus/<id>.js`

Para cada módulo ya existente (`m0`, `m1`, ... según el orden en `src/data.js` y `src/data2.js`):

```js
PLUS.m0={
d:R`<p>...</p>`,          // lección a fondo, 450 a 900 palabras, en HTML con <h3> por sección
ex:[[R`título`,R`problema (inglés)`,R`solución paso a paso (español)`], ...],   // 3 a 5: fácil, tipo examen, difícil
mist:[[R`error común`,R`por qué está mal y qué hacer`], ...],                   // 3 a 5
fr:[[R`problema de desarrollo (inglés)`,10,R`solución completa con reparto de puntos (español)`], ...], // 3 a 5
cards:[[R`frente`,R`reverso`], ...],                                            // 6 a 10 tarjetas de memoria
q:[[R`enunciado (inglés)`,[R`CORRECTA`,R`mala`,R`mala`,R`mala`],R`explicación (español)`], ...] // 8 a 12 nuevas
};
```

`R` es `String.raw` y `code(s)` devuelve un `<pre>` con el código escapado; ambos ya existen. No declares variables globales nuevas.

## Reglas

- La primera opción es siempre la correcta; la app las mezcla. Exactamente una puede ser defendible. Las malas salen de errores reales de estudiantes, no de relleno. La correcta no debe notarse por ser la más larga.
- Nada de "all of the above". En Big O escribe `\Theta` o "tightest bound".
- No repitas las 4 preguntas ni el ejemplo que el módulo ya tiene: léelos antes. Sube la dificultad: 3 directas, 3 tipo midterm, 2 o más difíciles.
- Calcula toda respuesta numérica, derivada, integral o salida de código con Python (sympy) o corriendo el código. No confíes en tu cabeza.
- Fórmulas con `\( \)` y `\[ \]`, nunca con `$`. El `$` es dinero. Dentro de fórmulas usa `\lt` y `\gt`, nunca `<` pegado a letra. Fuera, `&lt;`.
- HTML permitido: p, b, i, h3, ul, ol, li, table, thead, tbody, tr, th, td, code, pre, br, svg en línea. Nada de img, iframe, script, style ni emoji.
- SVG: `viewBox`, sin ancho fijo, trazos con `currentColor`, `#6db5ff`, `#a2e8a6`, `#d09bff`, `#ffc07a`; fondo negro; texto de 13 o más en unidades del viewBox (ancho 360 o menos); `role="img"` y `aria-label`. Ponlos donde un dibujo explica mejor que el texto.
- La lección enseña de verdad: intuición, por qué funciona, método paso a paso, cómo se reconoce en un examen, conexión con dinero, datos o código cuando sea natural. Sin relleno, sin frases motivacionales, sin "no es X, es Y".
- No inventes datos, estudios, políticas de SFU, fechas ni links.
- Valida con `node tools/check.js <id>` hasta que diga SIN ERRORES.
