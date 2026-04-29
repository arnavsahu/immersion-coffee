import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Immersion Coffee — La Jolla",
  description: "Fourth-wave craft coffee and ceremonial matcha steps from Windansea Beach. Open Wed–Sun · 6905 La Jolla Blvd.",
  keywords: ["coffee", "la jolla", "matcha", "craft coffee", "windansea", "san diego"],
  openGraph: {
    title: "Immersion Coffee — La Jolla",
    description: "Craft coffee for slow living, steps from Windansea Beach.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
