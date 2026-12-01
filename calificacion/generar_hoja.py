"""Genera hoja_evaluacion_pares.html (se imprime a PDF con el navegador).

Uso: python3 calificacion/generar_hoja.py
"""
import html, pathlib

AQUI = pathlib.Path(__file__).resolve().parent

TEMAS = {
    1: ("Teoría del Funcional de la Densidad (DFT)", [
        "Teoremas fundamentales de Hohenberg–Kohn",
        "Esquema autoconsistente de Kohn–Sham",
        "Aproximaciones del funcional de intercambio y correlación (LDA, GGA)",
        "Programas y software para cálculo DFT"]),
    2: ("Semiconductores", [
        "Fundamentos cuánticos y estructura de bandas",
        "Semiconductores intrínsecos y concentración de portadores",
        "Semiconductores extrínsecos y procesos de dopaje",
        "Modelos de transporte y ecuaciones fundamentales"]),
    3: ("Procesos Ópticos y Excitones", [
        "Función dieléctrica y relaciones de Kramers–Kronig",
        "Reflectancia y absorción óptica directa e indirecta",
        "Excitones (Wannier–Mott y Frenkel)",
        "Dispersión Raman en cristales"]),
    4: ("Parámetros de Orden y Transiciones de Fase", [
        "Concepto de parámetro de orden macroscópico",
        "Ruptura espontánea de simetría",
        "Teoría fenomenológica de Landau de las transiciones de fase",
        "Transiciones continuas (2.º orden) vs. discontinuas (1.er orden)"]),
    5: ("Superconductores", [
        "Fenomenología básica y efecto Meissner",
        "Tipo I y tipo II (estado mixto y vórtices)",
        "Ecuaciones de London y Ginzburg–Landau",
        "Teoría microscópica BCS y pares de Cooper"]),
    6: ("Dieléctricos y Ferroeléctricos", [
        "Fundamentos de los dieléctricos y constante dieléctrica",
        "Mecanismos microscópicos de polarización",
        "Materiales piezoeléctricos y piroeléctricos",
        "Materiales ferroeléctricos y ciclo de histéresis"]),
    8: ("Ferromagnéticos", [
        "Magnetización espontánea, saturación y ley de Curie–Weiss",
        "Origen cuántico: intercambio directo e itinerante",
        "Dominios magnéticos y paredes de dominio",
        "Curva de histéresis magnética"]),
    9: ("Antiferromagnéticos y Ferrimagnéticos", [
        "Subredes magnéticas y temperatura de Néel",
        "Interacción antiferromagnética y superintercambio",
        "Tipos de ordenamiento antiferromagnético",
        "Materiales ferrimagnéticos y magnetización neta"]),
    10: ("Espintrónica y Materiales Topológicos", [
        "Fundamentos de espintrónica y transporte dependiente del espín",
        "Semimetalicidad y espinmetalicidad (half-metallicity)",
        "Orden topológico e invariantes topológicos",
        "Aislantes topológicos en 2D y 3D"]),
}
HOY = {1, 2, 3}

# (nombre, peso %, puntos Pleno / Con vacíos / Mínimo)  — sobre 50; suma 50 / 44 / 38
CRITERIOS = [
    ("Claridad y comprensión del contenido", 8, ("13.3", "11.7", "10.1")),
    ("Calidad de las diapositivas", 8, ("13.3", "11.7", "10.1")),
    ("Discurso y manejo del tiempo", 6, ("10.0", "8.8", "7.6")),
    ("Ejemplos y ejercicios", 2, ("3.4", "3.0", "2.6")),
    ("Manejo de preguntas", 6, ("10.0", "8.8", "7.6")),
]
assert [round(sum(float(c[2][k]) for c in CRITERIOS), 1) for k in range(3)] == [50.0, 44.0, 38.0]

DESCRIPTORES = [
    ("Claridad y comprensión", "Hay un hilo conductor; se entiende qué problema resuelve cada idea.",
     "Algunas partes se dicen sin explicar (p. ej. fórmulas leídas sin interpretarlas).",
     "No se entiende el contenido central de uno o más subtemas."),
    ("Diapositivas", "Legibles y ordenadas; apoyan lo que se dice.",
     "Exceso de texto o elementos ilegibles en algunas diapositivas.",
     "El desorden o la ilegibilidad impiden seguir la exposición."),
    ("Discurso y tiempo", "Habla con fluidez; termina cerca del tiempo asignado (± 2 min).",
     "Lee buena parte de las diapositivas, o se desvía del tiempo entre 2 y 5 min.",
     "Lee todo el tiempo, o se desvía más de 5 min."),
    ("Ejemplos y ejercicios", "Al menos un ejemplo o ejercicio desarrollado con números o un caso concreto.",
     "Ejemplos mencionados pero no desarrollados.",
     "Ningún ejemplo."),
    ("Manejo de preguntas", "Responde con argumentos, o reconoce lo que no sabe y propone cómo averiguarlo.",
     "Respuestas vagas o que no contestan lo que se preguntó.",
     "Evade las preguntas o no responde."),
]

JUSTIFICACION = ("Califiqué con una escala que definí antes de las presentaciones. En cada criterio, la nota "
                 "máxima indica que el grupo lo abordó con compromiso visible, no que la presentación fuera "
                 "perfecta. Descuento solo cuando falta algo concreto del criterio, y en ese caso lo anoto. Por "
                 "eso mis notas son altas: reflejan el trabajo que observé, no falta de exigencia.")

e = html.escape
CSS = """
@page { size: A4; margin: 11mm 12mm; }
* { box-sizing: border-box; }
body { font-family: 'Noto Sans', 'Segoe UI', Arial, sans-serif; font-size: 9.6pt; color: #1b1b1b; margin: 0; line-height: 1.35; }
.hoja { page-break-after: always; break-after: page; }
.hoja:last-child { page-break-after: auto; break-after: auto; }
h1 { font-size: 15pt; margin: 0 0 2px; }
h2 { font-size: 11.5pt; margin: 12px 0 4px; color: #1b5e8a; }
.sub { color: #555; font-size: 9pt; margin-bottom: 8px; }
.cab { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2.5px solid #d9a400; padding-bottom: 4px; margin-bottom: 6px; }
.cab .t { font-size: 13.5pt; font-weight: bold; }
.cab .n { font-size: 10pt; color: #666; white-space: nowrap; }
.hoy { background: #d9a400; color: #fff; border-radius: 4px; padding: 1px 6px; font-size: 8.5pt; margin-left: 6px; }
.campos { display: grid; grid-template-columns: 2.2fr 1fr 1fr 1fr; gap: 6px 14px; margin: 6px 0 8px; font-size: 9pt; }
.campo { border-bottom: 1px solid #999; padding-top: 10px; color: #555; }
.cont { border: 1px solid #ccc; border-radius: 5px; padding: 5px 9px; background: #fafafa; font-size: 8.8pt; }
.cont .lab { color: #666; font-size: 8.3pt; }
.cont ul { list-style: none; margin: 3px 0 0; padding: 0; columns: 2; column-gap: 18px; }
.cont li { margin: 1px 0; break-inside: avoid; }
.box { display: inline-block; width: 10px; height: 10px; border: 1.3px solid #333; border-radius: 2px; vertical-align: -1px; margin-right: 5px; }
table { border-collapse: collapse; width: 100%; }
table.rub { margin-top: 8px; }
table.rub th, table.rub td { border: 1px solid #999; padding: 5px 6px; vertical-align: middle; }
table.rub th { background: #eef2f6; font-size: 8.6pt; font-weight: 600; }
table.rub td.crit { width: 26%; font-weight: 600; }
table.rub td.crit .w { font-weight: normal; color: #666; font-size: 8.3pt; }
table.rub td.niv { width: 10.5%; text-align: center; white-space: nowrap; font-size: 9pt; }
table.rub td.ev { height: 74px; }
table.rub tr.tot td { height: 30px; font-weight: 600; }
.com { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 9px; }
.c { border: 1px solid #999; border-radius: 5px; padding: 5px 8px; height: 150px; }
.c.ancho { grid-column: 1 / 3; height: 108px; }
.c .lab { font-weight: 600; font-size: 9pt; }
.c .lab span { font-weight: normal; color: #666; font-size: 8.3pt; }
.pie { margin-top: 7px; font-size: 8.2pt; color: #666; }
table.desc th, table.desc td { border: 1px solid #aaa; padding: 5px 7px; vertical-align: top; font-size: 8.9pt; }
table.desc th { background: #eef2f6; text-align: left; }
table.desc td:first-child { font-weight: 600; width: 17%; }
table.pts th, table.pts td { border: 1px solid #aaa; padding: 3px 8px; text-align: center; font-size: 9pt; }
table.pts th { background: #eef2f6; }
table.pts td:first-child, table.pts th:first-child { text-align: left; }
.just { border-left: 4px solid #d9a400; background: #fff8e1; padding: 7px 11px; margin: 4px 0; }
ol, ul.g { margin: 3px 0; padding-left: 18px; }
ol li, ul.g li { margin: 2px 0; }
"""


def guia():
    filas = "".join(f"<tr><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>" for a, b, c, d in DESCRIPTORES)
    pts = "".join(f"<tr><td>{e(n)}</td><td>{w} %</td><td>{p[0]}</td><td>{p[1]}</td><td>{p[2]}</td></tr>" for n, w, p in CRITERIOS)
    return f"""
<section class="hoja">
  <h1>Evaluación entre pares · cómo uso esta hoja</h1>
  <div class="sub">Estado Sólido · Universidad Distrital · Juan Sánchez (grupo 7) · Criterios del Aporte 1 (30 %), según “Tema 3.3 Presentaciones”.</div>

  <h2>Principio</h2>
  <p><b>Pleno = compromiso visible, no perfección.</b> Parto de la nota máxima en cada criterio y solo bajo de nivel
  cuando falta algo <b>concreto</b> que pueda anotar en la columna “Evidencia”. Nunca bajo de “Mínimo” (38/50).</p>

  <h2>Qué significa cada nivel</h2>
  <table class="desc">
    <tr><th>Criterio</th><th>Pleno</th><th>Con vacíos</th><th>Mínimo (anotar la evidencia)</th></tr>
    {filas}
  </table>

  <h2>Puntos sobre 50 (ponderados con los pesos del PDF)</h2>
  <table class="pts">
    <tr><th>Criterio</th><th>Peso</th><th>Pleno</th><th>Con vacíos</th><th>Mínimo</th></tr>
    {pts}
    <tr><td><b>Total si todo queda en el mismo nivel</b></td><td>30 %</td><td><b>50</b></td><td><b>44</b></td><td><b>38</b></td></tr>
  </table>
  <p class="pie">Puntos = 50 × peso/30 × factor del nivel (1, 0.88, 0.76), redondeados a una cifra decimal.
  Si el profesor pide la nota en escala de 0 a 5, dividir entre 10.</p>

  <h2>Durante cada exposición</h2>
  <ol>
    <li>Anotar la hora de inicio y fin (para el criterio de tiempo).</li>
    <li>Marcar los subtemas que se cubren. Es solo referencia: el contenido mínimo lo califica el docente.</li>
    <li>Escribir evidencia mientras ocurre (un ejemplo bueno, una fórmula sin explicar, una pregunta bien resuelta).</li>
    <li>Anotar una pregunta para la discusión: la participación cuenta en el Aporte 3.</li>
    <li>Al final, marcar el nivel de cada criterio, sumar y escribir <b>lo mejor</b> y <b>una sugerencia</b>.</li>
  </ol>
  <p class="pie">Si el profesor entrega su propio formato, esta hoja sirve como borrador: paso las notas y los comentarios a su formato.</p>

  <h2>Justificación para entregar con las notas</h2>
  <div class="just">{e(JUSTIFICACION)}</div>
</section>"""


def hoja(n, titulo, subtemas):
    sub = "".join(f'<li><span class="box"></span>{n}.{i} {e(s)}</li>' for i, s in enumerate(subtemas, 1))
    filas = ""
    for nombre, w, p in CRITERIOS:
        niv = "".join(f'<td class="niv"><span class="box"></span>{x}</td>' for x in p)
        filas += f'<tr><td class="crit">{e(nombre)}<br><span class="w">peso {w} %</span></td>{niv}<td class="ev"></td></tr>'
    hoy = '<span class="hoy">HOY</span>' if n in HOY else ""
    return f"""
<section class="hoja">
  <div class="cab"><div class="t">Tema {n} · {e(titulo)}{hoy}</div><div class="n">Evaluación entre pares · Estado Sólido</div></div>
  <div class="campos">
    <div class="campo">Expositores:</div><div class="campo">Fecha:</div><div class="campo">Inicio:</div><div class="campo">Fin:</div>
  </div>
  <div class="cont"><span class="lab">Contenido mínimo (referencia; lo califica el docente). Marcar lo que se cubre:</span><ul>{sub}</ul></div>
  <table class="rub">
    <tr><th>Criterio</th><th>Pleno</th><th>Con vacíos</th><th>Mínimo</th><th>Evidencia: qué vi / qué faltó</th></tr>
    {filas}
    <tr class="tot"><td class="crit">Total</td><td colspan="3" style="text-align:center">________ / 50</td><td></td></tr>
  </table>
  <div class="com">
    <div class="c"><div class="lab">Lo mejor de la presentación <span>(concreto)</span></div></div>
    <div class="c"><div class="lab">Una sugerencia <span>(algo que se pueda hacer distinto)</span></div></div>
    <div class="c ancho"><div class="lab">Pregunta para la discusión <span>(participación, Aporte 3)</span></div></div>
  </div>
  <div class="pie">Pleno = compromiso visible, no perfección · “Mínimo” solo con evidencia anotada · piso 38/50.</div>
</section>"""


cuerpo = guia() + "".join(hoja(n, *TEMAS[n]) for n in sorted(TEMAS))
(AQUI / "hoja_evaluacion_pares.html").write_text(
    f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Evaluación entre pares</title>'
    f"<style>{CSS}</style></head><body>{cuerpo}</body></html>", encoding="utf-8")
print("ok")
