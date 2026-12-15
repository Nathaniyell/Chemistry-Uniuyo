import type { Metadata } from "next";
import PublicationDirectory from "@/components/Research/PublicationDirectory";
import ResearchHeader from "@/components/Research/ResearchHeader";
import { getStaffPublications, getTheses } from "@/lib/research";
import { RESEARCH_PATH } from "@/lib/researchPaths";

export const metadata: Metadata = {
  title: "Research and Staff Publications",
  description:
    "Search journal articles and book chapters by the academic staff of the Department of Chemistry, University of Uyo, by title, author, journal or year.",
  alternates: { canonical: RESEARCH_PATH },
};

export default function ResearchPage() {
  const publications = getStaffPublications();

  return (
    <main className="min-h-screen pb-20">
      <ResearchHeader active="publications" publicationCount={publications.length} thesisCount={getTheses().length} />
      <PublicationDirectory publications={publications} />
    </main>
  );
}
