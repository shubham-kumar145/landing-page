import { STEPS } from "../constants";
import { Container, SectionHead } from "./ui";

export default function HowItWorks() {
  return (
    <section id="how" className="py-[72px] md:py-24">
      <Container>
        <SectionHead eyebrow="How it works" title="Get started in 3 easy steps" />
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="reveal relative px-4 py-2.5 text-center">
              {/* dashed line to the next step (desktop only) */}
              {i < STEPS.length - 1 && (
                <div className="absolute left-[calc(50%+40px)] top-[42px] hidden w-[calc(100%-80px)] border-t-2 border-dashed border-brand/35 md:block" />
              )}
              <div className="relative z-10 mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border-2 border-brand bg-white text-2xl font-extrabold text-brand">
                {i + 1}
              </div>
              <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
              <p className="text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
