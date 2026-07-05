import { useState } from "react";
import { ArrowDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        src="/hero.mp4"
        className="absolute inset-0 h-full w-full object-cover [object-position:70%_center]"
      />
      {/* Fade into the sunlight zone below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px]"
        style={{
          background: "linear-gradient(180deg, rgba(4,50,64,0), #043240)",
        }}
      />

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <div className="flex items-center gap-10">
          <a
            href="#home"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Ajibola Obiwole
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:inline-block"
        >
          Let's Talk
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="relative z-50 flex h-10 w-10 items-center justify-center text-white transition-transform active:scale-90 md:hidden"
        >
          <Menu
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? "rotate-90 scale-50 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`menu-panel absolute inset-x-0 top-0 z-20 overflow-hidden backdrop-blur-xl md:hidden ${
          mobileMenuOpen
            ? "h-screen opacity-100"
            : "pointer-events-none h-0 opacity-0"
        }`}
      >
        <div
          className={`flex h-full flex-col justify-center gap-6 px-8 transition-all delay-100 duration-500 ${
            mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-medium text-white/90 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 self-start rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105"
          >
            Let's Talk
          </a>
        </div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        <div className="max-w-3xl">
          <p className="anim-1 mb-4 text-xs text-white/90 sm:mb-6 sm:text-sm">
            Full-Stack Development
          </p>
          <h1 className="anim-2 text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Building interfaces,
            <br />
            and the systems
            <br />
            beneath them.
          </h1>
        </div>

        <div>
          <p className="anim-3 mb-5 max-w-sm text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
            React, TypeScript and Node — currently shipping crypto products to
            over a million users at Busha.
          </p>
          <a
            href="#projects"
            className="anim-4 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:px-6 sm:py-3"
          >
            Explore Work
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
