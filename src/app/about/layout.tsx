import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Department",
  description:
    "History, philosophy and leadership of the Department of Chemistry, University of Uyo: founded in 1983, now offering B.Sc., M.Sc. and Ph.D. degrees in chemistry.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
