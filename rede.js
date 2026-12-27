// Rede de pontos da abertura: começa dispersa e monta uma triquetra.
(() => {
  const canvas = document.getElementById("rede");
  const ctx = canvas.getContext("2d");
  const palco = document.querySelector(".palco");
  const abertura = canvas.parentElement;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: -9999, y: -9999 };

  let largura, altura, pontos, grandes, grupos, ligacoes;
  let cor = getComputedStyle(canvas).color;
  let quadro = 0;
  let visivel = true;

  // Desenha a triquetra fora da tela e devolve posições dentro dela.
  // São três semicírculos de raio R, com centros num triângulo de lado R.
  function amostrar() {
    const R = 100;
    const FITA = 20;
    const VAO = 7;
    const c = document.createElement("canvas");
    const t = c.getContext("2d", { willReadFrequently: true });
    c.width = 2.3 * R;
    c.height = 2.15 * R;
    t.translate(c.width / 2, 1.3 * R);

    const grau = Math.PI / 180;
    const arcos = [90, 330, 210].map((a) => ({
      x: (Math.cos(a * grau) * R) / Math.sqrt(3),
      y: (Math.sin(a * grau) * R) / Math.sqrt(3),
      meio: a + 180,
    }));
    const arco = ({ x, y, meio }, de, ate) =>
      t.arc(x, y, R, (meio + de) * grau, (meio + ate) * grau);

    t.lineWidth = FITA;
    t.beginPath();
    for (const a of arcos) arco(a, -90, 90);
    t.closePath();
    t.stroke();

    // Em cada cruzamento, abre um vão na fita de baixo e refaz a de cima.
    for (const a of arcos) {
      t.globalCompositeOperation = "destination-out";
      t.lineWidth = FITA + 2 * VAO;
      t.beginPath();
      arco(a, 19, 41);
      t.stroke();
      t.globalCompositeOperation = "source-over";
      t.lineWidth = FITA;
      t.beginPath();
      arco(a, 17, 43);
      t.stroke();
    }

    const { data } = t.getImageData(0, 0, c.width, c.height);
    const dentro = [];
    for (let y = 0; y < c.height; y += 2)
      for (let x = 0; x < c.width; x += 2)
        if (data[(y * c.width + x) * 4 + 3] > 128) dentro.push([x, y]);
    return { dentro, w: c.width, h: c.height };
  }

  function montar() {
    const dpr = Math.min(devicePixelRatio, 2);
    largura = canvas.clientWidth;
    altura = canvas.clientHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const base = canvas.getBoundingClientRect();
    const area = palco.getBoundingClientRect();
    const { dentro, w, h } = amostrar();
    const escala = Math.min((area.width * 0.95) / w, (area.height * 0.85) / h);
    const x0 = area.left - base.left + (area.width - w * escala) / 2;
    const y0 = area.top - base.top + (area.height - h * escala) / 2;

    const nos = largura < 700 ? 110 : 190;
    const total = largura < 700 ? 1000 : 2000;
    const soltos = largura < 700 ? 50 : 130;

    pontos = Array.from({ length: total + soltos }, (_, i) => {
      const x = Math.random() * largura;
      const y = Math.random() * altura;
      const [ax, ay] = dentro[Math.floor(Math.random() * dentro.length)];
      const solto = i >= total;
      return {
        x, y, vx: 0, vy: 0,
        ax: solto ? x : x0 + ax * escala,
        ay: solto ? y : y0 + ay * escala,
        fase: Math.random() * 6.28,
        giro: solto ? 10 : 1.2,
        raio: 1.6 + Math.random() * 2,
      };
    });

    // Separa por tom para desenhar cada grupo de uma vez só.
    grandes = pontos.slice(0, nos);
    const miudos = pontos.slice(nos, total);
    const terco = Math.ceil(miudos.length / 3);
    grupos = [
      [0.35, pontos.slice(total)],
      [0.5, miudos.slice(0, terco)],
      [0.68, miudos.slice(terco, 2 * terco)],
      [0.86, miudos.slice(2 * terco)],
    ];

    // Liga cada nó aos três vizinhos mais próximos.
    ligacoes = [];
    for (const a of grandes) {
      const perto = [];
      for (const b of grandes) {
        if (a === b) continue;
        const d = (a.ax - b.ax) ** 2 + (a.ay - b.ay) ** 2;
        if (perto.length === 3 && d >= perto[2].d) continue;
        perto.push({ b, d });
        perto.sort((p, q) => p.d - q.d);
        perto.length = Math.min(perto.length, 3);
      }
      for (const { b } of perto) ligacoes.push([a, b]);
    }

    if (semMovimento.matches) {
      for (const p of pontos) [p.x, p.y] = [p.ax, p.ay];
      desenhar();
    }
  }

  function mover(tempo) {
    for (const p of pontos) {
      const alvoX = p.ax + Math.cos(tempo / 1400 + p.fase) * p.giro;
      const alvoY = p.ay + Math.sin(tempo / 1700 + p.fase) * p.giro;
      p.vx += (alvoX - p.x) * 0.006;
      p.vy += (alvoY - p.y) * 0.006;
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      if (dx * dx + dy * dy < 8100) {
        const dist = Math.hypot(dx, dy) || 1;
        const forca = (1 - dist / 90) * 1.6;
        p.vx += (dx / dist) * forca;
        p.vy += (dy / dist) * forca;
      }
      p.x += p.vx *= 0.88;
      p.y += p.vy *= 0.88;
    }
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);

    // Quanto mais esticada a ligação, mais apagada: cinco tons bastam.
    const tons = [[], [], [], [], []];
    for (const l of ligacoes) {
      const dist = Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y);
      if (dist < 110) tons[Math.floor(dist / 22)].push(l);
    }
    ctx.strokeStyle = cor;
    ctx.lineWidth = 0.75;
    tons.forEach((grupo, i) => {
      ctx.globalAlpha = 0.5 - i * 0.1;
      ctx.beginPath();
      for (const [a, b] of grupo) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    });

    ctx.fillStyle = cor;
    for (const [alfa, grupo] of grupos) {
      ctx.globalAlpha = alfa;
      for (const p of grupo) ctx.fillRect(p.x - 0.85, p.y - 0.85, 1.7, 1.7);
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (const p of grandes) {
      ctx.moveTo(p.x + p.raio, p.y);
      ctx.arc(p.x, p.y, p.raio, 0, 6.29);
    }
    ctx.fill();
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
  abertura.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  abertura.addEventListener("pointerleave", () => (mouse.x = mouse.y = -9999));

  montar();

  // A rede acompanha a cor do texto quando o tema muda.
  const recolorir = () => {
    cor = getComputedStyle(canvas).color;
    desenhar();
  };
  new MutationObserver(recolorir).observe(document.documentElement, {
    attributeFilter: ["data-tema"],
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", recolorir);
})();
