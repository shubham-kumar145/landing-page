import { useState } from "react";
import { DISCOVER_TABS } from "../constants";
import { Avatar, Container, Heading, Icon, LogoMark, Sparks, Swoosh } from "./ui";

const colours = [
  { name: "Sand", hex: "#e6d6c3" },
  { name: "Black", hex: "#1c1819" },
  { name: "Rose", hex: "#d9aca3" },
];

function Phone() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[44px] border-[7px] border-ink bg-white p-3 shadow-card">
      <div className="flex items-center gap-2 px-1 pt-2 font-extrabold">
        <LogoMark className="h-6 w-6 text-xs" /> B-Smart
        <span className="ml-auto flex gap-2.5">
          <Icon name="search" />
          <Icon name="chat" />
          <Icon name="bell" />
        </span>
      </div>
      <div className="my-3 grid grid-cols-3 border-b border-line text-center text-xs font-semibold">
        <span className="border-b-2 border-brand pb-2">For you</span>
        <span className="pb-2 text-muted">Following</span>
        <span className="pb-2 text-muted">Shops</span>
      </div>
      <div className="mb-2.5 flex items-center gap-2.5">
        <Avatar n={2} />
        <p className="text-[13px] font-bold leading-tight">
          priya.khurana <span className="text-brand">· Follow</span>
          <small className="block text-[11px] font-medium text-muted">3h ago</small>
        </p>
      </div>
      <img src="/img/headphones-post.jpg" alt="Woman enjoying music on over-ear headphones" className="aspect-[6/5] w-full rounded-xl object-cover" />
      <div className="flex gap-3 py-2.5">
        <Icon name="heart" filled className="h-5 w-5 text-brand" />
        <Icon name="chat" />
        <Icon name="send" />
        <Icon name="save" className="ml-auto h-5 w-5" />
      </div>
      <p className="pb-2 text-xs">These headphones are a game changer ⚡</p>
    </div>
  );
}

function ProductCard() {
  const [colour, setColour] = useState(colours[0].name);
  const [added, setAdded] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[250px] sm:mx-0">
      <div className="rounded-2xl bg-white p-3 shadow-card">
        <img src="/img/headphones.jpg" alt="Sand coloured over-ear headphones" className="aspect-[5/4] w-full rounded-xl object-cover" />
        <p className="mt-3 text-sm font-semibold leading-snug">NoiseFit Over-Ear Headphones</p>
        <p className="mt-1 font-extrabold">INR 2499</p>
        <p className="mt-2 text-xs text-muted">Colour: {colour}</p>
        <div className="mt-2 flex gap-2.5">
          {colours.map((c) => (
            <button
              key={c.name}
              onClick={() => setColour(c.name)}
              aria-label={c.name}
              aria-pressed={colour === c.name}
              style={{ background: c.hex }}
              className={`h-7 w-7 rounded-full ring-offset-2 ${colour === c.name ? "ring-2 ring-brand" : ""}`}
            />
          ))}
        </div>
        <button
          onClick={() => setAdded(true)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          <Icon name="bag" className="h-4 w-4" /> Add to bag
        </button>
      </div>

      <div role="status" className="mt-3 min-h-[48px]">
        {added && (
          <div className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-xs font-semibold shadow-card">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-green-700 text-white">
              <Icon name="check" className="h-3 w-3" />
            </span>
            Added to bag!
            <button onClick={() => setAdded(false)} aria-label="Dismiss" className="ml-auto">
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Discover() {
  const [active, setActive] = useState(0);
  const tab = DISCOVER_TABS[active];

  return (
    <section id="discover" className="overflow-hidden py-16 md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div className="reveal">
          <Heading>
            See it. Love it.
            <br />
            Make it yours.
          </Heading>
          <Swoosh className="ml-40" />

          <div className="mt-6 flex max-w-[380px] overflow-hidden rounded-lg border border-[#d8cfc9] bg-white">
            {DISCOVER_TABS.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex-1 border-r border-line py-3 text-sm font-bold last:border-0 ${
                  active === i ? "bg-brand text-white" : "hover:text-brand"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[150px]" aria-live="polite">
            <h3 className="text-xl font-extrabold">
              <span className="text-brand">0{active + 1} /</span> {tab.title}
            </h3>
            <p className="mt-3 max-w-[400px] leading-relaxed text-muted">{tab.text}</p>
          </div>
        </div>

        <div className="reveal relative grid items-center gap-5 sm:grid-cols-[1.35fr_1fr]">
          <Sparks className="absolute -top-8 right-0 hidden sm:block" />
          <Phone />
          <ProductCard />
        </div>
      </Container>
    </section>
  );
}
