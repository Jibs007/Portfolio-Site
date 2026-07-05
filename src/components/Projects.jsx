import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    name: "Joel Exchange",
    href: "https://github.com/Jibs007",
    body: "Full-stack crypto exchange demo — fiat↔crypto conversions with live quotes, expiry countdowns, bank verification, and automated status polling. The reference integration for Busha's Business API.",
    tags: ["React", "Axios", "REST API"],
  },
  {
    name: "Busha Developer Docs",
    href: "https://docs.busha.co",
    body: "API guides, authentication flows, webhooks, and deployment tutorials for the Business API — written, QA'd, and shipped as the primary reference for enterprise integrations.",
    tags: ["Technical Writing", "API Docs", "QA"],
  },
];

function Fish({ gradientId, from, to, tailFill, width = 44, height = 24, simple = false }) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 24">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path
        d="M6 12 Q1 6 2 3 Q8 5 11 9 Q8 11 11 15 Q8 19 2 21 Q1 18 6 12 Z"
        fill={tailFill}
        opacity=".9"
      />
      <ellipse cx="25" cy="12" rx="16" ry="8" fill={`url(#${gradientId})`} />
      {!simple && (
        <>
          <path d="M22 5 Q26 0 31 4 Q27 7 22 5 Z" fill={from} opacity=".85" />
          <path d="M23 19 Q27 24 31 20 Q27 17 23 19 Z" fill={to} opacity=".85" />
        </>
      )}
      <circle cx="35" cy="10.5" r="1.8" fill="#0b1c24" />
      <circle cx="35.6" cy="9.9" r=".6" fill="#fff" opacity=".8" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-[clamp(90px,16vh,160px)] md:px-12 lg:px-16"
    >
      {/* Drifting fish school */}
      <div
        aria-hidden="true"
        className="fish-school pointer-events-none absolute left-0 top-[110px] flex items-start gap-6 opacity-75"
      >
        <span className="fish-wiggle inline-block">
          <Fish gradientId="fishA" from="#f0a63d" to="#c2701d" tailFill="#c2701d" />
        </span>
        <span
          className="fish-wiggle inline-block"
          style={{ marginTop: 22, animationDuration: "2.7s", animationDelay: "-1.2s" }}
        >
          <Fish
            gradientId="fishB"
            from="#e8b95a"
            to="#c2871d"
            tailFill="#c2871d"
            width={32}
            height={18}
          />
        </span>
        <span
          className="fish-wiggle inline-block"
          style={{ marginTop: -8, animationDuration: "3.8s", animationDelay: "-2s" }}
        >
          <Fish
            gradientId="fishC"
            from="#ef9a4e"
            to="#b06018"
            tailFill="#b06018"
            width={26}
            height={15}
            simple
          />
        </span>
      </div>

      <div className="mx-auto max-w-[1100px]">
        <div className="mb-3 font-mono text-[11px] tracking-[0.16em] text-ice/40">
          −1000 M · MIDNIGHT ZONE
        </div>
        <h2 className="mb-14 text-[clamp(28px,3.6vw,44px)] font-medium tracking-tight text-foam">
          Projects
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map(({ name, href, body, tags }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-medium text-white">{name}</span>
                <ArrowUpRight size={16} className="text-white/50" />
              </div>
              <p className="text-[15px] leading-[1.7] text-mist/60">{body}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-mist/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
