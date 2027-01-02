import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Dareean Mardin: I-FEST 2026, BanuaManu smart coop, Saudagro, LARAS, and earlier web products.",
  alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
