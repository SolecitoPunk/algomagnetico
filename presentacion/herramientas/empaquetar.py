"""Une index.html + css + js + traductor LaTeX→MathML en un solo archivo autocontenido.

Uso (desde cualquier carpeta):   python3 presentacion/herramientas/empaquetar.py
Genera: presentacion/diamagnetismo_paramagnetismo.html  (el archivo que se puede enviar solo)
Ejecutarlo de nuevo cada vez que se modifique index.html, css/ o js/.
"""
import re, pathlib

B = pathlib.Path(__file__).resolve().parent   # presentacion/herramientas
P = B.parent                                   # presentacion
html = (P / "index.html").read_text(encoding="utf-8")
css = (P / "css/estilo.css").read_text(encoding="utf-8")
motor = (P / "js/motor.js").read_text(encoding="utf-8")
escenas = (P / "js/escenas.js").read_text(encoding="utf-8")
tex = (B / "tex2mml.js").read_text(encoding="utf-8")

# Fuentes: sin KaTeX, usar fuentes tipo Computer Modern del sistema (como el ejemplo)
SERIF = '"CMU Serif", "Latin Modern Roman", "Computer Modern Serif", Cambria, Georgia, serif'
css = css.replace('"KaTeX_Main", "CMU Serif", "Latin Modern Roman", Georgia, "Cambria Math", "Segoe UI Symbol", serif', SERIF)
css = css.replace(".katex { font-size: 1em; }\n.katex-display { margin: 0.4em 0; }\n", "")
css += """
/* Ecuaciones en MathML nativo */
math { font-family: "Latin Modern Math", "STIX Two Math", "Cambria Math", "Noto Serif", math, serif; font-size: 1.05em; }
math[display="block"] { margin: 0.4em 0; }
mrow.term-para, mrow.term-dia { transition: color 0.5s, background 0.5s; border-radius: 6px; padding: 0 4px; }
.hl-para mrow.term-para { color: var(--yellow); background: rgba(247, 217, 111, 0.14); }
.hl-dia mrow.term-dia { color: var(--blue); background: rgba(88, 196, 221, 0.14); }
math mi.it { font-style: italic; }
math .mb { font-weight: bold; }
.tex-err { color: var(--red); }
"""
motor = motor.replace('''  const FONT = `"KaTeX_Main", "CMU Serif", "Latin Modern Roman", Georgia, ${FALLBACK}`;
  const FONT_I = `"KaTeX_Math", "KaTeX_Main", "CMU Serif", Georgia, ${FALLBACK}`;''',
'''  const FONT = `"CMU Serif", "Latin Modern Roman", Cambria, Georgia, ${FALLBACK}`;
  const FONT_I = `"CMU Serif", "Latin Modern Roman", Cambria, Georgia, ${FALLBACK}`;''')
assert '"KaTeX_' not in motor and '"KaTeX_' not in css, "quedó una fuente KaTeX"

# Quitar el cargador de KaTeX y las referencias externas
html, n = re.subn(r'<script>\s*// KaTeX:.*?</script>\s*', "", html, flags=re.S)
assert n == 1, "no se encontró el cargador de KaTeX"
html = html.replace('<link rel="stylesheet" href="css/estilo.css">', f"<style>\n{css}</style>")
html = html.replace('<script src="js/motor.js"></script>\n<script src="js/escenas.js"></script>',
                    f"<script>\n{tex}</script>\n<script>\n{motor}</script>\n<script>\n{escenas}</script>")
cab = """<!--
  Diamagnetismo y paramagnetismo · Grupo 7 · Estado Sólido · Universidad Distrital
  Juan Sánchez y Joan Tovar · 3 de diciembre de 2026

  ARCHIVO AUTOCONTENIDO: no necesita internet ni otros archivos. Ábranlo con Chrome, Edge o Firefox.
  Las ecuaciones se escriben en LaTeX dentro del texto y se convierten a MathML al abrir la página.

  Teclas:  → / espacio / clic  avanzar     ←  retroceder     Inicio / Fin
           F  pantalla completa     R  repetir animación del paso     G  ir a la diapositiva N
  URL:     archivo.html#12  abre la diapositiva 12
-->
"""
html = html.replace("<head>\n", "<head>\n" + cab, 1)

for bad in ['src="js/', 'href="css/', "katex", "cdn.jsdelivr"]:
    assert bad not in html.replace("tex2mml", ""), f"referencia externa pendiente: {bad}"
out = P / "diamagnetismo_paramagnetismo.html"
out.write_text(html, encoding="utf-8")
print(out, len(html.encode()), "bytes")
