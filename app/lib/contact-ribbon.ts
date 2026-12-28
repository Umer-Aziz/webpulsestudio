// The approved Liquid Sapphire prototype: a perspective-projected, shaded ribbon.
type Point = { x: number; y: number; z: number; angle: number };
type Face = { p: Point[]; z: number; light: number };

export function drawContactRibbon(
  ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number, sec: number, twist: number,
) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (w <= 0 || h <= 0) return;
  const scale = Math.min(w / 430, h / 365);
  const phase = sec * .7 + twist;
  function point(t: number, v: number): Point {
    const a = t * 3.9 + phase * .65;
    const centerX = (t - .5) * 420;
    const centerY = 65 * Math.sin(t * Math.PI * 2 - .65) + 35 * Math.cos(phase * .6) - (t - .5) * 180;
    const centerZ = 45 * Math.sin(t * Math.PI * 2 + phase * .45);
    const angle = a + 1.25 * Math.sin(t * Math.PI);
    const halfWidth = 63 + 11 * Math.sin(t * Math.PI);
    const x = centerX + v * halfWidth * Math.cos(angle) * .28;
    const y = centerY + v * halfWidth * Math.cos(angle);
    const z = centerZ + v * halfWidth * Math.sin(angle);
    const perspective = 540 / (540 - z);
    return { x: w * .57 + x * scale * perspective, y: h * .43 + y * scale * perspective, z, angle };
  }
  const N = 100, M = 10;
  // Cache shared vertices; same surface and shading as the approved prototype.
  const vertices = Array.from({length: N + 1}, (_, i) =>
    Array.from({length: M + 1}, (_, j) => point(i / N, -1 + 2 * j / M)));
  const mesh: Face[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const v = -1 + 2 * j / M;
    const p = [vertices[i][j], vertices[i + 1][j], vertices[i + 1][j + 1], vertices[i][j + 1]];
    const facing = Math.abs(Math.sin(p[0].angle + .52));
    const reflection = Math.pow(Math.max(0, Math.cos(p[0].angle * 2 + v * 2.1 + sec * .45)), 13);
    const edge = Math.pow(Math.abs(v + .1), 7) * .14;
    const light = Math.min(1, .14 + facing * .42 + reflection * .66 + edge);
    mesh.push({p, z: p.reduce((sum, vertex) => sum + vertex.z, 0) / 4, light});
  }
  mesh.sort((a, b) => a.z - b.z);
  for (const {p, light} of mesh) {
    const R = Math.round(8 + light * 177), G = Math.round(30 + light * 189), B = Math.round(78 + light * 177);
    const color = `rgb(${R},${G},${Math.min(255, B)})`;
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = .8;
    ctx.fill();
    ctx.stroke();
  }
  for (const j of [0, M]) {
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const p = vertices[i][j];
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = "rgba(174,219,255,.65)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
}

// The renderer is decorative, never owns form state, and stops when offscreen.
export function mountContactRibbon(canvas: HTMLCanvasElement, getStep: () => number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let w = 0, h = 0, dpr = 1, twist = 0, seconds = 0, lastTime = 0;
  let raf = 0, inView = true, stopped = false;
  function paint() {
    if (!ctx) return;
    drawContactRibbon(ctx, w, h, dpr, seconds, twist);
  }
  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    paint();
  }
  function schedule() {
    if (!stopped && !raf && inView && !document.hidden && !reduced.matches) raf = requestAnimationFrame(frame);
  }
  function frame(now: number) {
    raf = 0;
    if (stopped || !inView || document.hidden || reduced.matches) return;
    // Keep the same animation timing as the prototype on all refresh rates.
    const dt = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
    lastTime = now;
    seconds += dt;
    twist += (getStep() * .65 - twist) * (1 - Math.pow(.96, dt * 60));
    paint();
    schedule();
  }
  function sync() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastTime = 0;
    if (reduced.matches) {
      seconds = 0;
      twist = 0;
      paint();
    } else schedule();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const visibility = new IntersectionObserver(entries => {
    inView = entries[0]?.isIntersecting ?? true;
    sync();
  });
  visibility.observe(canvas);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  resize();
  schedule();
  return () => {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    observer.disconnect();
    visibility.disconnect();
    reduced.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}
