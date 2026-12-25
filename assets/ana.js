/* Blodheim sitesi: indirme düğmeleri, sayaçlar, adım listesi, soru grupları. Betik kapalıyken bütün içerik açık görünür. */
(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  // Telefonda "Şimdi indir" doğrudan o telefonun mağazasını açar
  const store = document.body.dataset;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const url = ios ? store.ios : /Android/.test(navigator.userAgent) ? store.play : "";
  if (url) for (const a of $("[data-get]")) a.href = url;

  // Telefon menüsü: bağlantıya dokununca kapanır
  const menu = document.querySelector(".menu");
  menu?.addEventListener("click", (e) => { if (e.target.closest("a")) menu.open = false; });

  const seen = (els, fn, at = 0.25) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.target, e.isIntersecting, io)), { threshold: at });
    els.forEach((el) => io.observe(el));
  };
  seen($("[data-rise]"), (el, on, io) => { if (on) { el.classList.add("up"); io.unobserve(el); } }, 0.1);

  const run = (el, from, to, ms, show) => {
    const t0 = performance.now();
    const f = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      el.textContent = show(Math.round(from + (to - from) * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  if (!calm) seen($("[data-count]"), (el, on, io) => {
    if (on) { io.unobserve(el); run(el, 0, +el.dataset.count, 1200, String); }
  });

  // Örnek savaşçı paneli: görünürken sırayla yeni zafer ve altın
  const panel = document.getElementById("panel");
  if (panel && !calm) {
    const gold = document.getElementById("gold"), wins = document.getElementById("wins");
    const rows = $("tbody tr", panel), fmt = new Intl.NumberFormat(panel.dataset.lang).format;
    let g = +gold.dataset.n, w = +wins.textContent, i = 0, live = false;
    seen([panel], (_, on) => { live = on; }, 0.05);
    setInterval(() => {
      if (!live || document.hidden) return;
      const row = rows[i++ % rows.length];
      rows.forEach((r) => r.classList.toggle("hit", r === row));
      run(gold, g, g += +row.dataset.gold, 900, fmt);
      wins.textContent = String(++w).padStart(4, "0");
    }, 2600);
  }

  // Adım listesi: görünürken kendiliğinden ilerler; üstüne gelince bekler, tıklanınca durur
  const steps = $(".step"), views = $(".viz .v");
  if (steps.length) {
    const box = steps[0].closest(".split");
    let at = 0, auto = !calm;
    const open = (n) => {
      at = n;
      steps.forEach((s, k) => {
        s.classList.toggle("on", k === n);
        s.querySelector("button").setAttribute("aria-expanded", k === n);
      });
      views.forEach((v, k) => v.classList.toggle("on", k === n));
    };
    open(0);
    box.classList.toggle("auto", auto);
    seen([box], (_, on) => box.classList.toggle("wait", !on), 0.3);
    steps.forEach((s, k) => {
      s.querySelector("button").addEventListener("click", () => { auto = false; box.classList.remove("auto"); open(k); });
      s.querySelector(".bar").addEventListener("animationend", () => { if (auto) open((at + 1) % steps.length); });
    });
  }

  // Soru grupları
  const cats = $(".cats button"), groups = $(".qs");
  const pick = (id) => {
    cats.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === id));
    groups.forEach((q) => { q.hidden = q.dataset.cat !== id; });
  };
  if (cats.length) pick("0");
  cats.forEach((b) => b.addEventListener("click", () => pick(b.dataset.cat)));
})();
