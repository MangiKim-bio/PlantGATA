// src/pages/TFDetailPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import SequenceViewer from "@/components/SequenceViewer";
import GeneStructureViewer from "@/components/GeneStructureViewer";
import DomainViewer from "@/components/DomainViewer";
import tfData from "@/data/GATAdata_260118.json";

import Header from "./header";
import Footer from "./Footer";

import BasicInfo from "@/components/BasicInfo";
import SigDomain from "@/components/SigDomain";
import GATAType from "@/components/GATAType";
import SubLoc from "@/components/SubLoc";
import FunClass from "@/components/FunClass";
import ASform from "@/components/ASform";

export default function TFDetailPage() {
  const { speciesId, tfId } = useParams();
  const navigate = useNavigate();

  const [tfEntry, setTfEntry] = useState(null);

  useEffect(() => {
    const normalizeSpeciesName = (name) => name.toLowerCase().replace(/_/g, " ");
    const normalizedSpecies = normalizeSpeciesName(speciesId);

    const entry = tfData.find(
      (e) => e.GeneID === tfId && e.Genome.toLowerCase() === normalizedSpecies
    );

    setTfEntry(entry || null);
  }, [speciesId, tfId]);

  if (!tfEntry) {
    return (
      <div className="p-6" style={{ backgroundColor: "#ffffff", color: "#000000", minHeight: "100vh" }}>
        <Header />
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#000000" }}>
          TF 데이터가 존재하지 않습니다.
        </h2>
        <Footer />
      </div>
    );
  }

  return (
    <div
      className="p-6 space-y-6 max-w-6xl mx-auto min-h-screen flex flex-col"
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />
      <h4><i>Home &gt; Plant GATA TFs &gt; Genome List &gt; Individual Genome&gt; Individual GATA TFs </i></h4>
      <main className="flex-grow space-y-6">
        {/* Basic Information */}
        <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
          <BasicInfo tfEntry={tfEntry} />
        </div>

        {/* Functional Class */}
        {tfEntry["Predicted Class"] && (
          <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
            <FunClass tfEntry={tfEntry} />
          </div>
        )}

        {/* Gene Structure */}
        <section style={{ backgroundColor: "#ffffff", color: "#000000" }}>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#000000" }}>
            <i>Gene Structure</i>
          </h3>
          <GeneStructureViewer geneNo={tfEntry["No."]} />
        </section>

        {/* Domain Architecture */}
        <section style={{ backgroundColor: "#ffffff", color: "#000000" }}>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#000000" }}>
            <i>Domain Structure</i>
          </h3>
          <br />
          <DomainViewer tfId={tfEntry.GeneID} />
        </section>

        {/* GATA-type Zinc finger */}
        <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
          <GATAType tfEntry={tfEntry} />
        </div>

        {/* Alternative Splicing Forms */}
        <section
          className="p-4 rounded shadow"
          style={{ backgroundColor: "#ffffff", color: "#000000" }}
        >
          <h3 className="text-xl font-semibold mb-3" style={{ color: "#000000" }}>
            <i>Alternative Splicing Forms</i>
          </h3>
          <ASform currentNo={tfEntry["No."]} speciesId={speciesId} />
        </section>
      </main>

      <br/>

      {/* Back 버튼 */}
      <div className="mt-6">
        <button
          onClick={() => navigate(`/species/${speciesId}`)}
          className="px-6 py-2 rounded-md transition"
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
          aria-label="Back to Species Page"
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
