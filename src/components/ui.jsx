// Small shared pieces used across sections.

export function Logo({ small = false }) {
  return (
    <a href="#" className={`flex items-center gap-2.5 font-extrabold tracking-tight ${small ? "text-lg" : "text-[22px]"}`}>
      <span
        className={`grid place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-light font-extrabold text-white ${
          small ? "h-8 w-8 text-[15px]" : "h-[38px] w-[38px] text-lg"
        }`}
      >
        B
      </span>
      <span>
        B-<span className="text-brand">Smart</span>
      </span>
    </a>
  );
}

const variants = {
  primary:
    "bg-brand text-white shadow-[0_8px_22px_-8px_rgba(227,48,75,0.6)] hover:bg-brand-dark hover:-translate-y-px",
  ghost: "border-2 border-line bg-white text-ink hover:border-brand hover:text-brand",
  white: "bg-white text-brand hover:-translate-y-px hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)]",
};

export function Button({ href, variant = "primary", className = "", children }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-[22px] py-3 text-[15px] font-bold transition duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="reveal mx-auto mb-14 max-w-[680px] text-center">
      <p className="mb-3 text-[13px] font-extrabold uppercase tracking-[1.6px] text-brand">{eyebrow}</p>
      <h2 className="mb-4 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-tight tracking-tight">{title}</h2>
      {text && <p className="text-[17px] text-muted">{text}</p>}
    </div>
  );
}

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-[min(1160px,92%)] ${className}`}>{children}</div>;
}
