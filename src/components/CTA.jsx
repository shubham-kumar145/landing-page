import { LOGIN_URL } from "../constants";
import { Button, Container, Icon } from "./ui";

export default function CTA() {
  return (
    <section className="bg-brand py-12 text-white md:py-16">
      <Container className="reveal flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <h2 className="text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
          Good finds start with
          <br />
          good connections.
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <Button href={LOGIN_URL} variant="white" className="!px-9 !py-4">
            Join B-Smart <Icon name="arrow" className="h-4 w-4" />
          </Button>
          <a href={LOGIN_URL} className="text-sm font-bold underline underline-offset-4">
            Start selling
          </a>
        </div>
      </Container>
    </section>
  );
}
