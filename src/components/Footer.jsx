import { LOGIN_URL } from "../constants";
import { Container, Logo } from "./ui";

const SITE = "https://bebsmart.online";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "#features" },
      { label: "Marketplace", href: "#marketplace" },
      { label: "For members", href: "#members" },
      { label: "For vendors", href: "#vendors" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "How it works", href: "#how" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: `${SITE}/contact` },
      { label: "Log in", href: LOGIN_URL },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: `${SITE}/about` },
      { label: "Blog", href: `${SITE}/blog` },
      { label: "Terms", href: `${SITE}/legal/terms` },
      { label: "Privacy", href: `${SITE}/legal/privacy` },
      { label: "Refund policy", href: `${SITE}/legal/refund` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="pt-12 text-sm">
      <Container>
        <div className="grid gap-10 grid-cols-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[340px] leading-relaxed text-muted">
              A social commerce platform that brings people, products and shops together. Connect, discover, chat and shop,
              all in one place.
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <p className="mb-3 font-extrabold">{c.title}</p>
              <ul className="grid gap-2 text-muted">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-brand">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p aria-hidden="true" className="outline-text mt-10 select-none whitespace-nowrap text-center text-[clamp(52px,15.5vw,190px)] font-extrabold leading-none tracking-[-0.04em]">
          B-SMART
        </p>

        <p className="mt-4 border-t border-line py-5 text-muted">© {new Date().getFullYear()} B-Smart. All rights reserved.</p>
      </Container>
    </footer>
  );
}
