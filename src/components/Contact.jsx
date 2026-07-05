import useParallax from "../hooks/useParallax";

export default function Contact() {
  const [glowWrapRef, glowRef] = useParallax(-0.1);

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 pb-[190px] pt-[clamp(100px,18vh,180px)] md:px-12 lg:px-16"
    >
      {/* Anglerfish glow on the floor */}
      <div
        ref={glowWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2"
      >
        <div
          ref={glowRef}
          className="glow-pulse relative -left-[150px] h-[120px] w-[300px]"
          style={{
            background:
              "radial-gradient(ellipse at center bottom, rgba(217,142,43,.14), transparent 70%)",
          }}
        />
      </div>

      {/* Seabed: sand mound, seaweed, coral, anemones, rocks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px]"
      >
        <div
          className="absolute inset-x-0 -bottom-10 h-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(20,48,58,.55), transparent 75%)",
          }}
        />
        {/* Tall seaweed, left */}
        <div className="sway absolute bottom-0 left-[4%]">
          <svg width="46" height="110" viewBox="0 0 46 110">
            <path
              d="M23 110 Q14 84 22 62 Q30 42 20 20 Q17 12 22 2"
              fill="none"
              stroke="#12484f"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M23 110 Q30 88 26 70"
              fill="none"
              stroke="#0e3a42"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {/* Short seaweed, left */}
        <div
          className="sway-hard absolute bottom-0 left-[9%]"
          style={{ animationDelay: "-2s" }}
        >
          <svg width="34" height="78" viewBox="0 0 34 78">
            <path
              d="M17 78 Q10 56 18 40 Q24 26 15 8"
              fill="none"
              stroke="#155a58"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {/* Coral */}
        <div className="absolute bottom-0 left-[15%] opacity-95">
          <svg width="90" height="64" viewBox="0 0 90 64">
            <path
              d="M45 64 L45 34 M45 44 L28 24 M45 48 L62 26 M28 24 L20 12 M28 24 L34 10 M62 26 L70 14 M62 26 L56 10 M45 34 L45 20 M45 20 L38 8 M45 20 L52 6"
              fill="none"
              stroke="#a04d3a"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {/* Rocks */}
        <div className="absolute bottom-0 left-[26%]">
          <svg width="70" height="36" viewBox="0 0 70 36">
            <ellipse cx="22" cy="34" rx="20" ry="9" fill="#0d2f3a" />
            <ellipse cx="50" cy="35" rx="16" ry="7" fill="#0a2530" />
          </svg>
        </div>
        {/* Anemones, right */}
        <div className="absolute bottom-0 right-[24%]">
          <svg width="84" height="52" viewBox="0 0 84 52">
            <path
              d="M14 52 Q10 34 20 30 Q12 24 16 14 M34 52 Q30 30 42 24 Q36 16 40 6 M58 52 Q56 36 66 32 Q60 24 64 16"
              fill="none"
              stroke="#7c3f8f"
              strokeWidth="5"
              strokeLinecap="round"
              opacity=".8"
            />
            <circle cx="16" cy="12" r="3.5" fill="#95519f" opacity=".8" />
            <circle cx="40" cy="5" r="3.5" fill="#95519f" opacity=".8" />
            <circle cx="64" cy="14" r="3" fill="#95519f" opacity=".8" />
          </svg>
        </div>
        {/* Tall seaweed, right */}
        <div
          className="sway absolute bottom-0 right-[14%]"
          style={{ animationDuration: "7.5s", animationDelay: "-3.4s" }}
        >
          <svg width="52" height="96" viewBox="0 0 52 96">
            <path
              d="M26 96 Q16 72 26 52 Q34 34 24 12"
              fill="none"
              stroke="#12484f"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M26 96 Q34 78 30 62"
              fill="none"
              stroke="#155a58"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {/* Coral, right */}
        <div className="absolute bottom-0 right-[6%] opacity-90">
          <svg width="64" height="46" viewBox="0 0 64 46">
            <path
              d="M32 46 L32 26 M32 32 L20 18 M32 34 L45 20 M20 18 L14 8 M45 20 L52 10 M32 26 L32 14 M32 14 L26 6"
              fill="none"
              stroke="#8f4430"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1100px]">
        <div className="mb-7 font-mono text-[11px] tracking-[0.16em] text-ice/30">
          −6000 M · OCEAN FLOOR
        </div>
        <h2 className="mb-5 text-[clamp(32px,5vw,64px)] font-medium leading-[1.1] tracking-tight text-[#f0f8fa]">
          You made it to the bottom.
          <br />
          Say hello.
        </h2>
        <a
          href="mailto:jobiwole2000@gmail.com"
          className="border-b border-ice/40 pb-0.5 text-[clamp(18px,2.4vw,26px)] text-ice/90 transition-colors hover:border-ice/80 hover:text-[#aee6f0]"
        >
          jobiwole2000@gmail.com
        </a>
        <div className="mt-14 flex gap-7">
          <a
            href="https://github.com/Jibs007"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-mist/60 transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-mist/60 transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://jibolaobiwole.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-mist/60 transition-colors hover:text-white"
          >
            jibolaobiwole.com
          </a>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-mist/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Ajibola Obiwole</span>
          <span>no treasure here — just contact info</span>
        </div>
      </div>
    </section>
  );
}
