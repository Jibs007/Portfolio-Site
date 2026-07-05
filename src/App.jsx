import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const NAV_LINKS = ['Home', 'Projects', 'About', 'Contact']

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-black"
      style={{ fontFamily: "'Geist', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap');

        .hero-video { object-position: 70% center; }
        .hero-title { line-height: 1.1; }
        .hero-content { height: calc(100vh - 80px); }

        .menu-panel {
          background: rgba(0, 0, 0, 0.98);
          transition: height 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-1 { animation: fadeSlideUp 0.8s ease 0.2s both; }
        .anim-2 { animation: fadeSlideUp 0.8s ease 0.4s both; }
        .anim-3 { animation: fadeSlideUp 0.8s ease 0.7s both; }
        .anim-4 { animation: fadeSlideUp 0.8s ease 0.9s both; }

        @media (prefers-reduced-motion: reduce) {
          .anim-1, .anim-2, .anim-3, .anim-4 { animation: none; }
          .menu-panel { transition: none; }
        }
      `}</style>

      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="hero-video absolute h-full w-full object-cover"
        src="/hero.mp4"
      />

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <div className="flex items-center gap-10">
          <a
            href="#"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Jibola Obiwole
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Desktop CTA */}
        <a
          href="mailto:jobiwole2000@gmail.com"
          className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:inline-block"
        >
          Get in Touch
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="relative z-50 flex h-10 w-10 items-center justify-center text-white transition-transform active:scale-90 md:hidden"
        >
          <Menu
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? 'rotate-90 scale-50 opacity-0'
                : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <X
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? 'rotate-0 scale-100 opacity-100'
                : '-rotate-90 scale-50 opacity-0'
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`menu-panel absolute inset-x-0 top-0 z-20 overflow-hidden backdrop-blur-xl md:hidden ${
          mobileMenuOpen
            ? 'h-screen opacity-100'
            : 'pointer-events-none h-0 opacity-0'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-center gap-6 px-8 transition-all delay-100 duration-500 ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-medium text-white/90 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
          <a
            href="mailto:jobiwole2000@gmail.com"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 self-start rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Hero content */}
      <div className="hero-content relative z-10 flex flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        <div className="max-w-3xl">
          <p className="anim-1 mb-4 text-xs text-white/90 sm:mb-6 sm:text-sm">
            Full Stack Developer — Lagos, Nigeria
          </p>
          <h1 className="hero-title anim-2 text-3xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Building for the web,
            <br />
            from interface
            <br />
            to API.
          </h1>
        </div>

        <div>
          <p className="anim-3 mb-5 max-w-sm text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
            I design, build, and document web products — currently shipping
            production software used by over a million people across Africa.
          </p>
          <a
            href="#projects"
            className="anim-4 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:px-6 sm:py-3"
          >
            View Projects
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
