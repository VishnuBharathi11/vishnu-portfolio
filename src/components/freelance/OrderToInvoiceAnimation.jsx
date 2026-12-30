import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Package,
  IndianRupee,
  CalendarClock,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const STAGES = [
  { id: "leads", label: "01. LEADS" },
  { id: "orders", label: "02. ORDERS" },
  { id: "payments", label: "03. PAYMENTS" },
];

export default function OrderToInvoiceAnimation() {
  const [step, setStep] = useState(0); // 0: Leads, 1: Yarn Orders, 2: Payments & Follow-ups
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % STAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-obsidian p-6 text-white shadow-xl sm:p-7"
    >
      {/* Ambient Mint-Emerald Glow matching Saravana Traders UI */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />

      {/* Top Mini App Header + Stage Switcher */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 font-display text-xs font-extrabold text-white">
            ST
          </span>
          <div>
            <div className="font-heading text-xs font-bold leading-none text-white">
              Saravana Traders
            </div>
            <div className="font-mono text-[9px] text-emerald-400">
              CRM & Sales Suite
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-surface p-1">
          {STAGES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                step === idx
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setStep((prev) => (prev + 1) % STAGES.length)}
            aria-label="Next CRM module"
            className="ml-0.5 rounded-full p-1 text-slate-400 transition hover:text-white"
          >
            <RefreshCw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Center Animated CRM Workspace Preview */}
      <div className="relative z-10 my-auto py-4">
        <AnimatePresence mode="wait">
          {/* STAGE 0: LEADS & CUSTOMER PIPELINE */}
          {step === 0 && (
            <motion.div
              key="leads"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-emerald-500/25 bg-[#F2FBF7] p-4 text-obsidian shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-emerald-900/10 pb-2.5">
                <span className="flex items-center gap-1.5 font-heading text-xs font-extrabold text-slate-900">
                  <Users className="h-4 w-4 text-emerald-600" />
                  Leads & Customer Directory
                </span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  24 Active
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {[
                  { company: "Chakra Texline", contact: "Jagadeesan", owner: "Admin", tag: "New" },
                  { company: "Akshaya Textiles MD", contact: "Sellamuthu", owner: "Admin", tag: "Active" },
                  { company: "Velan and CO", contact: "Satish", owner: "Sales Mgr", tag: "Active" },
                ].map((lead, i) => (
                  <motion.div
                    key={lead.company}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between rounded-xl border border-emerald-900/10 bg-white px-3 py-2 shadow-2xs"
                  >
                    <div>
                      <div className="font-heading text-xs font-bold text-slate-900">
                        {lead.company}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500">
                        {lead.contact} • Assigned: {lead.owner}
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                      {lead.tag}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STAGE 1: TEXTILE YARN ORDERS PIPELINE */}
          {step === 1 && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-emerald-500/25 bg-[#F2FBF7] p-4 text-obsidian shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-emerald-900/10 pb-2.5">
                <span className="flex items-center gap-1.5 font-heading text-xs font-extrabold text-slate-900">
                  <Package className="h-4 w-4 text-emerald-600" />
                  Textile Order Tracking
                </span>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-700">
                  11 Orders
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {[
                  { id: "L.s-4", client: "L.s.tex", item: "2/20's-d.millange", due: "30 Dec 2026" },
                  { id: "M.I-1", client: "M.L.Export", item: "10's-mint green, black", due: "30 Dec 2026" },
                  { id: "EF-2", client: "Eco Fashion", item: "2/10's-h.white", due: "29 Dec 2026" },
                ].map((ord, i) => (
                  <motion.div
                    key={ord.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between rounded-xl border border-emerald-900/10 bg-white px-3 py-2 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-emerald-700">
                          {ord.id}
                        </span>
                        <span className="font-heading text-xs font-bold text-slate-900">
                          {ord.client}
                        </span>
                      </div>
                      <div className="font-mono text-[10px] text-slate-500">
                        Item: {ord.item}
                      </div>
                    </div>
                    <div className="text-right font-mono text-[10px]">
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                        Pending
                      </span>
                      <div className="mt-0.5 text-slate-400">{ord.due}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STAGE 2: PAYMENTS DUE & FOLLOW-UP REMINDERS */}
          {step === 2 && (
            <motion.div
              key="payments"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-emerald-500/25 bg-[#F2FBF7] p-4 text-obsidian shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-emerald-900/10 pb-2.5">
                <span className="flex items-center gap-1.5 font-heading text-xs font-extrabold text-slate-900">
                  <IndianRupee className="h-4 w-4 text-emerald-600" />
                  Payment Dues & Follow-Ups
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Tracked
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="rounded-xl border border-emerald-900/10 bg-white p-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-heading text-xs font-bold text-slate-900">
                        Ravi • Mellwin
                      </div>
                      <div className="font-mono text-[10px] text-slate-500">
                        Expected: 31 Dec 2026 • RTGS
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm font-extrabold text-emerald-700">
                        ₹2,50,000
                      </div>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-800">
                        Pending Due
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-emerald-900/10 bg-white px-3 py-2.5 font-mono text-[11px]">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <CalendarClock className="h-3.5 w-3.5 text-emerald-600" />
                    Today’s Scheduled Follow-ups
                  </span>
                  <span className="font-bold text-emerald-700">32 Meetings</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Module Indicator Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-obsidian-border pt-3.5 font-mono text-[11px] text-slate-400">
        <span>
          {step === 0 && "Module: Leads & Customer Management"}
          {step === 1 && "Module: Yarn & Fabric Order Pipeline"}
          {step === 2 && "Module: Payment Dues & Calendar Follow-ups"}
        </span>
        <div className="flex gap-1.5">
          {STAGES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(idx)}
              aria-label={`Jump to ${s.label}`}
              className={`h-2 rounded-full transition-all ${
                step === idx ? "w-6 bg-emerald-500" : "w-2 bg-slate-700 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}