// Rede de pontos da abertura: uma faixa fechada, em 3D, que começa como
// círculo, torce numa fita de Moebius e se desdobra numa triquetra.
//
// Cada ponto tem um lugar fixo na faixa: u, o ângulo ao longo dela, e v, a
// posição na largura (-1 a 1). As formas são funções de (u, v), então uma vira
// a outra sem embaralhar. A unidade é o raio dos arcos da triquetra.
(() => {
  // Roteiro, em ms.
  const INICIO_MOEBIUS = 2200;
  const DURACAO_MOEBIUS = 2000;
  const INICIO_TRIQUETRA = 6000;
  const DURACAO_TRIQUETRA = 3800;
  const FIM = INICIO_TRIQUETRA + DURACAO_TRIQUETRA;

  // Formas.
  const RAIO_ANEL = 0.82;
  const LARGURA_MOEBIUS = 0.33;
  const LARGURA_FITA = 0.1;
  const VAO = 0.06; // Respiro de cada lado da fita que passa por baixo.
  const CENTRO_Y = 0.22; // A triquetra é mais alta que funda: desce para centrar.

  const FIO = 0.35; // Fração da torção em que o anel é só um fio.

  // Câmera.
  const DISTANCIA = 3.4;
  const INCLINACAO = Math.PI / 3;

  // Física, por quadro de 1/60 s; mover() ajusta ao ritmo real da tela.
  const QUADRO = 1000 / 60;
  const MOLA = 0.008;
  const ATRITO = 0.87;
  const RAIO_MOUSE = 90;
  const FORCA_MOUSE = 1.6;

  // Desenho.
  const LIGACAO_MAX = 110;
  const TONS = 5;

  const canvas = document.getElementById("rede");
  const ctx = canvas.getContext("2d");
  const palco = document.querySelector(".palco");
  const abertura = canvas.parentElement;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: -9999, y: -9999 };
  const olhar = { x: 0, y: 0, alvoX: 0, alvoY: 0 };

  let largura, altura, centro, escala;
  let pontos = [];
  let ligacoes = [];
  let cor = getComputedStyle(canvas).color;
  let decorrido = 0;
  let anterior = 0;
  let quadro = 0;
  let visivel = true;

  const limitar = (x) => Math.min(1, Math.max(0, x));
  const suavizar = (x) => x * x * x * (x * (6 * x - 15) + 10);
  const misturar = (a, b, t) => a + (b - a) * t;

  /* Formas: (u, v) -> [x, y, z] */

  function circulo(u, v) {
    const r = RAIO_ANEL + v * LARGURA_FITA;
    return [Math.cos(u) * r, Math.sin(u) * r, 0];
  }

  function moebius(u, v) {
    const r = RAIO_ANEL + v * LARGURA_MOEBIUS * Math.cos(u / 2);
    return [Math.cos(u) * r, Math.sin(u) * r, v * LARGURA_MOEBIUS * Math.sin(u / 2)];
  }

  // Três semicírculos de raio 1, com centros num triângulo de lado 1.
  const ARCOS = [90, 330, 210].map((graus) => {
    const a = (graus * Math.PI) / 180;
    return { x: Math.cos(a) / Math.sqrt(3), y: Math.sin(a) / Math.sqrt(3), meio: a + Math.PI };
  });

  // O quarto valor é a visibilidade: some onde a fita passa por baixo de outra.
  function triquetra(u, v) {
    const terco = (2 * Math.PI) / 3;
    const s = (Math.PI / 2 - u) / terco;
    const i = Math.round(s);
    const w = (s - i) * 2; // Posição no arco: -1 e 1 são as pontas.
    const arco = ARCOS[((i % 3) + 3) % 3];
    const deCima = ARCOS[(((i + 1) % 3) + 3) % 3];

    const r = 1 + v * LARGURA_FITA;
    // Quanto maior o raio, mais longe os arcos vizinhos se encontram.
    const angulo = w * (Math.PI / 6 + Math.acos(0.5 / r));
    const x = arco.x + Math.cos(arco.meio + angulo) * r;
    const y = arco.y + Math.sin(arco.meio + angulo) * r;
    // Em cada arco, um cruzamento passa por baixo (-30°) e outro por cima (30°).
    const z = Math.sin(3 * angulo) * Math.cos(angulo);

    let visibilidade = 1;
    if (Math.abs(angulo + Math.PI / 6) < 0.45) {
      const distancia = Math.abs(Math.hypot(x - deCima.x, y - deCima.y) - 1);
      visibilidade = limitar((distancia - LARGURA_FITA - VAO) / 0.03);
    }
    return [x, y + CENTRO_Y, z, visibilidade];
  }

  /* Cena: o que muda com o tempo e vale para todos os pontos */

  function montarCena() {
    const moeb = suavizar(limitar((decorrido - INICIO_MOEBIUS) / DURACAO_MOEBIUS));
    const triq = limitar((decorrido - INICIO_TRIQUETRA) / DURACAO_TRIQUETRA);
    const pronta = suavizar(triq);
    const falta = Math.max(0, FIM - decorrido) / 1000;
    const calma = semMovimento.matches ? 0 : pronta;
    const pitch =
      INCLINACAO * moeb * (1 - pronta) + calma * 0.12 * Math.sin(decorrido / 2300) - olhar.y * 0.3;
    const yaw = calma * 0.2 * Math.sin(decorrido / 3100) + olhar.x * 0.4;
    const giro = -0.045 * falta * falta; // Desacelera até parar alinhado.
    return {
      moeb,
      triq,
      // Auge do desdobramento: a câmera se aproxima e os fios se afastam.
      auge: Math.sin(Math.PI * pronta),
      // Os pontos correm pela faixa e aceleram ao desdobrar.
      fluxo: decorrido * 0.00005 + pronta * 1.5,
      cosG: Math.cos(giro),
      sinG: Math.sin(giro),
      cosP: Math.cos(pitch),
      sinP: Math.sin(pitch),
      cosY: Math.cos(yaw),
      sinY: Math.sin(yaw),
    };
  }

  function posicaoNaFaixa(p, cena) {
    const u = p.u + cena.fluxo;
    // As pontas da triquetra saem primeiro; os lados se cruzam depois.
    const atraso = 0.15 * (1 - Math.cos(3 * (u - Math.PI / 6)));
    const t = suavizar(limitar(cena.triq * 1.3 - atraso));

    // O anel afina até virar um fio e só então se abre como fita: assim não
    // aparece emenda onde a meia-volta da fita de Moebius se fecha.
    let [x, y, z] =
      cena.moeb < FIO
        ? circulo(u, p.v * (1 - cena.moeb / FIO))
        : moebius(u, (p.v * (1 - t) * (cena.moeb - FIO)) / (1 - FIO));
    let visibilidade = 1;

    if (t > 0) {
      const q = triquetra(u, p.v);
      x = misturar(x, q[0], t);
      y = misturar(y, q[1], t);
      z = misturar(z, q[2] * (0.12 + 0.45 * cena.auge), t);
      visibilidade = misturar(1, q[3], limitar((t - 0.7) / 0.3));
    }
    return [x, y, z, visibilidade];
  }

  // Leva o ponto da faixa para a tela e guarda destino, tamanho e brilho.
  function projetar(p, cena) {
    if (p.solto) {
      const perto = 1 + cena.auge * 0.35 * p.fundo;
      p.alvoX = centro.x + (p.u * largura - centro.x) * perto - olhar.x * 40 * p.fundo;
      p.alvoY = centro.y + (p.v * altura - centro.y) * perto - olhar.y * 40 * p.fundo;
      return;
    }
    const [x, y, z, visibilidade] = posicaoNaFaixa(p, cena);
    const xg = x * cena.cosG - y * cena.sinG;
    const yg = x * cena.sinG + y * cena.cosG;
    const yp = yg * cena.cosP - z * cena.sinP;
    const zp = yg * cena.sinP + z * cena.cosP;
    const xy = xg * cena.cosY + zp * cena.sinY;
    const zy = zp * cena.cosY - xg * cena.sinY;

    const zoom = (DISTANCIA / (DISTANCIA - zy)) * (1 + 0.12 * cena.auge);
    p.alvoX = centro.x + xy * zoom * escala;
    p.alvoY = centro.y + yp * zoom * escala;
    p.zoom = zoom;
    p.brilho = visibilidade * limitar(p.tom + zy * 0.55);
  }

  /* Montagem */

  function dimensionar() {
    const dpr = Math.min(devicePixelRatio, 2);
    largura = canvas.clientWidth;
    altura = canvas.clientHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const base = canvas.getBoundingClientRect();
    const area = palco.getBoundingClientRect();
    centro = {
      x: area.left - base.left + area.width / 2,
      y: area.top - base.top + area.height / 2,
    };
    escala = Math.min((area.width * 0.95) / 2.3, (area.height * 0.85) / 2.15);
  }

  // Nós são os pontos maiores, ligados entre si; soltos vagam pelo fundo.
  function criarPontos({ nos, miudos, soltos }) {
    const criar = (tipo) => ({
      tipo,
      solto: tipo === "solto",
      // Soltos usam u e v como posição na tela, de 0 a 1.
      u: Math.random() * (tipo === "solto" ? 1 : 2 * Math.PI),
      v: tipo === "solto" ? Math.random() : Math.random() * 2 - 1,
      x: Math.random() * largura,
      y: Math.random() * altura,
      vx: 0,
      vy: 0,
      fase: Math.random() * 2 * Math.PI,
      fundo: Math.random(),
      raio: tipo === "no" ? 1.6 + Math.random() * 2 : 0.95,
      tom: tipo === "no" ? 0.95 : 0.45 + Math.random() * 0.4,
      zoom: 1,
      brilho: 0.35,
    });
    pontos = [
      ...Array.from({ length: nos }, () => criar("no")),
      ...Array.from({ length: miudos }, () => criar("miudo")),
      ...Array.from({ length: soltos }, () => criar("solto")),
    ];
  }

  // Liga cada nó aos três vizinhos mais próximos na triquetra.
  function ligarNos() {
    const nos = pontos.filter((p) => p.tipo === "no");
    const lugar = new Map(nos.map((p) => [p, triquetra(p.u, p.v)]));
    const distancia = (a, b) => {
      const [ax, ay] = lugar.get(a);
      const [bx, by] = lugar.get(b);
      // Fios que só se cruzam não são vizinhos: exige proximidade na faixa.
      const du = Math.abs(a.u - b.u);
      const naFaixa = Math.min(du, 2 * Math.PI - du) < 0.5;
      return naFaixa ? Math.hypot(ax - bx, ay - by) : Infinity;
    };
    ligacoes = nos.flatMap((a) =>
      nos
        .filter((b) => b !== a)
        .map((b) => ({ b, d: distancia(a, b) }))
        .filter(({ d }) => d < Infinity)
        .sort((p, q) => p.d - q.d)
        .slice(0, 3)
        .map(({ b }) => [a, b]),
    );
  }

  function montar() {
    dimensionar();
    const quantos =
      largura < 700
        ? { nos: 110, miudos: 890, soltos: 50 }
        : { nos: 190, miudos: 1810, soltos: 130 };
    if (pontos.length !== quantos.nos + quantos.miudos + quantos.soltos) {
      criarPontos(quantos);
      ligarNos();
    }
    if (semMovimento.matches) mostrarParada();
  }

  // Sem movimento: a triquetra pronta, num quadro só.
  function mostrarParada() {
    decorrido = FIM;
    olhar.x = olhar.y = olhar.alvoX = olhar.alvoY = 0;
    const cena = montarCena();
    for (const p of pontos) {
      projetar(p, cena);
      p.x = p.alvoX;
      p.y = p.alvoY;
    }
    desenhar();
  }

  /* Animação */

  function mover(tempo) {
    // Pausas (aba oculta, abertura fora da tela) não contam.
    const dt = Math.min(Math.max(tempo - anterior, 0), 50);
    anterior = tempo;
    decorrido += dt;
    const passo = dt / QUADRO;
    const atrito = ATRITO ** passo;

    olhar.x += (olhar.alvoX - olhar.x) * (1 - 0.95 ** passo);
    olhar.y += (olhar.alvoY - olhar.y) * (1 - 0.95 ** passo);

    const cena = montarCena();
    for (const p of pontos) {
      projetar(p, cena);
      const vagar = p.solto ? 10 : 1.2;
      const alvoX = p.alvoX + Math.cos(tempo / 1400 + p.fase) * vagar;
      const alvoY = p.alvoY + Math.sin(tempo / 1700 + p.fase) * vagar;
      p.vx += (alvoX - p.x) * MOLA * passo;
      p.vy += (alvoY - p.y) * MOLA * passo;

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const distancia = Math.hypot(dx, dy) || 1;
      if (distancia < RAIO_MOUSE) {
        const forca = (1 - distancia / RAIO_MOUSE) * FORCA_MOUSE * passo;
        p.vx += (dx / distancia) * forca;
        p.vy += (dy / distancia) * forca;
      }
      p.vx *= atrito;
      p.vy *= atrito;
      p.x += p.vx * passo;
      p.y += p.vy * passo;
    }
  }

  // Agrupa por tom para desenhar cada grupo de uma vez só.
  function agrupar(itens, forca) {
    const grupos = Array.from({ length: TONS }, () => []);
    for (const item of itens) {
      const tom = Math.ceil(forca(item) * TONS) - 1;
      if (tom >= 0) grupos[Math.min(tom, TONS - 1)].push(item);
    }
    return grupos;
  }

  function desenharLigacoes() {
    // Quanto mais esticada a ligação, mais apagada.
    const forca = ([a, b]) =>
      (1 - Math.hypot(a.x - b.x, a.y - b.y) / LIGACAO_MAX) * Math.min(a.brilho, b.brilho);
    ctx.lineWidth = 0.75;
    agrupar(ligacoes, forca).forEach((grupo, i) => {
      ctx.globalAlpha = ((i + 1) / TONS) * 0.55;
      ctx.beginPath();
      for (const [a, b] of grupo) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    });
  }

  function desenharPontos() {
    agrupar(pontos, (p) => p.brilho).forEach((grupo, i) => {
      ctx.globalAlpha = (i + 1) / TONS;
      ctx.beginPath();
      for (const p of grupo) {
        const r = p.raio * p.zoom;
        if (p.tipo === "no") {
          ctx.moveTo(p.x + r, p.y);
          ctx.arc(p.x, p.y, r, 0, 2 * Math.PI);
        } else ctx.rect(p.x - r, p.y - r, 2 * r, 2 * r);
      }
      ctx.fill();
    });
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = ctx.fillStyle = cor;
    desenharLigacoes();
    desenharPontos();
    ctx.globalAlpha = 1;
  }

  function animar(tempo) {
    mover(tempo);
    desenhar();
    quadro = requestAnimationFrame(animar);
  }

  // Só gasta processamento com a abertura na tela.
  function atualizar() {
    cancelAnimationFrame(quadro);
    if (visivel && !semMovimento.matches) quadro = requestAnimationFrame(animar);
  }

  /* Eventos */

  new ResizeObserver(() => {
    if (canvas.clientWidth !== largura || canvas.clientHeight !== altura) montar();
  }).observe(canvas);
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    atualizar();
  }).observe(abertura);
  semMovimento.addEventListener("change", () => {
    montar();
    atualizar();
  });

  // O mouse afasta os pontos próximos e inclina a cena.
  abertura.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    olhar.alvoX = (mouse.x / r.width) * 2 - 1;
    olhar.alvoY = (mouse.y / r.height) * 2 - 1;
  });
  abertura.addEventListener("pointerleave", () => {
    mouse.x = mouse.y = -9999;
    olhar.alvoX = olhar.alvoY = 0;
  });

  // A rede acompanha a cor do texto quando o tema muda.
  const recolorir = () => {
    cor = getComputedStyle(canvas).color;
    desenhar();
  };
  new MutationObserver(recolorir).observe(document.documentElement, {
    attributeFilter: ["data-tema"],
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", recolorir);

  montar();
})();
