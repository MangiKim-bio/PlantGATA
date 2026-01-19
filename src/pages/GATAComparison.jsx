// src/pages/GATAComparison.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "./header";
import Footer from "./Footer";

import data from "@/data/GATAdata_260118.json";

import GenomeSelector from "@/components/GenomeSelector";
import SelectedGenomeTable from "@/components/SelectedGenomeTable";
import GenomeClassStatsFig from "@/components/GenomeClassStatsFig";
import GenomeCategoricalStatsFig from "@/components/GenomeCategoricalStatsFig";
import GATAComparisonDownload from "@/components/GATAComparisonDownload";

/* ===============================
   Genome-level metadata
=============================== */
const uniqueSpeciesMap = new Map();
data.forEach((entry) => {
  if (!uniqueSpeciesMap.has(entry.Genome)) {
    uniqueSpeciesMap.set(entry.Genome, {
      name: entry.Genome,
      group: entry.Group,
      order: entry.Order,
      family: entry.Family,
      "#of total Proteins": entry["#of total Proteins"],
      "#of GATA TFs": entry["#of GATA TFs"],
      "# of GATA loci": entry["# of GATA loci"],
    });
  }
});
const uniqueSpeciesList = Array.from(uniqueSpeciesMap.values());

const tfCountByGenome = data.reduce((acc, d) => {
  acc[d.Genome] = (acc[d.Genome] || 0) + 1;
  return acc;
}, {});

const groupOrderFamilyMap = uniqueSpeciesList.reduce((acc, s) => {
  if (!acc[s.group]) acc[s.group] = {};
  if (!acc[s.group][s.order]) acc[s.group][s.order] = {};
  if (!acc[s.group][s.order][s.family]) {
    acc[s.group][s.order][s.family] = [];
  }
  acc[s.group][s.order][s.family].push(s);
  return acc;
}, {});

const groupOrder = [
  "Monocots",
  "Eudicots",
  "Magnoliids",
  "Basal angiosperm",
  "Gymnosperm",
  "Ferns",
  "Lycopodiophyta",
  "Bryophyta",
  "Marchantiophyta",
  "Streptophyta",
  "Chlorophyta",
  "Rhodophyta",
];

export default function GATAComparison() {
  const [expandedGroups, setExpandedGroups] = useState(
    new Set(groupOrder.map((g) => `group:${g}`))
  );
  const [selectedGenomes, setSelectedGenomes] = useState([]);

  const navigate = useNavigate();

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-10"
      style={{
        backgroundColor: "#ffffff",
        color: "#000000",
        minHeight: "100vh",
      }}
    >
      <Header />
      <h4><i>Home &gt; Plant GATA TFs &gt; GATA Comparison</i></h4>
      <h2 className="text-3xl font-bold">
        <i>GATA Comparison Browser</i>
      </h2>

      {/* ===== 선택 초기화 ===== */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSelectedGenomes([])}
          className="px-4 py-2 rounded-md border font-semibold transition disabled:opacity-40"
          style={{
            borderColor: "#dc2626",
            color: "#dc2626",
            backgroundColor: "#ffffff",
          }}
          disabled={selectedGenomes.length === 0}
        >
          Clear selected genomes
        </button>

        {selectedGenomes.length > 0 && (
          <span className="text-sm text-gray-600">
            {selectedGenomes.length} genome(s) selected
          </span>
        )}
      </div>

      {/* ===== Genome selector ===== */}
      <GenomeSelector
        groupOrder={groupOrder}
        groupOrderFamilyMap={groupOrderFamilyMap}
        selectedGenomes={selectedGenomes}
        setSelectedGenomes={setSelectedGenomes}
        expandedGroups={expandedGroups}
        setExpandedGroups={setExpandedGroups}
        tfCountByGenome={tfCountByGenome}
      />

      {/* ===== 🔥 Download section (항상 표시) ===== */}
      <GATAComparisonDownload
        tfList={data}
        selectedGenomes={selectedGenomes}
      />

      {/* ===== Genome summary table ===== */}
      <SelectedGenomeTable
        selectedGenomes={selectedGenomes}
        data={data}
      />

      {/* ===== Genome-wise figures ===== */}
      {selectedGenomes.length > 0 && (
        <>
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="Length"
            title="Average Protein Length by Class"
            unit=" aa"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="MW(kDa)"
            title="Average Molecular Weight by Class"
            unit=" kDa"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="PI"
            title="Average Isoelectric Point (pI) by Class"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="Aliphatic Index"
            title="Average Aliphatic Index by Class"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="GRAVY"
            title="Average GRAVY Score by Class"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="# of Predicted Helix"
            title="Average # of Predicted Helix by Class"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="# of CDS"
            title="Average # of Exons in CDS by Class"
          />
          <GenomeClassStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="# of GATA domains"
            title="Average # of GATA Domains by Class"
          />

          <GenomeCategoricalStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="Subcellular localization"
            title="Subcellular Localization Distribution"
          />
          <GenomeCategoricalStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="PfamDescription"
            title="Pfam Domain Distribution"
          />
          <GenomeCategoricalStatsFig
            selectedGenomes={selectedGenomes}
            data={data}
            valueKey="GATA domain type"
            title="GATA Domain Type Distribution"
          />
        </>
      )}

      {/* ===== BACK ===== */}
      <div className="flex justify-start mt-8">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 rounded-md transition"
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
