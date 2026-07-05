import useParallax from "../hooks/useParallax";

export default function About() {
  const [wrapRef, raysRef] = useParallax(0.12);

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-[clamp(90px,16vh,160px)] md:px-12 lg:px-16"
    >
      {/* Light rays + bubbles */}
      <div ref={wrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div ref={raysRef} className="absolute inset-0">
          <div
            className="ray absolute -top-20 left-[58%] h-[120%] w-[110px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(126,208,224,.14), rgba(126,208,224,0) 70%)",
            }}
          />
          <div
            className="ray absolute -top-20 left-[72%] h-[120%] w-[60px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(126,208,224,.1), rgba(126,208,224,0) 65%)",
              animationDuration: "12s",
              animationDelay: "-4s",
            }}
          />
          <div
            className="ray absolute -top-20 left-[84%] h-[120%] w-[140px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(126,208,224,.07), rgba(126,208,224,0) 60%)",
              animationDuration: "14s",
              animationDelay: "-7s",
            }}
          />
        </div>
        <div
          className="bubble absolute -bottom-5 left-[12%] h-[5px] w-[5px] rounded-full"
          style={{ background: "rgba(190,235,245,.5)" }}
        />
        <div
          className="bubble absolute -bottom-5 left-[18%] h-[3px] w-[3px] rounded-full"
          style={{
            background: "rgba(190,235,245,.4)",
            animationDuration: "11s",
            animationDelay: "-4s",
          }}
        />
        <div
          className="bubble absolute -bottom-5 left-[88%] h-[4px] w-[4px] rounded-full"
          style={{
            background: "rgba(190,235,245,.45)",
            animationDuration: "13s",
            animationDelay: "-8s",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1100px]">
        <div className="mb-7 font-mono text-[11px] tracking-[0.16em] text-ice/70">
          −20 M · SUNLIGHT ZONE
        </div>
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-16">
          <h2 className="text-[clamp(26px,3.4vw,40px)] font-medium leading-[1.25] tracking-tight text-foam">
            Full-stack developer based in Lagos. I spend most of my time where
            design meets infrastructure — interfaces on the surface, APIs and
            tooling underneath.
          </h2>
          <div className="flex flex-col gap-4 pt-2">
            <p className="text-[15px] leading-[1.7] text-mist/60">
              The last two years: trading interfaces, KYC and business
              onboarding flows, and back-office tooling at Busha — plus the
              developer docs and integration guides that sit alongside them.
            </p>
            <p className="text-[15px] leading-[1.7] text-mist/60">
              Off the clock — sports, music, film, and a long-running voyage
              through One Piece.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
