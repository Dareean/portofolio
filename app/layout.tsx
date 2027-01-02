import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import IntroTransition from "@/components/IntroTransition";
import { ThemeProvider } from "@/components/ThemeProvider";
import RecruiterAIAssistant from "@/components/RecruiterAIAssistant";
import GridSnapCursor from "@/components/GridSnapCursor";
import { LanguageProvider } from "@/lib/i18n";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-notion",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dareean Mardin — Portfolio",
  description:
    "I build full-stack web platforms and data dashboards — turning complex data and real-world problems into software people actually use.",
  icons: {
    icon: "/assets/logo_lambang_dareean.png",
    apple: "/assets/logo_lambang_dareean.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans bg-canvas text-ink selection:bg-primary/20 selection:text-ink antialiased`}
      >
        <Script id="p1-skip-check" strategy="beforeInteractive">{`try{if(sessionStorage.getItem("dareean-loading-p1-sudah-tampil"))document.documentElement.dataset.p1Skip="1"}catch(e){}`}</Script>
        <ThemeProvider>
          <LanguageProvider>
          <IntroTransition />
          <SmoothScroll>{children}</SmoothScroll>
          <RecruiterAIAssistant />
          <GridSnapCursor />
          <div className="noise-bg" />
        </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
