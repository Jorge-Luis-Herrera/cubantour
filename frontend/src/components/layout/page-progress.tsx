"use client";

import { useEffect, useRef } from "react";

export function PageProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const update = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset;
      const percentage = scrollHeight > 0 ? (scrollY / scrollHeight) * 100 : 0;
      bar.style.width = `${percentage}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[1200] h-[3px] bg-transparent"
      aria-hidden="true"
      data-print="hide"
    >
      <div
        ref={barRef}
        className="h-full w-0 rounded-r-[3px] bg-[linear-gradient(90deg,var(--emerald-600),var(--gold-500))]"
      />
    </div>
  );
}
