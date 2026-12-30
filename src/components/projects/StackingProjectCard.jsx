import {
  ArrowUpRight,
  ShieldAlert,
  CalendarCheck2,
  BookOpen,
  Layers,
  CheckCircle2,
  Globe,
} from "lucide-react";

export default function StackingProjectCard({ project, idx }) {
  const stickyTop = 88 + idx * 28;

  return (
    <div
      style={{ top: `${stickyTop}px` }}
      className="sticky mb-10 rounded-[2rem] border border-obsidian-border bg-obsidian-surface p-5 shadow-2xl sm:p-8"
    >
      {/* Card Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {project.num}
          </span>
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-400">
              {project.category}
            </div>
            <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 font-mono text-xs font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-obsidian"
            >
              <Globe className="h-3.5 w-3.5" />
              LIVE APP
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-2 font-mono text-xs font-bold text-obsidian transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
          >
            SOURCE CODE
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Bento Visual & System Architecture Collage */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Project Overview Tile (6 Cols) */}
        <div
          className={`relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${project.accentGradient} p-6 text-white lg:col-span-6`}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/30 px-3 py-1 font-mono text-[11px] backdrop-blur-xs">
              {project.tagline}
            </span>
            {project.previewType === "guardian" && <ShieldAlert className="h-6 w-6" />}
            {project.previewType === "eventhive" && <CalendarCheck2 className="h-6 w-6" />}
            {project.previewType === "learnsphere" && <BookOpen className="h-6 w-6" />}
          </div>

          <div className="my-5">
            <p className="text-sm font-medium leading-relaxed text-white/95 sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.projectStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-black/35 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right System Architecture & Engineering Validation Column (6 Cols) */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-obsidian-border bg-obsidian p-5">
            <div className="flex items-center font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-semibold text-blue-400">
                <Layers className="h-3.5 w-3.5" />
                SYSTEM ARCHITECTURE
              </span>
            </div>

            <div className="mt-3.5 space-y-2">
              {project.architectureSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl border border-obsidian-border bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/20 text-[10px] font-bold text-blue-400">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-obsidian-border bg-obsidian px-5 py-3.5 font-mono text-xs">
            <span className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {project.keyMetrics}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}