import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollToTop from "@/components/ScrollToTop";
import LeadPopup from "@/components/LeadPopup";
import CustomCursor from "@/components/CustomCursor";
import MobileCtaBar from "@/components/MobileCtaBar";
import { VideoProvider } from "@/components/VideoPlayer";
import { SITE_URL } from "@/lib/schema";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves to each page's own address, so every page points to itself
  alternates: { canonical: "./" },
  verification: { google: "ZXW_Wt12jXvRur9xey6BSDURqHX9M0Tjhnj8EyeiF5E" },
  title: {
    default: "Studio City Real Estate Agent | Stacey Leahy, Compass",
    template: "%s | Stacey Leahy Homes",
  },
  description:
    "Buying or selling in Studio City? Compass agent Stacey Leahy offers local insight and pricing strategy in Studio City, Toluca Lake & Burbank. Book a call.",
  openGraph: {
    title: "Stacey Leahy Homes | Real Estate With a Point of View",
    description: "Local insight. Strategic guidance. Real conversations.",
    images: ["/images/home/hero-palms.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2219",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Enable scroll reveals before first paint, unless the visitor prefers reduced motion */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
          }}
        />
      </head>
      <body className="grain min-h-dvh bg-ivory font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-forest-950">
          Skip to content
        </a>
        <VideoProvider>
          <ScrollToTop />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <LeadPopup />
          <CustomCursor />
          <MobileCtaBar />
        </VideoProvider>
      </body>
    </html>
  );
}
