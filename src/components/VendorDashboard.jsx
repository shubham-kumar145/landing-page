import { VENDOR_POINTS } from "../constants";
import { Avatar, Container, Heading, Icon, LogoMark, Sparks } from "./ui";

const menu = [
  { icon: "home", label: "My Shop", active: true },
  { icon: "post", label: "Posts" },
  { icon: "box", label: "Products" },
  { icon: "chat", label: "Messages" },
  { icon: "order", label: "Orders" },
  { icon: "settings", label: "Settings" },
];

const products = [
  { image: "/img/shop-saree.jpg", name: "Block Print Saree", price: "INR 3499" },
  { image: "/img/shop-tote.jpg", name: "Handwoven Tote", price: "INR 1799" },
  { image: "/img/shop-shoes.jpg", name: "Everyday Sneakers", price: "INR 2499" },
];

const messages = [
  { avatar: 3, name: "ananyaa.verma", text: "Is this in stock?", time: "Now" },
  { avatar: 2, name: "rishi.patra", text: "Do you have this in blue?", time: "10m" },
  { avatar: 4, name: "kavya.dosh", text: "Thanks! Placing my order.", time: "1h" },
];

function Dashboard() {
  return (
    <div className="reveal relative text-ink">
      <Sparks className="absolute -top-10 right-2" />

      <div className="rounded-2xl border-[6px] border-[#4a4446] bg-white">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm font-extrabold">
          <LogoMark className="h-5 w-5 text-[10px]" /> B-Smart
          <Icon name="bell" className="ml-auto h-4 w-4" />
          <Avatar n={4} className="h-7 w-7" />
        </div>

        <div className="grid sm:grid-cols-[130px_1fr]">
          <ul className="hidden content-start gap-1 border-r border-line p-2.5 text-xs font-semibold sm:grid">
            {menu.map((m) => (
              <li key={m.label} className={`flex items-center gap-2 rounded-md px-2 py-2 ${m.active ? "bg-brand-soft text-brand" : ""}`}>
                <Icon name={m.icon} className="h-4 w-4" />
                {m.label}
              </li>
            ))}
          </ul>

          <div className="p-4">
            <p className="text-sm font-extrabold">The Loom Studio</p>
            <div className="mt-3 flex gap-5 border-b border-line text-xs font-semibold">
              <span className="border-b-2 border-brand pb-2">Products</span>
              <span className="pb-2 text-muted">Posts</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4">
              {products.map((p) => (
                <div key={p.name} className="text-[11px] leading-tight">
                  <img src={p.image} alt={p.name} className="mb-1.5 aspect-square w-full rounded-lg object-cover" />
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="font-extrabold">{p.price}</p>
                  <p className="font-semibold text-green-700">In stock</p>
                </div>
              ))}
              <div className="grid aspect-square place-content-center justify-items-center gap-1 rounded-lg border border-dashed border-[#cfc5bf] text-[11px] font-semibold">
                <Icon name="plus" />
                Add product
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-2 w-[92%] rounded-2xl bg-white p-4 shadow-card sm:mr-0 sm:w-[270px] xl:-mr-6">
        <p className="mb-3 text-sm font-extrabold">
          Messages <span className="ml-1 rounded-full bg-brand px-1.5 text-[10px] text-white">{messages.length}</span>
        </p>
        <ul className="grid gap-3">
          {messages.map((m) => (
            <li key={m.name} className="flex items-center gap-2.5 text-[11px] leading-tight">
              <Avatar n={m.avatar} />
              <div className="min-w-0">
                <p className="font-bold">{m.name}</p>
                <p className="truncate text-muted">
                  {m.text} · {m.time}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function VendorDashboard() {
  return (
    <section className="overflow-hidden bg-ink py-16 text-white md:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div className="reveal">
          <Heading>
            Your shop.
            <br />
            A bigger <span className="text-brand">conversation.</span>
          </Heading>
          <p className="mt-5 max-w-[400px] leading-relaxed text-white/75">
            More than a storefront — it's a space to share, engage and sell, all in one place.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            {VENDOR_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Icon name="check" className="h-5 w-5 text-brand" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Dashboard />
      </Container>
    </section>
  );
}
