import type { Metadata } from "next";
import ResearchHeader from "@/components/Research/ResearchHeader";
import ThesisDirectory from "@/components/Research/ThesisDirectory";
import { getStaffPublications, getTheses } from "@/lib/research";
import { THESES_PATH } from "@/lib/researchPaths";

export const metadata: Metadata = {
  title: "Theses and Dissertations",
  description:
    "PhD theses and MSc dissertations from the Department of Chemistry, University of Uyo, with abstracts and supervisors.",
  alternates: { canonical: THESES_PATH },
};

export default function ThesesPage() {
  const theses = getTheses();

  return (
    <main className="min-h-screen pb-20">
      <ResearchHeader active="theses" publicationCount={getStaffPublications().length} thesisCount={theses.length} />
      <ThesisDirectory theses={theses} />
    </main>
  );
}
