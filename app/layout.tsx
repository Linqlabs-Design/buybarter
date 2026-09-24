import type { Metadata } from "next";
import { Lato, Noto_Sans } from "next/font/google";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700", "900"],
});

// Lato has no Naira glyph and the Lato fallback face swallows the lookup, so the symbol uses Noto Sans.
const noto = Noto_Sans({ variable: "--font-naira", subsets: ["latin-ext"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: "BuyBarter redesign",
  description: "BuyBarter redesign: design system and scaffold",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} ${noto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
