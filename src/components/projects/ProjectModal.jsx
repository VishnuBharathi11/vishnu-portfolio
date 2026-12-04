import { X, GitBranch, ShieldCheck, Wrench, Cpu, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="inline-block rounded-md bg-accent-cobalt/10 px-2.5 py-0.5 font-mono text-xs font-medium text-accent-cobalt">
                  {project.badge} • {project.year}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-ink-primary">
                  {project.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-xl border border-border bg-canvas p-2 text-ink-secondary transition hover:border-ink-primary hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-ink-secondary">
                {project.summary}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-canvas p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-accent-cobalt">
                    <Cpu className="h-3.5 w-3.5" />
                    Core Challenge
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {project.deepDive.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-canvas p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-ink-primary">
                    <Wrench className="h-3.5 w-3.5 text-accent-cobalt" />
                    Architecture Fix
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {project.deepDive.solution}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-canvas p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent-emerald" />
                    QA & Reliability
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {project.deepDive.qaCheck}
                  </p>
                </div>
              </div>

              {/* Pipeline */}
              <div className="rounded-xl border border-border bg-canvas p-4">
                <div className="mb-2 font-mono text-xs font-semibold uppercase text-ink-muted">
                  End-to-End Request Pipeline
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  {project.architectureFlow.map((step, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-ink-primary"
                    >
                      <span className="mr-1.5 font-bold text-accent-cobalt">
                        0{i + 1}.
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-cobalt"
              >
                <GitBranch className="h-3.5 w-3.5" />
                View Repository
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}