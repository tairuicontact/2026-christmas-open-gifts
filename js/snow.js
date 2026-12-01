/* =========================================================
   全畫面飄雪
   想調整：改下面 SNOW 裡的數字就好
   ========================================================= */
(() => {
  "use strict";

  const SNOW = {
    density: 14000,   // 每多少平方像素一片雪（數字越小雪越多）
    maxFlakes: 140,   // 最多幾片
    minSize: 1.5,     // 雪花半徑（px）
    maxSize: 4.5,
    speed: 0.6,       // 落下速度倍率
    wind: 0.25,       // 往右飄的程度（負數往左）
    opacity: 0.9,
  };

  const canvas = document.getElementById("snow");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { canvas.remove(); return; }

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, flakes = [], running = true, edge = "transparent";

  const rand = (a, b) => a + Math.random() * (b - a);

  const makeFlake = (startAnywhere) => {
    const r = rand(SNOW.minSize, SNOW.maxSize);
    return {
      x: rand(0, w),
      y: startAnywhere ? rand(0, h) : rand(-40, -10),
      r,
      vy: (0.35 + r * 0.18) * SNOW.speed,     // 大片的掉比較快（看起來比較近）
      swing: rand(0.6, 1.6),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.55, 1) * SNOW.opacity,
    };
  };

  const readEdge = () => {
    edge = getComputedStyle(document.documentElement).getPropertyValue("--snow-edge").trim() || "transparent";
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.min(SNOW.maxFlakes, Math.round((w * h) / SNOW.density));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  };

  let last = performance.now();
  const tick = (now) => {
    if (!running) return;
    const dt = Math.min((now - last) / 16.67, 3);   // 以 60fps 為基準，掉幀時也維持速度
    last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = edge;
    ctx.lineWidth = 1;
    for (const f of flakes) {
      f.phase += 0.012 * dt;
      f.y += f.vy * dt;
      f.x += (Math.sin(f.phase) * 0.35 * f.swing + SNOW.wind) * dt;
      if (f.y - f.r > h) Object.assign(f, makeFlake(false));
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      if (edge !== "transparent") ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  };

  // 分頁切到背景時暫停，省電
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(tick); }
  });
  window.addEventListener("resize", resize);
  // 換背景色時重新讀雪花外框色
  new MutationObserver(readEdge).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  readEdge();
  resize();
  requestAnimationFrame(tick);
})();
