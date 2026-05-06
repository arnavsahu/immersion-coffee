"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  intensity?: number;
  scaleFrom?: number;
  scaleTo?: number;
  loading?: "lazy" | "eager";
}

export default function ParallaxImage({
  src,
  alt,
  className = "",
  intensity = 80,
  scaleFrom = 1.12,
  scaleTo = 1,
  loading = "lazy",
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleFrom, 1, scaleTo]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={loading}
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
