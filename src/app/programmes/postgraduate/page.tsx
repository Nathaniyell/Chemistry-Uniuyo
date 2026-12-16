import type { Metadata } from "next";
import { Main } from "@/components";
import Postgraduate from "@/components/Programmes/Postgraduate";

export const metadata: Metadata = {
  title: "Postgraduate Programmes",
  description: "M.Sc. and Ph.D. programmes in the Department of Chemistry, University of Uyo.",
  alternates: { canonical: "/programmes/postgraduate" },
};

export default function PostgraduatePage() {
  return (
    <Main>
      <section className="w-full bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="py-12 md:py-16 px-4 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-950 mb-8">Postgraduate Programme</h1>
            <p className="max-w-3xl mx-auto text-gray-600 text-lg">
              Our advanced postgraduate programmes (M.Sc. and Ph.D.) offer specialized research opportunities and
              advanced training in various chemistry disciplines, fostering innovation and academic excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-4">
        <Postgraduate />
      </section>
    </Main>
  );
}
