// Aparición suave al hacer scroll
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
let observador = null;

if (!sinMovimiento && "IntersectionObserver" in window) {
  observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) {
        e.target.classList.remove("oculto");
        observador.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });
}

window.observar = (el, demora = 0) => {
  if (!observador) return;
  el.classList.add("aparece", "oculto");
  el.style.transitionDelay = demora + "ms";
  observador.observe(el);
};

document.querySelectorAll(".aparece").forEach((el) => {
  if (!observador) return;
  el.classList.add("oculto");
  observador.observe(el);
});
