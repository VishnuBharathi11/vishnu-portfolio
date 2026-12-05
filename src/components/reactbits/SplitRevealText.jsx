import { motion } from "framer-motion";

export default function SplitRevealText({ lines, className = "" }) {
  return (
    <h1 className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden py-1">
          <motion.span
            initial={{ y: "110%", rotateZ: 1.5, opacity: 0 }}
            animate={{ y: "0%", rotateZ: 0, opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: 0.12 + idx * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`block ${line.accent ? "text-accent-cobalt" : "text-ink-primary"}`}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}