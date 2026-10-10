import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Lato, Noto_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { MotionRoot } from "@/components/motion/MotionRoot";

// next/font downloads these at build time and serves them from this site: no Google Fonts request.
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  display: "swap",
});

// Display face for headings only. Lato stays the body face.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

// Lato has no Naira glyph and the Lato fallback face swallows the lookup, so the symbol uses Noto Sans.
const noto = Noto_Sans({ variable: "--font-naira", subsets: ["latin-ext"], weight: "400", preload: false });

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3040";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "BuyBarter: buy, sell or barter", template: "%s" },
  description:
    "Buybarter is an all-in-one platform where you can buy, sell, or barter goods and services with real people.",
  openGraph: {
    title: "BuyBarter: buy, sell or barter",
    description: "Trade your goods without the need for cash.",
    type: "website",
  },
};

// theme-color cannot read a CSS variable; this mirrors --bb-surface.
export const viewport: Viewport = { themeColor: "#faf8f5" };

// Hide reveal targets before first paint, only when motion will run. The 3 s failsafe shows
// everything if the motion bundle never arrives.
const motionGate = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},3000)}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NG"
      suppressHydrationWarning
      className={`${lato.variable} ${bricolage.variable} ${noto.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className="min-h-dvh flex flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only z-[70] rounded-pill bg-ink px-5 py-3 font-bold text-on-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
