# Banco de preguntas y respuestas (10 min)

Respuestas cortas para decir en voz alta (30–60 s cada una). Cuando hay una diapositiva de respaldo, pulsar **G** y escribir el número.

| Diapositiva de respaldo | Nº |
|---|---|
| Factor de Landé | 28 |
| Van Vleck (Sm³⁺, Eu³⁺) | 29 |
| Desmagnetización adiabática | 30 |
| Pauli a T > 0 y Stoner | 31 |
| Cálculo de Landau | 32 |
| Unidades SI / cgs | 33 |
| Curie–Weiss (puente con el grupo 8) | 34 |

**Reparto sugerido:** Juan responde lo de 7.1 y 7.2; Joan lo de 7.3 y 7.4. Si a uno le preguntan algo del otro, lo pasa.

---

## 7.1 · Diamagnetismo y Langevin

**1. Si todo material es diamagnético, ¿por qué el aluminio es paramagnético?**
Porque las contribuciones se suman. El aluminio tiene el diamagnetismo de sus capas internas, pero sus electrones de conducción dan un paramagnetismo de Pauli mayor. "Diamagnético" en la práctica significa que no hay ningún término paramagnético que tape al diamagnético.

**2. ¿Por qué el diamagnetismo de Langevin no depende de la temperatura?**
Porque no hay nada que orientar: el momento es inducido y depende solo de ⟨r²⟩, que lo fija la estructura electrónica del átomo. La agitación térmica no cambia el tamaño del orbital (las energías de excitación electrónica son de eV, y k_BT a 300 K es 0.025 eV).

**3. ¿Por qué el resultado de Lenz depende de "encender" el campo? ¿Qué pasa si el campo siempre estuvo ahí?**
La derivación con Faraday es una forma intuitiva de contarlo. El resultado no depende de la historia: en mecánica cuántica sale como energía de equilibrio, por el término e²B²(x²+y²)/8m del hamiltoniano. Las dos vías dan la misma fórmula.

**4. Si Bohr–van Leeuwen dice que M = 0 clásicamente, ¿la deducción de Langevin está mal?**
La deducción supone órbitas con radio fijo, que no se deforman. En física clásica no hay nada que garantice eso. Lo que lo garantiza es la cuantización de los estados atómicos. Por eso la fórmula es correcta, pero su justificación es cuántica. (Diap. 10.)

**5. ¿Por qué el grafito pirolítico es tan diamagnético?**
Sus electrones π se mueven libremente en los planos, con órbitas de área grande cuando el campo es perpendicular a ellos. Esa contribución orbital, del tipo Landau con masa efectiva muy pequeña, es mucho mayor que la de un átomo aislado. Por eso es anisótropo: la contribución grande aparece con el campo perpendicular a los planos.

**6. ¿Por qué la rana no se cae hacia un lado? ¿No prohíbe el teorema de Earnshaw la levitación estable?**
Earnshaw prohíbe el equilibrio estable de cargas o imanes permanentes en campos estáticos. Un diamagneto tiene energía proporcional a +|χ|B², y busca un mínimo de B². En el espacio libre, |B| puede tener un mínimo local (B² puede tener mínimos), así que los diamagnetos sí pueden levitar de forma estable (Braunbek, 1939). Para los paramagnetos no hay ese mínimo, porque |B| no puede tener un máximo local en el vacío.

**7. ¿Le pasa algo a la rana?**
No se le conoce daño. La energía magnética por unidad de volumen es pequeña comparada con las energías químicas, y la rana siguió viva. Geim y Berry también levitaron fresas, gotas de agua y avellanas.

## 7.2 · Paramagnetismo clásico y Curie

**8. ¿Qué es exactamente la simulación de las brújulas?**
Sesenta vectores unitarios en 3D que siguen una ecuación de Langevin estocástica: un torque −∂U/∂θ que los alinea y un ruido térmico. En equilibrio la distribución es la de Boltzmann, ∝ e^{x cos θ}, así que el promedio medido debe caer sobre L(x). Es un experimento numérico, no una ilustración dibujada a mano.

**9. ¿Por qué hay sin θ en la integral de Z?**
Es el elemento de ángulo sólido, dΩ = sin θ dθ dφ. Hay muchas más direcciones cerca del ecuador que cerca del polo. Sin ese factor, la estadística estaría mal.

**10. ¿Cómo se pasa de la ley de Curie a Curie–Weiss?**
Si los momentos interactúan, cada uno siente un campo efectivo B + λμ₀M (campo medio de Weiss). Resolviendo queda χ = C/(T − θ). Si θ > 0 hay ferromagnetismo por debajo de T_C, que es el tema del grupo 8. (Diap. 34.)

**11. ¿Por qué el O₂ es paramagnético y el N₂ no?**
El O₂ tiene dos electrones desapareados en orbitales π* antienlazantes (estado triplete, S = 1). El N₂ tiene todos los electrones apareados (S = 0), así que solo le queda diamagnetismo. Es una predicción clásica de la teoría de orbitales moleculares; la de Lewis no la explica.

## 7.3 · Paramagnetismo cuántico y Brillouin

**12. ¿Por qué aparece J(J+1) y no J²?**
Porque Ĵ² tiene autovalores J(J+1)ħ². Aun en el estado m_J = J, las componentes J_x y J_y no se anulan: ⟨J_x²+J_y²⟩ = J. Ese momento transversal fluctúa y contribuye a χ en campo bajo.

**13. ¿Por qué Brillouin tiende a Langevin cuando J → ∞?**
Si J crece con g_J J μ_B = μ fijo, los niveles quedan cada vez más juntos comparados con k_BT, y la suma sobre m_J se vuelve una integral sobre cos θ = m_J/J. Esa integral es la de Langevin.

**14. ¿Qué es el "quenching" del momento orbital?**
En un cristal, el campo eléctrico de los ligandos rompe la simetría esférica. Los estados fundamentales del ion se vuelven combinaciones reales de orbitales, y para estados reales no degenerados ⟨L_z⟩ = 0. El espín no siente el campo eléctrico directamente, así que sobrevive. Por eso el grupo del hierro sigue p_S = 2√(S(S+1)).

**15. ¿Y por qué Fe²⁺ o Co²⁺ dan un poco más que solo espín?**
El congelamiento no es total: el acoplamiento espín–órbita mezcla un poco de momento orbital en el fundamental. Eso cambia el g efectivo y sube p por encima del valor de solo espín.

**16. ¿Por qué Eu³⁺ tiene momento si su J fundamental es 0?**
Su primer multiplete excitado (J = 1) está a unos 500 K. A temperatura ambiente está poblado y, además, el campo mezcla los estados (paramagnetismo de Van Vleck, independiente de T). Con Sm³⁺ pasa algo parecido. (Diap. 29.)

**17. ¿Para qué sirve todo esto en la práctica?**
Refrigeración por desmagnetización adiabática: se magnetiza una sal paramagnética en contacto con helio líquido, se aísla y se baja el campo. Como la entropía depende solo de B/T, la temperatura baja en la misma proporción que el campo. Se llega a milikelvin con espines electrónicos y a microkelvin con nucleares. (Diap. 30.) También: agentes de contraste de resonancia magnética (Gd³⁺) y la medida de momentos para identificar estados de oxidación en química.

**18. ¿Qué es el factor de Landé y de dónde sale?**
μ = −μ_B(L + 2S) no es paralelo a J porque el espín tiene g ≈ 2 y el orbital g = 1. Al precesar alrededor de J, solo sobrevive la proyección sobre J, y eso da g_J. (Diap. 28.)

## 7.4 · Pauli y Landau

**19. ¿Por qué el paramagnetismo de Pauli no depende de T?**
Porque solo participan electrones a una distancia ~μ_B B de E_F, y su número lo fija D(E_F), no la temperatura. La primera corrección es del orden de (k_BT/E_F)², unas 10⁻⁴ a 300 K. (Diap. 31.)

**20. ¿Por qué χ_L = −χ_P/3 exactamente?**
Para electrones libres, las dos dependen de las mismas cantidades. χ_P = μ₀e²k_F/(4π²m) y χ_L = −μ₀e²k_F/(12π²m). El 1/3 sale de la corrección de Euler–Maclaurin a la suma sobre niveles de Landau. (Diap. 32.)

**21. ¿Se pueden medir Pauli y Landau por separado?**
Una medida de χ total da la suma. La parte de espín se puede aislar por resonancia de espín electrónico (la intensidad de la señal ESR de conducción) o por el desplazamiento de Knight en resonancia magnética nuclear. Restando, se obtiene la orbital.

**22. ¿Por qué el bismuto es tan diamagnético?**
Sus portadores tienen masas efectivas muy pequeñas (∼10⁻² m_e o menos en algunas direcciones), y χ_L crece como (m/m*)². El análisis completo incluye efectos interbanda (Fukuyama y Kubo, 1970), pero la idea es esa: órbitas cuantizadas de portadores muy livianos.

**23. ¿Qué pasa si los electrones interactúan?**
El intercambio refuerza la susceptibilidad de Pauli: χ = χ_P / (1 − I D_σ(E_F)) (realce de Stoner). Si I·D_σ(E_F) > 1, el estado no magnético es inestable y aparece ferromagnetismo itinerante, como en Fe, Co y Ni. (Diap. 31.)

**24. ¿Qué es el efecto de de Haas–van Alphen?**
A baja temperatura y campo alto, los niveles de Landau cruzan E_F uno por uno al subir B. La magnetización oscila con período constante en 1/B, y ese período es proporcional al área extrema de la superficie de Fermi. Es una de las técnicas principales para medir superficies de Fermi.

## Preguntas de "cuentas"

**25. Estime ω_L a 1 T.** ω_L = eB/2m = 8.8 × 10¹⁰ rad/s, es decir, 14 GHz.

**26. ¿Cuánto vale μ_B B a 1 T comparado con k_BT a 300 K?** μ_B·1 T = 5.8 × 10⁻⁵ eV; k_BT = 0.0259 eV. Cociente ≈ 2 × 10⁻³.

**27. ¿Qué campo hace falta para saturar al 90 % un paramagneto a 300 K?** Para Gd³⁺, x = 4.7 requiere B/T = 1 T/K, o sea unos 300 T. Es inalcanzable en estado estacionario; por eso se usa helio líquido.

**28. Convierta −1.9 × 10⁻⁶ cm³/mol (cgs) a SI.** Multiplicar por 4π × 10⁻⁶: −2.39 × 10⁻¹¹ m³/mol. (Diap. 33.)
