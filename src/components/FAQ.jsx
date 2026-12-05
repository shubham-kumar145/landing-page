import { useState } from "react";
import { FAQS } from "../constants";
import { Container, Heading, Icon, Swoosh } from "./ui";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="pb-16 md:pb-24">
      <Container className="grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <div className="reveal">
          <Heading className="!text-[clamp(40px,5.6vw,70px)]">
            A little
            <br />
            clarity.
          </Heading>
          <Swoosh className="mt-1" />
        </div>

        <div className="reveal overflow-hidden rounded-2xl border border-line bg-white">
          {FAQS.map((f, i) => {
            const open = openIndex === i;
            return (
              <div key={f.q} className={`border-b border-line px-5 last:border-0 ${open ? "bg-brand-soft" : ""}`}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left font-bold"
                  >
                    {f.q}
                    <Icon name="down" className={`h-5 w-5 text-brand transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                {open && <p className="pb-5 text-sm leading-relaxed text-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
