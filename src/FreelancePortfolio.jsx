// eslint-disable-next-line no-unused-vars
import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ArrowRight, Menu, X, Mail } from "lucide-react";
import { siGithub, siInstagram } from "simple-icons";

function BrandIcon({ icon, size = 18, className = "" }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

/**
 * Freelance Web Design Portfolio
 *
 */
const CONTENT = {
  name: "Vinaya",
  mark: "V.",
  role: "Freelance Web Designer & Front-End Developer",
  location: "Based in Chhatrapati Sambhajinagar",
  email: "rajputvinaya16903@gmail.com",
  tagline: "I design & build websites that feel like they were made just for you.",
  sub: "Four years, many clients, one very tidy Figma file. I take small studios and solo founders from a blank page to a site people actually enjoy using.",
  availability: "Booking new projects for Q4 2026",
  skills: [
    "UI / UX DESIGN", "FRONT-END DEV", "REACT", "BRAND IDENTITY",
    "DESIGN SYSTEMS", "WEBFLOW", "FIGMA", "MOTION", "ACCESSIBILITY",
  ],
  now: [
    ["Currently", "Freelance, full-time since 2023"],
    ["Stack", "React, Tailwind, Figma, Framer Motion"],
    ["Based in", "Chhatrapati Sambhajinagar, IN — GMT+5:30"],
    ["Booking", "Projects starting Sept 2026"],
  ],
  projects: [
    {
      id: "01",
      title: "Norrland Coffee Roasters",
      role: "Brand + E-commerce",
      year: "2026",
      tags: ["Shopify", "Brand", "Photography"],
      blurb: "A full rebrand and store rebuild for a small-batch roaster — went from a templated store to a 34% lift in checkout completion.",
      rot: "-3deg",
    },
    {
      id: "02",
      title: "Fielding & Rowe LLP",
      role: "Marketing Site",
      year: "2025",
      tags: ["React", "CMS", "Accessibility"],
      blurb: "A calm, credible site for a boutique law firm, built on a headless CMS their team can actually edit without calling me.",
      rot: "2deg",
    },
    {
      id: "03",
      title: "Loop Studio Membership",
      role: "Product Design",
      year: "2025",
      tags: ["SaaS", "Design System", "Onboarding"],
      blurb: "Designed and shipped the member dashboard for a fitness studio's booking product, plus the component library behind it.",
      rot: "-2deg",
    },
    {
      id: "04",
      title: "Almara Ceramics",
      role: "Portfolio Site",
      year: "2024",
      tags: ["Webflow", "Motion", "Photography"],
      blurb: "A quiet, image-led portfolio for a ceramicist, built around a custom lightbox and a print shop that runs itself.",
      rot: "3deg",
    },
  ],
  process: [
    ["01", "Discover", "A short call and a written brief so we're both solving the same problem before any pixels move."],
    ["02", "Design", "Wireframes, then high-fidelity screens in Figma, reviewed together in two focused rounds."],
    ["03", "Build", "Hand-coded in React and Tailwind — fast, accessible, and easy to hand off to your team."],
    ["04", "Launch", "QA across devices, a soft launch checklist, and two weeks of support once you're live."],
  ],
  testimonials: [
    {
      quote: "Vinaya turned a vague Pinterest board into a site that finally sounds like us. She asks better questions than most agencies twice her size.",
      name: "Elin Sørensen",
      title: "Founder, Norrland Coffee Roasters",
      rot: "-2deg",
    },
    {
      quote: "Fast, precise, and refreshingly low-drama. We shipped in five weeks and haven't needed to touch the code since.",
      name: "Owen Fielding",
      title: "Partner, Fielding & Rowe",
      rot: "1.5deg",
    },
    {
      quote: "The kind of freelancer who tells you the truth about your own idea. The site converts better than our last two combined.",
      name: "Priya Nandan",
      title: "Founder, Loop Studio",
      rot: "-1deg",
    },
  ],
  social: [
    { label: "GitHub", href: "https://github.com/VinayaRajpu16", icon: siGithub },
    { label: "Instagram", href: "#", icon: siInstagram },
  ],
};

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

function useSpotlight() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 30 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  return { ref, pos, onMove };
}

export default function FreelancePortfolio() {
  const [navOpen, setNavOpen] = useState(false);
  const { ref: heroRef, pos, onMove } = useSpotlight();

  useEffect(() => {
    if (navOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [navOpen]);

  return (
    <div className="port-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,400;1,9..144,600&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

        .port-root {
          --paper: #F3F0FA;
          --paper-alt: #EAE3F6;
          --card: #FBFAFE;
          --ink: #17132B;
          --ink-soft: #4C4468;
          --ink-2: #241D3D;
          --ink-3: #2D2547;
          --lime: #C6F135;
          --coral: #FF5D5D;
          --azure: #7C93FF;
          --line: #D9D2EE;
          --line-dark: rgba(255,255,255,0.14);
          --paper-text: #F1EEFA;
          --paper-text-soft: #B6ADD1;

          background: var(--paper);
          color: var(--ink);
          font-family: 'Space Grotesk', sans-serif;
          overflow-x: hidden;
          position: relative;
        }
        .port-root * { box-sizing: border-box; }

        .f-display { font-family: 'Fraunces', serif; }
        .f-mono { font-family: 'JetBrains Mono', monospace; letter-spacing: 0.02em; }

        .bg-ink { background: var(--ink); }
        .bg-paper { background: var(--paper); }
        .bg-paper-alt { background: var(--paper-alt); }
        .bg-card { background: var(--card); }
        .text-ink { color: var(--ink); }
        .text-ink-soft { color: var(--ink-soft); }
        .text-paper { color: var(--paper-text); }
        .text-paper-soft { color: var(--paper-text-soft); }
        .text-lime { color: var(--lime); }
        .text-coral { color: var(--coral); }
        .text-azure { color: var(--azure); }
        .bg-lime { background: var(--lime); }
        .bg-coral { background: var(--coral); }
        .bg-azure { background: var(--azure); }
        .border-line { border-color: var(--line); }
        .border-line-dark { border-color: var(--line-dark); }

        .btn-primary {
          background: var(--coral);
          color: var(--ink);
          transition: transform .25s ease, box-shadow .25s ease;
          box-shadow: 4px 4px 0 var(--ink);
        }
        .btn-primary:hover { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 var(--ink); }
        .btn-primary:active { transform: translate(1px,1px); box-shadow: 2px 2px 0 var(--ink); }

        .btn-outline {
          border: 1.5px solid var(--paper-text-soft);
          color: var(--paper-text);
          transition: border-color .25s ease, color .25s ease, background .25s ease;
        }
        .btn-outline:hover { border-color: var(--lime); color: var(--lime); }

        .btn-outline-dark {
          border: 1.5px solid var(--ink);
          color: var(--ink);
          transition: background .25s ease, color .25s ease;
        }
        .btn-outline-dark:hover { background: var(--ink); color: var(--paper-text); }

        /* Hero spotlight */
        .hero-spot {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(600px circle at var(--x,50%) var(--y,30%), rgba(198,241,53,0.10), transparent 60%);
          transition: background-position .05s linear;
        }

        /* Marquee ticker */
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 26s linear infinite;
        }
        .marquee-track span { white-space: nowrap; }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }

        /* Index cards */
        .index-card {
          --rot: 0deg;
          background: var(--card);
          border: 1px solid var(--line);
          transform: rotate(var(--rot));
          transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease;
          box-shadow: 0 1px 0 var(--line);
        }
        .index-card:hover {
          transform: rotate(0deg) translateY(-8px);
          box-shadow: 0 20px 40px -18px rgba(23,19,43,0.35);
          border-color: var(--ink);
        }

        .quote-card {
          --rot: 0deg;
          background: var(--paper);
          border: 1px solid var(--line);
          transform: rotate(var(--rot));
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .quote-card:hover {
          transform: rotate(0deg) translateY(-4px);
          box-shadow: 0 16px 32px -20px rgba(23,19,43,0.4);
        }

        .stamp {
          border: 1.5px dashed var(--ink);
        }

        .link-underline {
          background-image: linear-gradient(var(--ink), var(--ink));
          background-position: 0 100%;
          background-repeat: no-repeat;
          background-size: 0% 1.5px;
          transition: background-size .3s ease;
        }
        .link-underline:hover { background-size: 100% 1.5px; }

        .link-underline-lime {
          background-image: linear-gradient(var(--lime), var(--lime));
          background-position: 0 100%;
          background-repeat: no-repeat;
          background-size: 0% 1.5px;
          transition: background-size .3s ease;
        }
        .link-underline-lime:hover { background-size: 100% 1.5px; }

        .grain::before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0.035;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .nav-blur {
          background: rgba(23,19,43,0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .focus-ring:focus-visible {
          outline: 2px solid var(--lime);
          outline-offset: 3px;
        }
      `}</style>

      {/* ---------- NAV ---------- */}
      <header className="fixed top-0 inset-x-0 z-50 nav-blur border-b border-line-dark">
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="f-mono text-lime text-sm tracking-widest font-medium focus-ring">
            {CONTENT.mark}
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="f-mono text-xs tracking-wider text-paper-soft hover:text-paper transition-colors focus-ring"
              >
                {l.label.toUpperCase()}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 f-mono text-xs tracking-wide px-4 py-2 bg-lime text-ink hover:opacity-90 transition-opacity focus-ring"
            >
              Say hello <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
            <button
              className="md:hidden text-paper focus-ring p-1"
              onClick={() => setNavOpen((v) => !v)}
              aria-label={navOpen ? "Close menu" : "Open menu"}
              aria-expanded={navOpen}
            >
              {navOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="md:hidden bg-ink border-t border-line-dark px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setNavOpen(false)}
                className="f-mono text-sm tracking-wider text-paper-soft hover:text-paper transition-colors"
              >
                {l.label.toUpperCase()}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setNavOpen(false)}
              className="inline-flex w-fit items-center gap-1.5 f-mono text-xs tracking-wide px-4 py-2 bg-lime text-ink"
            >
              Say hello <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
          </div>
        )}
      </header>

      {/* ---------- HERO ---------- */}
      <section
        id="top"
        ref={heroRef}
        onMouseMove={(e) => {
          onMove(e);
        }}
        className="relative bg-ink grain min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 md:px-8 overflow-hidden"
      >
        <div
          className="hero-spot"
          style={{ ["--x"]: `${pos.x}%`, ["--y"]: `${pos.y}%` }}
        />

        <div className="relative max-w-6xl mx-auto w-full">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
            <span className="f-mono text-xs tracking-widest text-paper-soft">
              {CONTENT.availability.toUpperCase()}
            </span>
          </div>

          <h1 className="f-display text-paper text-[13vw] leading-[0.95] md:text-[6.2vw] md:leading-[0.95] font-medium tracking-tight max-w-5xl">
            {CONTENT.tagline}
          </h1>

          <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <p className="text-paper-soft max-w-md text-base leading-relaxed">
              {CONTENT.sub}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 f-mono text-sm tracking-wide focus-ring"
              >
                View my work <ArrowRight size={15} strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-outline inline-flex items-center gap-2 px-6 py-3 f-mono text-sm tracking-wide focus-ring"
              >
                Start a project
              </a>
            </div>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto w-full mt-16 hidden md:flex items-center justify-between">
          <span className="f-mono text-[11px] tracking-widest text-paper-soft/70">
            {CONTENT.name.toUpperCase()} — {CONTENT.location.toUpperCase()}
          </span>
          <span className="f-mono text-[11px] tracking-widest text-paper-soft/70">
            SCROLL ↓
          </span>
        </div>
      </section>

      {/* ---------- MARQUEE DIVIDER ---------- */}
      <div className="bg-ink border-t border-b border-line-dark py-4 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {CONTENT.skills.map((s, i) => (
                <span
                  key={copy + s + i}
                  className="f-mono text-sm text-paper-soft px-6 flex items-center gap-6"
                >
                  {s}
                  <span className="text-coral">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="bg-paper px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="f-mono text-xs tracking-widest text-coral mb-6">
              ABOUT
            </div>
            <div className="aspect-[4/5] w-full max-w-xs bg-paper-alt border border-line relative overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 100% at 20% 0%, #C6F135 0%, transparent 45%), radial-gradient(120% 100% at 100% 100%, #FF5D5D 0%, transparent 45%), radial-gradient(120% 100% at 0% 100%, #7C93FF 0%, transparent 40%)",
                  opacity: 0.85,
                }}
              />
              <div className="absolute inset-0 flex items-end p-5">
                <span className="f-display text-6xl text-ink/90">
                  {CONTENT.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <h2 className="f-display text-4xl md:text-5xl leading-tight max-w-2xl">
              {CONTENT.name} — {CONTENT.role}.
            </h2>
            <p className="mt-6 text-ink-soft text-lg leading-relaxed max-w-xl">
              I've spent the last four years in the space between design and
              code: sketching layouts, then shipping them myself, so nothing
              gets lost in translation between a mockup and a live site.
              Most projects start with a messy brief and end with something
              the client is genuinely proud to link people to.
            </p>

            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-line pt-8">
              {CONTENT.now.map(([label, val]) => (
                <div key={label}>
                  <dt className="f-mono text-[11px] tracking-widest text-coral mb-2">
                    {label.toUpperCase()}
                  </dt>
                  <dd className="text-sm text-ink-soft leading-snug">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work" className="bg-paper-alt px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-16">
            <div>
              <div className="f-mono text-xs tracking-widest text-coral mb-4">
                SELECTED WORK
              </div>
              <h2 className="f-display text-4xl md:text-5xl leading-tight">
                A small catalog of<br />recent projects.
              </h2>
            </div>
            <p className="f-mono text-xs text-ink-soft max-w-[220px] leading-relaxed">
              Four cards, four clients. Case studies on request — just ask.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-14">
            {CONTENT.projects.map((p) => (
              <a
                key={p.id}
                href="#"
                className="index-card group block p-7 focus-ring"
                style={{ ["--rot"]: p.rot }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="f-mono text-xs tracking-widest text-coral">
                    №{p.id} — {p.year}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2}
                    className="text-ink-soft group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </div>

                <h3 className="f-display text-2xl md:text-[1.7rem] leading-snug mb-2">
                  {p.title}
                </h3>
                <p className="f-mono text-[11px] tracking-wider text-ink-soft mb-4">
                  {p.role.toUpperCase()}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed mb-6">
                  {p.blurb}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="f-mono text-[10px] tracking-wide px-2.5 py-1 border border-line text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="bg-paper px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="f-mono text-xs tracking-widest text-coral mb-4">
            HOW WE'D WORK TOGETHER
          </div>
          <h2 className="f-display text-4xl md:text-5xl leading-tight max-w-2xl mb-16">
            Four steps, roughly six weeks, zero surprises.
          </h2>

          <div className="grid md:grid-cols-4 gap-10 md:gap-6">
            {CONTENT.process.map(([num, title, desc], i) => (
              <div
                key={num}
                className={`pt-6 ${i > 0 ? "md:border-l md:border-line md:pl-6" : ""} border-t md:border-t-0 border-line`}
              >
                <span className="f-mono text-sm text-coral">{num}</span>
                <h3 className="f-display text-2xl mt-3 mb-3">{title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="bg-paper-alt px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="f-mono text-xs tracking-widest text-coral mb-4">
            KIND WORDS
          </div>
          <h2 className="f-display text-4xl md:text-5xl leading-tight max-w-2xl mb-16">
            From people I've built things with.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {CONTENT.testimonials.map((t) => (
              <div
                key={t.name}
                className="quote-card p-7"
                style={{ ["--rot"]: t.rot }}
              >
                <p className="f-display text-lg leading-snug mb-8 italic">
                  “{t.quote}”
                </p>
                <div className="border-t border-line pt-4">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="f-mono text-[11px] tracking-wide text-ink-soft mt-1">
                    {t.title.toUpperCase()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="relative bg-ink grain px-6 md:px-8 py-24 md:py-32 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-8">
              <div className="f-mono text-xs tracking-widest text-lime mb-6">
                GOT A PROJECT IN MIND?
              </div>
              <h2 className="f-display text-paper text-5xl md:text-6xl leading-[1.02]">
                Let's build something<br />worth linking to.
              </h2>
              <p className="text-paper-soft mt-6 max-w-md leading-relaxed">
                Tell me a little about what you're making and roughly when
                you'd like it live. I reply within one working day.
              </p>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <a
                href={`mailto:${CONTENT.email}`}
                className="stamp relative inline-flex flex-col items-center gap-3 px-8 py-8 focus-ring group"
              >
                <Mail size={22} className="text-lime" strokeWidth={1.75} />
                <span className="f-mono text-paper text-sm tracking-wide link-underline-lime">
                  {CONTENT.email}
                </span>
                <span className="f-mono text-[10px] tracking-widest text-paper-soft/70">
                  TAP TO SEND
                </span>
              </a>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-line-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {CONTENT.social.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-paper-soft hover:text-lime transition-colors focus-ring"
                >
                  <BrandIcon icon={icon} size={18} />
                </a>
              ))}
            </div>
            <p className="f-mono text-[11px] tracking-widest text-paper-soft/60">
              © {new Date().getFullYear()} {CONTENT.name.toUpperCase()} — {CONTENT.location.toUpperCase()}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}