import { LOGIN_URL } from "../constants";
import { Button, Container, SectionHead } from "./ui";

const cards = [
  {
    dark: false,
    badge: "Members",
    title: "Connect and shop smarter",
    text: "A social feed that also helps you find and buy great products.",
    points: [
      "Follow friends and your favorite shops",
      "Find new products through real posts",
      "Buy straight from the feed",
      "Chat with vendors before you buy",
    ],
    cta: "Join as a member",
  },
  {
    dark: true,
    badge: "Vendors",
    title: "Promote and grow your business",
    text: "Reach buyers where they already spend their time.",
    points: [
      "Set up your own store page",
      "Turn posts into product listings",
      "Build followers who come back to buy",
      "Talk with customers directly",
    ],
    cta: "Start selling",
  },
];

export default function Audience() {
  return (
    <section id="who" className="bg-cream py-[72px] md:py-24">
      <Container>
        <SectionHead
          eyebrow="Built for everyone"
          title="For members and for vendors"
          text="Join to connect and shop, or open a store and grow your business."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.badge}
              className={`reveal rounded-3xl px-6 py-8 sm:px-9 sm:py-10 ${
                c.dark ? "bg-ink text-white" : "border border-line bg-white"
              }`}
            >
              <span
                className={`mb-5 inline-block rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider ${
                  c.dark ? "bg-brand text-white" : "bg-brand-soft text-brand"
                }`}
              >
                {c.badge}
              </span>
              <h3 className="mb-3 text-[28px] font-bold tracking-tight">{c.title}</h3>
              <p className={`mb-6 ${c.dark ? "text-[#c9c7d1]" : "text-muted"}`}>{c.text}</p>
              <ul className="mb-8 grid gap-3">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 font-medium">
                    <span
                      className={`mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-xs font-extrabold ${
                        c.dark ? "bg-brand/25 text-brand-light" : "bg-brand-soft text-brand"
                      }`}
                    >
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button href={LOGIN_URL} variant={c.dark ? "white" : "primary"}>
                {c.cta}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
