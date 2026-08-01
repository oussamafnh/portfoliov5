import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import CustomScrollbar from "@/components/custom-scrollbar";

const funnelDisplay = localFont({
  src: "./assets/FunnelDisplay-Medium.ttf",
  variable: "--font-funnel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oussama Fannah",
  description: "Software engineer based in Salé, Rabat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={funnelDisplay.variable}>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d))document.documentElement.classList.add('dark');}catch(e){}})();`
        }} />
        <script src="https://t.contentsquare.net/uxa/2865334d60386.js" defer></script>
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <Navbar />
          <CustomScrollbar />
        </ThemeProvider>
      </body>
    </html>
  );
}