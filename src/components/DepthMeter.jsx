import { useEffect, useState } from "react";

const ZONES = [
  [0, "SURFACE"],
  [60, "SUNLIGHT ZONE"],
  [1400, "TWILIGHT ZONE"],
  [2800, "MIDNIGHT ZONE"],
  [4200, "ABYSS"],
  [5400, "OCEAN FLOOR"],
];

export default function DepthMeter() {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const next =
          max > 0
            ? Math.min(6000, Math.round((window.scrollY / max) * 6000))
            : 0;
        setDepth(Math.max(0, next));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  let zone = ZONES[0][1];
  for (const [d, name] of ZONES) if (depth >= d) zone = name;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-7 z-40 flex flex-col items-end gap-0.5 font-mono text-[10px] tracking-[0.12em] text-white/40"
    >
      <span>{zone}</span>
      <span className="text-sm text-white/75">
        {String(depth).padStart(4, "0")} m
      </span>
    </div>
  );
}
