import type { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  speed?: "slow" | "default" | "fast";
  className?: string;
}

export default function Marquee({
  children,
  reverse = false,
  speed = "default",
  className = "",
}: MarqueeProps) {
  const cls =
    speed === "slow"
      ? reverse
        ? "animate-ticker-rev"
        : "animate-ticker"
      : speed === "fast"
      ? "animate-ticker-fast"
      : reverse
      ? "animate-ticker-rev"
      : "animate-ticker";

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`${cls} flex whitespace-nowrap w-max`}>
        {children}
        {children}
      </div>
    </div>
  );
}
