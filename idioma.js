// Avisa quando a página existe no idioma do visitante, sem redirecionar: assim
// pessoas e buscadores sempre veem o endereço que abriram.
// A escolha feita no seletor ou no aviso é lembrada.
(() => {
  const CHAVE = "idioma";
  const AVISOS = {
    pt: ["Ver em português", "Fechar"],
    en: ["View in English", "Close"],
    es: ["Ver en español", "Cerrar"],
  };
  const atual = document.documentElement.lang.slice(0, 2);
  const guardar = (idioma) => {
    try {
      localStorage.setItem(CHAVE, idioma);
    } catch {}
  };

  addEventListener("click", (e) => {
    const link = e.target.closest?.(".idiomas a, .aviso a");
    if (link) guardar(link.lang.slice(0, 2));
  });

  // Fecha o menu ao clicar fora ou apertar Esc.
  const menu = () => document.querySelector(".idiomas [open]");
  addEventListener("click", (e) => {
    const aberto = menu();
    if (aberto && !aberto.contains(e.target)) aberto.open = false;
  });
  addEventListener("keydown", (e) => {
    const aberto = menu();
    if (e.key !== "Escape" || !aberto) return;
    aberto.open = false;
    aberto.querySelector("summary").focus();
  });

  // Sugere o idioma preferido quando a página está em outro.
  let escolha;
  try {
    escolha = localStorage.getItem(CHAVE);
  } catch {}
  const doNavegador = navigator.languages
    .map((l) => l.slice(0, 2).toLowerCase())
    .find((l) => l in AVISOS);
  const preferido = escolha in AVISOS ? escolha : doNavegador ?? "en";
  if (preferido === atual) return;

  const [texto, fechar] = AVISOS[preferido];
  const link = document.querySelector(`.idiomas a[lang^="${preferido}"]`).cloneNode();
  link.textContent = texto;
  const botao = document.createElement("button");
  botao.type = "button";
  botao.ariaLabel = fechar;
  botao.textContent = "×";
  const aviso = document.createElement("div");
  aviso.className = "aviso";
  aviso.lang = link.lang;
  aviso.dataset.nosnippet = ""; // Fora dos trechos mostrados pelo Google.
  aviso.append(link, botao);
  botao.addEventListener("click", () => {
    guardar(atual);
    aviso.remove();
  });
  document.body.append(aviso);
})();
