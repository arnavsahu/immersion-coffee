"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ElementType } from "react";

interface RevealTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  duration?: number;
  by?: "word" | "line";
  once?: boolean;
}

export default function RevealText({
  text,
  as: Tag = "span",
  className = "",
  style,
  delay = 0,
  stagger = 0.06,
  duration = 0.95,
  by = "word",
  once = true,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, margin: "-60px" });

  const parts = by === "word" ? text.split(" ") : text.split("\n");
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <Tag ref={ref} className={className} style={style}>
      {parts.map((part, i) => (
        <span key={i} className="word-mask">
          <motion.span
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : { y: "110%" }}
            transition={{ duration, delay: delay + i * stagger, ease }}
          >
            {part}
            {i < parts.length - 1 && by === "word" ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
