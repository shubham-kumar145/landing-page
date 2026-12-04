import { LOGIN_URL } from "../constants";
import { Container, Logo } from "./ui";

const links = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
  { label: "Sign in", href: LOGIN_URL },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-5">
        <Logo small />
        <div className="flex flex-wrap gap-6">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-brand">
              {l.label}
            </a>
          ))}
        </div>
        <div>© {new Date().getFullYear()} B-Smart. All rights reserved.</div>
      </Container>
    </footer>
  );
}
