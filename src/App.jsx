import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Briefcase,
  CheckCircle2,
  Send,
} from "lucide-react";
import StackingProjectCard from "./components/projects/StackingProjectCard";
import {
  PROFILE,
  TECH_LOGOS,
  FREELANCE_PROJECT,
  SERVICES_CAPABILITIES,
  PROJECTS,
  ENGINEERING_PROOFS,
} from "./data/portfolioData";
import TechBrandIcon from "./components/TechBrandIcon";
import OrderToInvoiceAnimation from "./components/freelance/OrderToInvoiceAnimation";

export default function App() {
  const lenisRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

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

  // Smooth scroll handler for all navbar & CTA anchor links
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -40, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || "Recruiter"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-obsidian text-white">
      {/* Top Minimal Studio Nav with Smooth Lenis Scroll */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, "about")}
            className="font-mono text-xs tracking-widest text-slate-300 transition hover:text-white"
          >
            ABOUT
          </a>
          <a
            href="#freelance"
            onClick={(e) => scrollToSection(e, "freelance")}
            className="font-mono text-xs tracking-widest text-slate-300 transition hover:text-white"
          >
            FREELANCE
          </a>
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="font-mono text-xs tracking-widest text-slate-300 transition hover:text-white"
          >
            PROJECTS
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="font-mono text-xs tracking-widest text-slate-300 transition hover:text-white"
          >
            CONTACT
          </a>
        </div>
      </header>

      {/* =====================================================================
          HERO STAGE
         ===================================================================== */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center font-display text-[13vw] leading-[0.88] font-extrabold tracking-tight text-white uppercase select-none lg:text-[9.5rem]"
          >
            {PROFILE.heroTitle}
          </motion.h1>

          <div className="relative mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="lg:col-span-4"
            >
              <p className="font-mono text-xs leading-relaxed tracking-wider text-slate-300 uppercase sm:text-sm">
                {PROFILE.shortIntro}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                OPEN TO SDE, BACKEND & QA ROLES
              </div>
            </motion.div>

            {/* Center 3D-Styled Floating Engineering Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center lg:col-span-4"
            >
              <motion.div
                animate={{ y: [0, -14, 0], rotateZ: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-64 w-64 items-center justify-center rounded-[2.75rem] border border-white/15 bg-gradient-to-b from-slate-800 via-slate-900 to-black p-6 shadow-[0_30px_90px_rgba(37,99,235,0.35)] sm:h-72 sm:w-72"
              >
                <div className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-blue-600/30 via-violet-600/20 to-emerald-500/20 blur-2xl" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-violet-600 font-display text-4xl font-extrabold text-white shadow-lg">
                    VB
                  </div>
                  <div className="mt-4 font-display text-xl font-extrabold tracking-tight text-white">
                    SYSTEM ARCHITECT
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-blue-400">
                    JAVA • SPRING • REACT • AWS
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      B.E. CSE '27
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      COIMBATORE
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Glowing Contact Pill CTA */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end"
            >
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_35px_rgba(99,102,241,0.55)] transition hover:scale-105"
              >
                CONTACT ME
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="/Vishnu_Bharathi_Resume.pdf"
                download="Vishnu_Bharathi_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs text-slate-300 transition hover:border-white hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-blue-400" />
                DOWNLOAD RESUME
              </a>
            </motion.div>
          </div>
        </div>

        {/* Tech Stack Ticker Strip */}
        <div className="mt-16 overflow-hidden border-y border-white/10 bg-white/[0.02] py-5">
          <div className="animate-marquee-slow flex items-center gap-14">
            {[...TECH_LOGOS, ...TECH_LOGOS].map((logo, i) => (
              <span
                key={i}
                className="font-display text-xl font-bold tracking-widest text-white/80 uppercase sm:text-2xl"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIMPLE ABOUT ME WITH FLOATING TECH BRAND LOGOS
         ===================================================================== */}
      <section id="about" className="relative overflow-hidden py-28 sm:py-36">
        {/* Orbiting Floating Tech Logo Cards */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-6xl">
          {PROFILE.orbitBadges.map((badge, idx) => (
            <motion.div
              key={badge.name}
              animate={{
                y: [0, idx % 2 === 0 ? -14 : 14, 0],
                rotate: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 4 : -4, idx % 2 === 0 ? -4 : 4],
              }}
              transition={{ duration: badge.dur, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute ${badge.pos} flex items-center gap-2.5 rounded-2xl border border-white/15 bg-obsidian-surface/95 px-4 py-2.5 font-mono text-xs font-bold text-white shadow-2xl backdrop-blur-xs`}
            >
              <TechBrandIcon iconKey={badge.iconKey} className="h-5 w-5 shrink-0" />
              <span>{badge.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl font-extrabold tracking-tight text-white uppercase sm:text-7xl lg:text-8xl"
          >
            ABOUT ME
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PROFILE.aboutBio.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </motion.div>

          {/* Full Tech Stack Logo Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {PROFILE.techStack.map((tech) => (
              <motion.div
                key={tech.name}
                whileHover={{ y: -3, scale: 1.04 }}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-obsidian-surface px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 shadow-sm transition hover:border-blue-500/60 hover:text-white"
              >
                <TechBrandIcon iconKey={tech.iconKey} className="h-4 w-4 shrink-0" />
                <span>{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_30px_rgba(99,102,241,0.45)] transition hover:scale-105"
            >
              CONTACT ME
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs font-semibold text-white uppercase transition hover:border-white"
            >
              GITHUB
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          LIGHT SHEET CURTAIN 01: FREELANCE WORK (SARAVANA TRADERS CRM & SALES SUITE)
         ===================================================================== */}
      <section
        id="freelance"
        className="relative z-20 rounded-t-[2.75rem] bg-alabaster px-6 py-24 text-obsidian shadow-[0_-20px_60px_rgba(0,0,0,0.5)] sm:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-20">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-accent-cobalt uppercase">
              <Briefcase className="h-4 w-4" />
              CLIENT DELIVERY
            </span>
            <h2 className="mt-2 font-display text-5xl font-extrabold tracking-tight text-obsidian uppercase sm:text-7xl">
              FREELANCE WORK
            </h2>

            {/* Asymmetric 2-Column Showcase: Left Details + Right Animated Saravana Traders CRM UI */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left Project Details Card (7 Cols) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col justify-between rounded-3xl border border-slate-300 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded-md bg-blue-600/10 px-3 py-1 font-bold text-accent-cobalt">
                      {FREELANCE_PROJECT.role}
                    </span>
                    <span className="text-slate-500">{FREELANCE_PROJECT.period}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-obsidian sm:text-4xl">
                    {FREELANCE_PROJECT.title}
                  </h3>
                  <div className="mt-1 font-mono text-xs font-semibold text-slate-500">
                    {FREELANCE_PROJECT.client}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {FREELANCE_PROJECT.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {FREELANCE_PROJECT.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
                  {FREELANCE_PROJECT.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-alabaster px-3 py-1 font-mono text-xs font-semibold text-obsidian"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Right Animated Saravana Traders CRM & Sales Suite Showcase (5 Cols) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 }}
                className="lg:col-span-5"
              >
                <OrderToInvoiceAnimation />
              </motion.div>
            </div>
          </div>

          {/* Core Capabilities Divider */}
          <div id="capabilities" className="border-t border-slate-300 pt-16">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl font-extrabold tracking-tight text-obsidian uppercase sm:text-7xl"
            >
              CAPABILITIES
            </motion.h2>

            <div className="mt-10 divide-y divide-slate-300 border-y border-slate-300">
              {SERVICES_CAPABILITIES.map((srv, idx) => (
                <motion.div
                  key={srv.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-white/70 sm:px-4 md:grid-cols-12"
                >
                  <div className="font-display text-4xl font-extrabold text-obsidian sm:text-6xl md:col-span-3">
                    {srv.num}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-obsidian uppercase sm:text-2xl">
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {srv.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DARK SHEET CURTAIN 02: STACKING PROJECTS
         ===================================================================== */}
      <section
        id="projects"
        className="relative z-30 -mt-8 rounded-t-[2.75rem] bg-obsidian px-6 pt-24 pb-16 text-white shadow-[0_-25px_70px_rgba(0,0,0,0.65)] sm:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl font-extrabold tracking-tight uppercase sm:text-7xl lg:text-8xl"
            >
              <span className="text-stroke-white block sm:inline">SELECTED </span>
              <span>PROJECTS</span>
            </motion.h2>
          </div>

          <div className="relative pb-12">
            {PROJECTS.map((project, idx) => (
              <StackingProjectCard key={project.num} project={project} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ENGINEERING CREDENTIALS & HIGHLIGHTS GRID
         ===================================================================== */}
      <section className="relative z-30 bg-obsidian px-6 py-24 text-white sm:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">
              CERTIFICATIONS & HIGHLIGHTS
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_PROOFS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-obsidian-border bg-obsidian-surface p-6 transition hover:border-blue-500/50"
              >
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-obsidian-border pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 font-mono text-xs font-bold text-white">
                    0{i + 1}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-blue-400 uppercase">
                      {item.badge}
                    </div>
                    <div className="font-display text-lg font-bold text-white">
                      {item.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          LIGHT SHEET CURTAIN 03: LET'S GET IN TOUCH
         ===================================================================== */}
      <section
        id="contact"
        className="relative z-40 rounded-t-[2.75rem] bg-alabaster px-6 pt-24 pb-32 text-obsidian shadow-[0_-20px_60px_rgba(0,0,0,0.6)] sm:px-10"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-obsidian uppercase sm:text-7xl">
              LET’S GET IN TOUCH
            </h2>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-6 inline-flex items-center gap-2.5 font-mono text-base font-bold text-accent-cobalt transition hover:underline sm:text-xl"
            >
              <span>{PROFILE.email}</span>
              {copied ? (
                <Check className="h-5 w-5 text-emerald-600" />
              ) : (
                <Copy className="h-5 w-5" />
              )}
            </button>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              Available for Java Backend, Full-Stack Developer, and Software Testing roles ahead of my March 2027 graduation from Karpagam College of Engineering.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-xs text-slate-500 uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Recruiter / Hiring Manager"
                  className="mt-2 w-full border-b border-slate-400 bg-transparent py-2.5 text-sm text-obsidian outline-none transition focus:border-accent-cobalt"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-slate-500 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="mt-2 w-full border-b border-slate-400 bg-transparent py-2.5 text-sm text-obsidian outline-none transition focus:border-accent-cobalt"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-500 uppercase">
                Message
              </label>
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about the role or project..."
                className="mt-2 w-full border-b border-slate-400 bg-transparent py-2.5 text-sm text-obsidian outline-none transition focus:border-accent-cobalt"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-obsidian bg-obsidian px-8 py-3 font-mono text-xs font-bold tracking-wider text-white uppercase transition hover:border-accent-cobalt hover:bg-accent-cobalt"
            >
              <Send className="h-3.5 w-3.5" />
              {formSent ? "OPENING MAIL CLIENT..." : "SEND MESSAGE"}
            </button>
          </form>
        </div>
      </section>

      {/* =====================================================================
          DARK FOOTER CURTAIN
         ===================================================================== */}
      <footer className="relative z-50 -mt-10 rounded-t-[2.75rem] bg-obsidian px-6 pt-16 pb-10 text-white shadow-[0_-25px_70px_rgba(0,0,0,0.75)] sm:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase sm:text-6xl">
              VISHNU
              <br />
              BHARATHI
            </div>

            <div className="flex flex-wrap gap-12 font-mono text-xs">
              <div className="space-y-2">
                <div className="font-bold text-slate-400 uppercase">PROFILES</div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-slate-200 transition hover:text-blue-400"
                >
                  GitHub (@VishnuBharathi11)
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-slate-200 transition hover:text-blue-400"
                >
                  LinkedIn
                </a>
                <a
                  href="/Vishnu_Bharathi_Resume.pdf"
                  download="Vishnu_Bharathi_Resume.pdf"
                  className="block text-slate-200 transition hover:text-blue-400"
                >
                  Resume PDF
                </a>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-slate-400 uppercase">CONTACT</div>
                <div className="text-slate-200">{PROFILE.email}</div>
                <div className="text-slate-400">{PROFILE.location}</div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-6 gap-2 sm:grid-cols-12 sm:gap-3">
            {[
              "bg-violet-600 rounded-xl",
              "bg-blue-500 rounded-full",
              "bg-amber-400 rounded-t-full",
              "bg-emerald-500 rounded-xl rotate-3",
              "bg-rose-500 rounded-full",
              "bg-indigo-500 rounded-br-3xl",
              "bg-cyan-400 rounded-xl",
              "bg-fuchsia-500 rounded-full",
              "bg-orange-500 rounded-tl-3xl",
              "bg-teal-400 rounded-xl",
              "bg-blue-600 rounded-full",
              "bg-purple-500 rounded-xl",
            ].map((shape, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.15, rotate: 12 }}
                className={`h-12 w-full sm:h-16 ${shape}`}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-500">
            <span>© 2026 VISHNU BHARATHI S • ALL RIGHTS RESERVED</span>
            <span>BUILT WITH REACT, VITE, TAILWIND & FRAMER MOTION</span>
          </div>
        </div>
      </footer>
    </div>
  );
}