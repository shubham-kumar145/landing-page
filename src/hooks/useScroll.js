import { useEffect, useRef } from "react";

export const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Calls back with how far an element has been scrolled, from 0 to 1.
// Normal: 0 = about to enter at the bottom, 1 = gone at the top.
// pinned: measures the scroll distance inside a tall section with a sticky child.
// eased: glides to the new position instead of jumping with the wheel.
export default function useScroll(ref, callback, { pinned = false, eased = false } = {}) {
  const latest = useRef(callback);
  latest.current = callback;

  useEffect(() => {
    let frame = 0;
    let now; // current eased position
    const update = () => {
      frame = 0;
      const { top, height } = ref.current.getBoundingClientRect();
      const raw = pinned ? -top / Math.max(1, height - innerHeight) : (innerHeight - top) / (innerHeight + height);
      const goal = Math.min(1, Math.max(0, raw));
      now = eased && now !== undefined ? now + (goal - now) * 0.14 : goal;
      if (Math.abs(goal - now) < 0.0004) now = goal;
      latest.current(now);
      if (now !== goal) queue();
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [ref, pinned, eased]);
}
