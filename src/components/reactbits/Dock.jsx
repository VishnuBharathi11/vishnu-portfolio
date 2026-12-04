import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

function DockItem({ mouseX, item }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [40, 56, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="group relative flex aspect-square cursor-pointer items-center justify-center rounded-xl border border-border bg-canvas text-ink-secondary transition-colors hover:border-accent-cobalt hover:bg-accent-cobalt hover:text-white"
    >
      {item.icon}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink-primary px-2 py-1 font-mono text-[10px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
        {item.label}
      </span>
    </motion.div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noreferrer" : undefined}
        download={item.download ? "Vishnu_Bharathi_Resume.pdf" : undefined}
        aria-label={item.label}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={item.onClick} type="button" aria-label={item.label}>
      {content}
    </button>
  );
}

export default function Dock({ items }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-14 items-end gap-2.5 rounded-2xl border border-border/90 bg-surface/90 px-3 pb-2 shadow-bento-hover backdrop-blur-md"
      >
        {items.map((item, idx) => (
          <DockItem key={idx} mouseX={mouseX} item={item} />
        ))}
      </motion.div>
    </div>
  );
}