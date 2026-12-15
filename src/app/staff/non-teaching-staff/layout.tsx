import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical and Support Staff",
  description:
    "Meet the technologists, laboratory staff and administrators who support teaching and research in the Department of Chemistry, University of Uyo.",
  keywords: [
    "Technical staff",
    "Non-teaching staff",
    "Laboratory technologists",
    "Laboratory staff",
    "University of Uyo",
    "Department of Chemistry",
  ],
  alternates: { canonical: "/staff/non-teaching-staff" },
};

export default function TechnicalStaffLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
