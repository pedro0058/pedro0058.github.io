// Na página principal (português), leva o visitante ao idioma do navegador.
// Quem escolhe um idioma no seletor tem a escolha lembrada.
(() => {
  const CHAVE = "idioma";
  const raiz = document.documentElement.lang === "pt-BR";

  addEventListener("click", (e) => {
    const link = e.target.closest?.(".idiomas a");
    if (!link) return;
    try {
      localStorage.setItem(CHAVE, link.lang.slice(0, 2));
    } catch {}
  });

  // Buscadores precisam ver a página em português para indexá-la.
  if (!raiz || /bot|crawl|spider/i.test(navigator.userAgent)) return;

  let escolha;
  try {
    escolha = localStorage.getItem(CHAVE);
  } catch {
    return; // Sem como lembrar a escolha, não redireciona.
  }

  const idiomas = ["pt", "en", "es"];
  const doNavegador = navigator.languages
    .map((l) => l.slice(0, 2).toLowerCase())
    .find((l) => idiomas.includes(l));
  const destino = idiomas.includes(escolha) ? escolha : doNavegador ?? "en";
  if (destino !== "pt") location.replace(`${destino}/index.html${location.hash}`);
})();
