import { useState } from "react";
import {
  Terminal,
  Cloud,
  Award,
  Mail,
  Check,
  Copy,
  MapPin,
  GraduationCap,
  Code2,
  FileText,
  Home,
  FolderGit2,
} from "lucide-react";
import BlurText from "./components/reactbits/BlurText";
import SpotlightBentoCard from "./components/reactbits/SpotlightBentoCard";
import Dock from "./components/reactbits/Dock";
import ProjectCard from "./components/projects/ProjectCard";
import ProjectModal from "./components/projects/ProjectModal";
import { PROFILE, TECH_STACK, PROJECTS, ACHIEVEMENTS } from "./data/portfolioData";

function GithubIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dockItems = [
    { label: "Top", icon: <Home className="h-4 w-4" />, href: "#" },
    { label: "Projects", icon: <FolderGit2 className="h-4 w-4" />, href: "#projects" },
    { label: "Stack", icon: <Terminal className="h-4 w-4" />, href: "#stack" },
    {
      label: "Resume PDF",
      icon: <FileText className="h-4 w-4" />,
      href: "/Vishnu_Bharathi_Resume.pdf",
      download: true,
    },
    {
      label: "GitHub",
      icon: <GithubIcon className="h-4 w-4" />,
      href: PROFILE.github,
      external: true,
    },
    {
      label: "Copy Email",
      icon: copied ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />,
      onClick: handleCopyEmail,
    },
  ];

  return (
    <div className="architectural-grid min-h-screen px-4 pt-8 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface/90 px-5 py-3.5 shadow-bento backdrop-blur-xs">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cobalt font-mono text-sm font-bold text-white">
              VB
            </div>
            <span className="font-semibold tracking-tight text-ink-primary">
              {PROFILE.shortName}
            </span>
          </div>

          <nav className="flex items-center gap-5 text-xs font-medium text-ink-secondary">
            <a href="#projects" className="transition hover:text-accent-cobalt">
              Projects
            </a>
            <a href="#stack" className="transition hover:text-accent-cobalt">
              Stack
            </a>
            <a href="#milestones" className="transition hover:text-accent-cobalt">
              Milestones
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink-primary px-3 py-1.5 text-white transition hover:bg-accent-cobalt"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </nav>
        </header>

        {/* BENTO ROW 1: Hero + Status / AWS Telemetry */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Hero Card (8 Cols) */}
          <SpotlightBentoCard className="flex flex-col justify-between lg:col-span-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-3 py-1 text-xs font-medium text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
                </span>
                {PROFILE.status}
              </div>

              <BlurText
                text={PROFILE.roleHeadline}
                className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl"
              />

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-cobalt px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-cobalt-hover"
              >
                <Code2 className="h-4 w-4" />
                Explore System Builds
              </a>

              <a
                href="/Vishnu_Bharathi_Resume.pdf"
                download="Vishnu_Bharathi_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-4 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-accent-cobalt hover:text-accent-cobalt"
              >
                <FileText className="h-4 w-4 text-accent-cobalt" />
                Download Resume
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-4 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-accent-cobalt/50"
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

              <div className="ml-auto flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-border bg-canvas p-2.5 text-ink-secondary transition hover:border-accent-cobalt hover:text-accent-cobalt"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-border bg-canvas p-2.5 text-ink-secondary transition hover:border-accent-cobalt hover:text-accent-cobalt"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </SpotlightBentoCard>

          {/* Right Telemetry Column (4 Cols) */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <SpotlightBentoCard>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <GraduationCap className="h-4 w-4 text-accent-cobalt" />
                Academic & Base
              </div>
              <p className="mt-3 text-sm font-semibold text-ink-primary">
                {PROFILE.education}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-accent-cobalt" />
                {PROFILE.location}
              </div>
            </SpotlightBentoCard>

            <SpotlightBentoCard className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <Cloud className="h-4 w-4 text-accent-cobalt" />
                  Current Focus
                </div>
                <span className="rounded-md bg-accent-emerald/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700">
                  Active
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-ink-primary">
                AWS Cloud & Backend Architecture
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                Mastering EC2, S3, IAM, and VPC fundamentals alongside Java Spring Boot API design and automated Postman testing.
              </p>
            </SpotlightBentoCard>
          </div>
        </section>

        {/* BENTO ROW 2: Featured Engineering Projects */}
        <section id="projects" className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-ink-primary">
                Featured Engineering Systems
              </h2>
              <p className="text-xs text-ink-secondary">
                Toggle “Flow” on any card or click “Inspect Architecture” for the deep-dive spec sheet.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </section>

        {/* BENTO ROW 3: Tech Stack Matrix + Engineering Milestones */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Technical Stack (5 Cols) */}
          <SpotlightBentoCard id="stack" className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Terminal className="h-4 w-4 text-accent-cobalt" />
              Technical Stack
            </div>
            <h3 className="mt-2 text-lg font-bold text-ink-primary">
              Production Tools & Languages
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {TECH_STACK.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-ink-primary">{item.name}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightBentoCard>

          {/* Milestones & Achievements (7 Cols) */}
          <SpotlightBentoCard id="milestones" className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Award className="h-4 w-4 text-accent-cobalt" />
              Engineering Highlights
            </div>
            <h3 className="mt-2 text-lg font-bold text-ink-primary">
              Hackathons, Cloud & Problem Solving
            </h3>

            <div className="mt-4 space-y-3">
              {ACHIEVEMENTS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-canvas p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-ink-primary">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-accent-cobalt">
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightBentoCard>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-6 py-4 text-xs text-ink-secondary shadow-bento">
          <span>
            © 2026 {PROFILE.name} • Engineered with React, Vite & Tailwind CSS
          </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-semibold text-accent-cobalt hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            Get in Touch
          </a>
        </footer>
      </div>

      {/* Deep-Dive Architecture Modal & Floating Magnetic Dock */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <Dock items={dockItems} />
    </div>
  );
}