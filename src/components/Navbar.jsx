import { useState } from "react";
import { LOGIN_URL, NAV_LINKS } from "../constants";
import { Button, Container, Logo } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <Container className="flex h-[70px] items-center justify-between">
        <Logo />

        {/* Desktop links */}
        <nav className="hidden gap-8 text-[15px] font-semibold text-muted md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href={LOGIN_URL}>Sign in</Button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            aria-expanded={open}
            className="text-2xl md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col border-t border-line bg-white md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line px-[4%] py-4 font-semibold text-muted hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
