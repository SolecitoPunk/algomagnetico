# Guion · Diamagnetismo y paramagnetismo

**Grupo 7 · Estado Sólido · Universidad Distrital · jueves 3 de diciembre de 2026**
Expositores: **Juan Sánchez** (diapositivas 1–13) y **Joan Tovar** (diapositivas 14–27).

Duración: **25 min de exposición + 10 min de preguntas = 35 min.**
El guion suma unos **24 min 10 s**, así que quedan ~50 s de margen para pausas o un clic repetido.

## Cómo usar la presentación

- Abrir `presentacion/index.html` en Chrome, Edge o Firefox. Tecla **F**: pantalla completa.
- **→ / espacio / clic**: siguiente paso. **←**: paso anterior. **R**: repetir la animación del paso actual. **G**: ir a una diapositiva por número.
- Cada diapositiva avanza por pasos. En este guion, **[→1]**, **[→2]**… indica cuándo pulsar.
- Las diapositivas posteriores a "¿Preguntas?" (marcadas con "Respaldo") **no se presentan**: sirven para responder preguntas (G + número).
- Las ecuaciones usan KaTeX desde internet. Si el salón no tiene red, ejecutar antes `bash presentacion/descargar_katex.sh` (ver `README.md`).

## Tabla de tiempos

| # | Diapositiva | Quién | Duración | Termina en |
|---|---|---|---|---|
| 1 | Portada | Juan | 0:30 | 0:30 |
| 2 | ¿Puede levitar una rana? | Juan | 1:30 | 2:00 |
| 3 | Hoja de ruta | Juan | 0:25 | 2:25 |
| 4 | Magnetización y susceptibilidad | Juan | 1:00 | 3:25 |
| 5 | El hamiltoniano completo | Juan | 1:05 | 4:30 |
| 6 | Electrón en órbita = espira | Juan | 0:40 | 5:10 |
| 7 | Ley de Lenz atómica | Juan | 1:20 | 6:30 |
| 8 | Precesión de Larmor | Juan | 0:40 | 7:10 |
| 9 | Teoría de Langevin (dia) | Juan | 1:20 | 8:30 |
| 10 | Bohr–van Leeuwen | Juan | 1:00 | 9:30 |
| 11 | Orden contra agitación térmica | Juan | 1:10 | 10:40 |
| 12 | Función de Langevin | Juan | 1:10 | 11:50 |
| 13 | Ley de Curie | Juan | 0:50 | 12:40 |
| 14 | Stern–Gerlach | Joan | 0:45 | 13:25 |
| 15 | Niveles Zeeman | Joan | 0:45 | 14:10 |
| 16 | Deducción de Brillouin | Joan | 0:55 | 15:05 |
| 17 | Familia de Brillouin | Joan | 0:45 | 15:50 |
| 18 | Curie cuántica y Hund | Joan | 0:55 | 16:45 |
| 19 | Experimento de Henry | Joan | 0:35 | 17:20 |
| 20 | Tablas: tierras raras y grupo del hierro | Joan | 0:55 | 18:15 |
| 21 | Ejemplo resuelto Gd³⁺ | Joan | 0:45 | 19:00 |
| 22 | El enigma de los metales | Joan | 0:35 | 19:35 |
| 23 | Paramagnetismo de Pauli | Joan | 1:15 | 20:50 |
| 24 | Diamagnetismo de Landau | Joan | 1:20 | 22:10 |
| 25 | Panorama | Joan | 0:50 | 23:00 |
| 26 | Volviendo a la rana (cierre) | Joan | 1:00 | 24:00 |
| 27 | ¿Preguntas? | Ambos | 0:10 | 24:10 |

**Puntos de control** (mirar el reloj): al terminar la 5 → 4:30 · al terminar la 10 → 9:30 · al terminar la 13 → 12:40 · al terminar la 21 → 19:00 · al terminar la 25 → 23:00. Si van más de 40 s tarde en un control, usar los recortes marcados con ✂.

---

## JUAN SÁNCHEZ (0:00 – 12:40)

### 1 · Portada (0:30)
> Buenos días. Somos Juan Sánchez y Joan Tovar, del grupo 7, y vamos a hablar de diamagnetismo y paramagnetismo: qué le pasa a un material, que no tiene orden magnético propio, cuando le aplicamos un campo magnético. Vamos a construir todo desde un solo hamiltoniano y a llegar hasta los electrones de un metal.

### 2 · ¿Puede levitar una rana? (1:30)
*La rana cae sola y se estabiliza al abrir la diapositiva.*
> En 1997, en Nijmegen, Andre Geim y Michael Berry metieron una rana viva dentro de un solenoide de 16 teslas, y la rana flotó. Les dieron el Ig Nobel en el 2000, y diez años después Geim ganó el Nobel de verdad por el grafeno.

**[→1]** *Aparecen las fuerzas: peso y fuerza magnética.*
> ¿Cómo es posible, si una rana no es un imán? Una rana es básicamente agua, y el agua tiene una susceptibilidad de menos nueve por diez a la menos seis. Es un número diminuto, pero es **negativo**: el agua es repelida por el campo. Con un campo suficientemente intenso y no uniforme, esa repulsión le gana al peso.

**[→2]** *Aparece el momento inducido, opuesto a B.*
> El campo induce en la rana un momento magnético que apunta **en contra** del campo. Esa es la pregunta de hoy: ¿por qué unos materiales responden en contra del campo, χ negativa, y otros a favor, χ positiva? Y la respuesta es que **toda** la materia responde al campo.

### 3 · Hoja de ruta (0:25)
**[→1] [→2] [→3] [→4]** *(un clic por punto, ritmo rápido)*
> Vamos en cuatro pasos. Primero, por qué toda la materia es diamagnética: Langevin. Segundo, qué pasa si los átomos ya traen un momento: ley de Curie. Tercero, qué cambia cuando ese momento está cuantizado: Brillouin. Y cuarto, los electrones libres de un metal: Pauli y Landau.

### 4 · Magnetización y susceptibilidad (1:00)
> Definimos la magnetización como momento magnético por unidad de volumen. En materiales lineales es proporcional al campo H, y la constante es la susceptibilidad χ.

**[→1]** *Recta amarilla.*
> Si χ es positiva el material es paramagnético: la magnetización acompaña al campo.

**[→2]** *Recta azul y tabla.*
> Si es negativa, es diamagnético. Fíjense en la tabla: los valores son de diez a la menos cinco o menos. El bismuto y el grafito pirolítico son los diamagnéticos más fuertes; el oxígeno líquido es un paramagneto notable.

**[→3]** *Línea punteada.*
> Como referencia, un superconductor es un diamagneto perfecto, χ = −1. Eso lo vio el grupo 5.

**[→4]** *Las muestras se mueven en el campo no uniforme.*
> Lo importante para la rana: la energía de un material lineal en el campo es menos χV B² sobre 2μ₀. Si χ es negativa, la energía sube donde el campo es intenso, entonces el material huye hacia campo débil. El paramagneto hace lo contrario.

### 5 · El hamiltoniano completo (1:05)
> Este es el hilo conductor. Un electrón en un campo se describe cambiando el momento p por p + eA, más el acoplamiento del espín.

**[→1]** *Aparece la expansión.*
> Si elegimos A = ½ B × r y expandimos el cuadrado, aparecen dos términos nuevos.

**[→2]** *Se ilumina en amarillo el término lineal.*
> Uno es lineal en B: μ_B por L + 2S, punto B. Es la energía de un momento permanente en el campo; favorece alinearse y da χ positiva. De aquí salen Curie, Brillouin y Pauli.

**[→3]** *Se ilumina en azul el término cuadrático.*
> El otro es cuadrático: e²B²/8m por x² + y². Es positivo siempre y existe en **todos** los átomos, tengan o no momento. Sube la energía con el campo y da χ negativa: Langevin y Landau.

**[→4]** *Receta.*
> Y la receta siempre es la misma: función de partición, energía libre, derivamos respecto a B y tenemos M y χ.

### 6 · Un electrón en órbita es una espira (0:40)
> Empecemos por la imagen más simple: un electrón girando alrededor del núcleo.

**[→1]**
> Es una carga que da vueltas, o sea una corriente. Como la carga es negativa, la corriente va al revés del movimiento.

**[→2]**
> Corriente por área da el momento magnético: m = −e/2m · L, antiparalelo al momento angular. La unidad natural es el magnetón de Bohr, 9.27 × 10⁻²⁴ J/T. En un átomo de capas llenas, como el helio, los momentos se cancelan de a pares. ¿Entonces no responde al campo? Sí responde.

### 7 · Ley de Lenz a escala atómica (1:20)
> Tomemos dos electrones que giran en sentidos opuestos: sus momentos se cancelan.

**[→1]** *B crece; aparecen las flechas verdes de campo eléctrico inducido.*
> Encendemos el campo. Mientras B crece, por Faraday aparece un campo eléctrico que circula, E = r/2 · dB/dt. Miren las velocidades angulares: uno de los electrones acelera y el otro frena.

**[→2]** *Aparecen los Δm rojos.*
> El torque eEr cambia el momento angular en ΔL = e r² B / 2, y eso da un cambio de momento magnético Δm = −e²r²B/4m.

**[→3]**
> Lo clave es el signo menos: el que acelera aumenta un momento que ya apuntaba hacia abajo, y el que frena pierde un momento que apuntaba hacia arriba. En ambos casos el cambio va **contra** el campo. Es la ley de Lenz aplicada a un átomo, y no depende de cómo giraba el electrón. Por eso todo átomo es diamagnético.

### 8 · Precesión de Larmor (0:40)
> Otra forma de verlo. El torque m × B hace que el momento angular precese alrededor del campo, como un trompo, con la frecuencia de Larmor eB/2m.

**[→1]** *La órbita empieza a precesar.*
> El teorema de Larmor dice que, visto desde un sistema que rota con ω_L, todo es igual que sin campo. Esa rotación global de Z electrones es una corriente extra y da un momento proporcional a menos ⟨ρ²⟩, la distancia al eje del campo al cuadrado.

### 9 · Teoría de Langevin del diamagnetismo (1:20)
> Para un átomo esférico, el promedio de x² + y² es dos tercios de ⟨r²⟩. Multiplicando por el número de átomos por volumen llegamos a la fórmula de Langevin: χ = −μ₀NZe²⟨r²⟩/6m.

**[→1]** *Barras de los gases nobles.*
> La misma fórmula sale en mecánica cuántica: es el término cuadrático del hamiltoniano en primer orden de perturbación. Tres propiedades: es negativa en todos los átomos, no depende de la temperatura y crece con el tamaño del átomo. Las barras lo muestran: del helio al xenón la susceptibilidad aumenta unas veinte veces, igual que la nube electrónica.

**[→2]** *Marca amarilla sobre el helio.*
> Un ejemplo con números. Para el helio, Hartree–Fock da ⟨r²⟩ = 1.19 a₀² por electrón. La fórmula da −2.37 × 10⁻¹¹ m³/mol, y lo medido es −2.39. Concuerda al uno por ciento.

### 10 · El diamagnetismo no es clásico (1:00)
> Una advertencia importante. El teorema de Bohr–van Leeuwen dice que en física estadística clásica la magnetización es **exactamente cero**. La razón es que en la función de partición podemos cambiar la variable de integración p por p + eA, y el campo desaparece.

*La animación muestra primero las órbitas internas (azules).*
**[→1]** *Ahora se resaltan las órbitas de borde (rojas).*
> Físicamente: las órbitas del interior circulan en sentido diamagnético, pero los electrones que rebotan en el borde avanzan en sentido contrario.

**[→2]**
> En equilibrio las dos corrientes se cancelan exactamente. Entonces, ¿por qué funcionó Langevin? Porque supuso órbitas estables con un radio fijo, y la estabilidad de la órbita es cuántica. El diamagnetismo es un efecto cuántico. ✂ *Si van tarde, omitir la explicación de las órbitas de borde.*

### 11 · Orden contra agitación térmica (1:10)
> Ahora el paramagnetismo. Si la capa electrónica está incompleta, el átomo tiene un momento permanente. Su energía en el campo es −μB cos θ, y le conviene alinearse. Pero la temperatura lo agita. Todo se reduce a un número: x = μB/k_BT.

*Paso 0: B = 0, flechas al azar.*
> Esto es una simulación de 60 momentos en un baño térmico. Sin campo, las orientaciones son aleatorias y el promedio de cos θ es cero.

**[→1]** *Se enciende B.*
> Encendemos el campo: las flechas se inclinan hacia arriba, pero siguen temblando. El punto rojo es el promedio medido en la simulación, y cae sobre la curva amarilla que vamos a deducir.

**[→2]** *T baja.*
> Si bajamos la temperatura, x crece y casi todas se alinean. Ojo: a temperatura ambiente, con un magnetón de Bohr y un tesla, x es dos milésimas. Estamos muy cerca del origen de esa curva.

### 12 · La función de Langevin (1:10)
> El cálculo es directo. Sumamos el factor de Boltzmann e^{x cos θ} sobre todas las orientaciones del espacio; la integral da 4π sinh x / x.

**[→1]** *Se dibuja L(x).*
> La derivada del logaritmo nos da el promedio de cos θ: coth x − 1/x. Esta es la función de Langevin, y la magnetización es Nμ L(x).

**[→2]** *Asíntota x/3.*
> Para x pequeño, L se parece a x/3: respuesta lineal.

**[→3]** *Saturación.*
> Para x grande tiende a uno: todos los momentos alineados, M = Nμ.

### 13 · Ley de Curie (0:50)
> En el régimen lineal, que es el de temperatura ambiente, χ = μ₀Nμ²/3k_BT. Es la ley de Curie: χ = C/T. Pierre Curie la midió en 1895 y Langevin la explicó diez años después.

**[→1]** *Gráfica de 1/χ.*
> Si graficamos 1/χ contra T obtenemos una recta que pasa por el origen. Su pendiente da μ: así se miden momentos atómicos.

**[→2]** *El punto recorre las dos curvas.*
> Con diez a la 28 momentos por metro cúbico, χ es del orden de diez a la menos cuatro: unas diez veces el diamagnetismo, que queda opacado. Pero quedan dos preguntas abiertas: ¿cuánto vale μ? y ¿puede apuntar en cualquier dirección? Joan les va a mostrar que no.

---

## JOAN TOVAR (12:40 – 24:10)

### 14 · Stern–Gerlach (0:45)
> En 1922 Stern y Gerlach mandaron un haz de átomos de plata por un campo no uniforme. La fuerza es proporcional a μ_z. Si el momento pudiera apuntar en cualquier dirección, como suponía Langevin, μ_z tomaría todos los valores y veríamos una franja continua, que es lo que muestra la simulación ahora.

**[→1]** *Dos manchas.*
> Lo que se observó fueron dos manchas. La proyección del momento está cuantizada: solo hay 2J + 1 valores. La plata tiene un electrón 5s, con L = 0 y espín un medio, y por eso aparecen dos.

### 15 · Niveles Zeeman (0:45)
> En un campo, cada valor de m_J tiene energía g_J μ_B m_J B. Para J = 3/2 son cuatro niveles. A campo cero están degenerados.

**[→1]** *B crece y el abanico se abre.*
> Al subir el campo se separan, y las poblaciones siguen a Boltzmann: el nivel más bajo, con el momento paralelo al campo, se llena más.

**[→2]** *T baja.*
> Si bajamos la temperatura casi todo cae al nivel más bajo y el momento promedio se acerca al máximo. El factor g de Landé depende de cómo se combinan L y S.

### 16 · Función de Brillouin (0:55)
> La cuenta es la misma que la de Langevin, pero la integral se vuelve una suma de 2J + 1 términos. Es una serie geométrica y da un cociente de senos hiperbólicos.

**[→1]**
> Derivando respecto al campo obtenemos el momento promedio: g_J μ_B J por una función B_J de x, donde x = g_J J μ_B B / k_BT.

**[→2]**
> Esa es la función de Brillouin. La magnetización es N g_J J μ_B B_J(x).

**[→3]**
> La saturación ahora vale N g_J J μ_B, y no Nμ.

### 17 · Familia de Brillouin (0:45)
> Para J = 1/2, dos niveles, la función es simplemente la tangente hiperbólica.

**[→1]** *J crece de forma continua.*
> Ahora aumentemos J. Hay más orientaciones permitidas y la curva se va abriendo. La pendiente inicial pasa de 1 a un tercio.

**[→2]** *Aparece Langevin punteada.*
> Y cuando J tiende a infinito, la curva se vuelve exactamente la de Langevin. La teoría clásica es un caso límite de la cuántica: muchos estados que se ven como un continuo.

### 18 · Curie cuántica (0:55)
> En campo bajo, B_J ≈ (J+1)x/3J y la ley de Curie reaparece con μ² reemplazado por g² μ_B² J(J+1). Se define el número efectivo de magnetones, p = g√(J(J+1)).

**[→1]**
> Fíjense que es J(J+1) y no J². Las componentes x e y del momento no conmutan con la z, así que nunca se anulan: el momento siempre fluctúa.

**[→2]**
> ¿Cómo sabemos S, L y J de un ion? Con las reglas de Hund: espín máximo, luego L máximo, y J = |L − S| o L + S según la capa esté a menos o a más de la mitad.

**[→3]**
> Por ejemplo, el gadolinio tres más tiene siete electrones f: S = 7/2, L = 0, p = 7.94. El disprosio tres más da 10.6.

### 19 · Experimento de Henry (0:35)
**[→1] [→2] [→3]** *(un clic por ion, sin pausa)*
> Henry, en 1952, midió la magnetización de sales de cromo, hierro y gadolinio a temperaturas de helio líquido y hasta 5 teslas. Las mediciones caen sobre estas curvas de Brillouin con g = 2.

**[→4]** *Curva clásica punteada.*
> Y aquí está la prueba: en campo bajo, clásico y cuántico dan la misma pendiente. Pero el gadolinio satura en 7 μ_B, no en 7.94 como diría Langevin.

### 20 · Teoría contra experimento (0:55)
> En las tierras raras, el p calculado con las reglas de Hund coincide muy bien con el medido.

**[→1]** *Tabla del grupo del hierro.*
> En el grupo del hierro, en cambio, la columna roja, calculada con J, falla. Lo que funciona es la columna verde: solo espín, como si L fuera cero.

**[→2]** *Densidades radiales.*
> La razón está en dónde vive la capa magnética. La 4f está metida dentro de las capas 5s y 5p, protegida de los vecinos. La 3d es la capa externa y siente el campo eléctrico de los ligandos: ese campo cristalino "congela" el momento orbital, y solo queda el espín.

### 21 · Ejemplo resuelto (0:45)
> Un ejemplo numérico con gadolinio, g = 2, J = 7/2.

**[→1]**
> A 300 K y 1 T, x = 0.0157. Estamos en el régimen lineal: la magnetización es el 0.7 % de la saturación. Eso es Curie.

**[→2]**
> A 2 K y 2 T, x = 4.7 y B_J vale 0.90: noventa por ciento de saturación. Por eso las medidas de saturación se hacen en helio líquido.

### 22 · El enigma de los metales (0:35)
> Ahora los metales. El sodio tiene 2.65 × 10²⁸ electrones libres por metro cúbico, cada uno con un magnetón de Bohr. Curie predice χ ≈ 7 × 10⁻⁴ a temperatura ambiente, y creciendo como 1/T.

**[→1]**
> Lo que se mide es unas ochenta veces menos y casi no cambia con la temperatura. Lo que falla es que los electrones son fermiones.

### 23 · Paramagnetismo de Pauli (1:15)
> Aquí dibujamos la densidad de estados partida en dos: a la izquierda los electrones con momento paralelo al campo, a la derecha los antiparalelos. Todos los estados están llenos hasta la energía de Fermi.

**[→1]** *Las subbandas se desplazan.*
> Encendemos el campo: una subbanda baja μ_B B y la otra sube μ_B B.

**[→2]** *La franja roja pasa de un lado al otro.*
> Ahora hay electrones de un lado por encima de los del otro, así que se pasan hasta igualar la energía de Fermi. Solo se mueve una franja delgadita: la diferencia es D(E_F) μ_B B.

**[→3]**
> Eso da χ_P = μ₀ μ_B² D(E_F), que para electrones libres es 3nμ₀μ_B²/2E_F. Comparado con Curie, la razón es del orden de T/T_F, una centésima. Para el sodio da 8 × 10⁻⁶, y como E_F es mucho mayor que k_BT, casi no depende de la temperatura. El principio de Pauli deja voltearse solo a los electrones cerca de la superficie de Fermi.

### 24 · Diamagnetismo de Landau (1:20)
> Falta el movimiento orbital de los electrones libres. Clásicamente, por Bohr–van Leeuwen, no da nada.

**[→1]** *La densidad de estados se condensa en niveles.*
> En mecánica cuántica, las órbitas en un campo se cuantizan: los estados se agrupan en niveles de Landau, separados por ħω_c, cada uno con eB/h estados por unidad de área. Al agrupar el continuo en niveles centrados en (n + ½)ħω_c, la energía total sube en una cantidad proporcional a B², y eso es diamagnetismo. Landau lo calculó en 1930: χ_L = −⅓ (m/m*)² χ_P.

**[→2]** *B sigue creciendo y los niveles cruzan E_F.*
> Para electrones libres el total es dos tercios de Pauli: el metal queda paramagnético. Pero si la masa efectiva es pequeña, como en el bismuto, el término orbital domina, y por eso el bismuto es el metal más diamagnético. Y a campos altos, cuando los niveles cruzan la energía de Fermi, la magnetización oscila: es el efecto de de Haas–van Alphen, que se usa para medir superficies de Fermi. ✂ *Si van tarde, omitir de Haas–van Alphen.*

### 25 · Panorama (0:50)
**[→1] [→2] [→3] [→4]** *(un clic por curva mientras se habla)*
> Juntemos todo. Los momentos localizados dan Curie, que crece como 1/T. Los electrones de conducción dan Pauli, positivo y casi constante. Landau da un tercio de Pauli con signo menos. Y los núcleos atómicos con capas llenas dan el diamagnetismo de Langevin, negativo y constante. Todo sale de los dos términos del hamiltoniano: el lineal da paramagnetismo y el cuadrático da diamagnetismo.

### 26 · Volviendo a la rana (1:00)
> Volvamos a la rana. Igualando la fuerza magnética por unidad de volumen con el peso, se necesita B·dB/dz ≈ 1400 T²/m. Por ejemplo, 10 teslas con un gradiente de 140 teslas por metro, que es lo que da la boca de un imán de 16 T.

**[→1]** > Toda la materia es diamagnética, por la ley de Lenz atómica.
**[→2]** > Si hay momentos permanentes, el orden compite con la temperatura y aparece la ley de Curie.
**[→3]** > La cuantización cambia la saturación y el valor del momento: Brillouin.
**[→4]** > Y en los metales, el principio de Pauli y la cuantización de órbitas dan Pauli y Landau.

### 27 · ¿Preguntas? (0:10)
> Muchas gracias. Con gusto respondemos sus preguntas.

---

## Recortes de emergencia (✂)

Si al llegar a la diapositiva 13 van más de 1 minuto tarde:
1. Diapositiva 8 (Larmor): decir solo la frase de ω_L y avanzar (ahorra ~25 s).
2. Diapositiva 10: omitir la explicación de órbitas de borde (ahorra ~20 s).
3. Diapositiva 15: no explicar Landé, se retoma en la 18 (ahorra ~10 s).
4. Diapositiva 24: omitir de Haas–van Alphen (ahorra ~15 s).

Ver `PREGUNTAS.md` para el banco de preguntas y respuestas preparadas.
