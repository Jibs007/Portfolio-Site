const SKILLS = [
  "TypeScript",
  "JavaScript",
  "React",
  "Node",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Zustand",
  "Firebase",
  "REST APIs",
  "Git",
  "Technical Writing",
  "API Documentation",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative px-6 py-[clamp(90px,16vh,160px)] md:px-12 lg:px-16"
    >
      {/* Plankton */}
      <div
        aria-hidden="true"
        className="plankton-dot pointer-events-none absolute right-[12%] top-[20%] h-1 w-1 rounded-full bg-[#8fe3f0]"
      />
      <div
        aria-hidden="true"
        className="plankton-dot pointer-events-none absolute right-[22%] top-[55%] h-[3px] w-[3px] rounded-full bg-[#8fe3f0]"
        style={{ animationDuration: "9s", animationDelay: "-3s" }}
      />
      <div
        aria-hidden="true"
        className="plankton-dot pointer-events-none absolute right-[6%] top-[35%] h-[2.5px] w-[2.5px] rounded-full bg-[#aef0d8]"
        style={{ animationDuration: "11s", animationDelay: "-6s" }}
      />

      <div className="mx-auto max-w-[1100px]">
        <div className="mb-3 font-mono text-[11px] tracking-[0.16em] text-ice/40">
          −4000 M · ABYSS
        </div>
        <h2 className="mb-12 text-[clamp(28px,3.6vw,44px)] font-medium tracking-tight text-foam">
          Toolkit
        </h2>
        <div className="flex max-w-[820px] flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-mist/70 transition-colors hover:border-ice/60 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
