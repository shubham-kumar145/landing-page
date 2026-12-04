import { FEATURES } from "../constants";
import { Container, SectionHead } from "./ui";

export default function Features() {
  return (
    <section id="features" className="py-[72px] md:py-24">
      <Container>
        <SectionHead
          eyebrow="Features"
          title="Everything you need to connect and grow"
          text="All the social tools you already know, plus shopping built in."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="reveal rounded-[18px] border border-line bg-white px-6 py-7 transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_22px_40px_-26px_rgba(227,48,75,0.45)]"
            >
              <div className="mb-4 grid h-[50px] w-[50px] place-items-center rounded-[14px] bg-brand-soft text-2xl">{f.icon}</div>
              <h3 className="mb-2 text-[19px] font-bold">{f.title}</h3>
              <p className="text-[15px] text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
