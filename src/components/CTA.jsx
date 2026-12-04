import { LOGIN_URL } from "../constants";
import { Button, Container } from "./ui";

export default function CTA() {
  return (
    <section className="bg-cream pb-[72px] md:pb-24">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[30px] bg-gradient-to-br from-brand to-[#ff5f78] px-6 py-16 text-center text-white sm:px-10">
          <div className="absolute -right-20 -top-[120px] h-[300px] w-[300px] rounded-full bg-white/10" />
          <div className="absolute -bottom-[100px] -left-[60px] h-[220px] w-[220px] rounded-full bg-white/10" />
          <h2 className="relative mb-4 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-tight tracking-tight">
            Ready to connect and grow?
          </h2>
          <p className="relative mx-auto mb-8 max-w-[560px] text-lg opacity-90">
            Join B-Smart today and see what social shopping feels like.
          </p>
          <Button href={LOGIN_URL} variant="white" className="relative">
            Sign in to B-Smart →
          </Button>
        </div>
      </Container>
    </section>
  );
}
