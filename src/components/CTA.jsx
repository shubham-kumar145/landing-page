import { useRef } from "react";
import { LOGIN_URL, VENDOR_SIGNUP_URL } from "../constants";
import useScroll, { isCalm } from "../hooks/useScroll";
import { Button, Icon } from "./ui";

const cat = (name) => `/img/platform/cat-${name}.webp`;
const cut = (name) => `/img/cut/${name}.webp`;
const person = (name) => `/img/people/${name}.webp`;
const COLUMNS = [
  [cut("heels"), cat("beauty"), cut("woman-yellow"), cat("tech"), cut("rail")],
  [person("graffiti"), cat("home-essentials"), cut("handbag"), cat("photography"), person("denim")],
  [cat("health"), cut("traveller"), cut("red-heels"), cat("education"), person("outdoor")],
  [cut("perfume"), cat("home-services"), person("laugh"), cut("beauty-flatlay"), cut("plane")],
  [cut("photographer"), cut("handbag"), cat("delivery"), person("hat-lady"), cut("heels")],
  [cat("consulting"), person("stripes"), cut("perfume"), cat("health"), person("saree")],
];

export default function CTA() {
  const section = useRef(null);
  const wall = useRef(null);

  // Photo columns slide in opposite directions
  useScroll(section, (p) => {
    if (isCalm()) return;
    [...wall.current.children].forEach((col, i) => {
      col.style.transform = `translate3d(0, ${(p - 0.5) * (i % 2 ? -340 : 340)}px, 0)`;
    });
  });

  return (
    <section ref={section} className="relative grid min-h-[640px] place-items-center overflow-hidden bg-[#7d0016] py-24 text-white md:min-h-[760px]">
      <div aria-hidden="true" className="absolute inset-0 [perspective:1400px]">
        <div
          ref={wall}
          className="absolute left-1/2 top-1/2 grid w-[1500px] grid-cols-6 items-center gap-4 [transform:translate(-50%,-50%)_rotateX(38deg)_rotateZ(-18deg)] md:w-[max(1700px,125vw)]"
        >
          {COLUMNS.map((images, i) => (
            <div key={i} className="grid gap-4 will-change-transform">
              {images.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(150,0,28,.94)_22%,rgba(190,0,38,.6)_50%,rgba(125,0,22,.12))]" />

      <div className="reveal relative px-5 text-center">
        <h2 className="text-balance text-[clamp(44px,7.4vw,104px)] font-extrabold leading-[1] tracking-[-0.045em]">
          Good finds start with <br className="hidden md:block" />
          good connections.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={LOGIN_URL} variant="white" className="!px-9 !py-4">
            Join B-Smart <Icon name="arrow" className="h-4 w-4" />
          </Button>
          <a
            href={VENDOR_SIGNUP_URL}
            className="rounded-lg border border-white/60 px-9 py-4 text-sm font-bold transition-colors hover:bg-white hover:text-ink"
          >
            Start selling
          </a>
        </div>
      </div>
    </section>
  );
}
