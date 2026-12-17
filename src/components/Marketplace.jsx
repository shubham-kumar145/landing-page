import { useRef } from "react";
import { CATEGORIES, MARKET_URL } from "../constants";
import useScroll, { isCalm } from "../hooks/useScroll";
import { Button, Container, Heading, Icon } from "./ui";

const halls = [
  { image: "products", title: "Products", text: "Fashion, beauty, tech and home finds from independent sellers.", alt: "Clothes on wooden hangers" },
  { image: "services", title: "Services", text: "Book photographers, home help, classes and consultations.", alt: "Photographer at work and a studio shoot" },
];

export default function Marketplace() {
  const photos = useRef(null);

  useScroll(photos, (p) => {
    if (!isCalm()) photos.current.style.setProperty("--drift", `${(p - 0.5) * 90}px`);
  });

  return (
    <section id="marketplace" className="pb-16 md:pb-24">
      <Container>
        <div className="reveal flex flex-wrap items-end justify-between gap-5">
          <Heading>
            Shop things.
            <br />
            Book people.
          </Heading>
          <Button href={MARKET_URL}>
            Browse the marketplace <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>

        <div ref={photos} className="reveal wipe mt-9 grid gap-4 md:grid-cols-2">
          {halls.map((h) => (
            <a key={h.title} href={MARKET_URL} className="group relative flex min-h-[260px] items-end overflow-hidden rounded-3xl bg-ink md:min-h-[340px]">
              <span className="drift absolute inset-x-0 -inset-y-12">
              <img
                src={`/img/platform/${h.image}.webp`}
                alt={h.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="relative p-6 text-white sm:p-8">
                <b className="block text-3xl font-extrabold tracking-tight">{h.title}</b>
                <span className="mt-1.5 block max-w-[340px] text-white/90">{h.text}</span>
              </span>
            </a>
          ))}
        </div>

        <ul className="reveal pop mt-8 grid grid-cols-3 gap-x-3 gap-y-6 lg:grid-cols-9">
          {CATEGORIES.map((c, i) => (
            <li key={c.image} style={{ transitionDelay: `${i * 60}ms` }}>
              <a href={MARKET_URL} className="group block text-center text-sm font-bold leading-tight hover:text-brand">
                <span className="mb-2.5 block overflow-hidden rounded-2xl">
                  <img
                    src={`/img/platform/cat-${c.image}.webp`}
                    alt=""
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
