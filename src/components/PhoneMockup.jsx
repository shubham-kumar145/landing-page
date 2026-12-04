function FloatCard({ icon, title, sub, className }) {
  return (
    <div
      className={`absolute z-30 flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-3 text-[13px] font-bold shadow-[0_18px_40px_-18px_rgba(23,22,28,0.35)] ${className}`}
    >
      <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-brand-soft text-[17px]">{icon}</span>
      <div>
        {title}
        <small className="block text-[11px] font-medium text-muted">{sub}</small>
      </div>
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="reveal relative mt-5 flex justify-center lg:mt-0">
      {/* Soft glow behind phone */}
      <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand to-brand-light opacity-15 blur-md" />

      <FloatCard icon="❤️" title="New follower" sub="Someone liked your post" className="left-0 top-10 animate-bob lg:-left-8" />

      {/* Phone */}
      <div className="relative z-20 w-[300px] rounded-[38px] bg-white p-3 shadow-[0_40px_80px_-30px_rgba(23,22,28,0.35),0_0_0_1px_#ece9ef]">
        <div className="overflow-hidden rounded-[28px] bg-cream">
          <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3.5 font-extrabold">
            <div>
              B-<span className="text-brand">Smart</span>
            </div>
            <div className="flex gap-2.5 text-base">🔔 💬 🛒</div>
          </div>

          {/* Feed post */}
          <div className="m-2.5 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex items-center gap-2.5 px-3 py-2.5">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#ffb3c0] to-brand" />
              <p className="text-[13px] font-bold leading-tight">
                Urban Kicks
                <small className="block text-[11px] font-medium text-muted">Vendor · 2h</small>
              </p>
              <span className="ml-auto rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">Shop</span>
            </div>
            <div className="grid h-[170px] place-items-center bg-gradient-to-br from-[#ffd6dd] via-[#ff8fa1] to-brand text-7xl">
              👟
            </div>
            <div className="flex items-center justify-between px-3 py-2.5">
              <div className="flex gap-3 text-base">♡ 💬 ↗</div>
              <span className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white">Buy now</span>
            </div>
            <p className="px-3 pb-3 text-xs text-muted">
              <b className="text-ink">Urban Kicks</b> New drop is live! Tap to shop 🔥
            </p>
          </div>
        </div>
      </div>

      <FloatCard icon="🛍️" title="Order placed" sub="Straight from the feed" className="bottom-[70px] right-0 animate-bob-slow lg:-right-10" />
    </div>
  );
}
