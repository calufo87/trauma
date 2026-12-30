/*
  Glosario del sitio.
  Para corregir o agregar una palabra, edita la lista TERMINOS:
    [ palabras que debe reconocer, "significado" ]
  Las variantes se separan con | . Se marca solo la primera aparición en cada sección.
*/
(function () {
  const TERMINOS = [
    ["TEPT complejo|TEPT-C", "Forma del estrés postraumático que nace de un trauma repetido y prolongado. Además de los síntomas del TEPT, altera la regulación emocional, la imagen de sí mismo y las relaciones."],
    ["TEPT|síndrome de estrés postraumático|trastorno de estrés postraumático", "Trastorno de estrés postraumático: malestar que persiste después de un hecho traumático, con alerta constante, recuerdos que invaden y evitación."],
    ["Trastorno de Trauma del Desarrollo|DTD", "Diagnóstico propuesto en 2009 por van der Kolk y colegas para niños con trauma interpersonal crónico. No fue incluido en el DSM."],
    ["trastorno límite de la personalidad|TLP", "Trastorno marcado por emociones muy intensas, relaciones inestables, miedo al abandono y una imagen cambiante de sí mismo."],
    ["comórbidos|comorbilidad", "Se dice de los diagnósticos que se presentan al mismo tiempo en una misma persona."],
    ["hiperactivación", "Estado de alerta constante: el cuerpo reacciona como si el peligro siguiera presente."],
    ["intrusión", "El trauma vuelve sin que la persona lo busque, en forma de pesadillas, imágenes o flashbacks."],
    ["constricción", "La persona se apaga para no sentir: entumecimiento, evitación y aislamiento."],
    ["flashbacks|flashback", "Revivir un hecho traumático como si estuviera pasando ahora mismo, no como un recuerdo del pasado."],
    ["disociación", "Desconexión entre lo que se vive, se siente y se recuerda. Puede sentirse como si le pasara a otra persona."],
    ["fisioneurosis", "Término de Abram Kardiner: el trauma visto como un trastorno que también es del cuerpo, no solo de la mente."],
    ["somatización", "Malestar psicológico que se expresa como síntomas físicos, por ejemplo dolores sin una causa médica que los explique."],
    ["histeria", "Diagnóstico antiguo, aplicado sobre todo a mujeres, para síntomas físicos y emocionales sin causa médica visible. Ya no se usa."],
    ["vínculo traumático", "Apego que la víctima desarrolla hacia su agresor cuando se mezclan el terror, el aislamiento y las muestras ocasionales de alivio."],
    ["control coercitivo", "Patrón de amenazas, vigilancia y aislamiento con el que una persona domina la vida de otra."],
    ["contratransferencia", "Reacciones emocionales que el paciente despierta en el terapeuta."],
    ["disforia", "Estado de ánimo persistente de malestar, tristeza o irritabilidad."],
    ["apego desorganizado", "Patrón que aparece cuando el cuidador es a la vez refugio y fuente de miedo. El niño no logra una estrategia para calmarse."],
    ["Teoría del Apego", "Teoría de John Bowlby: el ser humano nace con la necesidad de vincularse a un cuidador que le dé seguridad."],
    ["base segura", "El cuidador como punto de confianza desde el que el niño explora y al que vuelve cuando siente miedo."],
    ["amígdala", "Estructura del cerebro que detecta el peligro y dispara la alarma del cuerpo."],
    ["tálamo", "Centro que recibe la información de los sentidos y la distribuye al resto del cerebro."],
    ["hipocampo", "Estructura clave para formar recuerdos y ubicarlos en un tiempo y un lugar."],
    ["corteza prefrontal", "Parte frontal del cerebro que ayuda a planificar, frenar impulsos y pensar antes de actuar."],
    ["sistema límbico", "Conjunto de estructuras cerebrales relacionadas con las emociones, la memoria y la detección del peligro."],
    ["neocórtex", "Capa externa del cerebro, ligada al lenguaje, el razonamiento y el pensamiento abstracto."],
    ["nervio vago", "Nervio que conecta el cerebro con órganos como el corazón y los pulmones, y participa en la calma del cuerpo."],
    ["cortisol", "Hormona que el cuerpo libera ante el estrés para movilizar energía."],
    ["homeostasis", "Equilibrio interno del cuerpo: temperatura, respiración, ritmo cardíaco y otras funciones."],
    ["interocepción", "Capacidad de percibir lo que ocurre dentro del propio cuerpo, como el hambre, el pulso o la tensión."],
    ["ventana de tolerancia", "Rango en el que una persona puede sentir emociones sin desbordarse ni apagarse."],
    ["pendulación", "Técnica de Peter Levine: acercarse poco a poco a una sensación difícil y volver a una segura."],
    ["epigenética", "Estudio de cómo la experiencia y el ambiente influyen en la actividad de los genes sin cambiar el ADN."],
    ["Estudio ACE", "Investigación sobre experiencias adversas en la infancia y su relación con la salud en la adultez."],
    ["etología|etológico|etológicos", "Estudio del comportamiento de los animales en su ambiente natural, desde la teoría de la evolución."],
    ["cibernética|cibernético", "Estudio de los sistemas que se regulan solos con retroalimentación, como un termostato que corrige la temperatura."],
    ["teoría del impulso secundario|impulso secundario", "Idea de que el bebé se apega a la madre solo porque ella lo alimenta. Bowlby la rechazó."],
    ["meta fijada|set-goal", "El estado que un sistema de conducta busca mantener. En el apego: estar cerca o al alcance de la figura protectora."],
    ["ambiente de adaptación evolutiva|EEA", "Entorno de nuestros antepasados en el que se formaron las conductas de la especie humana."],
    ["Situación Extraña", "Prueba de laboratorio de Mary Ainsworth: 8 episodios de 3 minutos con separaciones y reuniones para observar el apego de un bebé de 12 meses."],
    ["Modelos Operativos Internos|Modelo Operativo Interno|IWM", "Mapas mentales que el niño construye sobre sí mismo, sobre sus cuidadores y sobre cómo funcionan las relaciones."],
    ["refugio seguro", "El cuidador como lugar al que el niño vuelve para calmarse cuando tiene miedo o dolor."],
    ["exclusión defensiva", "Mecanismo que deja fuera de la conciencia recuerdos o sentimientos demasiado dolorosos sobre los cuidadores."],
    ["impronta", "Aprendizaje rápido en las primeras horas de vida por el que una cría sigue al primer objeto en movimiento que ve."],
    ["período sensible|períodos sensibles", "Etapa del desarrollo en la que un aprendizaje se logra con más facilidad que en cualquier otro momento."],
    ["Entrevista de Apego Adulto|AAI", "Entrevista de Mary Main que evalúa el apego adulto por la coherencia con que la persona habla de su infancia."],
    ["eje HPA", "Sistema hipotálamo, hipófisis y glándulas suprarrenales: la vía hormonal que responde al estrés y libera cortisol."],
    ["relaciones objetales", "Escuela psicoanalítica que estudia cómo las primeras relaciones se vuelven representaciones dentro de la mente."],
    ["asociación corregida por metas", "Etapa, hacia los 4 o 5 años, en que el niño entiende que su cuidador tiene planes propios y puede negociar con él."],
    ["seguridad adquirida", "Apego seguro que una persona logra en la adultez aunque haya tenido una infancia insegura."],
    ["corregulación", "Calmarse con la ayuda de otra persona, por ejemplo cuando el abrazo del cuidador baja la angustia del niño."],
    ["sensibilidad materna|sensibilidad del cuidador", "Capacidad del cuidador para notar las señales del bebé, entenderlas y responder a tiempo y de forma adecuada."],
    ["nidífugas", "Aves cuyas crías caminan y siguen a la madre poco después de nacer, como los gansos y los patos."],
    ["ontogenia", "Desarrollo de una persona desde su concepción hasta la adultez."],
    ["díada", "Pareja de dos personas vinculadas, como madre e hijo."],
    ["prosódicas|prosodia", "Lo que transmite la voz además de las palabras: el tono, el ritmo y la entonación."],
    ["orbitofrontal", "Zona de la corteza prefrontal, sobre los ojos, que participa en la regulación de las emociones."],
    ["kibutz", "Comunidad agrícola colectiva de Israel donde la crianza de los niños era compartida."],
    ["holding therapy|terapia de contención forzada", "Práctica que inmoviliza al niño a la fuerza con la idea de crear apego. Es pseudocientífica y peligrosa."]
  ];

  const estilo = document.createElement("style");
  estilo.textContent = `
    .glosa { font-style: italic; font-weight: 700; cursor: help; }
    .glosa:focus-visible { outline: 2px solid #1f4e5f; outline-offset: 2px; }
    .glosa-nota { font-size: 0.92rem; margin: 1rem 0 0; color: #56585c; }
    .glosa-nota b { font-style: italic; color: #17181a; }
    #glosa-globo {
      position: absolute; z-index: 50; box-sizing: border-box; width: max-content;
      max-width: min(320px, calc(100vw - 24px)); padding: 0.7rem 0.9rem;
      background: #17181a; color: #faf9f5; border-radius: 0.25rem;
      font: 500 0.92rem/1.5 'Plus Jakarta Sans', system-ui, sans-serif;
      visibility: hidden;
    }
    #glosa-globo.visible { visibility: visible; }
    @media print { .glosa-nota, #glosa-globo { display: none; } }`;
  document.head.appendChild(estilo);

  const significado = new Map();
  const variantes = [];
  TERMINOS.forEach(function (t, i) {
    t[0].split("|").forEach(function (v) {
      significado.set(v.toLowerCase(), i);
      variantes.push(v);
    });
  });
  variantes.sort(function (a, b) { return b.length - a.length; });
  const patron = new RegExp("(?<![\\p{L}\\p{N}])(" + variantes.join("|") + ")(?![\\p{L}\\p{N}])", "giu");

  // No se marca dentro de enlaces, botones, citas, ni en los paneles que la página reescribe.
  const OMITIR = "a, button, summary, nav, footer, blockquote, svg, script, style, textarea, [aria-live], p[id], h1, h2, h3, h4, .glosa, .standfirst, .section-deck, .dossier-meta, .aside-quote";

  function marcar(zona) {
    const vistos = new Set();
    const textos = [];
    const paseo = document.createTreeWalker(zona, NodeFilter.SHOW_TEXT);
    while (paseo.nextNode()) {
      const padre = paseo.currentNode.parentElement;
      if (padre.closest("p, li, td") && !padre.closest(OMITIR)) textos.push(paseo.currentNode);
    }
    textos.forEach(function (nodo) {
      const texto = nodo.data;
      const trozo = document.createDocumentFragment();
      let fin = 0;
      for (const m of texto.matchAll(patron)) {
        const i = significado.get(m[0].toLowerCase());
        if (vistos.has(i)) continue;
        vistos.add(i);
        trozo.append(texto.slice(fin, m.index));
        const marca = document.createElement("span");
        marca.className = "glosa";
        marca.tabIndex = 0;
        marca.dataset.i = i;
        marca.textContent = m[0];
        trozo.append(marca);
        fin = m.index + m[0].length;
      }
      if (!fin) return;
      trozo.append(texto.slice(fin));
      nodo.replaceWith(trozo);
    });
  }

  document.querySelectorAll("section, header").forEach(marcar);
  if (!document.querySelector(".glosa")) return;

  const cabecera = document.querySelector("header");
  if (cabecera) {
    const nota = document.createElement("p");
    nota.className = "glosa-nota";
    nota.innerHTML = "Pasa el cursor o toca las palabras en <b>cursiva y negrita</b> para ver su significado.";
    cabecera.append(nota);
  }

  const globo = document.createElement("div");
  globo.id = "glosa-globo";
  globo.setAttribute("role", "tooltip");
  document.body.append(globo);
  let actual = null;
  let espera = 0;

  function mostrar(marca) {
    clearTimeout(espera);
    if (actual && actual !== marca) actual.removeAttribute("aria-describedby");
    actual = marca;
    globo.textContent = TERMINOS[marca.dataset.i][1];
    marca.setAttribute("aria-describedby", "glosa-globo");
    globo.style.left = "0px";
    const r = marca.getClientRects()[0];
    const ancho = document.documentElement.clientWidth;
    const x = Math.max(12, Math.min(r.left, ancho - globo.offsetWidth - 12));
    const cabeAbajo = r.bottom + globo.offsetHeight + 12 < window.innerHeight;
    const y = cabeAbajo ? r.bottom + 6 : r.top - globo.offsetHeight - 6;
    globo.style.left = x + window.scrollX + "px";
    globo.style.top = y + window.scrollY + "px";
    globo.classList.add("visible");
  }
  function ocultar() {
    clearTimeout(espera);
    if (actual) actual.removeAttribute("aria-describedby");
    actual = null;
    globo.classList.remove("visible");
  }
  function ocultarPronto() { espera = setTimeout(ocultar, 180); }

  document.querySelectorAll(".glosa").forEach(function (m) {
    m.addEventListener("mouseenter", function () { mostrar(m); });
    m.addEventListener("mouseleave", ocultarPronto);
    m.addEventListener("focus", function () { mostrar(m); });
    m.addEventListener("blur", ocultar);
    m.addEventListener("click", function () { mostrar(m); });
  });
  globo.addEventListener("mouseenter", function () { clearTimeout(espera); });
  globo.addEventListener("mouseleave", ocultarPronto);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") ocultar(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".glosa")) ocultar(); });
})();
