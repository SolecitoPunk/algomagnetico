# Diamagnetismo y paramagnetismo · Grupo 7

Exposición del tema 7 de Estado Sólido (Universidad Distrital, 3 de diciembre de 2026).
Juan Sánchez y Joan Tovar. 25 min de exposición + 10 min de preguntas.

Contenido obligatorio (según `Tema 3.3 Presentaciones.pdf`):
7.1 Diamagnetismo y teoría de Langevin · 7.2 Paramagnetismo clásico y ley de Curie ·
7.3 Teoría cuántica (función de Brillouin) · 7.4 Paramagnetismo de Pauli y diamagnetismo de Landau.

## El archivo para enviar y presentar

**`presentacion/diamagnetismo_paramagnetismo.html`** es un archivo único y autocontenido:
lleva dentro los estilos, las animaciones y las ecuaciones. No necesita internet ni ningún otro archivo.
Se puede mandar por correo o WhatsApp, o copiar a una USB, y abrir con doble clic en Chrome, Edge o Firefox.

Las ecuaciones se convierten a MathML, que el navegador dibuja por sí mismo (Chrome y Edge 109 o posterior,
Firefox, Safari). En equipos con Windows, las fuentes matemáticas de Office (Cambria Math) mejoran el aspecto.

## Archivos

| Ruta | Qué es |
|---|---|
| `presentacion/diamagnetismo_paramagnetismo.html` | **Presentación autocontenida** (27 diapositivas + 7 de respaldo) |
| `presentacion/index.html` | Versión fuente, en varios archivos, que usa KaTeX desde internet |
| `presentacion/js/motor.js` | Navegación por pasos y primitivas de animación al estilo Manim |
| `presentacion/js/escenas.js` | Las animaciones de cada diapositiva (canvas) |
| `presentacion/css/estilo.css` | Estilo visual |
| `presentacion/herramientas/empaquetar.py` | Genera el archivo autocontenido a partir de la versión fuente |
| `presentacion/herramientas/tex2mml.js` | Traductor LaTeX → MathML que se incrusta en el archivo autocontenido |
| `presentacion/presentacion_animada.html` | Presentación de ejemplo (otro tema) |
| `guion/GUION.pdf` · `guion/GUION.md` | Guion con tiempos, reparto y en qué momento pulsar |
| `guion/PREGUNTAS.pdf` · `guion/PREGUNTAS.md` | 28 preguntas probables con respuestas preparadas |

## Cómo presentar

1. Abrir `presentacion/diamagnetismo_paramagnetismo.html` con doble clic.
2. **F**: pantalla completa · **→ / espacio / clic**: siguiente paso · **←**: atrás · **R**: repetir animación · **G**: ir a diapositiva N.
3. La URL guarda la diapositiva actual (`…html#12`).

**Recomendación:** ensayar al menos una vez en el computador del salón, en pantalla completa.

## Exportar la presentación a PDF

Abrir `presentacion/diamagnetismo_paramagnetismo.html` en Chrome o Edge y pulsar **P** (o `Ctrl+P`). Elegir:
**Destino: Guardar como PDF** · **Márgenes: Ninguno** · marcar **Gráficos de fondo**. El tamaño de página lo toma de la
presentación (1920×1080). Sale una página por diapositiva, con todos los pasos visibles y las gráficas en su estado final.
Hacerlo en el computador propio, para que las ecuaciones usen las fuentes matemáticas del sistema.

## Si modifican la presentación

Editen `index.html`, `css/` o `js/` y después regeneren el archivo autocontenido:

```bash
python3 presentacion/herramientas/empaquetar.py
```

Las ecuaciones se escriben en LaTeX entre `\( … \)` (en línea) o `\[ … \]` (bloque). El traductor cubre los
comandos que usa esta presentación; si uno no lo reconoce, aparece en rojo en la diapositiva y como aviso en la
consola del navegador.

La versión fuente (`index.html`) carga KaTeX desde internet. Para usarla sin red: `bash presentacion/descargar_katex.sh`.
