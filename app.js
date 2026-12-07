/* AVENTURA PIXEL — lógica del juego, renderizado y persistencia JSON. */
(() => {
  "use strict";
  const STORAGE_KEY = "aventuraPixel_guardado";
  const bancoPreguntas = [
    { id: "capital-japon", pregunta: "¿Cuál es la capital de Japón?", opciones: ["Seúl", "Tokio", "Pekín", "Bangkok"], correcta: 1, icono: "🗼", tema: "GEOGRAFÍA" },
    { id: "planeta-grande", pregunta: "¿Cuál es el planeta más grande del sistema solar?", opciones: ["Saturno", "Neptuno", "Júpiter", "Marte"], correcta: 2, icono: "🪐", tema: "CIENCIA" },
    { id: "mona-lisa", pregunta: "¿Quién pintó la Mona Lisa?", opciones: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Leonardo da Vinci"], correcta: 3, icono: "🎨", tema: "ARTE" },
    { id: "formula-agua", pregunta: "¿Cuál es la fórmula química del agua?", opciones: ["H₂O", "CO₂", "O₂", "NaCl"], correcta: 0, icono: "🧪", tema: "CIENCIA" },
    { id: "piramides", pregunta: "¿En qué país se encuentran las pirámides de Guiza?", opciones: ["México", "Egipto", "Grecia", "India"], correcta: 1, icono: "🔺", tema: "HISTORIA" },
    { id: "planeta-rojo", pregunta: "¿Qué planeta es conocido como el planeta rojo?", opciones: ["Venus", "Mercurio", "Marte", "Urano"], correcta: 2, icono: "🔴", tema: "CIENCIA" },
    { id: "oceano-pacifico", pregunta: "¿Cuál es el océano más grande de la Tierra?", opciones: ["Atlántico", "Índico", "Ártico", "Pacífico"], correcta: 3, icono: "🌊", tema: "GEOGRAFÍA" },
    { id: "idioma-brasil", pregunta: "¿Cuál es el idioma oficial de Brasil?", opciones: ["Portugués", "Español", "Francés", "Italiano"], correcta: 0, icono: "🇧🇷", tema: "CULTURA" },
    { id: "abejas", pregunta: "¿Qué producen las abejas?", opciones: ["Leche", "Miel", "Seda", "Cera de petróleo"], correcta: 1, icono: "🐝", tema: "NATURALEZA" },
    { id: "quijote", pregunta: "¿Quién escribió Don Quijote de la Mancha?", opciones: ["Federico García Lorca", "Gabriel García Márquez", "Miguel de Cervantes", "Lope de Vega"], correcta: 2, icono: "📚", tema: "LITERATURA" },
    { id: "capital-francia", pregunta: "¿Cuál es la capital de Francia?", opciones: ["Roma", "Lisboa", "Bruselas", "París"], correcta: 3, icono: "🗼", tema: "GEOGRAFÍA" },
    { id: "sol-estrella", pregunta: "¿Qué tipo de astro es el Sol?", opciones: ["Una estrella", "Un planeta", "Un cometa", "Un satélite"], correcta: 0, icono: "☀️", tema: "CIENCIA" },
    { id: "luna-primero", pregunta: "¿Quién fue el primer ser humano en pisar la Luna?", opciones: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"], correcta: 1, icono: "🌙", tema: "HISTORIA" },
    { id: "sahara", pregunta: "¿En qué continente está el desierto del Sahara?", opciones: ["Asia", "Oceanía", "África", "Europa"], correcta: 2, icono: "🏜️", tema: "GEOGRAFÍA" },
    { id: "pentagono", pregunta: "¿Cuántos lados tiene un pentágono?", opciones: ["Cuatro", "Seis", "Ocho", "Cinco"], correcta: 3, icono: "⬟", tema: "MATEMÁTICAS" },
    { id: "piano", pregunta: "¿Qué instrumento musical tiene teclas blancas y negras?", opciones: ["Piano", "Trompeta", "Violín", "Tambor"], correcta: 0, icono: "🎹", tema: "MÚSICA" },
    { id: "ballena-azul", pregunta: "¿Cuál es el animal más grande que existe?", opciones: ["Elefante africano", "Ballena azul", "Tiburón blanco", "Jirafa"], correcta: 1, icono: "🐋", tema: "NATURALEZA" },
    { id: "bandera-canada", pregunta: "¿Qué hoja aparece en la bandera de Canadá?", opciones: ["Roble", "Palma", "Arce", "Olivo"], correcta: 2, icono: "🍁", tema: "CULTURA" },
    { id: "minuto", pregunta: "¿Cuántos segundos tiene un minuto?", opciones: ["100", "30", "90", "60"], correcta: 3, icono: "⏱️", tema: "MATEMÁTICAS" },
    { id: "capital-bolivia", pregunta: "¿Cuál es la capital constitucional de Bolivia?", opciones: ["Sucre", "La Paz", "Cochabamba", "Santa Cruz"], correcta: 0, icono: "🇧🇴", tema: "GEOGRAFÍA" },
    { id: "simbolo-carbono", pregunta: "¿Cuál es el símbolo químico del carbono?", opciones: ["Ca", "C", "Co", "Cr"], correcta: 1, icono: "⚗️", tema: "CIENCIA" },
    { id: "taj-mahal", pregunta: "¿En qué país se encuentra el Taj Mahal?", opciones: ["Pakistán", "Nepal", "India", "Tailandia"], correcta: 2, icono: "🕌", tema: "HISTORIA" },
    { id: "elefante", pregunta: "¿Cuál es el animal terrestre más grande?", opciones: ["Rinoceronte", "Hipopótamo", "Jirafa", "Elefante africano"], correcta: 3, icono: "🐘", tema: "NATURALEZA" },
    { id: "estacion-verano", pregunta: "¿Qué estación viene después de la primavera?", opciones: ["Verano", "Otoño", "Invierno", "Primavera"], correcta: 0, icono: "🌻", tema: "NATURALEZA" },
    { id: "moneda-japon", pregunta: "¿Cuál es la moneda oficial de Japón?", opciones: ["Won", "Yen", "Yuan", "Rupia"], correcta: 1, icono: "💴", tema: "CULTURA" }
  ];
  const nuevoJugador = () => ({ nombre: "Aventurero", nivel: 1, monedas: 60, experiencia: 0, inventario: [], misionesCompletadas: [], quizActual: [], quizRespondidas: [], quizUsadas: [], quizCorrectasTotal: 0, estadisticas: { misionesCompletadas: 0, objetosComprados: 0, recompensasRecogidas: 0, monedasGanadas: 0, monedasGastadas: 0, aventurasIniciadas: 0 } });
  let jugador = cargarPartida();
  let toastTimer;
  const respuestasQuiz = {};
  prepararRondaQuiz(false);

  // Conserva la ronda actual y no repite preguntas hasta agotar las 25.
  function prepararRondaQuiz(forzarNueva) {
    const idsValidos = new Set(bancoPreguntas.map(pregunta => pregunta.id));
    jugador.quizUsadas = (jugador.quizUsadas || []).filter(id => idsValidos.has(id));
    jugador.quizRespondidas = (jugador.quizRespondidas || []).filter(id => idsValidos.has(id));
    const rondaValida = Array.isArray(jugador.quizActual) && jugador.quizActual.length > 0 && jugador.quizActual.every(id => idsValidos.has(id));
    if (!forzarNueva && rondaValida) return;
    let disponibles = bancoPreguntas.filter(pregunta => !jugador.quizUsadas.includes(pregunta.id));
    if (!disponibles.length) {
      jugador.quizUsadas = [];
      disponibles = [...bancoPreguntas];
    }
    for (let indice = disponibles.length - 1; indice > 0; indice--) {
      const aleatorio = Math.floor(Math.random() * (indice + 1));
      [disponibles[indice], disponibles[aleatorio]] = [disponibles[aleatorio], disponibles[indice]];
    }
    jugador.quizActual = disponibles.slice(0, 4).map(pregunta => pregunta.id);
    jugador.quizRespondidas = [];
    jugador.quizActual.forEach(id => delete respuestasQuiz[id]);
  }
  function cargarPartida() {
    // localStorage.getItem() recupera el JSON y JSON.parse() lo vuelve objeto.
    const jsonGuardado = localStorage.getItem(STORAGE_KEY);
    if (!jsonGuardado) return nuevoJugador();
    try {
      const guardado = JSON.parse(jsonGuardado);
      const base = nuevoJugador();
      // Ignora propiedades antiguas que ya no forman parte de la partida.
      const { laberinto: _datosAntiguos, ...datosGuardados } = guardado;
      const idsValidos = new Set(bancoPreguntas.map(pregunta => pregunta.id));
      return {
        ...base, ...datosGuardados,
        estadisticas: { ...base.estadisticas, ...(guardado.estadisticas || {}) },
        inventario: Array.isArray(guardado.inventario) ? guardado.inventario : [],
        quizActual: Array.isArray(guardado.quizActual) ? guardado.quizActual.filter(id => idsValidos.has(id)).slice(0, 4) : [],
        quizRespondidas: Array.isArray(guardado.quizRespondidas) ? guardado.quizRespondidas.filter(id => idsValidos.has(id)) : [],
        quizUsadas: Array.isArray(guardado.quizUsadas) ? guardado.quizUsadas.filter(id => idsValidos.has(id)) : [],
        quizCorrectasTotal: Number(guardado.quizCorrectasTotal) || 0
      };
    } catch (error) {
      console.error("No se pudo leer la partida guardada:", error);
      return nuevoJugador();
    }
  }

  function guardarPartida() {
    // JSON.stringify() serializa los datos; setItem() los persiste en el navegador.
    const json = JSON.stringify(jugador, null, 2);
    localStorage.setItem(STORAGE_KEY, json);
    renderizarPanelDatos();
  }

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[caracter]);
  }
  function buscarObjeto(id) { return objetosJuego.find(objeto => objeto.id === id); }
  function cantidadEnInventario(id) { return jugador.inventario.find(objeto => objeto.id === id)?.cantidad || 0; }
  function mostrarToast(mensaje) {
    const toast = document.querySelector("#toast");
    toast.textContent = mensaje;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderizarJugador() {
    const siguienteNivel = 100;
    const xpActual = jugador.experiencia % siguienteNivel;
    const pendientes = jugador.quizActual.length - jugador.quizRespondidas.length;
    document.querySelector("#playerName").textContent = jugador.nombre;
    document.querySelector("#playerTitle").textContent = jugador.nivel >= 5 ? "Leyenda del bosque" : jugador.nivel >= 3 ? "Aventurero experto" : jugador.nivel >= 2 ? "Explorador del bosque" : "Explorador novato";
    document.querySelector("#playerLevel").textContent = jugador.nivel;
    document.querySelector("#xpText").textContent = xpActual;
    document.querySelector("#xpRequired").textContent = siguienteNivel;
    document.querySelector("#xpBar").style.width = `${xpActual}%`;
    document.querySelector("#coinCount").textContent = jugador.monedas;
    document.querySelector("#questCount").textContent = jugador.quizCorrectasTotal;
    document.querySelector("#itemCount").textContent = jugador.inventario.reduce((total, objeto) => total + objeto.cantidad, 0);
    document.querySelector("#welcomeQuests").textContent = pendientes;
    document.querySelector("#missionHeadingCount").textContent = String(pendientes).padStart(2, "0");
    document.querySelector("#quizRoundNumber").textContent = Math.floor(jugador.quizUsadas.length / 4) + 1;
    document.querySelector("#quizRoundProgress").textContent = `${jugador.quizRespondidas.length} / ${jugador.quizActual.length}`;
    document.querySelector("#quizProgressBar").style.width = `${jugador.quizActual.length ? jugador.quizRespondidas.length / jugador.quizActual.length * 100 : 0}%`;
    document.querySelector("#statCompleted").textContent = jugador.estadisticas.misionesCompletadas;
    document.querySelector("#statPurchased").textContent = jugador.estadisticas.objetosComprados;
    document.querySelector("#statCoinsEarned").textContent = jugador.estadisticas.monedasGanadas;
    document.querySelector("#statRewards").textContent = jugador.estadisticas.recompensasRecogidas;
  }

  function renderizarMisiones() {
    const contenedor = document.querySelector("#missionList");
    const preguntasActivas = jugador.quizActual.map(id => bancoPreguntas.find(pregunta => pregunta.id === id)).filter(Boolean);
    contenedor.innerHTML = preguntasActivas.map((pregunta, indice) => {
      const respondida = jugador.quizRespondidas.includes(pregunta.id);
      const feedback = respuestasQuiz[pregunta.id] || "";
      const opciones = pregunta.opciones.map((opcion, opcionIndice) => `<button class="quiz-option" data-answer="${pregunta.id}" data-option="${opcionIndice}" ${respondida ? "disabled" : ""}><span>${String.fromCharCode(65 + opcionIndice)}</span><span>${opcion}</span></button>`).join("");
      return `<article class="mission-card quiz-card panel ${respondida ? "is-complete" : ""}"><div class="mission-art art-${indice % 3}"><span>${pregunta.icono}</span><small>${pregunta.tema} · ${String(indice + 1).padStart(2, "0")}/${preguntasActivas.length}</small></div><div class="mission-body"><h3>${pregunta.pregunta}</h3><div class="quiz-options">${opciones}</div><div class="quiz-feedback ${respondida ? "feedback-correct" : feedback ? "feedback-wrong" : ""}" aria-live="polite">${respondida ? "✓ Respuesta correcta · recompensa recibida" : feedback}</div></div></article>`;
    }).join("");
    contenedor.querySelectorAll("[data-answer]").forEach(boton => boton.addEventListener("click", () => responderQuiz(boton.dataset.answer, Number(boton.dataset.option))));
  }

  function tarjetaObjeto(objeto, enTienda) {
    const owned = cantidadEnInventario(objeto.id);
    return `<article class="item-card panel"><div class="item-visual"><span class="item-icon">${objeto.icono}</span><span class="rarity rarity-${objeto.rareza.replace(" ", "-")}">${objeto.rareza}</span>${owned ? `<span class="owned-count">×${owned}</span>` : ""}</div><div class="item-info"><span class="item-category">${objeto.categoria.toUpperCase()}</span><h3>${objeto.nombre}</h3><p>${objeto.descripcion}</p><div class="item-card-footer"><span class="item-price">◈ ${objeto.precio}</span>${enTienda ? `<button class="button button-buy" data-buy="${objeto.id}" ${jugador.monedas < objeto.precio ? "disabled" : ""}>${owned ? "+ Añadir" : "Comprar"}</button>` : `<span class="owned-label">En tu mochila</span>`}</div></div></article>`;
  }

  function renderizarTienda() {
    const filtro = document.querySelector("#categoryFilter").value;
    // filter() selecciona los productos disponibles de la categoría elegida.
    const disponibles = objetosJuego.filter(objeto => objeto.disponible && (filtro === "todas" || objeto.categoria === filtro));
    document.querySelector("#shopList").innerHTML = disponibles.map(objeto => tarjetaObjeto(objeto, true)).join("");
    document.querySelectorAll("[data-buy]").forEach(boton => boton.addEventListener("click", () => comprarObjeto(boton.dataset.buy)));
  }

  function renderizarInventario() {
    const contenedor = document.querySelector("#inventoryList");
    if (!jugador.inventario.length) {
      contenedor.innerHTML = `<div class="empty-state panel"><span>🎒</span><h3>Tu mochila está esperando</h3><p>Completa misiones o visita el mercado para reunir tus primeros objetos.</p><a class="button button-secondary" href="#misiones">Ver misiones</a></div>`;
    } else {
      contenedor.innerHTML = jugador.inventario.map(objeto => tarjetaObjeto(objeto, false)).join("");
    }
    // reduce() calcula el valor total de todas las unidades del inventario.
    const valorTotal = jugador.inventario.reduce((total, objeto) => total + objeto.precio * objeto.cantidad, 0);
    document.querySelector("#inventoryValue").textContent = valorTotal;
    document.querySelector("#reduceValue").textContent = valorTotal;
    document.querySelector("#reduceData").textContent = `inventario.reduce((total, objeto) =>\n  total + objeto.precio * objeto.cantidad, 0\n) = ${valorTotal}`;
  }

  function renderizarPanelDatos() {
    // map() crea una vista resumida del catálogo para la demostración.
    const resumen = objetosJuego.map(({ nombre, categoria, precio, icono }) => ({ nombre, categoria, precio, icono }));
    const disponibles = objetosJuego.filter(objeto => objeto.disponible);
    document.querySelector("#originalData").textContent = JSON.stringify(objetosJuego, null, 2);
    document.querySelector("#filterData").textContent = `objetosJuego.filter(objeto => objeto.disponible)\n\n${JSON.stringify(disponibles, null, 2)}`;
    document.querySelector("#mapData").textContent = `objetosJuego.map(({ nombre, categoria, precio, icono }) => ({ nombre, categoria, precio, icono }))\n\n${JSON.stringify(resumen, null, 2)}`;
    document.querySelector("#storageData").textContent = localStorage.getItem(STORAGE_KEY) || "Aún no hay datos guardados.";
  }

  function refrescarInterfaz() {
    renderizarJugador();
    renderizarMisiones();
    renderizarTienda();
    renderizarInventario();
    renderizarPanelDatos();
  }

  function otorgarExperiencia(puntos) {
    jugador.experiencia += puntos;
    const nivelAnterior = jugador.nivel;
    // experiencia conserva el total acumulado; el nivel avanza cada 100 XP.
    jugador.nivel = Math.floor(jugador.experiencia / 100) + 1;
    const subioNivel = jugador.nivel > nivelAnterior;
    if (subioNivel) mostrarToast(`¡Subiste al nivel ${jugador.nivel}! ✨`);
  }

  function agregarObjeto(id, cantidad = 1) {
    const objeto = buscarObjeto(id);
    if (!objeto) return;
    const existente = jugador.inventario.find(item => item.id === id);
    if (existente) existente.cantidad += cantidad;
    else jugador.inventario.push({ ...objeto, cantidad });
  }

  function responderQuiz(id, opcionElegida) {
    const pregunta = bancoPreguntas.find(item => item.id === id);
    if (!pregunta || !jugador.quizActual.includes(id) || jugador.quizRespondidas.includes(id)) return;
    if (opcionElegida !== pregunta.correcta) {
      respuestasQuiz[id] = "Casi… esa respuesta no es correcta. ¡Intenta otra vez!";
      renderizarMisiones();
      return;
    }
    delete respuestasQuiz[id];
    jugador.quizRespondidas.push(id);
    jugador.quizUsadas.push(id);
    jugador.quizCorrectasTotal += 1;
    jugador.monedas += 25;
    jugador.estadisticas.monedasGanadas += 25;
    jugador.estadisticas.misionesCompletadas += 1;
    jugador.estadisticas.recompensasRecogidas += 1;
    agregarObjeto("pocion-vida");
    otorgarExperiencia(30);
    const rondaCompletada = jugador.quizRespondidas.length === jugador.quizActual.length;
    if (rondaCompletada) prepararRondaQuiz(true);
    guardarPartida();
    refrescarInterfaz();
    mostrarToast(rondaCompletada
      ? "¡Ronda perfecta! Llegaron preguntas nuevas. +25 monedas, +30 XP y una poción"
      : "¡Correcto! +25 monedas, +30 XP y una poción de vida");
  }

  function comprarObjeto(id) {
    const objeto = buscarObjeto(id);
    if (!objeto || jugador.monedas < objeto.precio) return;
    jugador.monedas -= objeto.precio;
    jugador.estadisticas.monedasGastadas += objeto.precio;
    jugador.estadisticas.objetosComprados += 1;
    agregarObjeto(id);
    guardarPartida();
    refrescarInterfaz();
    mostrarToast(`${objeto.icono} ${objeto.nombre} añadido a tu inventario`);
  }

  document.querySelector("#categoryFilter").addEventListener("change", renderizarTienda);
  document.querySelector("#refreshDataButton").addEventListener("click", () => { renderizarPanelDatos(); mostrarToast("Panel de datos actualizado"); });
  document.querySelector("#editNameButton").addEventListener("click", () => {
    const nombre = prompt("¿Cómo quieres que te llamen, aventurero?", jugador.nombre);
    if (nombre === null) return;
    const limpio = nombre.trim().slice(0, 20);
    if (!limpio) return mostrarToast("El nombre no puede estar vacío.");
    jugador.nombre = limpio;
    guardarPartida();
    refrescarInterfaz();
    mostrarToast(`¡Buena suerte, ${limpio}!`);
  });
  document.querySelector("#resetButton").addEventListener("click", () => {
    if (!confirm("¿Reiniciar la partida? Se borrarán el nivel, las monedas, las misiones y el inventario guardados.")) return;
    jugador = nuevoJugador();
    prepararRondaQuiz(true);
    guardarPartida();
    refrescarInterfaz();
    mostrarToast("Partida reiniciada. ¡Una nueva aventura comienza!");
  });
  refrescarInterfaz();
  guardarPartida();
})();
