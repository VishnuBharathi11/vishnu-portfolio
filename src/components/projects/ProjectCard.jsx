import { useState } from "react";
import { ArrowUpRight, GitBranch, Layers, CheckCircle2 } from "lucide-react";
import SpotlightBentoCard from "../reactbits/SpotlightBentoCard";

export default function ProjectCard({ project,onInspect }) {
  const [viewMode, setViewMode] = useState("overview"); // 'overview' | 'architecture'

  return (
    <SpotlightBentoCard className="flex flex-col justify-between">
      <div>
        {/* Top Meta Bar */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-accent-cobalt/10 px-2.5 py-1 font-mono text-xs font-medium text-accent-cobalt">
            {project.badge}
          </span>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-canvas p-0.5 text-xs">
            <button
              onClick={() => setViewMode("overview")}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === "overview"
                  ? "bg-surface text-ink-primary shadow-xs"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setViewMode("architecture")}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === "architecture"
                  ? "bg-surface text-accent-cobalt shadow-xs"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <Layers className="h-3 w-3" />
              Flow
            </button>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="text-xl font-bold tracking-tight text-ink-primary">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        {/* Toggleable Content Area */}
        <div className="mt-4 min-h-[124px]">
          {viewMode === "overview" ? (
            <ul className="space-y-2">
              {project.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-xl border border-border bg-canvas p-3 font-mono text-xs">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                System Pipeline
              </div>
              <div className="space-y-2">
                {project.architectureFlow.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg border border-border/80 bg-surface px-2.5 py-1.5 text-ink-primary"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-cobalt/10 text-[10px] font-bold text-accent-cobalt">
                      {i + 1}
                    </span>
                    <span className="truncate">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Tags & GitHub Link */}
      <div className="mt-6 border-t border-border pt-4">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary transition hover:text-accent-cobalt"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Source Code
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span className="font-mono text-[11px] text-ink-muted">{project.year}</span>
        </div>
        <div className="flex items-center justify-between">
          <button
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cobalt transition hover:text-accent-cobalt-hover"
          >
            Inspect Architecture
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition hover:text-ink-primary"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </div>
    </SpotlightBentoCard>
  );
}