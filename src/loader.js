// First-visit loading screen. index.html adds the "loading" class to <html>
// only when this browser has not seen it before; main.jsx then starts this file.
import { LOGO_PIECES, PLAY } from "./logo";

const FILL_START = 950; // ms: logo is assembled, fill begins
const FILL_TIME = 1450; // shortest time the fill can take
const END_TIME = 1450; // press, zoom and reveal
const MAX_WAIT = 8000; // open the site anyway after this long

const clamp = (x) => Math.min(1, Math.max(0, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = (x) => 1 - (1 - x) ** 3;
const easeInOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const easeBack = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;

const markup = `
  <svg aria-hidden="true">
    <defs>
      <linearGradient id="ld-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff383e"/><stop offset=".35" stop-color="#f20a38"/>
        <stop offset=".65" stop-color="#d0002b"/><stop offset="1" stop-color="#a8001e"/>
      </linearGradient>
      <clipPath id="ld-clip"><path data-el="wave"/></clipPath>
    </defs>
    <g data-el="camera">
      <path data-el="bg" fill="url(#ld-red)" fill-rule="evenodd"/>
      <circle data-el="ring" cx="609" cy="571" fill="none" stroke="#fff"/>
      <g data-el="ghost" fill="#fff"></g>
      <g clip-path="url(#ld-clip)"><g data-el="solid" fill="#fff"></g></g>
    </g>
  </svg>
  <div data-el="word" class="loader-word"><b>B-Smart</b><span data-el="percent">0%</span></div>`;

// Real progress of the page: its images and fonts, from 0 to 1.
function trackPage() {
  const state = { total: 1, done: 0 };
  const tick = () => state.done++;
  document.fonts.ready.then(tick, tick);
  for (const img of document.images) {
    if (img.loading === "lazy") continue; // below the fold, loads later
    state.total++;
    if (img.complete) tick();
    else {
      img.addEventListener("load", tick, { once: true });
      img.addEventListener("error", tick, { once: true });
    }
  }
  return () => state.done / state.total;
}

export function runLoader() {
  const html = document.documentElement;
  const site = document.getElementById("root");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const box = document.createElement("div");
  box.className = "loader";
  box.setAttribute("role", "status");
  box.setAttribute("aria-label", "B-Smart is loading");
  box.innerHTML = markup;
  document.body.append(box);
  site.inert = true;

  const el = {};
  box.querySelectorAll("[data-el]").forEach((n) => (el[n.dataset.el] = n));
  const makePieces = (parent) =>
    LOGO_PIECES.map(({ d }) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      parent.append(path);
      return path;
    });
  const ghost = makePieces(el.ghost);
  const solid = makePieces(el.solid);
  const pageProgress = trackPage();

  // t: ms since start, p: fill 0-1, e: ms since the fill finished
  function draw(t, p, e) {
    const W = innerWidth;
    const H = innerHeight;
    const small = Math.min(W, H);
    const base = Math.max(small * 0.34, Math.min(W * 0.5, 240)) / 684;
    const zoom = calm ? 0 : seg(e, 450, 1400);
    const eased = zoom ** 2.2;

    // Camera: zooms into the play triangle until it is bigger than the screen
    const cx = W / 2 - 16 * base * (1 - eased);
    const cy = H * 0.45 - 70 * base * (1 - eased);
    const far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) / 54;
    const s = base * (far / base) ** eased;
    el.camera.setAttribute("transform", `translate(${cx} ${cy}) scale(${s}) translate(-609 -571)`);

    // Red screen, with the play triangle cut out of it while zooming
    const w = (W + 4) / s;
    const h = (H + 4) / s;
    el.bg.setAttribute("d", `M${609 - (cx + 2) / s} ${571 - (cy + 2) / s}h${w}v${h}h${-w}Z${zoom > 0 ? PLAY : ""}`);

    // Liquid fill
    const level = 1010 - p * 730;
    const swell = 15 * Math.sin(Math.PI * p);
    let wave = "";
    for (let x = 300; x <= 960; x += 20) {
      wave += `${wave ? "L" : "M"}${x} ${level + swell * Math.sin(x / 62 + t / 130)}`;
    }
    el.wave.setAttribute("d", `${wave}L960 1100L300 1100Z`);

    // Pieces fly in; the play triangle pops when loading is done
    const pop = calm ? 1 : 1 - 0.16 * Math.sin(Math.PI * seg(e, 50, 200)) + 0.14 * Math.sin(Math.PI * seg(e, 200, 450));
    LOGO_PIECES.forEach(({ from, centre: [x, y] }, i) => {
      const r = i ? seg(t, 120 + i * 95, 720 + i * 95) : seg(t, 0, 520);
      const b = easeBack(r);
      const off = (1 - b) * 300;
      const turn = (i % 2 ? -1 : 1) * (i ? 40 : 90) * (1 - b);
      const size = Math.max(0, i ? 0.6 + 0.4 * b : b * pop);
      const move = `translate(${from[0] * off} ${from[1] * off}) rotate(${turn} ${x} ${y}) translate(${x} ${y}) scale(${size}) translate(${-x} ${-y})`;
      ghost[i].setAttribute("transform", move);
      solid[i].setAttribute("transform", move);
      ghost[i].setAttribute("opacity", p >= 1 ? 0 : clamp(r * 3) * 0.26);
      solid[i].setAttribute("opacity", p <= 0 ? 0 : i ? 1 : 1 - seg(zoom, 0, 0.22));
    });

    const ring = calm ? 0 : seg(e, 180, 750);
    el.ring.setAttribute("r", 120 + easeOut(ring) * 520);
    el.ring.setAttribute("stroke-width", 16 * (1 - ring));
    el.ring.setAttribute("opacity", ring > 0 ? 0.55 * (1 - ring) : 0);

    const wordIn = easeOut(seg(t, 500, 1000));
    el.word.style.top = `${cy + 421 * base + small * 0.05}px`;
    el.word.style.opacity = wordIn * (1 - seg(e, 250, 480));
    el.word.style.transform = `translateY(${(1 - wordIn) * 18}px)`;
    el.percent.textContent = `${Math.floor(p * 100)}%`;

    if (calm) {
      box.style.opacity = 1 - seg(e, 200, 600);
    } else if (e > 0) {
      site.style.transformOrigin = `50% ${scrollY + H * 0.45}px`;
      site.style.transform = `scale(${1.12 - 0.12 * easeOut(seg(e, 500, END_TIME))})`;
    }
  }

  function finish() {
    box.remove();
    site.inert = false;
    site.style.transform = site.style.transformOrigin = "";
    html.classList.remove("loading");
  }

  let last;
  let t = calm ? FILL_START : 0;
  let p = 0;
  let e = 0;
  function frame(now) {
    const dt = last === undefined ? 0 : Math.min(now - last, 50);
    last = now;
    t += dt;
    if (p < 1) {
      const real = t > MAX_WAIT ? 1 : pageProgress();
      const f = seg(t, FILL_START, FILL_START + FILL_TIME);
      const timed = 0.36 * easeInOut(seg(f, 0, 0.36)) + 0.36 * easeInOut(seg(f, 0.3, 0.72)) + 0.28 * easeInOut(seg(f, 0.68, 1));
      // Follow whichever is slower, gliding instead of jumping
      const target = Math.min(timed, real);
      p = Math.max(p, p + (target - p) * Math.min(1, dt / 70));
      if (target >= 1 && p > 0.99) p = 1;
    } else {
      e += dt;
    }
    draw(t, p, e);
    if (e < END_TIME) requestAnimationFrame(frame);
    else finish();
  }
  requestAnimationFrame(frame);
}
