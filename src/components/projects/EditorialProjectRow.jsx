import { useState } from "react";
import { Play, RotateCcw, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import TiltedCard from "../reactbits/TiltedCard";

export default function EditorialProjectRow({ project }) {
  const [simState, setSimState] = useState("idle"); // 'idle' | 'running' | 'done'

  const runSimulation = () => {
    setSimState("running");
    setTimeout(() => {
      setSimState("done");
    }, 450);
  };

  return (
    <article className="group border-t border-border py-14 lg:py-20">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Narrative (6 Cols) */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="font-bold text-accent-cobalt">/{project.index}</span>
            <span>•</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-2 font-mono text-xs font-medium text-accent-cobalt">
            {project.category}
          </p>

          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            {project.summary}
          </p>

          <ul className="mt-6 space-y-2.5">
            {project.impact.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-emerald" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-b-2 border-ink-primary pb-1 text-sm font-semibold text-ink-primary transition hover:border-accent-cobalt hover:text-accent-cobalt"
            >
              Inspect Source Repository
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Tilted API Sandbox (6 Cols) */}
        <div className="lg:col-span-6">
          <TiltedCard className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-border bg-canvas px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                  <Terminal className="h-3.5 w-3.5 text-accent-cobalt" />
                  Live System Sandbox
                </span>
              </div>

              <div className="flex items-center gap-2">
                {simState === "done" && (
                  <button
                    onClick={() => setSimState("idle")}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition hover:text-ink-primary"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
                <button
                  onClick={runSimulation}
                  disabled={simState === "running"}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent-cobalt px-3 py-1 font-mono text-xs font-semibold text-white transition hover:bg-accent-cobalt-hover disabled:opacity-60"
                >
                  <Play className="h-3 w-3 fill-current" />
                  {simState === "running" ? "Executing..." : "Run Request"}
                </button>
              </div>
            </div>

            {/* Endpoint Bar */}
            <div className="border-b border-border bg-slate-900 px-4 py-2.5 font-mono text-xs text-emerald-400">
              {project.simulator.endpoint}
            </div>

            {/* Request & Response Payloads */}
            <div className="space-y-4 bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-300">
              <div>
                <div className="mb-1.5 text-[10px] uppercase tracking-wider text-slate-500">
                  // Request Payload
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-900/90 p-3 text-slate-200">
                  {project.simulator.requestPayload}
                </pre>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-500">
                  <span>// Server Response</span>
                  {simState === "done" && (
                    <span className="text-emerald-400">● 200 OK • Verified</span>
                  )}
                </div>

                {simState === "idle" && (
                  <div className="rounded-lg border border-dashed border-slate-800 p-4 text-center text-slate-500">
                    Click <span className="text-slate-300">“Run Request”</span> above to simulate live API execution.
                  </div>
                )}

                {simState === "running" && (
                  <div className="rounded-lg bg-slate-900/90 p-4 text-accent-cobalt animate-pulse">
                    Processing middleware, validation & persistence...
                  </div>
                )}

                {simState === "done" && (
                  <pre className="overflow-x-auto rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-emerald-300">
                    {project.simulator.responsePayload}
                  </pre>
                )}
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </article>
  );
}