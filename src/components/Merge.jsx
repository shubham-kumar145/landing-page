import { useRef } from "react";
import useScroll, { isCalm } from "../hooks/useScroll";
import { Icon } from "./ui";

const CARDS = [
  { image: "people/outdoor", side: "social" },
  { image: "cut/handbag", side: "shop", name: "Leather Handbag", price: "₹2,699" },
  { image: "people/laugh", side: "social" },
  { image: "cut/heels", side: "shop", name: "High Heels", price: "₹1,799" },
  { image: "people/yellow-fit", side: "social" },
  { image: "cut/perfume", side: "shop", name: "Eau de Parfum", price: "₹1,299" },
];

const clamp = (x) => Math.min(1, Math.max(0, x));
const seg = (x, a, b) => clamp((x - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (x) => x * x * (3 - 2 * x);
const easeBack = (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;

// Two worlds, social media and marketplace, slide into each other while scrolling
export default function Merge() {
  const section = useRef(null);
  const stage = useRef(null);

  useScroll(
    section,
    (raw) => {
      const p = isCalm() ? 1 : raw;
      const root = stage.current;
      const el = {};
      root.querySelectorAll("[data-m]").forEach((n) => (el[n.dataset.m] = n));
      const W = root.clientWidth;
      const H = root.clientHeight;
      const tall = W < 800; // phones: worlds sit above each other
      const join = smooth(seg(p, 0.2, 0.46));
      const grow = smooth(seg(p, 0.36, 0.56));

      // Panels: first apart, then touching, then filling the screen
      const gap = mix(tall ? 10 : 14, -1, join);
      const edge = mix(tall ? 12 : 24, 0, grow);
      const top = mix(tall ? 80 : 94, 0, grow);
      const round = mix(36, 0, grow);
      const mid = tall ? (top + H - edge) / 2 : W / 2;
      const box = (l, t, r, b) => `inset(${t}px ${W - r}px ${H - b}px ${l}px round ${round}px)`;
      el.social.style.clipPath = tall ? box(edge, top, W - edge, mid - gap / 2) : box(edge, top, mid - gap / 2, H - edge);
      el.shop.style.clipPath = tall ? box(edge, mid + gap / 2, W - edge, H - edge) : box(mid + gap / 2, top, W - edge, H - edge);
      el.blend.style.opacity = grow;

      // Flash where the two sides meet
      const flash = Math.sin(Math.PI * seg(p, 0.4, 0.56));
      el.flash.style.opacity = flash;
      el.flash.style.transform = tall ? `translate(-50%, -50%) rotate(90deg) scale(${0.4 + flash * 2.4}, 1)` : `translate(-50%, -50%) scale(${0.3 + flash * 1.6}, 1)`;

      const away = tall ? seg(p, 0.22, 0.34) : seg(p, 0.3, 0.44);
      const slide = join * (tall ? 60 : W * 0.1);
      el.socialText.style.opacity = el.shopText.style.opacity = 1 - away;
      el.socialText.style.transform = tall ? `translateY(${slide}px)` : `translateX(${slide}px)`;
      el.shopText.style.transform = tall ? `translateY(${-slide}px)` : `translateX(${-slide}px)`;

      // Cards: a pile on each side first, then one shared row, people next to products
      const size = tall ? Math.min(W * 0.27, H * 0.15) : Math.min(W * 0.145, H * 0.31);
      root.querySelectorAll(".merge-card").forEach((card, i) => {
        const social = CARDS[i].side === "social";
        const n = Math.floor(i / 2) - 1; // -1, 0, 1 inside its own pile
        const t = easeBack(seg(p, 0.34 + i * 0.022, 0.58 + i * 0.022));
        const enter = smooth(seg(p, 0.0, 0.1 + i * 0.01));
        const from = tall
          ? { x: n * size * 0.95, y: (social ? -1 : 1) * H * 0.2 + (social ? 60 : 85), r: n * 9 }
          : { x: (social ? -1 : 1) * W * 0.245 + n * size * 0.86, y: H * 0.16 + Math.abs(n) * 22, r: n * 10 };
        const slot = i - 2.5;
        const to = tall
          ? { x: ((i % 3) - 1) * size * 1.12, y: (i < 3 ? -0.02 : 0.2) * H + 85 - 30, r: ((i % 3) - 1) * 4 }
          : { x: slot * size * 1.07, y: H * 0.18 + slot * slot * 7, r: slot * 2.6 };
        card.style.width = `${size}px`;
        card.style.zIndex = t > 0.4 ? i : 10 - Math.abs(n);
        card.style.opacity = 1;
        card.style.transform = `translate(-50%, -50%) translate(${mix(from.x, to.x, t)}px, ${mix(from.y, to.y, t) + (1 - enter) * 70}px) rotate(${mix(from.r, to.r, t)}deg)`;
        const tag = card.querySelector(".merge-tag");
        const show = easeBack(seg(p, 0.64 + i * 0.02, 0.74 + i * 0.02));
        tag.style.opacity = seg(show, 0, 0.5);
        tag.style.transform = `translateX(-50%) scale(${Math.max(0, show)})`;
      });

      const text = smooth(seg(p, 0.54, 0.68));
      el.title.style.opacity = text;
      el.title.style.transform = `translateY(${(1 - text) * 60}px)`;
    },
    { pinned: true, eased: true }
  );

  return (
    <section ref={section} className="relative h-[380vh] motion-reduce:h-svh">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden text-white">
        <div data-m="social" className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_10%,#ff3d7f,#c3165f_45%,#6d0b52)]" />
        <div data-m="shop" className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,#ffb24d,#e8641b_45%,#8f2a0c)]" />
        <div data-m="blend" className="absolute inset-0 bg-[linear-gradient(100deg,#8c0d5c,#d81e53_38%,#e8452c_66%,#e8861b)] opacity-0" />
        <div
          data-m="flash"
          className="absolute left-1/2 top-1/2 h-[170vmax] w-40 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent)] opacity-0 blur-xl"
        />

        <div data-m="socialText" className="absolute left-1/2 top-[105px] w-[86%] -translate-x-1/2 text-center min-[800px]:left-[25%] min-[800px]:top-[17%] min-[800px]:w-[42%]">
          <h2 className="text-[clamp(34px,5.4vw,92px)] font-extrabold leading-none tracking-[-0.05em]">Social media</h2>
          <p className="mt-2 text-[15px] font-medium text-white/90 min-[800px]:mt-4 min-[800px]:text-lg">Posts, short videos, chats and people you follow.</p>
        </div>
        <div data-m="shopText" className="absolute left-1/2 top-[calc(50%+60px)] w-[86%] -translate-x-1/2 text-center min-[800px]:left-[75%] min-[800px]:top-[17%] min-[800px]:w-[42%]">
          <h2 className="text-[clamp(34px,5.4vw,92px)] font-extrabold leading-none tracking-[-0.05em]">Marketplace</h2>
          <p className="mt-2 text-[15px] font-medium text-white/90 min-[800px]:mt-4 min-[800px]:text-lg">Products, services and independent shops.</p>
        </div>

        <div data-m="title" className="absolute inset-x-[5%] top-[12%] text-center opacity-0 min-[800px]:top-[14%]">
          <h2 className="text-balance text-[clamp(38px,6.4vw,108px)] font-extrabold leading-[.96] tracking-[-0.05em]">Why keep them apart?</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-balance text-base font-medium leading-relaxed min-[800px]:mt-6 min-[800px]:text-xl">
            Share a reel, follow a creator, chat with a friend, find a shop and place an order. One app, instead of five.
          </p>
        </div>

        {CARDS.map((c) => (
          <div key={c.image} className="merge-card absolute left-1/2 top-1/2 will-change-transform">
            <img
              src={`/img/${c.image}.webp`}
              alt={c.name || ""}
              className="aspect-[3/4] w-full rounded-[18px] border-[3px] border-white object-cover shadow-[0_30px_60px_-20px_rgba(40,0,20,.7)] min-[800px]:rounded-3xl min-[800px]:border-4"
            />
            <p className="merge-tag absolute -bottom-4 left-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-2 text-xs font-extrabold text-ink opacity-0 shadow-card min-[800px]:px-4 min-[800px]:text-sm">
              {c.price ? (
                <>
                  <Icon name="bag" className="h-4 w-4 text-brand" /> {c.price}
                </>
              ) : (
                <>
                  <Icon name="heart" filled className="h-4 w-4 text-brand" /> Liked
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
