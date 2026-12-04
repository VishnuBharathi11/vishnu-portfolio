import { motion } from "framer-motion";

export default function BlurText({ text, className = "", delay = 0.06 }) {
  const words = text.split(" ");

  return (
    <h1 className={`flex flex-wrap gap-x-3 gap-y-1 ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          initial={{ filter: "blur(10px)", opacity: 0, y: 14 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: idx * delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}