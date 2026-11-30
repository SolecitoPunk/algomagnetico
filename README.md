# Diamagnetismo y paramagnetismo · Grupo 7

Exposición del tema 7 de Estado Sólido (Universidad Distrital, 3 de diciembre de 2026).
Juan Sánchez y Joan Tovar. 25 min de exposición + 10 min de preguntas.

Contenido obligatorio (según `Tema 3.3 Presentaciones.pdf`):
7.1 Diamagnetismo y teoría de Langevin · 7.2 Paramagnetismo clásico y ley de Curie ·
7.3 Teoría cuántica (función de Brillouin) · 7.4 Paramagnetismo de Pauli y diamagnetismo de Landau.

## Archivos

| Ruta | Qué es |
|---|---|
| `presentacion/index.html` | La presentación (27 diapositivas + 7 de respaldo para preguntas) |
| `presentacion/js/motor.js` | Navegación por pasos y primitivas de animación al estilo Manim |
| `presentacion/js/escenas.js` | Las animaciones de cada diapositiva (canvas) |
| `presentacion/css/estilo.css` | Estilo visual |
| `presentacion/descargar_katex.sh` | Descarga KaTeX para usar la presentación sin internet |
| `guion/GUION.md` | Guion con tiempos, reparto y en qué momento pulsar |
| `guion/PREGUNTAS.md` | 28 preguntas probables con respuestas preparadas |

## Cómo presentar

1. Abrir `presentacion/index.html` con doble clic (Chrome, Edge o Firefox). No requiere servidor.
2. **F**: pantalla completa · **→ / espacio / clic**: siguiente paso · **←**: atrás · **R**: repetir animación · **G**: ir a diapositiva N.
3. La URL guarda la diapositiva actual (`index.html#12`).

### Sin internet en el salón

Las ecuaciones se dibujan con KaTeX, que se carga desde la CDN. Para no depender de la red, ejecutar una vez con internet:

```bash
cd presentacion
bash descargar_katex.sh
```

Eso crea `presentacion/vendor/katex/`, y la presentación lo usa automáticamente. En Windows sin bash: descargar
`https://registry.npmjs.org/katex/-/katex-0.16.11.tgz`, descomprimirlo y copiar la carpeta `package/dist` como `presentacion/vendor/katex`.

**Recomendación:** ensayar al menos una vez en el computador del salón, en pantalla completa.
