// Rede de pontos da abertura: começa dispersa e monta uma triquetra.
(() => {
  const canvas = document.getElementById("rede");
  const ctx = canvas.getContext("2d");
  const palco = document.querySelector(".palco");
  const abertura = canvas.parentElement;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: -9999, y: -9999 };

  let largura, altura, pontos, ligacoes;
  let quadro = 0;
  let visivel = true;

  // Desenha a triquetra fora da tela e devolve posições dentro dela.
  // São três semicírculos de raio R, com centros num triângulo de lado R.
  function amostrar() {
    const R = 200;
    const FITA = 40;
    const VAO = 14;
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
    for (let y = 0; y < c.height; y += 3)
      for (let x = 0; x < c.width; x += 3)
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
        raio: i < nos ? 1.6 + Math.random() * 2 : 1,
        alfa: i < nos ? 1 : solto ? 0.35 : 0.45 + Math.random() * 0.45,
      };
    });

    // Liga cada nó aos três vizinhos mais próximos.
    ligacoes = [];
    for (let i = 0; i < nos; i++) {
      const d = (j) => Math.hypot(pontos[i].ax - pontos[j].ax, pontos[i].ay - pontos[j].ay);
      Array.from({ length: nos }, (_, j) => j)
        .filter((j) => j !== i)
        .sort((a, b) => d(a) - d(b))
        .slice(0, 3)
        .forEach((j) => ligacoes.push([pontos[i], pontos[j]]));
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
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 90) {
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
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 0.75;
    for (const [a, b] of ligacoes) {
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 110) continue;
      ctx.globalAlpha = 0.55 * (1 - dist / 110);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.fillStyle = "#fff";
    for (const p of pontos) {
      ctx.globalAlpha = p.alfa;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.raio, 0, 6.29);
      ctx.fill();
    }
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
})();
