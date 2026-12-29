// Botón fijo para regresar a la portada desde cualquier parte de una guía.
(function () {
  const estilo = document.createElement("style");
  estilo.textContent = `
    .volver-inicio {
      position: fixed; z-index: 40;
      left: calc(1rem + env(safe-area-inset-left, 0px));
      bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
      display: inline-flex; align-items: center; gap: 0.5rem;
      min-height: 48px; padding: 0 1.15rem; border-radius: 0.25rem;
      background: #17181a; color: #faf9f5; border: 1.5px solid #faf9f5;
      font: 700 1rem/1 'Plus Jakarta Sans', system-ui, sans-serif; text-decoration: none;
    }
    .volver-inicio:hover { background: #1f4e5f; }
    .volver-inicio:focus-visible { outline: 3px solid #f2b705; outline-offset: 2px; }
    body { padding-bottom: 5rem !important; }
    @media print { .volver-inicio { display: none; } }`;
  document.head.append(estilo);
  const enlace = document.createElement("a");
  enlace.className = "volver-inicio";
  enlace.href = "index.html";
  enlace.setAttribute("aria-label", "Volver a la página de inicio");
  enlace.innerHTML = '<span aria-hidden="true">←</span> Inicio';
  document.body.prepend(enlace);
})();
