import { useEffect, useRef, useState } from "react";
import { LOGIN_URL, MARKET_URL } from "../constants";
import { isCalm } from "../hooks/useScroll";
import { Avatar, Button, Icon, LogoMark } from "./ui";
import { LINES, PHONE_DEPTH, TILES } from "./heroScene";

const VIEW = 1000; // must match the CSS perspective of .space
const clamp = (x) => Math.min(1, Math.max(0, x));
const seg = (x, a, b) => clamp((x - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (x) => x * x * (3 - 2 * x);
const easeOut = (x) => 1 - (1 - x) ** 4;
const easeBack = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;

// Parts of the scroll, from 0 to 1
const FLY = [0, 0.46]; // fly through the photos, up to the phone
const BEATS = [0.44, 0.53, 0.62]; // "See it." "Like it." "Buy it."
const LIGHT = [0.73, 0.86]; // dark turns into the cream page
const HOME = [0.72, 0.85]; // phone glides to its resting place
const BURST = [0.8, 0.93]; // cards jump out of the phone

const HEART = "M12 20s-8-4.9-8-10.7A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8 2.8C20 15.1 12 20 12 20Z";

export default function Hero() {
  const [open, setOpen] = useState(-1);
  const openRef = useRef(-1);
  const section = useRef(null);
  const stage = useRef(null);
  const world = useRef(null);
  const canvas = useRef(null);
  const closeBtn = useRef(null);
  const burst = useRef(null);

  const show = (i) => {
    openRef.current = i;
    setOpen(i);
  };
  const toggle = (i, e) => {
    const next = openRef.current === i ? -1 : i;
    show(next);
    if (next >= 0) burst.current?.(e);
  };

  // An open photo closes with Escape or by scrolling on
  useEffect(() => {
    if (open < 0) return;
    closeBtn.current.focus({ preventScroll: true });
    const from = scrollY;
    const onKey = (e) => e.key === "Escape" && show(-1);
    const onScroll = () => Math.abs(scrollY - from) > 90 && show(-1);
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    const calm = isCalm();
    const html = document.documentElement;
    const el = {};
    stage.current.querySelectorAll("[data-el]").forEach((n) => (el[n.dataset.el] = n));
    const tiles = [...world.current.querySelectorAll(".tile")];
    const lines = [...world.current.querySelectorAll(".fly-line")];
    const cards = [...stage.current.querySelectorAll(".burst-card")];
    const words = [...stage.current.querySelectorAll(".beat")];
    const ctx = canvas.current.getContext("2d");
    const heartPath = new Path2D(HEART);

    let W, H, small, places, rest, center, last;
    let liked = false;
    let frame = 0;
    let visible = true;
    let intro = calm ? 1 : 0;
    let p = -1;
    let cam = 0;
    let hearts = [];
    let stars = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const focus = TILES.map(() => 0);

    function measure() {
      W = stage.current.clientWidth;
      H = stage.current.clientHeight;
      small = W < 1024;
      const unit = W < 700 ? W * 1.9 : Math.min(W, H * 1.9);
      places = TILES.map((t, i) => {
        const [x, y] = (W < 700 && t.phone) || t.at;
        // Opening tiles are placed by where they appear on screen, later ones by where they pass us
        const k = t.opening ? (VIEW + t.depth) / VIEW : 1;
        const width = t.width * unit * k;
        tiles[i].style.width = `${width}px`;
        const [a, b = 1] = t.ratio.split("/");
        return { x: x * W * k, y: y * H * k, width, height: (width * b) / a };
      });

      const w = el.phone.offsetWidth;
      const h = el.phone.offsetHeight;
      rest = { x: el.phone.offsetLeft + w / 2, y: el.phone.offsetTop + h / 2, h };
      // While the words play: centred on wide screens, under the words on phones
      center = small ? { x: W / 2, y: rest.y, scale: 1 } : { x: W / 2, y: H / 2 + 30, scale: Math.min(1.2, (H - 120) / h) };

      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.current.width = W * dpr;
      canvas.current.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: small ? 90 : 190 }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: (0.12 + Math.random() * 0.9) * Math.max(W, H),
        depth: Math.random() * 4000,
        color: Math.random() < 0.3 ? "255,70,105" : "255,225,230",
      }));
    }

    // Light specks that stretch into streaks with speed, plus the heart bursts
    function drawSky(speed, dt, strength) {
      ctx.clearRect(0, 0, W, H);
      if (strength > 0) {
        const streak = Math.min(1500, 10 + Math.abs(speed) * 26);
        const cx = W / 2 - mouse.x * 30;
        const cy = H / 2 - mouse.y * 20;
        ctx.lineCap = "round";
        for (const s of stars) {
          s.depth = (((s.depth - speed - dt * 0.05) % 4000) + 4000) % 4000;
          const near = 300 / (300 + s.depth);
          const far = 300 / (300 + s.depth + streak);
          const dx = Math.cos(s.angle) * s.radius;
          const dy = Math.sin(s.angle) * s.radius;
          ctx.strokeStyle = `rgba(${s.color},${strength * (1 - s.depth / 4000) * 0.8})`;
          ctx.lineWidth = 0.6 + near * 2;
          ctx.beginPath();
          ctx.moveTo(cx + dx * near, cy + dy * near);
          ctx.lineTo(cx + dx * far, cy + dy * far);
          ctx.stroke();
        }
      }
      hearts = hearts.filter((h) => (h.life -= dt / 1100) > 0);
      for (const h of hearts) {
        h.x += (h.vx * dt) / 16;
        h.y += (h.vy * dt) / 16;
        h.vy += dt * 0.011;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.spin * (1 - h.life));
        ctx.scale(h.size, h.size);
        ctx.translate(-12, -13);
        ctx.globalAlpha = Math.min(1, h.life * 2);
        ctx.fillStyle = h.color;
        ctx.fill(heartPath);
        ctx.restore();
      }
    }

    burst.current = (e) => {
      if (calm) return;
      const box = stage.current.getBoundingClientRect();
      const x = e.stageX ?? (e.clientX ? e.clientX - box.left : W / 2);
      const y = e.stageY ?? (e.clientY ? e.clientY - box.top : H / 2);
      for (let i = 0; i < 26; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = 3 + Math.random() * 9;
        hearts.push({
          x,
          y,
          life: 1,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force - 4,
          spin: (Math.random() - 0.5) * 5,
          size: 0.6 + Math.random() * 1.5,
          color: ["#ff2d55", "#ff6b81", "#fff", "#e3304b"][i % 4],
        });
      }
    };

    function drawWorld(now, dt) {
      const opened = openRef.current;
      let anyFocus = 0;
      focus.forEach((f, i) => {
        const target = opened === i ? 1 : 0;
        focus[i] = calm ? target : f + (target - f) * (1 - Math.exp(-dt / 130));
        anyFocus = Math.max(anyFocus, focus[i]);
      });
      const quiet = 1 - anyFocus;
      const sway = calm ? 0 : 1;
      world.current.style.transform = `rotateY(${mouse.x * 7 * quiet}deg) rotateX(${-mouse.y * 5 * quiet}deg)`;

      TILES.forEach((t, i) => {
        const f = focus[i];
        const depth = t.depth - cam;
        const { x, y, width, height } = places[i];
        const fog = seg(depth, 3600, 900) * seg(depth, -820, -420);
        const opacity = mix((0.25 + 0.75 * seg(depth, 2600, 500)) * fog * (1 - 0.85 * anyFocus), 1, f);
        const style = tiles[i].style;
        style.opacity = opacity;
        style.visibility = opacity < 0.02 ? "hidden" : "visible";
        style.pointerEvents = opacity > 0.3 ? "auto" : "none";
        if (opacity < 0.02) return;
        // An opened photo floats to the middle, big enough to enjoy
        const zoom = Math.min((W * 0.8) / width, (H * 0.56) / height);
        const front = VIEW * (1 - 1 / zoom);
        const bob = sway * Math.sin(now / 1500 + i * 1.7) * 14;
        const roll = (1 - f) * (t.tilt + sway * Math.sin(now / 2300 + i) * 2);
        const turn = (1 - f) * clamp(Math.abs(x) / W) * Math.sign(x) * -16;
        style.transform = `translate3d(${mix(x, 0, f)}px, ${mix(y + bob, (-H * 0.07) / zoom, f)}px, ${mix(-depth, front, f)}px) rotateY(${turn}deg) rotateZ(${roll}deg)`;
      });

      el.title.style.transform = `translate3d(0, 0, ${cam}px)`;
      el.title.style.opacity = seg(cam, 430, 60) * seg(intro, 0.1, 0.5) * (1 - 0.9 * anyFocus);
      el.title.style.visibility = cam > 430 ? "hidden" : "visible";
      LINES.forEach((l, i) => {
        const depth = l.depth - cam;
        const opacity = seg(depth, 1500, 500) * seg(depth, -520, -150) * (1 - 0.9 * anyFocus);
        lines[i].style.opacity = opacity;
        lines[i].style.visibility = opacity < 0.01 ? "hidden" : "visible";
        lines[i].style.transform = `translate3d(0, 0, ${-depth}px)`;
      });
      return anyFocus;
    }

    // The phone arrives from far away, plays "See it, like it, buy it", then settles on the page
    function drawPhone(now) {
      const sway = calm ? 0 : 1;
      const away = Math.max(0, PHONE_DEPTH - cam);
      const home = smooth(seg(p, ...HOME));
      const scale = mix((center.scale * VIEW) / (VIEW + away * 1.5), 1, home);
      const wave = Math.sin(now / 1800) * 3;
      const turnY = sway * (mouse.x * 12 + wave - seg(away, 0, 3000) * 62 + Math.sin(Math.PI * home) * 24);
      const turnX = sway * (-mouse.y * 8 + seg(away, 0, 3000) * 14);
      const x = mix(center.x, rest.x, home) - rest.x;
      const y = mix(center.y, rest.y, home) - rest.y;
      el.phone.style.opacity = seg(away, 3000, 1800);
      el.phone.style.visibility = away > 3000 ? "hidden" : "visible";
      el.phone.style.transform = `translate(${x}px, ${y}px) scale(${scale}) perspective(1400px) rotateY(${turnY}deg) rotateX(${turnX}deg)`;

      const leave = seg(p, 0.7, 0.75);
      words.forEach((word, i) => {
        const t = seg(p, BEATS[i], BEATS[i] + 0.05);
        // Phones show one word at a time, above the phone
        const gone = small ? Math.max(leave, i < 2 ? seg(p, BEATS[i + 1] - 0.015, BEATS[i + 1] + 0.01) : 0) : leave;
        const side = i % 2 ? 1 : -1;
        word.style.opacity = seg(t, 0, 0.4) * (1 - gone);
        word.style.transform = small
          ? `translateY(${(1 - easeOut(t)) * 60 - gone * 40}px)`
          : `translateX(${side * ((1 - easeOut(t)) * 160 + gone * 120) - mouse.x * 16}px)`;
      });

      // The heart pops out of the post, and Buy turns into a tick
      const pop = seg(p, BEATS[1], BEATS[1] + 0.05);
      const fade = seg(p, BEATS[1] + 0.05, BEATS[1] + 0.08);
      el.like.style.opacity = seg(pop, 0, 0.15) * (1 - fade);
      el.like.style.transform = `translate(-50%, -50%) scale(${Math.max(0, easeBack(pop)) * (1 + 0.6 * fade)}) rotate(${mix(-24, 0, easeOut(pop))}deg)`;
      if (pop > 0.4 !== liked) {
        liked = !liked;
        if (liked && home === 0) burst.current({ stageX: center.x, stageY: center.y });
      }
      el.phone.dataset.liked = pop > 0.4;
      el.phone.dataset.bought = p > BEATS[2] + 0.04;

      cards.forEach((card, i) => {
        const t = seg(p, BURST[0] + i * 0.02, BURST[1] - 0.04 + i * 0.02);
        const k = easeBack(t);
        const dx = rest.x - card.offsetLeft - card.offsetWidth / 2;
        const dy = rest.y - card.offsetTop - card.offsetHeight / 2;
        const lift = 18 + i * 10;
        const bob = sway * Math.sin(now / 1100 + i * 2) * 6 * t;
        card.style.opacity = seg(t, 0, 0.25);
        card.style.transform = `translate(${dx * (1 - k) + mouse.x * lift}px, ${dy * (1 - k) + mouse.y * lift * 0.6 + bob}px) scale(${mix(0.3, 1, k)}) rotate(${(1 - k) * (i % 2 ? 40 : -40)}deg)`;
      });
      return away;
    }

    function draw(now) {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(50, now - (last ?? now));
      last = now;
      const loading = html.classList.contains("loading") && !html.classList.contains("opening");
      if (!loading) intro = Math.min(1, intro + dt / 2100);

      // Scroll position, eased so the flight feels weightless
      const box = section.current.getBoundingClientRect();
      let goal = clamp(-box.top / (box.height - H));
      if (calm) goal = goal < 0.5 ? 0 : 1; // no flying: just the first and the last picture
      p = p < 0 || calm ? goal : p + (goal - p) * (1 - Math.exp(-dt / 110));
      if (Math.abs(goal - p) < 0.00005) p = goal;

      const before = cam;
      cam = seg(p, ...FLY) * PHONE_DEPTH - (1 - easeOut(intro)) * 3800;
      const speed = calm ? 0 : cam - before;
      const glide = 1 - Math.exp(-dt / 160);
      mouse.x += (mouse.tx - mouse.x) * glide;
      mouse.y += (mouse.ty - mouse.y) * glide;

      const flying = p < FLY[1] + 0.02;
      world.current.style.display = flying ? "" : "none";
      const anyFocus = flying ? drawWorld(now, dt) : 0;
      const away = drawPhone(now);
      if (!calm) drawSky(speed, dt, 0.25 * (1 - seg(p, LIGHT[0], LIGHT[0] + 0.05)) + 0.75 * seg(away, 0, 1500));
      el.hint.style.opacity = seg(p, 0.03, 0) * seg(intro, 0.8, 1) * (1 - anyFocus);

      // Red, then cream, spreads out from behind the phone
      const reach = Math.hypot(Math.max(rest.x, W - rest.x), Math.max(rest.y, H - rest.y)) + 20;
      const red = smooth(seg(p, LIGHT[0], LIGHT[1] - 0.03));
      const cream = smooth(seg(p, LIGHT[0] + 0.03, LIGHT[1]));
      el.red.style.clipPath = `circle(${red * reach}px at ${rest.x}px ${rest.y}px)`;
      el.cream.style.clipPath = `circle(${cream * reach}px at ${rest.x}px ${rest.y}px)`;
      el.glow.style.opacity = (0.75 + Math.min(0.25, Math.abs(speed) / 160)) * (1 - red);
      html.classList.toggle("hero-dark", cream < 0.35 && box.bottom > 70);

      const copy = smooth(seg(p, LIGHT[1] - 0.03, LIGHT[1] + 0.05));
      el.copy.style.opacity = copy;
      el.copy.style.visibility = copy < 0.01 ? "hidden" : "visible";
      el.copy.style.transform = `translateY(${(1 - copy) * 50}px)`;
    }

    const start = () => {
      if (frame || !visible) return;
      last = undefined;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      html.classList.remove("hero-dark");
    };
    const onMove = (e) => {
      if (calm || e.pointerType === "touch") return;
      mouse.tx = (e.clientX / innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / innerHeight) * 2 - 1;
    };

    measure();
    start();
    const resizer = new ResizeObserver(measure);
    resizer.observe(stage.current);
    resizer.observe(el.phone);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    watcher.observe(section.current);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      stop();
      resizer.disconnect();
      watcher.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const item = TILES[open];

  return (
    <>
      <section ref={section} className="relative -mt-[71px] h-[560vh] bg-[#0b0406] motion-reduce:h-[200vh]">
        <div ref={stage} className="sticky top-0 h-svh overflow-hidden text-white">
          <div
            data-el="glow"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,30,75,.6),rgba(150,0,40,.34)_30%,transparent_66%)]"
          />
          <div data-el="red" className="absolute inset-0 bg-brand" />
          <div data-el="cream" className="absolute inset-0 bg-cream" />

          <div className="pointer-events-none absolute inset-0 font-extrabold leading-none tracking-[-0.055em]">
            <p className="beat beat-left top-[26%]">See it.</p>
            <p className="beat beat-right top-[43%] text-[#ff3d5e]">Like it.</p>
            <p className="beat beat-left top-[60%]">Buy it.</p>
          </div>

          {/* The app */}
          <div data-el="phone" className="hero-phone absolute rounded-[42px] border-[8px] border-[#17100f] bg-white p-3 text-ink shadow-[0_0_0_1.5px_#5b4a4c,0_50px_90px_-30px_rgba(60,0,15,.6)] will-change-transform">
            <p className="flex items-center gap-1.5 pb-2.5 text-sm font-extrabold">
              <LogoMark className="h-5 w-5" /> B-Smart <Icon name="bell" className="ml-auto h-4 w-4" />
            </p>
            <p className="flex items-center gap-2 pb-2.5 text-xs font-bold">
              <Avatar n={2} className="h-7 w-7" /> rishi.patra <span className="text-brand">· Follow</span>
            </p>
            <div className="relative">
              <img src="/img/cut/man-orange.webp" alt="Man in an orange overshirt and sunglasses" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold">
                <Icon name="bag" className="h-3.5 w-3.5 text-brand" /> Tap to shop
              </span>
              <span data-el="like" aria-hidden="true" className="absolute left-1/2 top-1/2 opacity-0">
                <Icon name="heart" filled className="h-36 w-36 text-white drop-shadow-[0_10px_40px_rgba(227,48,75,1)]" />
              </span>
            </div>
            <p className="flex gap-3 py-2.5">
              <span className="phone-heart"><Icon name="heart" className="h-5 w-5" /></span>
              <Icon name="chat" className="h-5 w-5" />
              <Icon name="send" className="h-5 w-5" />
              <Icon name="save" className="ml-auto h-5 w-5" />
            </p>
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-cream p-2.5 text-xs leading-tight">
              <p className="font-semibold">
                Orange Overshirt
                <b className="mt-0.5 block text-sm font-extrabold">₹1,499</b>
              </p>
              <span className="phone-buy relative grid h-9 w-20 place-items-center overflow-hidden rounded-xl bg-brand font-bold text-white">
                <span>Buy</span>
                <span className="flex items-center gap-1 bg-green-700">
                  <Icon name="check" className="h-3.5 w-3.5" /> Ordered
                </span>
              </span>
            </div>
          </div>

          {/* Cards that jump out of the phone */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-ink">
            <div className="burst-card burst-bell absolute flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3.5 text-[13px] font-semibold shadow-card">
              <Icon name="bell" className="h-5 w-5 text-brand" /> New from a shop you follow!
            </div>
            <div className="burst-card burst-chat absolute flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-card">
              <Avatar n={5} className="h-9 w-9" />
              <p className="rounded-xl bg-cream px-3 py-2 text-[13px]">Does this come in my size?</p>
            </div>
            <div className="burst-card burst-product absolute hidden w-[200px] rounded-3xl bg-white p-3 shadow-card lg:block">
              <img src="/img/cut/heels.webp" alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <p className="mt-2.5 text-[13px] font-semibold">High Heels</p>
              <p className="font-extrabold">₹1,799</p>
            </div>
          </div>

          <div
            data-el="copy"
            className="absolute inset-x-[4%] top-[86px] text-center text-ink opacity-0 lg:inset-x-auto lg:left-[max(4%,calc(50%-640px))] lg:top-1/2 lg:w-[min(46%,590px)] lg:-translate-y-[46%] lg:text-left"
          >
            <h2 className="text-balance text-[clamp(36px,5.6vw,88px)] font-extrabold leading-[.98] tracking-[-0.045em]">
              Buy straight from <span className="text-brand">the feed.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-relaxed text-muted lg:mx-0 lg:mt-6 lg:text-lg">
              See something you like in a post? Tap it, ask the seller, and order without leaving the app.
            </p>
            <ul className="mt-7 hidden gap-3 font-semibold lg:grid">
              {["Products and bookable services", "Pay with B-Coins, Razorpay or both", "Order updates in the app, by email and on WhatsApp"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-brand text-white">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Button href={LOGIN_URL} className="mt-5 !hidden !px-7 !py-3.5 lg:mt-9 lg:!inline-flex">
              Explore B-Smart <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>

          <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

          {/* Everything that floats in space */}
          <div className="space pointer-events-none absolute inset-0">
            <div ref={world} className="space-world absolute inset-0">
              {TILES.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => toggle(i, e)}
                  aria-label={`Open ${t.name}`}
                  tabIndex={t.opening ? 0 : -1}
                  className="tile space-item"
                >
                  <span className="overflow-hidden rounded-[22px] shadow-[0_30px_80px_-10px_rgba(0,0,0,.8)]">
                    <img src={t.image} alt="" draggable="false" className="w-full object-cover" style={{ aspectRatio: t.ratio }} />
                  </span>
                </button>
              ))}

              <div data-el="title" className="space-item w-[min(94vw,1200px)] text-center">
                <h1 className="text-[clamp(50px,min(8vw,15vh),138px)] font-extrabold leading-[.94] tracking-[-0.055em] [text-shadow:0_4px_50px_rgba(11,4,6,.75)]">
                  Your people.
                  <span className="block text-[#ff3d5e]">Your finds.</span>
                  Your next favourite.
                </h1>
                <p className="mx-auto mt-6 max-w-[620px] text-balance px-3 text-[clamp(15px,1.35vw,21px)] font-medium leading-relaxed text-white/90 [text-shadow:0_2px_16px_rgba(11,4,6,.95)]">
                  B-Smart is a social app and a marketplace in one. Share moments, watch short videos, chat with shops, and buy what you love.
                </p>
                <div className="pointer-events-auto mt-7 flex flex-wrap justify-center gap-3">
                  <Button href={LOGIN_URL} className="!px-7 !py-3.5">
                    Explore B-Smart <Icon name="arrow" className="h-4 w-4" />
                  </Button>
                  <Button href={LOGIN_URL} variant="white" className="!px-7 !py-3.5">
                    Start selling
                  </Button>
                </div>
              </div>

              {LINES.map((l) => (
                <p
                  key={l.text}
                  className="fly-line space-item w-[92vw] text-balance text-center text-[clamp(46px,9vw,150px)] font-extrabold leading-[.95] tracking-[-0.055em] [text-shadow:0_4px_60px_rgba(11,4,6,.8)]"
                >
                  {l.text}
                </p>
              ))}
            </div>
          </div>

          <p data-el="hint" className="scroll-hint pointer-events-none absolute inset-x-0 bottom-3 hidden text-center text-xs font-bold opacity-0 sm:block">
            Scroll to fly in, tap a photo to open it
          </p>

          {item && (
            <div
              role="dialog"
              aria-label={item.name}
              className="absolute inset-x-0 bottom-[7svh] mx-auto flex w-fit max-w-[92%] animate-fade items-center gap-4 rounded-2xl bg-white p-3 pl-5 text-ink shadow-card"
            >
              <p className="text-sm font-bold leading-tight">
                {item.name}
                {item.price && <b className="mt-0.5 block text-base font-extrabold">{item.price}</b>}
              </p>
              <Button href={item.link || MARKET_URL}>
                {item.action || "Shop now"} <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <button ref={closeBtn} onClick={() => show(-1)} aria-label="Close" className="rounded-full p-2 hover:bg-cream">
                <Icon name="close" />
              </button>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
