import { useState } from "react";
import { DISCOVER_TABS } from "../constants";
import { Avatar, Container, Heading, Icon, LogoMark, Sparks, Swoosh } from "./ui";

const colours = [
  { name: "Sand", hex: "#e6d6c3" },
  { name: "Black", hex: "#1c1819" },
  { name: "Rose", hex: "#d9aca3" },
];

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[44px] border-[7px] border-ink bg-white p-3 shadow-card">
      <div className="flex items-center gap-2 px-1 pt-2 font-extrabold">
        <LogoMark className="h-6 w-6 text-xs" /> B-Smart
        <span className="ml-auto flex gap-2.5">
          <Icon name="search" />
          <Icon name="chat" />
          <Icon name="bell" />
        </span>
      </div>
      <div className="min-h-[392px]">{children}</div>
    </div>
  );
}

// 01 Discover: a shoppable post in the feed
function FeedScreen() {
  return (
    <>
      <div className="my-3 grid grid-cols-3 border-b border-line text-center text-xs font-semibold">
        <span className="border-b-2 border-brand pb-2">For you</span>
        <span className="pb-2 text-muted">Following</span>
        <span className="pb-2 text-muted">Shops</span>
      </div>
      <div className="mb-2.5 flex items-center gap-2.5">
        <Avatar n={2} />
        <p className="text-[13px] font-bold leading-tight">
          priya.khurana <span className="text-brand">· Follow</span>
          <small className="block text-[11px] font-medium text-muted">3h ago</small>
        </p>
      </div>
      <img src="/img/headphones-post.jpg" alt="Woman enjoying music on over-ear headphones" className="aspect-[6/5] w-full rounded-xl object-cover" />
      <div className="flex gap-3 py-2.5">
        <Icon name="heart" filled className="h-5 w-5 text-brand" />
        <Icon name="chat" />
        <Icon name="send" />
        <Icon name="save" className="ml-auto h-5 w-5" />
      </div>
      <p className="pb-2 text-xs">These headphones are a game changer ⚡</p>
    </>
  );
}

const profilePosts = [
  { src: "/img/hero-post.jpg", alt: "Cream jacket outfit" },
  { src: "/img/explore.jpg", alt: "Street style with sunglasses" },
  { src: "/img/tote.jpg", alt: "Woven tote bag" },
  { src: "/img/jacket.jpg", alt: "Cream utility jacket" },
  { src: "/img/loom-saree.jpg", alt: "Maroon printed saree" },
  { src: "/img/sneakers.jpg", alt: "Red and white sneakers" },
];

// 02 Connect: a creator profile you follow
function ProfileScreen() {
  return (
    <div className="pt-4">
      <div className="flex items-center gap-4">
        <img src="/img/profile.jpg" alt="" className="h-16 w-16 flex-none rounded-full object-cover ring-2 ring-brand ring-offset-2" />
        <div className="grid flex-1 grid-cols-3 text-center text-[11px] text-muted">
          <p><b className="block text-sm text-ink">128</b>Posts</p>
          <p><b className="block text-sm text-ink">12.4k</b>Followers</p>
          <p><b className="block text-sm text-ink">310</b>Following</p>
        </div>
      </div>
      <p className="mt-3 text-[13px] font-bold">ananyaa.verma</p>
      <p className="text-[11px] text-muted">Everyday style · Brunch fits · Tap to shop ✨</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold">
        <span className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-soft py-2 text-brand">
          <Icon name="check" className="h-3.5 w-3.5" /> Following
        </span>
        <span className="flex items-center justify-center gap-1.5 rounded-lg border border-line py-2">
          <Icon name="chat" className="h-3.5 w-3.5" /> Message
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {profilePosts.map((p) => (
          <img key={p.src} src={p.src} alt={p.alt} className="aspect-square w-full rounded-md object-cover" />
        ))}
      </div>
    </div>
  );
}

// 03 Shop: chatting with the vendor before buying
function ChatScreen() {
  return (
    <div className="pt-3">
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#f1e6d6] text-[9px] font-extrabold text-[#8a6a3d]">KICKS</span>
        <p className="text-[13px] font-bold leading-tight">
          Kicks Corner
          <small className="block text-[11px] font-medium text-green-700">● Online</small>
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-line p-2">
        <img src="/img/sneakers.jpg" alt="" className="h-11 w-11 rounded-lg object-cover" />
        <div className="text-xs leading-tight">
          <p className="font-semibold">Street Runner Sneakers</p>
          <p className="mt-1 font-extrabold">INR 2499</p>
        </div>
      </div>
      <div className="mt-3 grid gap-2 text-[12px]">
        <p className="max-w-[80%] justify-self-end rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-white">Does this come in UK 8?</p>
        <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-cream px-3 py-2">Yes! UK 8 is in stock in red and white 👟</p>
        <p className="max-w-[80%] justify-self-end rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-white">Perfect, ordering now!</p>
        <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-cream px-3 py-2">Great choice. It ships today 📦</p>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[11px] text-muted">
        Type a message… <Icon name="send" className="ml-auto h-4 w-4 text-brand" />
      </div>
    </div>
  );
}

function ProductCard() {
  const [colour, setColour] = useState(colours[0].name);
  const [added, setAdded] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[250px] sm:mx-0">
      <div className="rounded-2xl bg-white p-3 shadow-card">
        <img src="/img/headphones.jpg" alt="Sand coloured over-ear headphones" className="aspect-[5/4] w-full rounded-xl object-cover" />
        <p className="mt-3 text-sm font-semibold leading-snug">NoiseFit Over-Ear Headphones</p>
        <p className="mt-1 font-extrabold">INR 2499</p>
        <p className="mt-2 text-xs text-muted">Colour: {colour}</p>
        <div className="mt-2 flex gap-2.5">
          {colours.map((c) => (
            <button
              key={c.name}
              onClick={() => setColour(c.name)}
              aria-label={c.name}
              aria-pressed={colour === c.name}
              style={{ background: c.hex }}
              className={`h-7 w-7 rounded-full ring-offset-2 ${colour === c.name ? "ring-2 ring-brand" : ""}`}
            />
          ))}
        </div>
        <button
          onClick={() => setAdded(true)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          <Icon name="bag" className="h-4 w-4" /> Add to bag
        </button>
      </div>

      <div role="status" className="mt-3 min-h-[48px]">
        {added && (
          <div className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-xs font-semibold shadow-card">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-green-700 text-white">
              <Icon name="check" className="h-3 w-3" />
            </span>
            Added to bag!
            <button onClick={() => setAdded(false)} aria-label="Dismiss" className="ml-auto">
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const activity = [
  { n: 1, name: "ananyaa.verma", text: "started following you" },
  { n: 4, name: "rahul.k", text: "commented: “Where is this jacket from? 😍”" },
  { n: 5, name: "sneha.p", text: "shared your post" },
];

function ActivityCard() {
  return (
    <div className="mx-auto w-full max-w-[250px] sm:mx-0">
      <div className="rounded-2xl bg-white p-4 shadow-card">
        <p className="text-sm font-extrabold">Activity</p>
        <ul className="mt-3 grid gap-3">
          {activity.map((a) => (
            <li key={a.name} className="flex items-start gap-2.5 text-xs leading-snug">
              <Avatar n={a.n} />
              <p><b>{a.name}</b> {a.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex animate-bob items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-xs font-semibold shadow-card">
        <Icon name="heart" filled className="h-5 w-5 text-brand" />
        You and 3 friends like this
      </div>
    </div>
  );
}

function CheckoutCard() {
  const [placed, setPlaced] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[250px] sm:mx-0">
      <div className="rounded-2xl bg-white p-3 shadow-card">
        <img src="/img/sneakers.jpg" alt="Red and white sneakers" className="aspect-[5/4] w-full rounded-xl object-cover" />
        <p className="mt-3 text-sm font-semibold leading-snug">Street Runner Sneakers</p>
        <div className="mt-2 grid gap-1 text-xs text-muted">
          <p className="flex justify-between">Size <b className="text-ink">UK 8</b></p>
          <p className="flex justify-between">Delivery <b className="text-green-700">Free</b></p>
          <p className="flex justify-between border-t border-line pt-1.5 text-sm text-ink">Total <b>INR 2499</b></p>
        </div>
        <button
          onClick={() => setPlaced(true)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          <Icon name={placed ? "check" : "bag"} className="h-4 w-4" /> {placed ? "Order placed" : "Buy now"}
        </button>
      </div>
      <div role="status" className="mt-3 min-h-[48px]">
        {placed && (
          <div className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-xs font-semibold shadow-card">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-amber-400 text-[10px] font-extrabold text-ink">B</span>
            You earned B-Coins on this order!
          </div>
        )}
      </div>
    </div>
  );
}

const scenes = [
  { screen: FeedScreen, card: ProductCard },
  { screen: ProfileScreen, card: ActivityCard },
  { screen: ChatScreen, card: CheckoutCard },
];

export default function Discover() {
  const [active, setActive] = useState(0);
  const tab = DISCOVER_TABS[active];
  const { screen: Screen, card: Card } = scenes[active];

  return (
    <section id="discover" className="overflow-hidden py-16 md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div className="reveal">
          <Heading>
            See it. Love it.
            <br />
            Make it yours.
          </Heading>
          <Swoosh className="ml-40" />

          <div className="mt-6 flex max-w-[380px] overflow-hidden rounded-lg border border-[#d8cfc9] bg-white">
            {DISCOVER_TABS.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex-1 border-r border-line py-3 text-sm font-bold last:border-0 ${
                  active === i ? "bg-brand text-white" : "hover:text-brand"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[150px]" aria-live="polite">
            <h3 className="text-xl font-extrabold">
              <span className="text-brand">0{active + 1} /</span> {tab.title}
            </h3>
            <p className="mt-3 max-w-[400px] leading-relaxed text-muted">{tab.text}</p>
          </div>
        </div>

        <div className="reveal relative grid items-center gap-5 sm:grid-cols-[1.35fr_1fr]">
          <Sparks className="absolute -top-8 right-0 hidden sm:block" />
          <PhoneFrame>
            <div key={active} className="animate-fade">
              <Screen />
            </div>
          </PhoneFrame>
          <div key={active} className="animate-fade">
            <Card />
          </div>
        </div>
      </Container>
    </section>
  );
}
