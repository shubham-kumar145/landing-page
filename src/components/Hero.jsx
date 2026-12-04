import { LOGIN_URL } from "../constants";
import { Button, Container } from "./ui";
import PhoneMockup from "./PhoneMockup";

const tags = ["Free to join", "Shop from posts", "Grow your business"];

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden py-14 md:pb-[90px] md:pt-20"
      style={{
        background:
          "radial-gradient(600px 400px at 85% 10%, rgba(227,48,75,.12), transparent 70%), radial-gradient(500px 350px at 5% 90%, rgba(255,107,129,.10), transparent 70%)",
      }}
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div className="reveal">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[13px] font-bold text-brand">
            <i className="inline-block h-2 w-2 rounded-full bg-brand" />
            Social media + Shopping, in one place
          </div>

          <h1 className="mb-6 text-[clamp(38px,5.4vw,62px)] font-extrabold leading-[1.08] tracking-[-1.8px]">
            Connect, share and <span className="text-brand">shop</span> with the people you follow.
          </h1>

          <p className="mb-9 max-w-[540px] text-lg text-muted">
            B-Smart is a social commerce platform for members and vendors. Post, follow and chat like any social app,
            and buy the products you see right from the feed.
          </p>

          <div className="mb-9 flex flex-wrap gap-3.5">
            <Button href={LOGIN_URL}>Get started — Sign in →</Button>
            <Button href="#about" variant="ghost">
              Learn more
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold text-muted">
            {tags.map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-soft text-xs font-extrabold text-brand">✓</span>
                {t}
              </div>
            ))}
          </div>
        </div>

        <PhoneMockup />
      </Container>
    </section>
  );
}
