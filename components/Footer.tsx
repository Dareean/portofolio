"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDeviceType } from "@/lib/hooks";
import { useLang } from "@/lib/i18n";

type FooterLink = { href: string; label: string; external?: boolean };

interface FooterProps {
  siteData?: {
    email?: string;
    github?: string;
    linkedin?: string;
    instagram?: string;
    footerNote?: string;
  };
}

export default function Footer({ siteData }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const deviceInfo = useDeviceType();
  const { pick } = useLang();

  const email = siteData?.email || "dmardin@gmail.com";
  const github = siteData?.github || "https://github.com/Dareean";
  const linkedin = siteData?.linkedin || "https://www.linkedin.com/in/dareean-ahmad-raffi-mardin-72247a229/";
  const instagram = siteData?.instagram || "https://www.instagram.com/darenrafi/";
  const footerNote = pick(
    "Built slowly from Central Sulawesi. If a piece of work here feels close to a problem you have, we can start with a conversation.",
    siteData?.footerNote || "Dibangun pelan-pelan dari Sulawesi Tengah. Kalau ada karya yang terasa dekat dengan masalahmu, kita bisa mulai dari obrolan."
  );

  const dynamicFooterLinks: Record<string, FooterLink[]> = {
    [pick("Navigation", "Navigasi")]: [
      { href: "/", label: pick("Home", "Beranda") },
      { href: "/work", label: pick("Work", "Karya") },
      { href: "/blog", label: "Blog" },
      { href: "/journey", label: pick("Journey", "Perjalanan") },
      { href: "/contact", label: pick("Contact", "Kontak") },
    ],
    [pick("Social", "Sosial")]: [
      { href: github, label: "GitHub", external: true },
      { href: linkedin, label: "LinkedIn", external: true },
      { href: instagram, label: "Instagram", external: true },
    ],
    [pick("Contact", "Kontak")]: [
      { href: `mailto:${email}`, label: pick("Send email", "Kirim email"), external: true },
    ],
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (deviceInfo.prefersReducedMotion || deviceInfo.isLowEnd) {
        if (footerRef.current) gsap.set(footerRef.current, { opacity: 1, y: 0 });
        return;
      }

      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, [deviceInfo]);

  return (
    <footer id="kontak" ref={footerRef} className="bg-canvas border-t border-hairline">
      <div className="max-w-container mx-auto px-6 md:px-8 py-section-sm md:py-section">
        {/* Top section: Logo + Columns */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 mb-12">
          {/* Brand column */}
          <div className="md:w-64 flex-shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/assets/logo_lambang_dareean.png"
                alt="Dareean"
                width={40}
                height={40}
                className="w-8 h-8 md:w-10 md:h-10 logo-adaptive"
              />
              <span className="text-heading-5 text-charcoal font-semibold">Dareean</span>
            </div>
            <p className="text-body-sm text-steel leading-relaxed">
              {footerNote}
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(dynamicFooterLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-caption-bold text-charcoal uppercase tracking-wider mb-4">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body-sm text-steel hover:text-primary transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-body-sm text-steel hover:text-primary transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-hairline">
          <p className="text-caption text-steel">
            © {currentYear} Dareean. {pick("All rights reserved.", "Hak cipta dilindungi.")}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-caption-bold text-steel hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
          >
            ↑ {pick("Back to top", "Kembali ke atas")}
          </button>
        </div>
      </div>
    </footer>
  );
}
