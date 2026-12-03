import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import CustomScrollbar from "@/components/custom-scrollbar";
import MobileNavbar from "@/components/MobileNavbar";
import CustomCursor from "@/components/CustomCursor";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";

const funnelDisplay = localFont({
  src: "./assets/FunnelDisplay-Medium.ttf",
  variable: "--font-funnel",
  display: "swap",
});

const BASE_URL = "https://oussamafnh.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Oussama Fannah | Software Engineer",
    template: "%s | Oussama Fannah",
  },
  description: "Software engineer based in Salé, Rabat. Building clean, performant web experiences.",
  keywords: ["software engineer", "web developer", "full stack", "Next.js", "React", "Salé", "Rabat", "Morocco"],
  authors: [{ name: "Oussama Fannah", url: BASE_URL }],
  creator: "Oussama Fannah",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Oussama Fannah",
    title: "Oussama Fannah | Software Engineer",
    description: "Software engineer based in Salé, Rabat. Building clean, performant web experiences.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Oussama Fannah | Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oussama Fannah | Software Engineer",
    description: "Software engineer based in Salé, Rabat.",
    images: ["/og-image.png"],
    creator: "@OTFnnh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  other: {
    "profile:job_title": "Software Engineer",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={funnelDisplay.variable}>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d))document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){var A='bis_skin_checked';function c(n){if(n.nodeType===1){if(n.hasAttribute(A))n.removeAttribute(A);var l=n.querySelectorAll('['+A+']');for(var i=0;i<l.length;i++)l[i].removeAttribute(A);}}new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(m[i].type==='attributes'){m[i].target.removeAttribute(A);}else{for(var j=0;j<m[i].addedNodes.length;j++)c(m[i].addedNodes[j]);}}}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:[A]});})();`,
          }}
        />
        <script
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Oussama Fannah",
              jobTitle: "Software Engineer",
              url: BASE_URL,
              email: "fannahoussama4@gmail.com",
              telephone: "+212687953709",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Salé",
                addressRegion: "Rabat-Salé-Kénitra",
                addressCountry: "MA",
              },
              sameAs: [
                "https://github.com/oussamafnh",
                "https://linkedin.com/in/oussama-fannah",
                "https://x.com/OTFnnh",
              ],
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": BASE_URL,
              },
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <GoogleAnalytics gaId="G-ZPDCHL85S9" />
        <Analytics />
        <ThemeProvider>
          <CustomCursor />
          {children}
          {/* <MobileNavbar /> */}
          <CustomScrollbar />
        </ThemeProvider>
      </body>
    </html>
  );
}