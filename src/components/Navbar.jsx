import { useEffect, useState } from "react";
import { LOGIN_URL, NAV_LINKS, VENDOR_SIGNUP_URL } from "../constants";
import { Button, Container, Icon, Logo } from "./ui";

// Mobile menu extras for each link, same order as NAV_LINKS
const EXTRAS = [
  { text: "Moments, bSparks and chat", photo: "people/denim", color: "#ff7a3d" },
  { text: "Products and services", photo: "cut/handbag", color: "#ffc93d" },
  { text: "Follow, shop and earn B-Coins", photo: "people/laugh", color: "#ff4d8d" },
  { text: "Open your own shop", photo: "people/vendor", color: "#8b5cf6" },
  { text: "Three easy steps", photo: "cut/woman-win", color: "#e3304b" },
  { text: "Quick answers", photo: "people/cheer", color: "#2fb6a8" },
];

// Hearts and bags that burst out of the button: where they land (px) and how big they are
const BURST = [
  [-60, 70, 26], [-150, 40, 20], [-110, 130, 34], [-30, 170, 22], [-220, 110, 28],
  [-180, 220, 24], [-80, 270, 30], [-280, 190, 20], [-250, 320, 32], [-20, 340, 24],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // While the menu is open: freeze the page behind it, close on Escape or on a wide screen
  useEffect(() => {
    if (!open) return;
    const page = document.querySelectorAll("main, footer");
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    document.documentElement.classList.add("menu-open");
    page.forEach((el) => (el.inert = true));
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.classList.remove("menu-open");
      page.forEach((el) => (el.inert = false));
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header data-menu={open ? "open" : undefined} className="site-header sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <Container className="relative z-10 flex h-[70px] items-center justify-between gap-3">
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
            aria-controls="mobile-menu"
            className="menu-button lg:hidden"
          >
            <i /><i /><i />
          </button>
        </div>
      </Container>

      {/* Mobile menu: a red circle grows out of the button, then the dark page with the links */}
      <div id="mobile-menu" inert={!open} className="menu lg:hidden">
        <div className="menu-flash" />
        <div className="menu-page">
          <nav className="menu-links">
            {NAV_LINKS.map((l, i) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="menu-link" style={{ "--i": i, "--c": EXTRAS[i].color }}>
                <span className="menu-label">
                  <span>{l.label}</span>
                  <small>{EXTRAS[i].text}</small>
                </span>
                <span className="menu-photo"><img src={`/img/${EXTRAS[i].photo}.webp`} alt="" /></span>
              </a>
            ))}
          </nav>
          <div className="menu-foot">
            <p>Social media and shopping, in one app.</p>
            <div className="grid grid-cols-2 gap-3">
              <Button href={LOGIN_URL} variant="white" className="!py-3.5">Log in</Button>
              <Button href={VENDOR_SIGNUP_URL} className="!py-3.5">
                Start selling <Icon name="arrow" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="menu-burst">
          {BURST.map(([x, y, size], i) => (
            <span key={i} style={{ "--x": `${x}px`, "--y": `${y}px`, "--s": `${size}px`, "--i": i }}>
              <Icon name={i % 3 === 2 ? "bag" : "heart"} filled={i % 3 !== 2} className="h-full w-full" />
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
