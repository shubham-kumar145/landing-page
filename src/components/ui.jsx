// Small shared pieces used across sections.
import { LOGO_PIECES } from "../logo";

export function Logo({ light = false }) {
  return (
    <a href="#" className={`flex items-center gap-2 whitespace-nowrap text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
      <LogoMark />
      B-Smart
    </a>
  );
}

export function LogoMark({ className = "h-8 w-8" }) {
  return (
    <span className={`flex-none rounded-[28%] bg-[linear-gradient(135deg,#ff383e,#f20a38_35%,#d0002b_65%,#a8001e)] ${className}`}>
      <svg aria-hidden="true" viewBox="200 226 850 850" fill="#fff" className="block h-full w-full">
        {LOGO_PIECES.map(({ d }) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  ghost: "border border-[#d8cfc9] bg-white/60 text-ink hover:border-brand hover:text-brand",
  white: "bg-white text-ink hover:bg-brand-soft",
};

export function Button({ href, variant = "primary", className = "", children }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-px ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-[min(1280px,92%)] ${className}`}>{children}</div>;
}

export function Heading({ className = "", children }) {
  return (
    <h2 className={`text-[clamp(34px,4.8vw,58px)] font-extrabold leading-[1.05] tracking-[-0.035em] ${className}`}>
      {children}
    </h2>
  );
}

// Hand-drawn red underline
export function Swoosh({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 16" fill="none" className={`h-4 w-28 text-brand ${className}`}>
      <path d="M3 13C32 6 72 2 117 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// Three little "spark" strokes
export function Sparks({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className={`h-9 w-9 text-brand ${className}`}>
      <path d="M6 20 12 4M16 25 31 12M20 34 37 31" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

const paths = {
  heart: "M12 20s-8-4.9-8-10.7A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8 2.8C20 15.100 12 20 12 20Z",
  chat: "M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2-5.2A8.5 8.5 0 1 1 21 11.5Z",
  send: "M21 3 3 10l7 4 4 7 7-18ZM10 14l5-5",
  save: "M6 3h12v18l-6-4-6 4V3Z",
  bell: "M6 16V10a6 6 0 0 1 12 0v6l2 2H4l2-2ZM10 21h4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5",
  bag: "M5 8h14l-1 13H6L5 8ZM9 8V6a3 3 0 0 1 6 0v2",
  check: "m4 12 5 5L20 6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  chevron: "m9 6 6 6-6 6",
  home: "m3 11 9-7 9 7v9h-6v-6H9v6H3v-9Z",
  post: "M4 4h16v16H4V4ZM8 9h8M8 13h8M8 17h4",
  box: "m12 3 8 4v10l-8 4-8-4V7l8-4ZM4 7l8 4 8-4M12 11v10",
  order: "M5 4h14v16H5V4ZM9 12l2 2 4-4",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
};

export function Icon({ name, className = "h-5 w-5", filled = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Avatar({ n, className = "h-8 w-8" }) {
  return <img src={`/img/people/avatar-${n}.webp`} alt="" className={`flex-none rounded-full object-cover ${className}`} />;
}

// A social post with a shoppable product row
export function PostCard({ avatar, name, image, imageAlt, imageClass = "aspect-[4/5]", caption, product, className = "" }) {
  return (
    <article className={`rounded-2xl border border-line bg-white p-3 shadow-card ${className}`}>
      <header className="mb-2.5 flex items-center gap-2.5">
        <Avatar n={avatar} />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[13px] font-bold">
            {name} <span className="text-brand">· Follow</span>
          </p>
          <p className="text-[11px] text-muted">2h ago</p>
        </div>
        <span className="ml-auto font-bold tracking-widest text-muted">···</span>
      </header>

      <img src={image} alt={imageAlt} className={`w-full rounded-xl object-cover ${imageClass}`} />

      <div className="flex gap-3 py-2.5">
        <Icon name="heart" filled className="h-5 w-5 text-brand" />
        <Icon name="chat" />
        <Icon name="send" />
        <Icon name="save" className="ml-auto h-5 w-5" />
      </div>
      {caption && <p className="text-xs leading-relaxed">{caption}</p>}

      {product && (
        <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-line p-2">
          <img src={product.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
          <div className="min-w-0 text-xs leading-tight">
            <p className="truncate font-semibold">{product.name}</p>
            <p className="mt-1 font-extrabold">{product.price}</p>
          </div>
          <Icon name="chevron" className="ml-auto h-4 w-4" />
        </div>
      )}
    </article>
  );
}
