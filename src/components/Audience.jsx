import { useState } from "react";
import { LOGIN_URL,VENDOR_SIGNUP_URL, MEMBER_POINTS, BCOIN_POINTS } from "../constants";
import { Button, Container, Heading, Icon, PostCard } from "./ui";

const loom = [
  { src: "/img/cut/handbag.webp", alt: "Brown leather handbag" },
  { src: "/img/cut/rail.webp", alt: "Clothes on a rail" },
  { src: "/img/cut/heels.webp", alt: "Beige high heels" },
];

function Switcher() {
  const [active, setActive] = useState("members");

  return (
    <div className="mx-auto mt-6 flex w-full max-w-[340px] overflow-hidden rounded-lg border border-[#d8cfc9] bg-white">
      {["members", "vendors"].map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setActive(id)}
          className={`flex-1 py-3 text-center text-sm font-bold ${active === id ? "bg-brand text-white" : "hover:text-brand"}`}
        >
          For {id}
        </a>
      ))}
    </div>
  );
}

export default function Audience() {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <div className="reveal text-center">
          <Heading className="!text-[clamp(30px,3.8vw,46px)]">One community. Two ways to belong.</Heading>
          <Switcher />
        </div>

        {/* Members */}
        <div id="members" className="reveal mt-10 grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl bg-[#e3d6c8] sm:min-h-[460px]">
            <img
              src="/img/people/member.webp"
              alt="Smiling woman in front of green leaves"
              className="aspect-square w-full object-cover sm:absolute sm:inset-y-0 sm:left-0 sm:aspect-auto sm:h-full sm:w-[72%] sm:[mask-image:linear-gradient(to_right,black_82%,transparent)]"
            />
            <PostCard
              avatar={3}
              name="megha.singh"
              image="/img/tote.jpg"
              imageAlt="Woven tote bag with leather straps"
              imageClass="aspect-[4/3]"
              caption="My new everyday bag 💛 So roomy and classy!"
              product={{ image: "/img/tote.jpg", name: "Woven Tote Bag", price: "₹2,499" }}
              className="relative m-4 sm:ml-auto sm:w-[240px]"
            />
          </div>

          <div>
            <h3 className="text-[clamp(28px,3vw,38px)] font-extrabold leading-tight tracking-tight">
              For members who love to discover.
            </h3>
            <ul className="mt-6 grid gap-3.5">
              {MEMBER_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 text-brand" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-lg font-extrabold text-ink shadow-[inset_0_-2px_0_rgba(0,0,0,.15)]">
                  B
                </span>
                <p className="font-extrabold leading-tight">
                  Get rewarded with B-Coins
                  <small className="block text-xs font-medium text-muted">Watch, take part and turn your time into savings.</small>
                </p>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {BCOIN_POINTS.map((b) => (
                  <li key={b.title} className="rounded-xl bg-white px-3 py-2.5 text-xs leading-snug shadow-sm">
                    <b className="block text-sm text-[#b7791f]">{b.title}</b>
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>

            <Button href={LOGIN_URL} className="mt-8">
              Join as a member <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Vendors */}
        <div id="vendors" className="reveal mt-8 grid overflow-hidden rounded-3xl bg-ink md:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1fr]">
          <div className="p-7 text-white sm:p-9">
            <h3 className="text-[clamp(28px,3vw,36px)] font-extrabold leading-tight tracking-tight">
              Turn followers into customers.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Set up your shop, share products through posts and connect with a community that's ready to buy.
            </p>
            <Button href={VENDOR_SIGNUP_URL} variant="white" className="mt-6">
              Join as a vendor <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>

          <div className="m-4 self-center rounded-2xl bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f1e6d6] text-[10px] font-extrabold text-[#8a6a3d]">LOOM</span>
              <p className="text-sm font-bold leading-tight">
                The Loom Studio
                <small className="block text-[11px] font-medium text-muted">Shop · Handmade &amp; apparel</small>
              </p>
              <span className="ml-auto rounded-md bg-brand px-3.5 py-1.5 text-xs font-bold text-white">Follow</span>
            </div>
            <div className="mt-4 flex gap-6 border-b border-line text-xs font-semibold">
              <span className="border-b-2 border-brand pb-2">Posts</span>
              <span className="pb-2 text-muted">Products</span>
              <span className="pb-2 text-muted">About</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {loom.map((i) => (
                <img key={i.src} src={i.src} alt={i.alt} className="aspect-[4/5] w-full rounded-lg object-cover" />
              ))}
            </div>
          </div>

          <img
            src="/img/people/vendor.webp"
            alt="Smiling shop owner beside a clothing rail"
            className="h-64 w-full object-cover object-center md:col-span-2 lg:col-span-1 lg:h-full"
          />
        </div>
      </Container>
    </section>
  );
}
