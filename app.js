// app.js - Lógica para conectar la interfaz y calcular tablas dinámicas

// Los escudos de cada zona vienen de su archivo (data/zona-N-escudos.js -> window.ZONA_EXTRAS).
const ESCUDOS_CLUBES = (window.ZONA_EXTRAS && window.ZONA_EXTRAS.escudosClubes) || {};

// Función auxiliar para obtener el logo o una imagen por defecto
function obtenerEscudo(nombreClub) {
  return ESCUDOS_CLUBES[nombreClub] || "escudos/default.png";
}


const CATEGORIAS_STANDARD = [
  { id: "2020", nombre: "2020" },
  { id: "2019", nombre: "2019" },
  { id: "2018", nombre: "2018" },
  { id: "2017", nombre: "2017" },
  { id: "2016", nombre: "2016" },
  { id: "2015", nombre: "2015" },
  { id: "2014", nombre: "2014" },
  { id: "2013", nombre: "2013" },
];

// Lo que pide la URL (?liga=palermo&serie=...&categoria=...&torneo=...). Se usa una sola vez al cargar.
let PREFERENCIA_URL = {};

function elegirSiExiste(select, valor) {
  if (!select || !valor) return false;
  const existe = Array.from(select.options).some((o) => o.value === valor);
  if (existe) select.value = valor;
  return existe;
}

// Torneos que viven en otro archivo (Copa de Campeones, Metropolitano...), cargados en window.ZONA_TORNEOS.
// Solo se muestran los que ya tienen al menos una serie cargada.
function obtenerTorneos() {
  const T = window.ZONA_TORNEOS;
  const lista = T ? T.torneos_fifi || T.torneos || [] : [];
  return lista.filter((t) => t && t.id && (t.series || []).some((s) => s && s.id));
}

// Serie "plana" (la que tiene una sola categoría, típico de los torneos): { categoria: "2020", fechas: [...] }.
// Se convierte a la forma de siempre ({ categorias: [{ id, fechas }] }) para que todo lo demás funcione igual.
function normalizarSeries(ligas) {
  (ligas || []).forEach((liga) => {
    (liga.series || []).forEach((s) => {
      if (!s || s.categorias || s.categoria === undefined || s.categoria === null) return;
      const cat = { id: String(s.categoria), fechas: s.fechas || [] };
      if (s.sancionesApertura) cat.sancionesApertura = s.sancionesApertura;
      if (s.sancionesClausura) cat.sancionesClausura = s.sancionesClausura;
      s.categorias = [cat];
    });
  });
}

function inicializarApp() {
  const selectLiga = document.getElementById("select-liga");
  if (!selectLiga) return;

  // Ignorar ligas vacías ({}) y sumar los torneos como entradas más del selector
  ZONA_DB.ligas = (ZONA_DB.ligas || []).filter((l) => l && l.id);
  obtenerTorneos().forEach((t) => {
    if (!ZONA_DB.ligas.some((l) => l.id === t.id)) ZONA_DB.ligas.push(Object.assign({}, t, { esTorneo: true }));
  });

  // Títulos y escudos de ligas según la zona cargada
  document.title = "Baby Fútbol ONFI - " + ZONA_DB.zona;
  const subtitulo = document.getElementById("subtitulo-zona");
  if (subtitulo) subtitulo.textContent = "Ligas " + ZONA_DB.zona + " - ONFI";
  const contEscudosLigas = document.getElementById("escudos-ligas");
  if (contEscudosLigas && window.ZONA_EXTRAS && window.ZONA_EXTRAS.escudosLigas) {
    // Cada escudo puede ser un texto (ruta de la imagen) o { src, liga } con el id de la liga.
    // Si es solo texto, se asocia por orden con las ligas de esta zona en zonas.js.
    const idZona = parseInt(new URLSearchParams(location.search).get("zona"), 10);
    const zonaReg = (window.ZONAS || []).find((z) => z.id === idZona);
    const ligasReg = zonaReg && zonaReg.ligas ? zonaReg.ligas : [];

    contEscudosLigas.innerHTML = window.ZONA_EXTRAS.escudosLigas
      .map((item, i) => {
        const src = typeof item === "string" ? item : item.src;
        const reg = ligasReg[i];
        const idLiga = typeof item === "string" ? (reg && reg.id) : item.liga;
        const ligaDB = ZONA_DB.ligas.find((l) => l.id === idLiga);
        // Si la liga todavía no está cargada en los datos (ej. otra temporada), el escudo queda sin link
        if (!ligaDB) return `<img src="${src}" alt="">`;
        return `<img src="${src}" alt="${ligaDB.nombre}" title="${ligaDB.nombre}" data-liga="${ligaDB.id}" style="cursor:pointer">`;
      })
      .join("");

    // Tocar un escudo = elegir esa liga en el selector
    contEscudosLigas.addEventListener("click", (e) => {
      const img = e.target.closest ? e.target.closest("img[data-liga]") : null;
      if (!img) return;
      const sel = document.getElementById("select-liga");
      if (sel && elegirSiExiste(sel, img.getAttribute("data-liga"))) {
        cambiarLiga();
      }
    });
  }

  selectLiga.innerHTML = "";

  normalizarSeries(ZONA_DB.ligas);

  // Primero las ligas; los torneos van en un grupo aparte dentro del mismo selector
  const grupoTorneos = document.createElement("optgroup");
  grupoTorneos.label = (window.ZONA_TORNEOS && window.ZONA_TORNEOS.etiqueta) || "Torneos";
  ZONA_DB.ligas.forEach((liga) => {
    const option = document.createElement("option");
    option.value = liga.id;
    option.textContent = liga.nombre;
    (liga.esTorneo ? grupoTorneos : selectLiga).appendChild(option);
  });
  if (grupoTorneos.children.length) selectLiga.appendChild(grupoTorneos);

  // Escuchar cambios en el selector de torneo (si existe en la vista)
  const selectTorneo = document.getElementById("select-torneo");
  if (selectTorneo) {
    selectTorneo.addEventListener("change", actualizarVista);
  }

  // Leer qué liga/serie/categoría/torneo pide la URL
  const params = new URLSearchParams(location.search);
  PREFERENCIA_URL = {
    serie: params.get("serie"),
    categoria: params.get("categoria"),
  };
  if (!elegirSiExiste(selectLiga, params.get("liga"))) {
    // liga inexistente: no aplicar serie ni categoría de otra liga
    PREFERENCIA_URL = {};
  }
  elegirSiExiste(selectTorneo, params.get("torneo"));

  cambiarLiga();
  PREFERENCIA_URL = {}; // a partir de acá manda lo que elija la persona
}

// Torneos "por categoría" (ej. Copa de Campeones): cada categoría tiene sus propios clubes y grupos.
// En los datos, cada serie pertenece a una sola categoría (serie.categorias = [{ id, fechas }]) y el torneo lleva
// porCategoria: true. En la pantalla se elige primero la categoría y después la serie de esa categoría.
function categoriasDeLiga(liga) {
  const ids = [];
  (liga.series || []).forEach((s) =>
    (s && s.categorias ? s.categorias : []).forEach((c) => {
      if (!ids.includes(c.id)) ids.push(c.id);
    })
  );
  return ids.sort((a, b) => (isNaN(a) || isNaN(b) ? 0 : Number(b) - Number(a)));
}

function ordenarSelectores(liga) {
  const porCat = !!(liga && liga.porCategoria);
  const cs = document.getElementById("select-categoria");
  const ss = document.getElementById("select-serie");
  if (cs && cs.parentElement) cs.parentElement.style.order = porCat ? "1" : "";
  if (ss && ss.parentElement) ss.parentElement.style.order = porCat ? "2" : "";
}

function llenarSeriesDeCategoria() {
  const idLiga = document.getElementById("select-liga").value;
  const idCat = document.getElementById("select-categoria").value;
  const liga = ZONA_DB.ligas.find((l) => l.id === idLiga);
  const selectSerie = document.getElementById("select-serie");
  selectSerie.innerHTML = "";
  ((liga && liga.series) || [])
    .filter((s) => s && s.id && (s.categorias || []).some((c) => c.id === idCat))
    .forEach((serie) => {
      const option = document.createElement("option");
      option.value = serie.id;
      option.textContent = serie.nombre;
      selectSerie.appendChild(option);
    });
  elegirSiExiste(selectSerie, PREFERENCIA_URL.serie);
  actualizarVista();
}

function cambiarCategoria() {
  const liga = ZONA_DB.ligas.find((l) => l.id === document.getElementById("select-liga").value);
  if (liga && liga.porCategoria) llenarSeriesDeCategoria();
  else actualizarVista();
}

function cambiarLiga() {
  const idLiga = document.getElementById("select-liga").value;
  const ligaSeleccionada = ZONA_DB.ligas.find((l) => l.id === idLiga);
  const selectSerie = document.getElementById("select-serie");

  ordenarSelectores(ligaSeleccionada);

  if (ligaSeleccionada && ligaSeleccionada.porCategoria) {
    const selectCat = document.getElementById("select-categoria");
    selectCat.innerHTML = "";
    categoriasDeLiga(ligaSeleccionada).forEach((id) => {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = `Categoría ${id}`;
      selectCat.appendChild(option);
    });
    elegirSiExiste(selectCat, PREFERENCIA_URL.categoria);
    llenarSeriesDeCategoria();
    return;
  }

  selectSerie.innerHTML = "";

  if (ligaSeleccionada && ligaSeleccionada.series) {
    ligaSeleccionada.series.forEach((serie) => {
      const option = document.createElement("option");
      option.value = serie.id;
      option.textContent = serie.nombre;
      selectSerie.appendChild(option);
    });
  }

  elegirSiExiste(selectSerie, PREFERENCIA_URL.serie);
  cambiarSerie();
}

function cambiarSerie() {
  const idLiga = document.getElementById("select-liga").value;
  const idSerie = document.getElementById("select-serie").value;
  const selectCat = document.getElementById("select-categoria");

  // En los torneos por categoría la categoría ya está elegida: solo se actualiza la vista
  const ligaPC = ZONA_DB.ligas.find((l) => l.id === idLiga);
  if (ligaPC && ligaPC.porCategoria) {
    actualizarVista();
    return;
  }

  selectCat.innerHTML = "";

  // 1. Opción "Tabla General" al inicio del selector
  const optionGeneral = document.createElement("option");
  optionGeneral.value = "general";
  optionGeneral.textContent = "Tabla General (Acumulado)";
  selectCat.appendChild(optionGeneral);

  const liga = ZONA_DB.ligas.find((l) => l.id === idLiga);
  const serie = liga ? liga.series.find((s) => s.id === idSerie) : null;

  // 2. Opciones de categorías individuales
  if (serie && serie.categorias && serie.categorias.length > 0) {
    serie.categorias.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = `Categoría ${cat.id}`;
      selectCat.appendChild(option);
    });
  } else {
    CATEGORIAS_STANDARD.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = `Categoría ${cat.nombre}`;
      selectCat.appendChild(option);
    });
  }

  elegirSiExiste(selectCat, PREFERENCIA_URL.categoria);
  actualizarVista();
}

/**
 * Devuelve el número de fechas que abarca el Apertura según la cantidad de clubes
 */
function obtenerLimiteApertura(serie) {
  if (!serie || !serie.clubes) return 0;
  const n = serie.clubes.length;
  return n % 2 === 0 ? n - 1 : n;
}

/**
 * true si la serie es un torneo único (sin Apertura/Clausura): en los datos, serie.torneoUnico = true
 */
function esTorneoUnico(serie) {
  // las llaves (cuartos, semifinal, final...) tampoco tienen Apertura/Clausura
  return !!(serie && (serie.torneoUnico || serie.tipo === "llave"));
}

/**
 * Devuelve el nombre legible del torneo
 */
function obtenerNombreTorneo(torneoKey) {
  switch (torneoKey) {
    case "apertura":
      return "Apertura";
    case "clausura":
      return "Clausura";
    default:
      return "Tabla Anual";
  }
}

/**
 * Calcula la tabla de posiciones combinando categoría ('general' o id específico)
 * y fase del torneo ('apertura', 'clausura' o 'anual')
 */
/**
 * Calcula la tabla de posiciones combinando categoría ('general' o id específico)
 * y fase del torneo ('apertura', 'clausura' o 'anual')
 */
function calcularTabla(serie, idCat, puntosPG = 2, torneo = "anual") {
  if (!serie || !serie.clubes) return [];

  // Estructura inicial de acumulados por club
  const tabla = {};
  serie.clubes.forEach((club) => {
    tabla[club] = {
      nombre: club,
      pj: 0,
      pg: 0,
      pe: 0,
      pp: 0,
      gf: 0,
      gc: 0,
      dg: 0,
      pts: 0,
    };
  });

  if (!serie.categorias) return Object.values(tabla);

  const limiteApertura = obtenerLimiteApertura(serie);

  // Si idCat es "general", procesamos todas las categorías; de lo contrario, solo la seleccionada
  const categoriasAProcesar =
    idCat === "general"
      ? serie.categorias
      : serie.categorias.filter((c) => c.id === idCat);

  categoriasAProcesar.forEach((catData) => {
    if (!catData || !catData.fechas) return;

    // Filtrar fechas según la fase de torneo solicitada
    const fechasTorneo = catData.fechas.filter((fecha) => {
      if (torneo === "apertura") return fecha.num <= limiteApertura;
      if (torneo === "clausura") return fecha.num > limiteApertura;
      return true; // "anual"
    });

    // Sumar partidos jugados
    fechasTorneo.forEach((fecha) => {
      fecha.partidos.forEach((p) => {
        const local = tabla[p.local];
        const visitante = tabla[p.visitante];

        if (local && visitante && p.gl !== null && p.gv !== null) {
          local.pj++;
          visitante.pj++;

          local.gf += p.gl;
          local.gc += p.gv;
          visitante.gf += p.gv;
          visitante.gc += p.gl;

          if (p.gl > p.gv) {
            local.pg++;
            local.pts += puntosPG;
            visitante.pp++;
          } else if (p.gl < p.gv) {
            visitante.pg++;
            visitante.pts += puntosPG;
            local.pp++;
          } else {
            local.pe++;
            local.pts += 1;
            visitante.pe++;
            visitante.pts += 1;
          }

          local.dg = local.gf - local.gc;
          visitante.dg = visitante.gf - visitante.gc;
        }
      });
    });
  });

// APLICAR SANCIONES / QUITA DE PUNTOS SEGÚN EL TORNEO
categoriasAProcesar.forEach((catData) => {
    // 1. Definimos qué diccionarios de sanciones incluir según el torneo seleccionado
    let dictsASumar = [];

    if (torneo === "apertura" && catData.sancionesApertura) {
      dictsASumar.push(catData.sancionesApertura);
    } else if (torneo === "clausura" && catData.sancionesClausura) {
      dictsASumar.push(catData.sancionesClausura);
    } else if (torneo === "anual") {
      // Si es Anual, acumulamos tanto apertura como clausura si existen
      if (catData.sancionesApertura) dictsASumar.push(catData.sancionesApertura);
      if (catData.sancionesClausura) dictsASumar.push(catData.sancionesClausura);
    }

    // 2. Procesar cada diccionario de penalizaciones aplicable acumulando los valores
    dictsASumar.forEach((sancionesDict) => {
      Object.keys(sancionesDict).forEach((clubNombre) => {
        if (tabla[clubNombre]) {
          const penalizacion = Math.abs(sancionesDict[clubNombre]);
          
          // Descontamos los puntos de la tabla general de posiciones
          tabla[clubNombre].pts -= penalizacion;
          
          // Acumulamos todas las sanciones sumando los valores negativos
          tabla[clubNombre].ptsInf = (tabla[clubNombre].ptsInf || 0) + (-penalizacion);
        }
      });
    });
  });

  // Asegurar que los clubes sin sanción tengan 0 en esa propiedad
  Object.values(tabla).forEach((club) => {
    if (club.ptsInf === undefined) {
      club.ptsInf = 0;
    }
  });

  // 👇 ¡ESTO ES LO QUE FALTABA! Retornar la tabla convertida en array ordenable
// Convertir el objeto a un array y ordenarlo por Puntos, Diferencia de Goles y Goles a Favor
  const ordenada = Object.values(tabla).sort((a, b) => {
    if (b.pts !== a.pts) {
      return b.pts - a.pts; // Mayor cantidad de puntos
    }
    if (b.dg !== a.dg) {
      return b.dg - a.dg; // Mayor diferencia de goles
    }
    return b.gf - a.gf; // Mayor cantidad de goles a favor
  });

  // Campeón definido por desempate: en los datos, categoria.campeones = { apertura: "Club", clausura: "Club" }.
  // Solo lo sube al 1° puesto si está igualado en puntos con el primero.
  const campeon =
    idCat !== "general" && categoriasAProcesar[0]?.campeones?.[torneo];
  const pos = ordenada.findIndex((c) => c.nombre === campeon);
  if (pos > 0 && ordenada[pos].pts === ordenada[0].pts) {
    ordenada.unshift(...ordenada.splice(pos, 1));
  }
  return ordenada;
}
/*
 * Obtiene las fechas disputadas para la vista de fixture (solo categorías individuales)
 */
function obtenerFechasDisputadas(serie, idCat, torneo = "anual") {
  if (!serie || !serie.categorias || idCat === "general") return [];

  const catData = serie.categorias.find((c) => c.id === idCat);
  if (!catData || !catData.fechas) return [];

  const limiteApertura = obtenerLimiteApertura(serie);

  return catData.fechas.filter((fecha) => {
    if (torneo === "apertura" && fecha.num > limiteApertura) return false;
    if (torneo === "clausura" && fecha.num <= limiteApertura) return false;

    return true;

    /*return fecha.partidos.some((p) => p.gl !== null && p.gv !== null);*/
  });
}


/**
 * Suma los goles de todos los partidos de una fecha específica en todas las categorías
 */
function calcularGolesTotalesPorFecha(serie, numeroFecha, torneo = "anual") {
  let golesTotalesFecha = 0;
  
  if (!serie || !serie.categorias) return 0;

  // Recorremos todas las categorías de la serie (ej: Sub-8, Sub-9, etc.)
  Object.values(serie.categorias).forEach(catData => {
    if (!catData.fechas) return;

    // Buscamos la fecha correspondiente en esta categoría
    const fechaObj = catData.fechas.find(f => f.num === numeroFecha);
    if (!fechaObj || !fechaObj.partidos) return;

    // Sumamos los goles de cada partido de la categoría en esta fecha
    fechaObj.partidos.forEach(p => {
      if (p.gl !== null && p.gv !== null) {
        golesTotalesFecha += Number(p.gl) + Number(p.gv);
      }
    });
  });

  return golesTotalesFecha;
}

/**
 * Separa los partidos reales de los descansos ("libre") de una fecha.
 * Un club libre se detecta de 3 formas (en este orden):
 *  1) Campo explícito en la fecha:   { num: 3, libre: "Club", partidos: [...] }
 *  2) Formato viejo: un partido contra "Fecha Libre" (se muestra como descanso)
 *  3) Deducido: serie con cantidad IMPAR de clubes y fecha completa
 *     -> el único club que no aparece en los partidos es el que descansa.
 *     (Si la fecha está incompleta no se deduce nada, para no marcar a un club por error.)
 */
function obtenerPartidosYLibres(serie, fechaObj) {
  const partidos = (fechaObj && fechaObj.partidos) || [];
  const libres = [];
  const reales = [];
  const agregarLibre = (n) => { if (n && !libres.includes(n)) libres.push(n); };

  if (fechaObj && fechaObj.libre) [].concat(fechaObj.libre).forEach(agregarLibre);

  partidos.forEach((p) => {
    if (p.local === "Fecha Libre") agregarLibre(p.visitante);
    else if (p.visitante === "Fecha Libre") agregarLibre(p.local);
    else reales.push(p);
  });

  const n = serie && serie.clubes ? serie.clubes.length : 0;
  if (libres.length === 0 && n % 2 === 1 && reales.length === (n - 1) / 2) {
    const juegan = new Set();
    reales.forEach((p) => { juegan.add(p.local); juegan.add(p.visitante); });
    const faltan = serie.clubes.filter((c) => !juegan.has(c));
    if (faltan.length === 1) agregarLibre(faltan[0]);
  }

  return { reales, libres };
}

/**
 * Renderiza el fixture de partidos y calcula los goles según la categoría seleccionada (individual o general)
 */
// ---- Fechas: se muestra UNA por vez, con flechas y selector (por defecto, la última con resultados) ----
// Guarda la fecha elegida en cada vista para que no se pierda cuando se vuelve a dibujar.
const FECHA_ELEGIDA = {};

function inyectarEstilosNavFecha() {
  if (document.getElementById("nav-fecha-estilos")) return;
  const st = document.createElement("style");
  st.id = "nav-fecha-estilos";
  st.textContent = `
    .nav-fecha { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 0 0 0.75rem; }
    .nav-fecha-select { flex: 0 1 280px; padding: 8px 10px; font-size: 1rem; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; }
    .nav-fecha-btn { width: 40px; height: 40px; flex: none; border-radius: 50%; border: 1px solid #cbd5e1; background: #fff; font-size: 1rem; cursor: pointer; }
    .nav-fecha-btn:disabled { opacity: 0.35; cursor: default; }
    .nav-fecha-btn:not(:disabled):hover { background: #eef2ff; }
  `;
  document.head.appendChild(st);
}

// Arma la tarjeta de una fecha de una categoría (partidos, sede y libres)
function construirCardFecha(serie, fechaObj, numMostrar, labelTorneoFijo, opciones) {
  // opciones.soloFixture: Tabla General (Acumulado): solo los cruces con "vs" (los resultados dependen de la categoría)
  const soloFixture = !!(opciones && opciones.soloFixture);
  const cardFecha = document.createElement("div");
  cardFecha.className = "card-fecha";

  let golesFechaCat = 0;
  let partidosHTML = "";
  const { reales, libres } = obtenerPartidosYLibres(serie, fechaObj);

  let hayResultados = false;
  reales.forEach((p) => {
    const jugado = p.gl != null && p.gv != null;
    const sinJugar = soloFixture || (p.gl == null && p.gv == null);
    // sin resultado se muestra "vs" (fixture); con resultado, el marcador
    const marcador = sinJugar
      ? `<span style="color:#64748b;font-weight:500">vs</span>`
      : `<strong>${p.gl != null ? p.gl : "-"} : ${p.gv != null ? p.gv : "-"}</strong>`;
    if (jugado && !soloFixture) {
      hayResultados = true;
      golesFechaCat += Number(p.gl) + Number(p.gv);
    }
    const imgLocal = obtenerEscudo(p.local);
    const imgVisitante = obtenerEscudo(p.visitante);
    partidosHTML += `
      <tr>
        <td class="equipo-local">
          <span>${p.local}</span>
          <img src="${imgLocal}" alt="${p.local}" class="escudo-equipo" />
        </td>
        <td class="resultado">${marcador}</td>
        <td class="equipo-visitante">
          <img src="${imgVisitante}" alt="${p.visitante}" class="escudo-equipo" />
          <span>${p.visitante}</span>
        </td>
      </tr>
    `;
  });

  // una fecha sin resultados es solo fixture: no tiene sentido decir "Goles: 0"
  const labelFecha = hayResultados
    ? `Fecha ${numMostrar}${labelTorneoFijo} — ⚽ Goles: ${golesFechaCat} ▾`
    : `Fecha ${numMostrar}${labelTorneoFijo} — 📅 Fixture ▾`;

  // en la Tabla General se aclara cuántos goles hubo en la fecha entre todas las categorías
  const golesGeneralHTML =
    soloFixture && opciones.golesTotales > 0
      ? `<p style="margin:0.6rem 0 0;text-align:center;font-size:0.85rem;color:#475569">⚽ Goles de la fecha sumando todas las categorías: <strong>${opciones.golesTotales}</strong></p>`
      : "";

  const libreHTML = libres.length
    ? `<div class="libre-fecha">💤 Libre: ${libres
        .map((c) => `<img src="${obtenerEscudo(c)}" alt="${c}" class="escudo-equipo" /> <strong>${c}</strong>`)
        .join(" · ")}</div>`
    : "";

  // Sede: en los torneos cada fecha se juega en la cancha de uno de los clubes ("local" es solo el orden)
  const sedeHTML = fechaObj.sede
    ? `<div class="libre-fecha" style="margin:0 0 0.6rem">📍 Sede: ${
        ESCUDOS_CLUBES[fechaObj.sede]
          ? `<img src="${ESCUDOS_CLUBES[fechaObj.sede]}" alt="${fechaObj.sede}" class="escudo-equipo" /> `
          : ""
      }<strong>${fechaObj.sede}</strong></div>`
    : "";

  cardFecha.innerHTML = `
    <details open>
      <summary>${labelFecha}</summary>
      ${sedeHTML}
      <table class="tabla-partidos">
        <tbody>${partidosHTML}</tbody>
      </table>
      ${libreHTML}
      ${golesGeneralHTML}
    </details>
  `;
  return cardFecha;
}

function renderizarFechas(serie, idCat, contenedorId = "contenedor-fechas", torneo = "anual") {
  const contenedorFechas = document.getElementById(contenedorId);
  if (!contenedorFechas || !serie || !serie.categorias) return;

  contenedorFechas.innerHTML = "";

  // Fechas de referencia: las de la primera categoría de la serie
  const primeraCat = Object.values(serie.categorias)[0];
  if (!primeraCat || !primeraCat.fechas) return;

  const limiteApertura = obtenerLimiteApertura(serie);
  const labelTorneoFijo = torneo === "clausura" ? " (Clausura)" : "";
  const visibles = primeraCat.fechas.filter((fRef) => {
    if (torneo === "apertura" && fRef.num > limiteApertura) return false;
    if (torneo === "clausura" && fRef.num <= limiteApertura) return false;
    return true;
  });

  // Categoría específica: una fecha por vez.
  // Tabla General (Acumulado): el mismo navegador, pero solo con el fixture ("vs"): los cruces son los de la
  // primera categoría y los goles de la fecha se suman entre todas.
  const esGeneral = idCat === "general";
  const catData = esGeneral ? null : serie.categorias.find((c) => c.id === idCat);

  // Fixture de una fecha para la Tabla General: junta los cruces de todas las categorías (sin repetir),
  // así no falta ninguno aunque en alguna categoría el fixture esté incompleto.
  const fixtureGeneral = (num) => {
    const vistos = new Set();
    const partidos = [];
    let base = null;
    Object.values(serie.categorias).forEach((c) => {
      const f = (c.fechas || []).find((x) => x.num === num);
      if (!f || !f.partidos) return;
      if (!base) base = f;
      f.partidos.forEach((p) => {
        const clave = [p.local, p.visitante].sort().join("|");
        if (vistos.has(clave)) return;
        vistos.add(clave);
        partidos.push({ local: p.local, visitante: p.visitante, gl: null, gv: null });
      });
    });
    if (!base) return null;
    const out = { num: num, partidos: partidos };
    if (base.sede) out.sede = base.sede;
    if (base.libre) out.libre = base.libre;
    return out;
  };

  const items = visibles
    .map((fRef) => ({
      num: fRef.num,
      fechaObj: esGeneral ? fixtureGeneral(fRef.num) : catData && catData.fechas ? catData.fechas.find((f) => f.num === fRef.num) : null,
    }))
    .filter((it) => it.fechaObj && it.fechaObj.partidos);
  if (!items.length) return;

  const jugado = (f) => obtenerPartidosYLibres(serie, f).reales.some((p) => p.gl != null && p.gv != null);
  const tieneRes = (it) =>
    esGeneral
      ? Object.values(serie.categorias).some((c) => (c.fechas || []).some((f) => f.num === it.num && jugado(f)))
      : jugado(it.fechaObj);
  const golesTotalesFecha = (num) => {
    let total = 0;
    Object.values(serie.categorias).forEach((c) => {
      const f = (c.fechas || []).find((x) => x.num === num);
      (f && f.partidos ? f.partidos : []).forEach((p) => {
        if (p.gl != null && p.gv != null) total += Number(p.gl) + Number(p.gv);
      });
    });
    return total;
  };
  const clave = [contenedorId, serie.id, idCat, torneo].join("|");

  let idx = items.findIndex((it) => it.num === FECHA_ELEGIDA[clave]);
  if (idx < 0) {
    // por defecto: la última fecha que ya tiene resultados (si no hay ninguna, la primera)
    idx = 0;
    items.forEach((it, i) => { if (tieneRes(it)) idx = i; });
  }

  inyectarEstilosNavFecha();
  const numVisible = (it) => (torneo === "clausura" ? it.num - limiteApertura : it.num);

  const nav = document.createElement("div");
  nav.className = "nav-fecha";
  nav.innerHTML = `
    <button type="button" class="nav-fecha-btn" aria-label="Fecha anterior" ${idx === 0 ? "disabled" : ""}>◀</button>
    <select class="nav-fecha-select" aria-label="Elegir fecha">
      ${items
        .map(
          (it, i) =>
            `<option value="${it.num}" ${i === idx ? "selected" : ""}>Fecha ${numVisible(it)}${labelTorneoFijo}${tieneRes(it) ? "" : " · sin resultados"}</option>`
        )
        .join("")}
    </select>
    <button type="button" class="nav-fecha-btn" aria-label="Fecha siguiente" ${idx === items.length - 1 ? "disabled" : ""}>▶</button>
  `;

  const ir = (num) => {
    FECHA_ELEGIDA[clave] = num;
    renderizarFechas(serie, idCat, contenedorId, torneo);
  };
  const [btnAnt, btnSig] = nav.querySelectorAll(".nav-fecha-btn");
  btnAnt.addEventListener("click", () => { if (idx > 0) ir(items[idx - 1].num); });
  btnSig.addEventListener("click", () => { if (idx < items.length - 1) ir(items[idx + 1].num); });
  nav.querySelector("select").addEventListener("change", (e) => ir(Number(e.target.value)));

  contenedorFechas.appendChild(nav);
  contenedorFechas.appendChild(
    construirCardFecha(
      serie,
      items[idx].fechaObj,
      numVisible(items[idx]),
      labelTorneoFijo,
      esGeneral ? { soloFixture: true, golesTotales: golesTotalesFecha(items[idx].num) } : undefined
    )
  );
}


/**
 * Renderiza los datos calculados dentro del <tbody>
 */
// Podio (oro, plata, bronce): se activa por liga con podio: true en los datos.
// Solo en Apertura y Clausura. Una categoría puede excluir un torneo con sinPodio: ["clausura"].
function llevaPodio(liga, serie, idCat, torneo) {
  if (!liga.podio || esTorneoUnico(serie)) return false;
  if (torneo !== "apertura" && torneo !== "clausura") return false;
  const cat = (serie?.categorias || []).find((c) => c.id === idCat);
  return !cat?.sinPodio?.includes(torneo);
}

function renderizarTablaEnHTML(tbodyElement, datosTabla, conPodio = false) {
  if (!tbodyElement) return;
  tbodyElement.innerHTML = "";

  datosTabla.forEach((equipo, index) => {
    const tr = document.createElement("tr");
    const imgEscudo = obtenerEscudo(equipo.nombre);
    if (conPodio && index < 3 && equipo.pj > 0) tr.classList.add(`podio-${index + 1}`);
    
    tr.innerHTML = `
      <td><strong class="puesto">${index + 1}</strong></td>
      <td class="equipo-nombre">
        <img src="${imgEscudo}" alt="${equipo.nombre}" class="escudo-equipo" />
        <span>${equipo.nombre}</span>
      </td>
      <td><strong>${equipo.pts}</strong></td>
      <td>${equipo.pj}</td>
      <td>${equipo.pg}</td>
      <td>${equipo.pe}</td>
      <td>${equipo.pp}</td>
      <td>${equipo.gf}</td>
      <td>${equipo.gc}</td>
      <td>${equipo.dg > 0 ? "+" + equipo.dg : equipo.dg}</td>
      <td>${equipo.ptsInf}</td>
    `;
    tbodyElement.appendChild(tr);
  });
}
// ================= LLAVES (cuartos, semifinal, final...) =================
// Una serie con tipo: "llave" lleva rondas: [{ nombre, partidos: [{ id, local, visitante, gl, gv, pl, pv, fecha, sede }] }].
// local / visitante pueden ser:
//   "Club"                                  -> un club
//   { seed: 1, club: "Zorzal" }             -> el clasificado nº 1 del cuadro oficial (club opcional; si falta, se calcula de los grupos)
//   { ganador: "C1" }  / { perdedor: "S1" } -> el ganador (o perdedor) del partido con ese id
//   { puesto: 1, serie: "2020-serie-1" }    -> el 1° (2°, 3°...) de un grupo; se completa solo cuando el grupo termina
//                                              (serie: id, número o "Serie 5"; si ponés un club, se toma ese club)
// Penales: se pueden escribir en gl / gv como texto, ej. gl: "3(4)", gv: "3(2)" (o con pl / pv aparte).
// pl / pv = penales (solo si hubo empate). Opcional en cualquier lado: texto: "Ganador C1".
// ganaPen = si hubo empate y se sabe quién ganó por penales pero NO el resultado de los penales, se anota solo el
//   ganador (sin inventar números): ganaPen: "visitante" | "local" | "Celtic Jrs." (el nombre del club).
// Opcionales por partido: fecha ("4/7/24"), sede ("Club"), titulo ("Tercer puesto").
// (Este bloque es igual en app.js y en generador.html.)
// Acepta goles como número (3) o como texto con penales entre paréntesis ("3(4)").
// Devuelve { g: goles, p: penales o null }.
function llaveParseGol(v) {
  if (v == null || v === "") return { g: null, p: null };
  if (typeof v === "number") return { g: v, p: null };
  const m = String(v).trim().match(/^(\d+)\s*(?:\(\s*(\d+)\s*\))?$/);
  if (!m) return { g: null, p: null };
  return { g: Number(m[1]), p: m[2] != null ? Number(m[2]) : null };
}

function llaveGanador(p) {
  if (p.gl == null || p.gv == null) return null;
  if (p.gl > p.gv) return "local";
  if (p.gl < p.gv) return "visitante";
  if (p.pl != null && p.pv != null && p.pl !== p.pv) return p.pl > p.pv ? "local" : "visitante";
  if (p.gp === "local" || p.gp === "visitante") return p.gp; // ganó por penales, sin marcador de penales
  return null;
}

// ganaPen puede ser "local", "visitante" o el nombre del club que ganó. Devuelve "local" / "visitante" / null.
function llaveLadoPenales(v, loc, vis) {
  if (v == null || v === "") return null;
  const t = llaveNorm(v);
  if (t === "local" || t === "visitante") return t;
  if (loc && loc.ok && llaveNorm(loc.nombre) === t) return "local";
  if (vis && vis.ok && llaveNorm(vis.nombre) === t) return "visitante";
  return null;
}

function llaveNorm(t) {
  return String(t == null ? "" : t)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/^el\s+/, "").replace(/[^a-z0-9]/g, "");
}

function llaveGruposDe(liga, catId) {
  return (liga.series || []).filter(
    (s) => s && s.tipo !== "llave" && s.clubes && String(s.categoria != null ? s.categoria : ((s.categorias || [])[0] || {}).id) === catId
  );
}

// Busca el grupo al que apunta { puesto, serie }. "serie" puede ser el id ("2020-serie-5"), el número (5)
// o el nombre ("Serie 5"). Solo busca entre los grupos de la misma categoría.
function llaveBuscarGrupo(liga, catId, ref) {
  const r = llaveNorm(ref);
  const grupos = llaveGruposDe(liga, catId);
  return (
    grupos.find((s) => s.id === ref) ||
    grupos.find((s) => llaveNorm(s.id) === r) ||
    grupos.find((s) => llaveNorm(s.nombre) === r || llaveNorm(s.nombre) === "serie" + r) ||
    null
  );
}

// Si en "serie" se escribió el nombre de un club ("El Zorzal", "Celtic Jrs"), se toma ese club tal cual
// (con su escudo) y el puesto queda como etiqueta. Devuelve el nombre exacto con que está cargado el club.
function llaveBuscarClub(liga, catId, ref) {
  const r = llaveNorm(ref);
  for (const g of llaveGruposDe(liga, catId)) {
    const c = g.clubes.find((x) => llaveNorm(x) === r);
    if (c) return c;
  }
  return null;
}

// Un grupo está terminado cuando se jugaron TODOS sus partidos (todos contra todos: n*(n-1)/2, por vueltas).
// Si el formato es otro, se fuerza con cerrada: true en la serie.
function llaveGrupoCompleto(serieGrupo, catId) {
  if (serieGrupo.cerrada === true) return true;
  const cat = (serieGrupo.categorias || []).find((c) => c.id === catId);
  if (!cat) return false;
  const n = (serieGrupo.clubes || []).length;
  const esperados = ((n * (n - 1)) / 2) * (serieGrupo.vueltas || 1);
  let jugados = 0;
  for (const f of cat.fechas || []) {
    for (const p of f.partidos || []) {
      if (!p.local || !p.visitante || p.local === "Fecha Libre" || p.visitante === "Fecha Libre") continue;
      if (p.gl == null || p.gv == null) return false; // hay un partido sin resultado
      jugados++;
    }
  }
  return esperados > 0 && jugados >= esperados;
}

// Siembra: el cuadro oficial numera a los 16 clasificados. Los 7 primeros de grupo van del 1 al 7, los 7 segundos
// del 8 al 14 y los mejores terceros siguen (15, 16). Se calcula sola cuando TODOS los grupos de la categoría
// terminaron. Se ordena por puntos, diferencia de gol y goles a favor (siembra: { porPartido: true } usa promedios
// por partido, útil si los grupos no juegan la misma cantidad de partidos).
function llaveSiembra(liga, catId, opciones) {
  const grupos = llaveGruposDe(liga, catId);
  if (!grupos.length || !grupos.every((g) => llaveGrupoCompleto(g, catId))) return null;
  const pp = !!(opciones && opciones.porPartido);
  const val = (r, k) => (pp && r.pj ? r[k] / r.pj : r[k]);
  const cmp = (a, b) =>
    val(b.r, "pts") - val(a.r, "pts") || val(b.r, "dg") - val(a.r, "dg") || val(b.r, "gf") - val(a.r, "gf") || a.r.nombre.localeCompare(b.r.nombre);
  const tablas = grupos.map((g) => ({ g, t: calcularTabla(g, catId, liga.puntosPG, "anual") }));
  const out = {};
  let n = 1;
  [0, 1, 2].forEach((pos) => {
    tablas
      .filter(({ t }) => t[pos])
      .map(({ g, t }) => ({ g, r: t[pos] }))
      .sort(cmp)
      .forEach((x) => { out[n++] = { nombre: x.r.nombre, grupo: x.g.nombre, puesto: pos + 1 }; });
  });
  return out;
}

function resolverLlave(serie, liga) {
  const catId = String(serie.categoria != null ? serie.categoria : ((serie.categorias || [])[0] || {}).id);
  const porId = {};
  (serie.rondas || []).forEach((r) => (r.partidos || []).forEach((p) => { if (p.id) porId[p.id] = p; }));
  const memo = {};
  const avisos = [];
  let siembraMemo;
  const siembra = () => (siembraMemo !== undefined ? siembraMemo : (siembraMemo = llaveSiembra(liga, catId, serie.siembra)));

  function lado(v) {
    if (typeof v === "string") return { nombre: v, ok: true };
    if (v && v.seed != null) {
      // { seed: 1, club: "Zorzal" }: el club del cuadro oficial (si lo cargaste, manda) o el que da la siembra
      const calc = siembra() && siembra()[v.seed];
      if (v.club) {
        const club = llaveBuscarClub(liga, catId, v.club) || v.club;
        if (calc && llaveNorm(calc.nombre) !== llaveNorm(club)) {
          avisos.push("Siembra " + v.seed + ": las tablas dan " + calc.nombre + " (" + calc.puesto + "° de " + calc.grupo + ") y el cuadro dice " + club);
        }
        return { nombre: club, ok: true, etiqueta: String(v.seed) };
      }
      if (calc) return { nombre: calc.nombre, ok: true, etiqueta: String(v.seed) };
      return { nombre: v.texto || "Clasificado " + v.seed, ok: false };
    }
    if (v && (v.ganador || v.perdedor)) {
      const ref = v.ganador || v.perdedor;
      const src = porId[ref] ? partido(porId[ref]) : null;
      if (src && src.ganador) {
        const quien = v.ganador ? src.ganador : src.ganador === "local" ? "visitante" : "local";
        if (src[quien].ok) return { nombre: src[quien].nombre, ok: true, de: v.ganador ? ref : null };
      }
      return { nombre: v.texto || (v.ganador ? "Ganador " : "Perdedor ") + ref, ok: false, de: v.ganador ? ref : null };
    }
    if (v && v.puesto && v.serie != null) {
      const g = llaveBuscarGrupo(liga, catId, v.serie);
      if (g) {
        if (llaveGrupoCompleto(g, catId)) {
          const t = calcularTabla(g, catId, liga.puntosPG, "anual");
          if (t[v.puesto - 1]) return { nombre: t[v.puesto - 1].nombre, ok: true };
        }
        return { nombre: v.texto || v.puesto + "° " + g.nombre, ok: false };
      }
      const club = llaveBuscarClub(liga, catId, v.serie);
      if (club) return { nombre: club, ok: true, etiqueta: v.puesto + "°" };
      return { nombre: v.texto || v.puesto + "° " + v.serie, ok: false };
    }
    return { nombre: v ? String(v) : "A definir", ok: false };
  }

  function partido(p) {
    if (p.id && memo[p.id]) return memo[p.id];
    const pgl = llaveParseGol(p.gl), pgv = llaveParseGol(p.gv);
  const pen = { gl: pgl.g, gv: pgv.g, pl: pgl.p != null ? pgl.p : p.pl, pv: pgv.p != null ? pgv.p : p.pv };
  const out = { p: p, id: p.id, gl: pen.gl, gv: pen.gv, pl: pen.pl, pv: pen.pv, fecha: p.fecha, sede: p.sede, titulo: p.titulo };
    if (p.id) memo[p.id] = out; // antes de resolver los lados, por si hay referencias cruzadas
    out.local = lado(p.local);
    out.visitante = lado(p.visitante);
    // Penales sin marcador (ganaPen): solo vale si el partido terminó empatado; si no, se ignora y se avisa por consola
    if (p.ganaPen != null && p.ganaPen !== "") {
      const empate = pen.gl != null && pen.gv != null && pen.gl === pen.gv;
      const lg = llaveLadoPenales(p.ganaPen, out.local, out.visitante);
      const quien = p.id ? p.id + ": " : "";
      if (!empate) avisos.push(quien + "ganaPen se ignora porque el partido no terminó empatado");
      else if (!lg) avisos.push(quien + 'ganaPen "' + p.ganaPen + '" no coincide con ninguno de los dos equipos');
      else if (pen.pl != null && pen.pv != null && pen.pl !== pen.pv) {
        // con marcador de penales manda el marcador; ganaPen solo se usa si no hay marcador
        if ((pen.pl > pen.pv ? "local" : "visitante") !== lg) avisos.push(quien + "ganaPen contradice el marcador de los penales (manda el marcador)");
      } else pen.gp = lg;
    }
    out.gp = pen.gp || null; // lado que ganó por penales sin marcador de penales
    out.ganador = llaveGanador(pen);
    return out;
  }

  return {
    catId: catId,
    avisos: avisos,
    rondas: (serie.rondas || []).map((r) => ({ nombre: r.nombre, partidos: (r.partidos || []).map(partido) })),
  };
}

// Posiciones: la 1ª ronda va apilada; cada partido siguiente queda centrado entre los partidos de donde viene.
function layoutLlave(res, o) {
  const pos = {};
  let alto = 0;
  res.rondas.forEach((r, ri) => {
    let ultimoBottom = null;
    r.partidos.forEach((m) => {
      const fuentes = [m.local, m.visitante]
        .filter((s) => s.de && pos[s.de])
        .map((s) => pos[s.de].y + o.H / 2);
      let y = fuentes.length
        ? fuentes.reduce((a, b) => a + b, 0) / fuentes.length - o.H / 2
        : ultimoBottom == null ? o.HEAD : ultimoBottom + o.GY;
      if (ultimoBottom != null && y < ultimoBottom + o.GY) y = ultimoBottom + o.GY;
      if (y < o.HEAD) y = o.HEAD;
      m.x = ri * (o.CW + o.GX);
      m.y = y;
      ultimoBottom = y + o.H;
      alto = Math.max(alto, ultimoBottom);
      if (m.id) pos[m.id] = m;
    });
  });
  const n = res.rondas.length;
  return { ancho: n * o.CW + Math.max(0, n - 1) * o.GX, alto: alto, pos: pos };
}

// ---- Dibujo de la llave en la web ----
function obtenerContenedorLlave(crear) {
  let c = document.getElementById("contenedor-llave");
  if (!c && crear) {
    c = document.createElement("div");
    c.id = "contenedor-llave";
    const ref = document.querySelector(".contenedor-tabla");
    if (ref && ref.parentNode) ref.parentNode.insertBefore(c, ref);
    else document.body.appendChild(c);
  }
  if (c && !document.getElementById("llave-estilos")) {
    const st = document.createElement("style");
    st.id = "llave-estilos";
    // colores del sitio: azul #0d47a1 / azul oscuro #1e3a8a, bordes #e2e8f0, texto #334155
    st.textContent = `
      #contenedor-llave { margin: 1rem 0 2rem; background: #fff; padding: 20px 16px 12px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
      .llave-campeon { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 0 auto 18px; max-width: 420px; padding: 10px 18px; border-radius: 999px; background: linear-gradient(90deg, #fde68a, #fbbf24); border: 2px solid #f59e0b; color: #1e3a8a; font-size: 1.05rem; box-shadow: 0 3px 8px rgba(245,158,11,.35); }
      .llave-campeon img { width: 30px; height: 30px; object-fit: contain; }
      .llave-podio { display: flex; flex-direction: column; align-items: center; gap: 8px; margin: 0 auto 18px; }
      .llave-podio .llave-campeon { margin: 0 auto; }
      .llave-tercer { display: flex; align-items: center; justify-content: center; gap: 8px; max-width: 420px; padding: 6px 16px; border-radius: 999px; background: linear-gradient(90deg, #fde4cf, #e8b27a); border: 2px solid #c2763a; color: #1e3a8a; font-size: .95rem; box-shadow: 0 2px 6px rgba(194,118,58,.35); }
      .llave-tercer img { width: 24px; height: 24px; object-fit: contain; }
      .llave-podio-fila { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
      .llave-sub { display: flex; align-items: center; justify-content: center; gap: 8px; max-width: 420px; padding: 6px 16px; border-radius: 999px; background: linear-gradient(90deg, #f1f5f9, #cbd5e1); border: 2px solid #94a3b8; color: #1e3a8a; font-size: .95rem; box-shadow: 0 2px 6px rgba(100,116,139,.35); }
      .llave-sub img { width: 24px; height: 24px; object-fit: contain; }
      .llave-partido.tercero .llave-eq.gana { background: #fde4cf; }
      .llave-scroll { overflow-x: auto; padding-bottom: 12px; }
      .llave-lienzo { position: relative; margin: 0 auto; }
      .llave-titulo { position: absolute; top: 0; text-align: center; }
      .llave-titulo span { display: inline-block; background: #1e3a8a; color: #fff; font-weight: 700; font-size: .85rem; padding: 5px 16px; border-radius: 999px; }
      .llave-partido { position: absolute; box-sizing: border-box; background: #fff; border-radius: 8px; border-top: 4px solid #1e3a8a; box-shadow: 0 4px 6px rgba(0,0,0,.08); padding: 5px 8px 6px; font-size: .9rem; }
      .llave-partido.final { border-top-color: #f59e0b; background: #fffdf5; }
      .llave-partido.tercero { border-top-color: #94a3b8; }
      .llave-cab { display: flex; justify-content: space-between; align-items: center; font-size: .75rem; color: #64748b; height: 18px; margin-bottom: 2px; padding: 0 4px; }
      .llave-estado { background: #0d47a1; color: #fff; border-radius: 999px; padding: 0 8px; font-size: .68rem; }
      .llave-sede { font-size: .72rem; color: #64748b; height: 16px; padding: 0 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .llave-eq { display: flex; align-items: center; gap: 8px; height: 28px; padding: 0 6px; border-radius: 6px; color: #64748b; }
      .llave-eq.gana { color: #0f172a; font-weight: 700; background: #e8f0fe; }
      .llave-partido.final .llave-eq.gana { background: #fde68a; }
      .llave-eq.pend .llave-nom { font-style: italic; }
      .llave-eq img, .llave-eq svg { width: 22px; height: 22px; object-fit: contain; flex: none; }
      .llave-nom { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .llave-pos { display: inline-block; min-width: 18px; text-align: center; background: #e2e8f0; color: #1e3a8a; border-radius: 4px; padding: 0 4px; font-weight: 700; font-size: .7rem; margin-right: 4px; line-height: 1.5; }
      .llave-gol small { font-weight: 400; }
      .llave-svg { position: absolute; left: 0; top: 0; pointer-events: none; }
      .llave-tabs { display: flex; gap: 6px; margin: 0 0 14px; overflow-x: auto; -webkit-overflow-scrolling: touch; padding-bottom: 2px; }
      .llave-tab { flex: 1 0 auto; border: 1px solid #cbd5e1; background: #fff; color: #1e3a8a; font-weight: 700; font-size: .85rem; padding: 9px 14px; border-radius: 999px; cursor: pointer; white-space: nowrap; }
      .llave-tab.activo { background: #1e3a8a; border-color: #1e3a8a; color: #fff; }
      .llave-lista .llave-partido { position: relative; width: auto; height: auto; margin: 0 0 12px; padding: 6px 10px 8px; }
      .llave-lista .llave-eq { height: 38px; font-size: 1rem; }
      .llave-lista .llave-eq img, .llave-lista .llave-eq svg { width: 26px; height: 26px; }
      .llave-lista .llave-cab { height: auto; min-height: 22px; font-size: .8rem; }
      .llave-lista .llave-sede { height: auto; white-space: normal; font-size: .8rem; padding: 2px 4px 4px; }
      .llave-lista .llave-gol { font-size: 1.1rem; font-weight: 700; }
      @media (max-width: 600px) { #contenedor-llave { padding: 14px 10px 6px; } }
      .llave-vacia { text-align: center; color: #64748b; padding: 1.5rem 0; }
    `;
    document.head.appendChild(st);
  }
  return c;
}

function mostrarModoLlave(on) {
  ["lista-clubes", "seccion-fechas"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = on ? "none" : "";
  });
  const tabla = document.querySelector(".contenedor-tabla");
  if (tabla) tabla.style.display = on ? "none" : "";
  if (on) {
    const b = document.getElementById("barra-torneo") || document.getElementById("select-torneo");
    if (b) b.style.display = "none";
  }
  const cl = obtenerContenedorLlave(on);
  if (cl) cl.style.display = on ? "" : "none";
}

// Se muestra como cuadro (con líneas) si entra cómodo en el ancho disponible; si no (celular / ventana angosta),
// se muestra una ronda por vez con pestañas, que es mucho más cómodo de leer y tocar.
let _llaveAnchoPrevio = 0;
let _llaveTimer = null;
window._llaveTabs = window._llaveTabs || {};
window.addEventListener("resize", () => {
  clearTimeout(_llaveTimer);
  _llaveTimer = setTimeout(() => {
    const u = window._llaveUlt;
    const c = document.getElementById("contenedor-llave");
    if (u && c && c.style.display !== "none" && Math.abs(c.clientWidth - _llaveAnchoPrevio) > 20) {
      renderizarLlave(u.serie, u.liga);
    }
  }, 150);
});

function renderizarLlave(serie, liga) {
  const cont = obtenerContenedorLlave(true);
  window._llaveUlt = { serie: serie, liga: liga };
  cont.innerHTML = "";
  if (!(serie.rondas || []).some((r) => (r.partidos || []).length)) {
    cont.innerHTML = '<p class="llave-vacia">Todavía no hay cruces cargados en esta fase.</p>';
    return;
  }
  const res = resolverLlave(serie, liga);
  res.avisos.forEach((a) => console.warn("[Llave] " + a));
  const hayCancha = res.rondas.some((r) => r.partidos.some((m) => m.sede));
  const n = res.rondas.length;
  const ultima = n - 1;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const escudoVacio = '<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M12 1l9 3.2v7.3c0 5.6-3.8 10.2-9 12.5-5.2-2.3-9-6.9-9-12.5V4.2L12 1z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/></svg>';

  // ---- Elegir modo según el ancho real disponible ----
  _llaveAnchoPrevio = cont.clientWidth;
  const disponible = Math.max(0, cont.clientWidth - 32); // 16px de padding a cada lado
  const CW_MAX = 250, GX_MAX = 56, GX_MIN = 36, CW_MIN = 200;
  let o = null;
  if (disponible >= 560 || n === 1) {
    if (n * CW_MAX + (n - 1) * GX_MAX <= disponible) {
      o = { CW: CW_MAX, GX: GX_MAX };
    } else {
      const cw = Math.floor((disponible - (n - 1) * GX_MIN) / n);
      if (cw >= CW_MIN) o = { CW: cw, GX: GX_MIN };
    }
  }
  const modoCuadro = !!o;
  if (o) { o.GY = 16; o.HEAD = 40; o.H = hayCancha ? 112 : 94; }

    // Campeón: el ganador de la final (último partido sin título, como "Tercer puesto")
    const final = (res.rondas[ultima].partidos || []).find((m) => !m.titulo) || null;
    const campeon = final && final.ganador && final[final.ganador].ok ? final[final.ganador].nombre : null;
    // Tercer puesto: el ganador del partido titulado "Tercer puesto" (cuando ya se jugó)
    const terPartido = res.rondas.reduce((a, r) => a.concat(r.partidos || []), []).find((m) => /tercer/i.test(m.titulo || ""));
    const tercer = terPartido && terPartido.ganador && terPartido[terPartido.ganador].ok ? terPartido[terPartido.ganador].nombre : null;
    const pastilla = (clase, icono, etiqueta, club) =>
    `<div class="${clase}">${icono} <span>${etiqueta}</span> <img src="${obtenerEscudo(club)}" alt="" onerror="this.style.display='none'" /> <strong>${esc(club)}</strong></div>`;
    const chipCampeon = campeon ? pastilla("llave-campeon", "🏆", `Campeón${res.catId ? " " + esc(res.catId) : ""}:`, campeon) : "";
    const chipTercero = tercer ? pastilla("llave-tercer", "🥉", "Tercer puesto:", tercer) : "";
    // Subcampeón: el que perdió la final
    const ladoSub = final && final.ganador ? (final.ganador === "local" ? "visitante" : "local") : null;
    const subcampeon = campeon && ladoSub && final[ladoSub].ok ? final[ladoSub].nombre : null;
    const chipSub = subcampeon ? pastilla("llave-sub", "🥈", "Subcampeón:", subcampeon) : "";
    const filaPodio = chipSub || chipTercero ? `<div class="llave-podio-fila">${chipSub}${chipTercero}</div>` : "";
    const banner = chipCampeon || filaPodio ? `<div class="llave-podio">${chipCampeon}${filaPodio}</div>` : "";    const fila = (m, lado, esFinal, esTer) => {
    const l = m[lado];
    const gano = m.ganador === lado;
    const clases = "llave-eq" + (gano ? " gana" : "") + (l.ok ? "" : " pend");
    const img = l.ok ? `<img src="${obtenerEscudo(l.nombre)}" alt="" onerror="this.style.visibility='hidden'" />` : escudoVacio;
    const g = lado === "local" ? m.gl : m.gv;
    const pen = lado === "local" ? m.pl : m.pv;
    const hayPen = m.pl != null && m.pv != null;
    const marcaP = hayPen && pen != null ? ` <small>(${pen})</small>` : m.gp === lado && !hayPen ? ' <small title="Ganó por penales">(P)</small>' : "";
    const goles = g == null ? "" : `${g}${marcaP}`;
    const pos = l.etiqueta ? `<span class="llave-pos">${esc(l.etiqueta)}</span> ` : "";
    return `<div class="${clases}">${img}<span class="llave-nom" title="${esc(l.nombre)}">${esFinal && gano ? "🏆 " : esTer && gano ? "🥉 " : ""}${pos}${esc(l.nombre)}</span><span class="llave-gol">${goles}</span></div>`;
  };

  const cuerpoPartido = (m, ri) => {
    const fin = m.gl != null && m.gv != null;
    const conPen = fin && ((m.pl != null && m.pv != null) || !!m.gp);
    const estado = fin ? (conPen ? "Fin (P)" : "Fin") : "";
    const esFinal = ri === ultima && !m.titulo;
    const esTer = /tercer/i.test(m.titulo || "");
    const clase = "llave-partido" + (esFinal ? " final" : "") + (esTer ? " tercero" : "");
    const cab = `<div class="llave-cab"><span>${m.titulo ? `<strong>${esc(m.titulo)}</strong>` : ""}${m.titulo && m.fecha ? " · " : ""}${esc(m.fecha || "")}</span>${estado ? `<span class="llave-estado">${estado}</span>` : ""}</div>`;
    const sede = hayCancha ? `<div class="llave-sede">${m.sede ? "📍 Sede: " + esc(m.sede) : ""}</div>` : "";
    return { clase, esFinal, interior: `${cab}${sede}${fila(m, "local", esFinal, esTer)}${fila(m, "visitante", esFinal, esTer)}` };
  };

  // ================= MODO CUADRO (pantallas anchas) =================
  if (modoCuadro) {
    const L = layoutLlave(res, o);
    let html = "";
    res.rondas.forEach((r, ri) => {
      html += `<div class="llave-titulo" style="left:${ri * (o.CW + o.GX)}px;width:${o.CW}px"><span>${esc(r.nombre || "")}</span></div>`;
    });
    res.rondas.forEach((r, ri) => {
      r.partidos.forEach((m) => {
        const c = cuerpoPartido(m, ri);
        html += `<div class="${c.clase}" style="left:${m.x}px;top:${m.y}px;width:${o.CW}px;height:${o.H}px">${c.interior}</div>`;
      });
    });
    let paths = "";
    res.rondas.forEach((r) => {
      r.partidos.forEach((m) => {
        ["local", "visitante"].forEach((lado) => {
          const ref = m[lado].de;
          const src = ref && L.pos[ref];
          if (!src) return;
          const x1 = src.x + o.CW, y1 = src.y + o.H / 2, x2 = m.x, y2 = m.y + o.H / 2, xm = x1 + o.GX / 2;
          paths += `<path d="M${x1} ${y1} H${xm} V${y2} H${x2}" fill="none" stroke="#8fa3d1" stroke-width="2" />`;
        });
      });
    });
    cont.innerHTML = `${banner}<div class="llave-scroll"><div class="llave-lienzo" style="width:${L.ancho}px;height:${L.alto}px">
      <svg class="llave-svg" width="${L.ancho}" height="${L.alto}">${paths}</svg>${html}</div></div>`;
    return;
  }

  // ================= MODO RONDAS (celular) =================
  const key = String(serie.id);
  const corto = (t) => String(t || "").replace(/\s+de\s+finales?$/i, "");
  let act = window._llaveTabs[key];
  if (act == null || act < 0 || act > ultima) {
    // por defecto: la ronda que se está jugando (la última con resultados; si ya terminó, la siguiente)
    act = 0;
    res.rondas.forEach((r, i) => {
      if (r.partidos.some((m) => m.gl != null && m.gv != null)) {
        act = r.partidos.every((m) => m.gl != null && m.gv != null) && i < ultima ? i + 1 : i;
      }
    });
  }
  const tabs = n > 1
    ? `<div class="llave-tabs" role="tablist">${res.rondas.map((r, i) =>
        `<button type="button" role="tab" class="llave-tab${i === act ? " activo" : ""}" data-i="${i}">${esc(corto(r.nombre))}</button>`).join("")}</div>`
    : "";
  const tarjetas = res.rondas[act].partidos.map((m) => {
    const c = cuerpoPartido(m, act);
    return `<div class="${c.clase}">${c.interior}</div>`;
  }).join("");
  cont.innerHTML = `${banner}${tabs}<div class="llave-lista">${tarjetas}</div>`;
  cont.querySelectorAll(".llave-tab").forEach((b) => {
    b.onclick = () => { window._llaveTabs[key] = Number(b.dataset.i); renderizarLlave(serie, liga); };
  });
}

function actualizarVista() {
  const idLiga = document.getElementById("select-liga").value;
  const idSerie = document.getElementById("select-serie").value;
  const idCat = document.getElementById("select-categoria").value;

  const liga = ZONA_DB.ligas.find((l) => l.id === idLiga);
  if (!liga) return;

  const serie = liga.series.find((s) => s.id === idSerie);
  const listaUl = document.getElementById("lista-clubes");
  const tituloH2 = document.getElementById("titulo-liga");

  const selectTorneo = document.getElementById("select-torneo");

  // Series de torneo único (sin Apertura/Clausura): serie.torneoUnico = true en los datos.
  // Ahí se esconde el selector y se usa siempre el cálculo completo ("anual").
  const unico = esTorneoUnico(serie);
  if (selectTorneo) {
    const cajaTorneo = document.getElementById("barra-torneo") || selectTorneo;
    cajaTorneo.style.display = unico ? "none" : "";
  }
  const torneoActual = unico ? "anual" : selectTorneo ? selectTorneo.value : "anual";
  const nombreTorneo = obtenerNombreTorneo(torneoActual);

  // Titulo dinamico según la categoría y el torneo seleccionado
  if (tituloH2) {
    // Línea grande: la categoría. Línea chica: serie y torneo (la liga ya se ve en el selector)
    tituloH2.textContent = idCat === "general" ? "General de clubes" : `Categoría ${idCat}`;

    const detalle = document.createElement("small");
    detalle.textContent = [serie && serie.nombre, unico ? "" : nombreTorneo.replace("Tabla ", "")]
      .filter(Boolean)
      .join(" · ");
    tituloH2.appendChild(detalle);
  }
// Encabezado de la tabla: "Posiciones · Cat. 2019 · Apertura"
  const tituloTabla = document.getElementById("titulo-tabla");
  if (tituloTabla) {
    tituloTabla.textContent = [
      "Posiciones",
      idCat === "general" ? "General de clubes" : `Cat. ${idCat}`,
      unico ? "" : nombreTorneo.replace("Tabla ", ""),
    ]
      .filter(Boolean)
      .join(" · ");
  }
  // Series de tipo "llave" (cuartos, semifinal, final...): se dibuja el cuadro y se esconde el resto
  const esLlave = !!(serie && serie.tipo === "llave");
  mostrarModoLlave(esLlave);
  if (esLlave) {
    renderizarLlave(serie, liga);
    return;
  }

// Lista de clubes
  if (listaUl) {
    listaUl.innerHTML = "";
    if (serie && serie.clubes) {
      serie.clubes.forEach((club) => {
        const li = document.createElement("li");
        const imgEscudo = obtenerEscudo(club);

        // Agregamos el escudo y el nombre dentro del <li>
        li.innerHTML = `
          <img src="${imgEscudo}" alt="${club}" class="escudo-lista" onerror="this.src='escudos/default.png';" />
          <span>${club}</span>
        `;
        
        // Estilo flexible para alinearlo bonito
        li.style.display = "flex";
        li.style.alignItems = "center";
        li.style.gap = "8px";

        listaUl.appendChild(li);
      });
    }
  }

  // 1. Caso de un único selector de torneo (#select-torneo)
  const tbodyPos = document.getElementById("body-tabla-posiciones");
  if (tbodyPos) {
    const datosTabla = calcularTabla(serie, idCat, liga.puntosPG, torneoActual);
    renderizarTablaEnHTML(tbodyPos, datosTabla, llevaPodio(liga, serie, idCat, torneoActual));
    // 👇 NUEVO: Mostrar la fecha de última actualización de la liga seleccionada
    const divFechaAct = document.getElementById("info-ultima-actualizacion");
    if (divFechaAct) {
      if (liga.ultimaActualizacion) {
        divFechaAct.innerHTML = `<small>📅 Última actualización: ${liga.ultimaActualizacion}</small>`;
      } else {
        divFechaAct.innerHTML = ""; // Si alguna liga no tiene fecha, queda vacío
      }
    }
    renderizarFechas(serie, idCat, "contenedor-fechas", torneoActual);
  }

  // 2. Caso de tablas separadas simultáneamente en el HTML
  const tbodyApertura = document.getElementById("body-tabla-apertura");
  if (tbodyApertura) {
    renderizarTablaEnHTML(
      tbodyApertura,
      calcularTabla(serie, idCat, liga.puntosPG, "apertura"),
      llevaPodio(liga, serie, idCat, "apertura"),
    );
    renderizarFechas(serie, idCat, "contenedor-fechas-apertura", "apertura");
  }

  const tbodyClausura = document.getElementById("body-tabla-clausura");
  if (tbodyClausura) {
    renderizarTablaEnHTML(
      tbodyClausura,
      calcularTabla(serie, idCat, liga.puntosPG, "clausura"),
      llevaPodio(liga, serie, idCat, "clausura"),
    );
    renderizarFechas(serie, idCat, "contenedor-fechas-clausura", "clausura");
  }

  const tbodyAnual = document.getElementById("body-tabla-anual");
  if (tbodyAnual) {
    renderizarTablaEnHTML(
      tbodyAnual,
      calcularTabla(serie, idCat, liga.puntosPG, "anual"),
    );
  }
}

// La página de zona carga app.js DESPUÉS de los datos, así que puede que el DOM ya esté listo.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}
