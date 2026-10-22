import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Floating } from "@/components/layout/Floating";
import { OfferBar } from "@/components/layout/OfferBar";
import { MotionPrefs } from "@/components/motion/MotionPrefs";
import { site } from "@/content/site";
import "./globals.css";

// Lexend is the face of the Avasthanam wordmark; it sets every word on the site.
// latin-ext carries the IAST diacritics (ā ṣ ṭ ḥ) used in Sanskrit terms.
const lexend = Lexend({ subsets: ["latin", "latin-ext"], variable: "--font-lexend", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kundalini Yoga Teacher Training & Retreats in Bali | Avasthanam",
    template: "%s",
  },
  description:
    "Himalayan Kriya Yoga academy in Ubud, Bali. Kundalini and yoga teacher training, silent Vipassana retreats and the 48-day Kriya initiation in the 18 Siddha lineage.",
  icons: { icon: "/assets/images/home1/favicon.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/assets/images/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

// The dark offer bar is the first thing on every page.
export const viewport: Viewport = {
  themeColor: "#1a1715",
};

const GA = "G-N9TL9NXH1E";
const ADS = "AW-16995623389";

// Consent Mode v2: storage is denied by default for the EEA, UK and Switzerland, so tags there send
// cookieless pings only. Elsewhere it is granted.
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU",
  "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];
const gtagInit = [
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
  `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});`,
  "gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});",
  `gtag('js',new Date());gtag('config','${GA}');gtag('config','${ADS}');`,
].join("");

// Runs before first paint so a dismissed offer bar never flashes in and shifts the page.
const offerInit = `try{if(sessionStorage.getItem("offer-dismissed")==="1")document.documentElement.classList.add("offer-dismissed")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={lexend.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: offerInit }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-bg"
        >
          Skip to content
        </a>
        <MotionPrefs>
          <OfferBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Floating />
        </MotionPrefs>
        <Script id="gtag" strategy="lazyOnload">
          {gtagInit}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
      </body>
    </html>
  );
}
