"use client";

import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

// Wraps a CTA so it pulls slightly toward the cursor within its own bounds —
// snaps back with a spring on mouse-leave. Desktop-only by nature (no
// pointermove on touch, so it's simply inert there).
export default function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.25 }}
      className={`inline-block ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
