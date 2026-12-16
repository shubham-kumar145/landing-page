import { useEffect, useRef, useState } from "react";
import { FEATURES, LOGIN_URL } from "../constants";
import { Button, Container, Heading, Icon } from "./ui";

const SLIDE_TIME = 5500;

export default function Features() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hover, setHover] = useState(false);
  const tabs = useRef(null);

  // Moves to the next feature by itself until the visitor picks one
  useEffect(() => {
    if (!auto || hover) return;
    const timer = setTimeout(() => setActive((active + 1) % FEATURES.length), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [active, auto, hover]);

  // Keeps the active tab in view on phones, without scrolling the page
  useEffect(() => {
    const row = tabs.current;
    const tab = row.children[active];
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const pick = (i) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section id="features" className="pt-16 md:pt-24">
      <Container>
        <div className="reveal flex flex-wrap items-end justify-between gap-5">
          <Heading>
            One app.
            <br />
            Everything you love.
          </Heading>
          <p className="max-w-[380px] leading-relaxed text-muted">
            Your feed, short videos, shopping, chat and rewards, all in one place. Here's what you'll find inside.
          </p>
        </div>

        <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="reveal">
          <div ref={tabs} className="relative mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                onClick={() => pick(i)}
                aria-pressed={active === i}
                className={`min-h-11 flex-none whitespace-nowrap rounded-lg px-5 text-sm font-bold transition-colors ${
                  active === i ? "bg-ink text-white" : "border border-[#d8cfc9] bg-white hover:text-brand"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* All panels share one grid cell, so the height never jumps */}
          <div className="mt-4 grid overflow-hidden rounded-3xl text-white">
            {FEATURES.map((f, i) => {
              const on = active === i;
              return (
                <article
                  key={f.id}
                  inert={!on}
                  style={{ background: f.bg }}
                  className={`col-start-1 row-start-1 grid content-center items-center gap-8 p-6 transition-opacity duration-700 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:p-14 ${
                    on ? "z-10 opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={`/img/platform/${f.id}.webp`}
                    alt={f.alt}
                    className={`mx-auto w-full max-w-[640px] transition-transform duration-1000 ease-out lg:order-2 ${
                      on ? "translate-y-0 scale-100" : "translate-y-8 scale-90"
                    }`}
                  />
                  <div>
                    <h3 className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-tight">{f.title}</h3>
                    <p className="mt-4 max-w-[440px] leading-relaxed text-white/90">{f.text}</p>
                    <ul className="mt-5 grid gap-2.5 text-sm font-semibold">
                      {f.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <Icon name="check" className="h-5 w-5" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Button href={LOGIN_URL} variant="white" className="mt-7">
                      Try {f.label} <Icon name="arrow" className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
