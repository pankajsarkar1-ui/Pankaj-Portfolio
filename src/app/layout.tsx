import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Caveat } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { NavMemory } from "@/components/BackLink";

/**
 * The site's one typeface, everywhere: headings, body, labels and the type
 * inside the project-card animations. Self-hosted from the user's Satoshi
 * files (Assets/Type/satoshi.zip), converted to woff2.
 */
const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "./fonts/Satoshi-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Satoshi-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Satoshi-BoldItalic.woff2", weight: "700", style: "italic" },
    { path: "./fonts/Satoshi-Black.woff2", weight: "900", style: "normal" },
  ],
});

/** Handwriting, for the About page's "Hi," and its doodle notes. */
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

/**
 * Decides before first paint whether the homepage intro runs, so the hero is
 * never briefly visible behind it. Plays on a first visit and on a refresh, but
 * not when returning to the homepage later in the same session.
 *
 * `data-intro` holds the page back (see globals.css); the Intro component
 * clears it when the curtain lifts, and the 3s timeout is a failsafe so a hydration
 * failure can never leave the page hidden.
 */
const INTRO_GATE = `(function(){try{
  if(location.pathname!=='/')return;
  var n=performance.getEntriesByType('navigation')[0];
  var t=n&&n.type;
  var seen=sessionStorage.getItem('intro-seen');
  if(t==='back_forward')return;
  if(t!=='reload'&&seen)return;
  sessionStorage.setItem('intro-seen','1');
  document.documentElement.dataset.intro='playing';
  setTimeout(function(){delete document.documentElement.dataset.intro;},3000);
}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sarkarpankaj.com"),
  title: `${site.name} - ${site.role}`,
  description: site.summary,
  // The share card itself comes from opengraph-image.tsx beside this file.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} - ${site.role}`,
    description: site.summary,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // `data-intro` is set by the gate below before React hydrates.
      suppressHydrationWarning
      className={`${satoshi.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Script
          id="intro-gate"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: INTRO_GATE }}
        />
        {children}
        <NavMemory />
        {/* Page views only, cookie-free; reports in the Vercel dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}
