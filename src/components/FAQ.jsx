import { useState } from "react";
import { FAQS } from "../constants";
import { Container, SectionHead } from "./ui";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream py-[72px] md:py-24">
      <Container>
        <SectionHead eyebrow="FAQ" title="Questions? We have answers" />
        <div className="reveal mx-auto grid max-w-[780px] gap-3.5">
          {FAQS.map((f, i) => {
            const open = openIndex === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white px-6 py-5 transition ${open ? "border-brand/35" : "border-line"}`}
              >
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 text-left text-[17px] font-bold"
                >
                  {f.q}
                  <span className={`text-2xl leading-none text-brand transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {open && <p className="mt-3 text-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
