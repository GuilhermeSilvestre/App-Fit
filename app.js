"use strict";

const links = document.querySelectorAll("[data-page]");

function navigate() {
  const hash = location.hash.slice(1);
  const page = hash === "plano" ? "exercicios" : hash === "cardapio" || hash === "exercicios" ? hash : "painel";
  for (const link of links) {
    const isCurrent = link.dataset.page === page;
    document.getElementById(link.dataset.page).hidden = !isCurrent;
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", navigate);
navigate();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    const notice = document.getElementById("notice");
    notice.hidden = false;
    notice.textContent = "Modo offline indisponível neste navegador.";
  });
}
