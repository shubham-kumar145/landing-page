import { Container } from "./ui";

function MergeCard({ icon, title, text }) {
  return (
    <div className="rounded-[18px] border border-line bg-white px-5 py-6 text-center">
      <div className="mb-2.5 text-4xl">{icon}</div>
      <h4 className="mb-1.5 text-[17px] font-bold">{title}</h4>
      <p className="text-[13px] text-muted">{text}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-cream py-[72px] md:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal text-center lg:text-left">
          <p className="mb-3 text-[13px] font-extrabold uppercase tracking-[1.6px] text-brand">What is B-Smart?</p>
          <h2 className="mb-4 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-tight tracking-tight">
            Where social media meets shopping.
          </h2>
          <p className="mb-4 text-[17px] text-muted">
            Most of us find new things to buy while scrolling social media, then leave the app to buy them somewhere
            else. B-Smart puts both in one place.
          </p>
          <p className="text-[17px] text-muted">
            Members can share posts, follow friends and favorite shops, and buy products they like without leaving the
            feed. Vendors get a simple way to show their products, reach new buyers and grow their business.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <MergeCard icon="📱" title="Social media" text="Posts, likes, follows and chats" />
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-brand text-2xl font-extrabold text-white">+</div>
          <MergeCard icon="🛒" title="Shopping" text="Products, stores and orders" />
          <div className="rounded-[18px] bg-gradient-to-br from-brand to-[#ff5f78] p-5 text-center text-lg font-bold text-white sm:col-span-3">
            B-Smart
            <small className="mt-1 block text-sm font-medium opacity-90">One app to connect, promote and grow</small>
          </div>
        </div>
      </Container>
    </section>
  );
}
