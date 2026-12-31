// pestanas.js - Botones sobre la tabla para cambiar de categoría y torneo sin subir.
// No calcula nada: mueve los mismos selectores de arriba.
// Para desactivarlo, sacá la línea que lo carga en zona.html.
(function () {
  const titulo = document.getElementById("titulo-tabla");
  if (!titulo) return;

  const caja = document.createElement("div");
  caja.className = "pestanas";
  titulo.after(caja);

  function fila(idSelect, texto) {
    const select = document.getElementById(idSelect);
    const div = document.createElement("div");
    div.className = "pestanas-fila";
    Array.from(select.options).forEach((op) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = texto(op);
      if (op.value === select.value) boton.className = "activa";
      boton.addEventListener("click", () => {
        if (select.value === op.value) return;
        const antes = caja.getBoundingClientRect().top;
        select.value = op.value;
        select.dispatchEvent(new Event("change"));
        // Que la pantalla no salte si cambia el alto de lo que está más arriba
        window.scrollBy(0, caja.getBoundingClientRect().top - antes);
      });
      div.appendChild(boton);
    });
    return div;
  }

  function pintar() {
    // Recordar cuánto se había deslizado cada fila
    const posiciones = Array.from(caja.children).map((f) => f.scrollLeft);
    caja.innerHTML = "";
    // Primero el torneo (subrayado) y abajo las categorías (píldoras)
    const barra = document.getElementById("barra-torneo");
    if (barra.style.display !== "none") {
      const torneos = fila("select-torneo", (op) => op.textContent.replace("Tabla ", ""));
      torneos.classList.add("pestanas-torneo");
      caja.appendChild(torneos);
    }
    caja.appendChild(fila("select-categoria", (op) => (op.value === "general" ? "General" : op.value)));
    Array.from(caja.children).forEach((f, i) => (f.scrollLeft = posiciones[i] || 0));
  }

  // app.js reescribe el encabezado cada vez que cambia la tabla: ahí se repintan los botones
  new MutationObserver(pintar).observe(titulo, { childList: true });
  pintar();
})();
