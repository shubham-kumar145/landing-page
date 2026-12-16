import { LOGIN_URL, MARQUEE } from "../constants";
import { Avatar, Button, Container, Icon, PostCard, Sparks } from "./ui";

function Collage() {
  return (
    <div className="reveal relative grid items-center gap-4 rounded-[36px] bg-[linear-gradient(135deg,#ff383e,#f20a38_35%,#d0002b_65%,#a8001e)] p-4 sm:grid-cols-[1.25fr_1fr] sm:p-7">
      <PostCard
        avatar={1}
        name="ananyaa.verma"
        image="/img/hero-post.jpg"
        imageAlt="Woman in a cream jacket sitting outdoors"
        caption="Love this jacket! Perfect for brunch days ✨ Tap to shop."
        product={{ image: "/img/jacket.jpg", name: "Utility Jacket – Cream", price: "INR 2499" }}
        className="mx-auto w-full max-w-[360px]"
      />

      <div className="mx-auto grid w-full max-w-[360px] gap-4">
        <div className="flex animate-bob items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-xs font-semibold shadow-card">
          <Icon name="bell" className="h-5 w-5 text-brand" />
          New from a shop you follow!
        </div>

        <div className="rounded-2xl bg-white p-3 shadow-card">
          <img src="/img/sneakers.jpg" alt="Red and white sneakers" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <p className="mt-3 text-sm font-semibold">Street Runner Sneakers</p>
          <p className="font-extrabold">INR 2499</p>
          <div className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand py-2.5 text-sm font-bold text-white">
            <Icon name="bag" className="h-4 w-4" /> Add to bag
          </div>
        </div>

        <div className="flex animate-bob-slow items-start gap-3 rounded-2xl bg-white p-4 shadow-card">
          <Avatar n={5} className="h-10 w-10" />
          <div className="flex-1 rounded-xl bg-cream px-3 py-2 text-[13px]">
            Does this come in my size?
            <span className="mt-1 block text-right text-[10px] text-muted">11:24 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="overflow-hidden py-10 md:py-16">
        <Container className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div className="reveal">
            <h1 className="text-[clamp(44px,6.2vw,76px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Your people.
              <span className="flex items-center gap-2 text-brand">
                Your finds. <Sparks className="rotate-12" />
              </span>
              Your next favourite.
            </h1>

            <p className="mt-6 max-w-[430px] text-lg leading-relaxed text-muted">
              Follow people you love. Discover shops you trust. Buy straight from the feed.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={LOGIN_URL} className="!px-7 !py-3.5">
                Explore B-Smart <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <Button href={LOGIN_URL} variant="ghost" className="!px-7 !py-3.5">
                Start selling
              </Button>
            </div>

            <div className="mt-8 flex -space-x-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <Avatar key={n} n={n} className="h-12 w-12 border-2 border-cream" />
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">Free to join, as a member or a vendor.</p>
          </div>

          <Collage />
        </Container>
      </section>

      {/* Moving strip; the second copy makes the loop seamless */}
      <div className="overflow-hidden bg-brand-soft py-4">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex min-w-[100vw] flex-none justify-around text-base font-bold">
              {MARQUEE.map((word) => (
                <li key={word} className="flex items-center whitespace-nowrap">
                  <span className="px-7">{word}</span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
