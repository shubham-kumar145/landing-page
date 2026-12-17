import { useEffect, useRef, useState } from "react";
import { FEATURES, LOGIN_URL } from "../constants";
import useScroll, { isCalm } from "../hooks/useScroll";
import { SCENES } from "./FeatureScenes";
import { Button, Container, Heading, Icon } from "./ui";

const STEP = 55; // scroll distance per feature, in vh
const NAV = 70;

export default function Features() {
  const [{ active, before }, setShown] = useState({ active: 0, before: -1 });
  const [pinned, setPinned] = useState(false);
  const track = useRef(null);
  const box = useRef(null);
  const tabs = useRef(null);

  const show = (i) => setShown((s) => (s.active === i ? s : { active: i, before: s.active }));

  // Only stays in place while scrolling when everything fits on the screen
  useEffect(() => {
    const check = () => setPinned(!isCalm() && box.current.offsetHeight + NAV + 16 <= innerHeight);
    const watcher = new ResizeObserver(check);
    watcher.observe(box.current);
    addEventListener("resize", check);
    return () => {
      watcher.disconnect();
      removeEventListener("resize", check);
    };
  }, []);

  useScroll(
    track,
    (p) => {
      if (pinned) show(Math.min(FEATURES.length - 1, Math.floor(p * FEATURES.length)));
    },
    { pinned: true }
  );

  // Keeps the active tab in view on phones, without scrolling the page
  useEffect(() => {
    const row = tabs.current;
    const tab = row.children[active];
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const pick = (i) => {
    if (!pinned) return show(i);
    const { top, height } = track.current.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((i + 0.5) / FEATURES.length) * (height - innerHeight), behavior: "smooth" });
  };

  return (
    <section id="features" className="pt-20 md:pt-32">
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
      </Container>

      <div ref={track} style={pinned ? { height: `${100 + STEP * FEATURES.length}vh` } : undefined}>
        <div className={pinned ? "sticky top-0 flex h-screen items-center" : "pt-8"} style={pinned ? { paddingTop: NAV } : undefined}>
          <Container>
            <div ref={box}>
              <div ref={tabs} className="relative flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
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
                  const Scene = SCENES[f.id];
                  return (
                  <article
                    key={f.id}
                    inert={active !== i}
                    data-state={active === i ? "on" : before === i ? "under" : "off"}
                    style={{ background: f.bg }}
                    className="feature col-start-1 row-start-1 grid content-center items-center gap-5 p-5 sm:p-10 lg:h-[calc(100svh-210px)] lg:max-h-[760px] lg:min-h-[480px] lg:grid-cols-[1fr_1.4fr] lg:gap-10 lg:p-12"
                  >
                    <div role="img" aria-label={f.alt} className="scene feature-art lg:order-2">
                      <Scene />
                    </div>
                    <div className="feature-copy">
                      <h3 className="text-[clamp(26px,3.8vw,60px)] font-extrabold leading-[1.02] tracking-tight">{f.title}</h3>
                      <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-white/90 lg:mt-5 lg:text-lg">{f.text}</p>
                      <ul className="mt-4 grid gap-2 text-sm lg:mt-6 lg:gap-3 lg:text-base font-semibold">
                        {f.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5">
                            <Icon name="check" className="h-5 w-5" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <Button href={LOGIN_URL} variant="white" className="mt-5 w-fit lg:mt-8">
                        Try {f.label} <Icon name="arrow" className="h-4 w-4" />
                      </Button>
                    </div>
                  </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
