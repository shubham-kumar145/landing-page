import { useState } from "react";
import { LOGIN_URL, NAV_LINKS } from "../constants";
import { Button, Container, Icon, Logo } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <Container className="flex h-[70px] items-center justify-between gap-3">
        <Logo />

        {/* Desktop links */}
        <nav className="hidden gap-8 text-sm font-medium lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:block">
            <Button href={LOGIN_URL} variant="ghost" className="!py-2.5">
              Log in
            </Button>
          </span>
          <Button href={LOGIN_URL} className="!px-4 !py-2.5">
            Join B-Smart
          </Button>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="p-1 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col border-t border-line bg-cream text-ink lg:hidden">
          {[...NAV_LINKS, { label: "Log in", href: LOGIN_URL }].map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line px-[4%] py-4 font-semibold hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
