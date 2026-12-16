'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export default function RollingText({
  words = [],
  intervalMs = 2800,
  className = '',
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words.length || words.length === 1) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [words.length, intervalMs]);

  const activeWord = words[index % words.length] || '';

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeWord}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="animate-gradient-text inline-block bg-gradient-to-r from-[#0F5132] via-[#0D9488] to-[#157347] bg-clip-text text-transparent"
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
