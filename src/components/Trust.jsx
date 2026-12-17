// "Good to know" facts. All of them come from the B-Smart blog and refund policy.
import { Container, Heading, Icon } from "./ui";

const STEPS = [
  { icon: "check", label: "Confirmed" },
  { icon: "box", label: "Packed" },
  { icon: "send", label: "Shipped" },
  { icon: "home", label: "Delivered" },
];
const BARS = [34, 48, 40, 62, 55, 78, 70, 100];

function Title({ children }) {
  return <h3 className="text-[clamp(24px,2.4vw,34px)] font-extrabold leading-[1.08] tracking-[-0.03em]">{children}</h3>;
}

export default function Trust() {
  return (
    <section className="pb-16 md:pb-28">
      <Container>
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-5">
          <Heading>
            Know what happens
            <br />
            after you tap Buy.
          </Heading>
          <p className="max-w-[380px] leading-relaxed text-muted">Clear payments, live order updates and an easy way to cancel.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
          <article className="reveal flex flex-col justify-between gap-12 rounded-[32px] bg-brand p-7 text-white sm:p-10">
            <div>
              <Title>Every step, in your pocket</Title>
              <p className="mt-3 max-w-[480px] leading-relaxed text-white/90">
                You get a message each time your order moves: in the app, by email, and on WhatsApp if you add your phone number.
              </p>
            </div>
            <ol className="relative grid grid-cols-4">
              <span className="absolute left-[12.5%] right-[12.5%] top-6 h-1 rounded bg-white/25 sm:top-8" />
              <span className="t-line absolute left-[12.5%] right-[12.5%] top-6 h-1 rounded bg-white sm:top-8" />
              {STEPS.map((s, i) => (
                <li key={s.label} style={{ "--i": i }} className="t-step relative grid justify-items-center gap-3 text-xs font-bold sm:text-base">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand sm:h-16 sm:w-16">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  {s.label}
                </li>
              ))}
            </ol>
          </article>

          <article className="reveal flex flex-col justify-between gap-8 overflow-hidden rounded-[32px] bg-[#ffc933] p-7 sm:p-10">
            <div>
              <Title>Coins first, then the rest</Title>
              <p className="mt-3 leading-relaxed">
                Your B-Coins are used first and Razorpay covers what's left. You see the exact split before you pay.
              </p>
            </div>
            <img src="/img/cut/coins.webp" alt="Stack of gold coins" className="-mb-16 ml-auto aspect-square w-[62%] rotate-6 rounded-[28px] object-cover" />
          </article>

          <article className="reveal grid overflow-hidden rounded-[32px] bg-ink text-white sm:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col justify-between gap-10 p-7 sm:p-10">
              <div>
                <Title>See what people watch</Title>
                <p className="mt-3 leading-relaxed text-white/80">Posts and reels come with insights: views, how long people stay, and likes.</p>
              </div>
              <div aria-hidden="true" className="flex h-32 items-end gap-2">
                {BARS.map((h, i) => (
                  <span key={i} style={{ height: `${h}%`, "--i": i }} className={`t-bar flex-1 rounded-md ${i === 7 ? "bg-brand" : "bg-white/25"}`} />
                ))}
              </div>
            </div>
            <img src="/img/cut/woman-win.webp" alt="Smiling woman looking at her phone" className="h-72 w-full object-cover object-top sm:h-full" />
          </article>

          <article className="reveal flex flex-col justify-between gap-8 rounded-[32px] bg-brand-soft p-7 sm:p-10">
            <div>
              <Title>Changed your mind?</Title>
              <p className="mt-3 leading-relaxed">Cancel any order until the seller marks it as shipped.</p>
            </div>
            <dl className="grid gap-3">
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 font-semibold">
                <dt>B-Coins</dt>
                <dd className="font-extrabold text-brand">Back right away</dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 font-semibold">
                <dt>Razorpay</dt>
                <dd className="text-right font-extrabold text-brand">Usually 5 to 7 business days</dd>
              </div>
            </dl>
          </article>
        </div>
      </Container>
    </section>
  );
}
