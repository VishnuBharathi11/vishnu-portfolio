import { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import ThreadsCanvas from "./components/reactbits/ThreadsCanvas";
import SplitRevealText from "./components/reactbits/SplitRevealText";
import MagneticButton from "./components/reactbits/MagneticButton";
import EditorialProjectRow from "./components/projects/EditorialProjectRow";
import {
  PROFILE,
  PROJECTS,
  STACK_MARQUEE,
  CAPABILITIES,
} from "./data/portfolioData";

export default function App() {
  const [copied, setCopied] = useState(false);

  // Initialize Awwwards-grade smooth inertial scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      {/* Minimal Floating Editorial Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-border/70 bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-primary font-mono text-xs font-bold text-white">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-sm font-bold tracking-tight">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-wider text-ink-secondary md:flex">
            <a href="#work" className="transition hover:text-accent-cobalt">
              01. Selected Work
            </a>
            <a href="#architecture" className="transition hover:text-accent-cobalt">
              02. Architecture
            </a>
            <a href="#contact" className="transition hover:text-accent-cobalt">
              03. Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/Vishnu_Bharathi_Resume.pdf"
              download="Vishnu_Bharathi_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-medium text-ink-primary transition hover:border-accent-cobalt hover:text-accent-cobalt"
            >
              <FileText className="h-3.5 w-3.5 text-accent-cobalt" />
              Resume
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-ink-primary px-4 py-1.5 font-mono text-xs font-medium text-white transition hover:bg-accent-cobalt"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: Full-Viewport WebGL Interactive Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <ThreadsCanvas />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-10">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-4 py-1.5 font-mono text-xs text-ink-secondary shadow-xs backdrop-blur-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
            </span>
            <span>{PROFILE.availability}</span>
            <span className="text-ink-muted">•</span>
            <span>{PROFILE.location}</span>
          </div>

          <SplitRevealText
            lines={[
              { text: PROFILE.headlineTop, accent: false },
              { text: PROFILE.headlineAccent, accent: true },
              { text: PROFILE.headlineBottom, accent: false },
            ]}
            className="text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-[5.25rem]"
          />

          <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-border/80 pt-8 lg:grid-cols-12">
            <p className="text-base leading-relaxed text-ink-secondary sm:text-lg lg:col-span-7">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <MagneticButton>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-cobalt/20 transition hover:bg-accent-cobalt-hover"
                >
                  Explore Selected Systems
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-5 py-3.5 font-mono text-xs font-medium text-ink-primary backdrop-blur-xs transition hover:border-accent-cobalt"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent-emerald" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-secondary" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Kinetic Stack Velocity Strip */}
      <section className="overflow-hidden border-y border-border bg-surface py-5">
        <div className="animate-marquee flex items-center gap-10">
          {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="font-display text-lg font-bold tracking-wider text-ink-primary sm:text-xl">
                {item}
              </span>
              <span className="h-2 w-2 rounded-full bg-accent-cobalt" />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Selected Engineering Works (Editorial + Interactive Sandboxes) */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cobalt">
              01 / Selected Engineering Works
            </span>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
              Systems Built for Production.
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            Interact with each live API sandbox to simulate request payloads, validation checks, and real-time backend responses.
          </p>
        </div>

        <div>
          {PROJECTS.map((project) => (
            <EditorialProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* SECTION 4: Engineering Capabilities & Cloud Progression */}
      <section
        id="architecture"
        className="border-t border-border bg-surface py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cobalt">
            02 / Core Engineering Pillars
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            How I Architect Software.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-2xl border border-border bg-canvas p-8 transition hover:border-accent-cobalt/50"
              >
                <span className="font-mono text-sm font-bold text-accent-cobalt">
                  /{cap.num}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-ink-primary">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Editorial Typographic Footer */}
      <footer id="contact" className="border-t border-border bg-canvas py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cobalt">
            03 / Let’s Build Together
          </span>
          <h2 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-ink-primary sm:text-6xl">
            Ready to contribute to high-impact Java backend & cloud teams.
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink-primary px-7 py-4 text-sm font-semibold text-white transition hover:bg-accent-cobalt"
              >
                <Mail className="h-4 w-4" />
                Start a Conversation
              </a>
            </MagneticButton>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-6 py-4 font-mono text-xs font-semibold text-ink-primary transition hover:border-accent-cobalt"
            >
              GitHub (@VishnuBharathi11)
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-6 py-4 font-mono text-xs font-semibold text-ink-primary transition hover:border-accent-cobalt"
            >
              LinkedIn Profile
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 font-mono text-xs text-ink-muted">
            <span>© 2026 {PROFILE.name} • B.E. CSE (2027)</span>
            <span>Built with React, Vite, WebGL (OGL) & Lenis</span>
          </div>
        </div>
      </footer>
    </div>
  );
}