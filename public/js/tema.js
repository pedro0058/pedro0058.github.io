// Tema claro ou escuro: segue o sistema até a pessoa escolher no botão.
// Carrega no <head>, antes da página aparecer, para não piscar.
(() => {
  const CHAVE = "tema";
  const raiz = document.documentElement;
  const sistema = matchMedia("(prefers-color-scheme: dark)");
  const doSistema = () => (sistema.matches ? "escuro" : "claro");
  const atual = () => raiz.dataset.tema ?? doSistema();

  const marcar = () => {
    const escuro = atual() === "escuro";
    document.querySelector(".tema")?.setAttribute("aria-pressed", escuro);
    document.querySelector('[name="theme-color"]').content = escuro ? "#000" : "#fff";
  };

  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === "claro" || salvo === "escuro") raiz.dataset.tema = salvo;
  } catch {}

  function trocar() {
    const novo = atual() === "escuro" ? "claro" : "escuro";
    // Escolher o mesmo tema do sistema volta a segui-lo.
    const segue = novo === doSistema();
    if (segue) delete raiz.dataset.tema;
    else raiz.dataset.tema = novo;
    marcar();
    try {
      if (segue) localStorage.removeItem(CHAVE);
      else localStorage.setItem(CHAVE, novo);
    } catch {}
  }

  addEventListener("DOMContentLoaded", marcar);
  sistema.addEventListener("change", marcar);
  addEventListener("click", (e) => {
    if (!e.target.closest?.(".tema")) return;
    const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (suave && document.startViewTransition) document.startViewTransition(trocar);
    else trocar();
  });
})();
