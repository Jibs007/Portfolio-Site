const ROLES = [
  {
    period: "2023 — now",
    title: "Frontend Developer",
    org: "Busha · Lagos",
    body: "Interfaces for a crypto trading platform serving 1M+ users across Nigeria and Kenya — verification gating, KYB onboarding, news, and multi-country back-office tooling. React, TypeScript, Zustand.",
  },
  {
    period: "2025 — now",
    title: "Developer Relations",
    org: "Busha · Lagos",
    body: "Documentation and integration guides for the Business API — reference material for enterprise developers, endpoint QA, and an open-source demo exchange.",
  },
  {
    period: "2025",
    title: "Frontend Developer",
    org: "Cashra · Contract",
    body: "Authentication system — sign-up, sign-in, OTP — and the core dashboard for a personal-finance platform, built from Figma to production.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative px-6 py-[clamp(90px,16vh,160px)] md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-3 font-mono text-[11px] tracking-[0.16em] text-ice/50">
          −200 M · TWILIGHT ZONE
        </div>
        <h2 className="mb-14 text-[clamp(28px,3.6vw,44px)] font-medium tracking-tight text-foam">
          Experience
        </h2>
        <div className="flex flex-col">
          {ROLES.map(({ period, title, org, body }, i) => (
            <div
              key={`${title}-${org}`}
              className={`grid gap-3 border-t border-white/10 py-8 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.6fr)] md:gap-8 ${
                i === ROLES.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="pt-1 font-mono text-xs text-mist/50">
                {period}
              </div>
              <div>
                <div className="text-lg font-medium text-white">{title}</div>
                <div className="mt-1 text-sm text-mist/50">{org}</div>
              </div>
              <p className="text-[15px] leading-[1.7] text-mist/60">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
