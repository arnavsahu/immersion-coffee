interface EyebrowProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export default function Eyebrow({ children, light = false, className = "" }: EyebrowProps) {
  return (
    <p
      className={`text-[10px] font-medium tracking-[0.28em] uppercase mb-5 ${
        light ? "text-orange/70" : "text-orange"
      } ${className}`}
      style={{ fontFamily: "Jost, system-ui, sans-serif" }}
    >
      {children}
    </p>
  );
}
