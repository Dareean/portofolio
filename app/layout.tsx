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
  metadataBase: new URL("https://www.dmardin.id"),
  title: {
    default: "Dareean Mardin — Portfolio",
    template: "%s · Dareean Mardin",
  },
  description:
    "Dareean Ahmad Raffi Mardin, Informatics Engineering student at UNTAD. UI/UX and front-end product builder: I-FEST 2026, BanuaManu smart coop, Saudagro, and tools people actually use.",
  keywords: ["Dareean Mardin", "portfolio", "UI/UX", "front-end", "UNTAD", "I-FEST", "BanuaManu", "Saudagro"],
  authors: [{ name: "Dareean Ahmad Raffi Mardin", url: "https://www.dmardin.id" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.dmardin.id/",
    siteName: "Dareean Mardin — Portfolio",
    title: "Dareean Mardin — Bringing stories to life one single pixel at a time",
    description:
      "Informatics Engineering student at UNTAD building UI/UX and front-end products with people: I-FEST 2026, BanuaManu, Saudagro, LARAS.",
    images: [{ url: "/assets/dareean_web.png", alt: "Dareean Mardin portfolio" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dareean Mardin — Portfolio",
    description:
      "UI/UX and front-end product builder. I-FEST 2026, BanuaManu smart coop, Saudagro, LARAS.",
    images: ["/assets/dareean_web.png"],
  },
  robots: { index: true, follow: true },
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
