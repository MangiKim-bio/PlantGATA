// src/pages/GenomeList.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";

import HeaderTabsList from "./header";
import Footer from "./Footer";
import DownloadAllSection from "@/components/DownloadAllSection"; // ✅ 추가

import data from "@/data/GATAdata_260118.json";

/* ======================================================
   1. Genome 고유 데이터 Map 생성
====================================================== */
const uniqueSpeciesMap = new Map();
data.forEach((entry) => {
  if (!uniqueSpeciesMap.has(entry.Genome)) {
    uniqueSpeciesMap.set(entry.Genome, {
      name: entry.Genome,
      id: entry.Genome.toLowerCase().replace(/\s+/g, "_"),
      group: entry.Group || "Unknown",
      order: entry.Order || "Unknown",
      family: entry.Family || "Unknown",
      imageBase: `/images/${entry.Genome.replace(/ /g, "_")}`,
    });
  }
});
const uniqueSpeciesList = Array.from(uniqueSpeciesMap.values());

/* ======================================================
   2. Genome별 GATA TF 개수 Map
====================================================== */
const tfCountByGenome = data.reduce((acc, d) => {
  acc[d.Genome] = (acc[d.Genome] || 0) + 1;
  return acc;
}, {});

/* ======================================================
   3. Group > Order > Family 구조 생성
====================================================== */
const groupOrderFamilyMap = uniqueSpeciesList.reduce((acc, species) => {
  const { group, order, family } = species;
  if (!acc[group]) acc[group] = {};
  if (!acc[group][order]) acc[group][order] = {};
  if (!acc[group][order][family]) acc[group][order][family] = [];
  acc[group][order][family].push(species);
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

/* ======================================================
   4. helper 함수들
====================================================== */
function countGenomesInGroup(orders) {
  return Object.values(orders).reduce(
    (sum, families) =>
      sum +
      Object.values(families).reduce(
        (fSum, speciesList) => fSum + speciesList.length,
        0
      ),
    0
  );
}

function countGenomesInOrder(families) {
  return Object.values(families).reduce(
    (sum, speciesList) => sum + speciesList.length,
    0
  );
}

function countTFsInFamily(speciesList) {
  return speciesList.reduce(
    (sum, s) => sum + (tfCountByGenome[s.name] || 0),
    0
  );
}

function countTFsInOrderTF(families) {
  return Object.values(families)
    .flat()
    .reduce((sum, s) => sum + (tfCountByGenome[s.name] || 0), 0);
}

function countTFsInGroupTF(orders) {
  return Object.values(orders)
    .flatMap((families) => Object.values(families).flat())
    .reduce((sum, s) => sum + (tfCountByGenome[s.name] || 0), 0);
}

/* ======================================================
   5. FASTA 다운로드 함수 (annotation 포함)
====================================================== */
function downloadFasta(speciesList, filename, highlyConfidence = false) {
  let fastaContent = "";
  speciesList.forEach((s) => {
    const proteins = data.filter((d) => d.Genome === s.name);
    proteins.forEach((p) => {
      if (highlyConfidence) {
        // QC 체크: Length_QC, Domain_QC, GATAType_QC 모두 Y
        if (!(p.Length_QC === "Y" && p.Domain_QC === "Y" && p.GATAType_QC === "Y"))
          return;
      }
      const annotation = [
        p["Predicted Class"] ?? "",
        p.Group ?? "",
        p.Order ?? "",
        p.Family ?? "",
        p.Genus ?? "",
        p.Species ?? "",
      ].filter(Boolean).join(" | ");

      const header = `>${p.ProteinID} | ${p.Genome}` + (annotation ? ` | ${annotation}` : "");
      fastaContent += `${header}\n${p.ProteinSequence}\n`;
    });
  });

  const blob = new Blob([fastaContent], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

/* ======================================================
   6. Component
====================================================== */
export default function GenomeList() {
  const defaultImage = "/images/default.png";
  const navigate = useNavigate();

  const [expandedGroups, setExpandedGroups] = useState(
    new Set(groupOrder.map((group) => `group:${group}`))
  );

  const toggleGroupExpand = (groupKey) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      next.has(groupKey) ? next.delete(groupKey) : next.add(groupKey);
      return next;
    });
  };

  const totalGenomeCount = uniqueSpeciesList.length;
  const totalTFCount = data.length;

  return (
    <div
      className="p-6 space-y-8 max-w-7xl mx-auto"
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Tabs defaultValue="species" className="w-full">
        <HeaderTabsList />
      </Tabs>
      <h4><i>Home &gt; Plant GATA TFs &gt; Genome List</i></h4>
      <DownloadAllSection tfList={data} speciesName="All Species" />

      <h1 style={{ color: "#000000" }} className="text-3xl font-bold mb-6">
        <i>Genome List</i>
      </h1>

      <div className="flex items-center space-x-3 mb-8">
        <h2 style={{ color: "#000000" }} className="text-4xl font-extrabold">
          Group ({totalGenomeCount} genomes / {totalTFCount} GATA TFs)
        </h2>
      </div>

      <Card style={{ backgroundColor: "#ffffff", color: "#000000" }}>
        <CardContent className="space-y-6 py-6">
          {groupOrder.map((groupName) => {
            const orders = groupOrderFamilyMap[groupName];
            if (!orders) return null;

            const groupKey = `group:${groupName}`;
            const expanded = expandedGroups.has(groupKey);

            const groupGenomeCount = countGenomesInGroup(orders);
            const groupTFCount = countTFsInGroupTF(orders);

            const groupSpeciesList = Object.values(orders)
              .flatMap((families) => Object.values(families).flat());

            return (
              <section key={groupName}>
                {/* Group Header + Download */}
                <div className="flex justify-between items-center">
                  <h3
                    style={{ color: "#000000" }}
                    className="text-xl font-semibold mb-2 cursor-pointer flex items-center"
                    onClick={() => toggleGroupExpand(groupKey)}
                  >
                    <span
                      style={{ color: "#4f46e5", fontWeight: "bold" }}
                      className="mr-2"
                    >
                      {expanded ? "−" : "+"}
                    </span>
                    {groupName}
                    <span style={{ color: "#555555" }} className="ml-2 text-sm">
                      ({groupGenomeCount} genomes / {groupTFCount} GATA TFs)
                    </span>
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
                      className="px-4 py-1 rounded-md text-sm"
                      onClick={() =>
                        downloadFasta(groupSpeciesList, `${groupName}_GATA.fasta`)
                      }
                    >
                      Protein Sequence
                    </button>
                    <button
                      style={{ backgroundColor: "#22c55e", color: "#ffffff" }}
                      className="px-4 py-1 rounded-md text-sm"
                      onClick={() =>
                        downloadFasta(
                          groupSpeciesList,
                          `${groupName}_GATA_HighlyConfidence.fasta`,
                          true
                        )
                      }
                    >
                      Highly-Confidence
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div
                    className="pl-6 space-y-6 border-l-4"
                    style={{ borderColor: "#4f46e5" }}
                  >
                    {Object.entries(orders).map(([orderName, families]) => {
                      const orderGenomeCount = countGenomesInOrder(families);
                      const orderTFCount = countTFsInOrderTF(families);
                      const orderSpeciesList = Object.values(families).flat();

                      return (
                        <div key={orderName}>
                          {/* Order Header + Download */}
                          <div className="flex justify-between items-center">
                            <h4
                              style={{ color: "#000000" }}
                              className="text-lg font-medium mb-3"
                            >
                              Order: {orderName}
                              <span
                                style={{ color: "#555555" }}
                                className="ml-2 text-sm"
                              >
                                ({orderGenomeCount} genomes / {orderTFCount} GATA TFs)
                              </span>
                            </h4>
                            <div className="flex space-x-2">
                              <button
                                style={{ backgroundColor: "#22c55e", color: "#ffffff" }}
                                className="px-3 py-1 rounded-md text-sm"
                                onClick={() =>
                                  downloadFasta(orderSpeciesList, `${orderName}_GATA.fasta`)
                                }
                              >
                                Protein Sequence
                              </button>
                              <button
                                style={{ backgroundColor: "#10b981", color: "#ffffff" }}
                                className="px-3 py-1 rounded-md text-sm"
                                onClick={() =>
                                  downloadFasta(
                                    orderSpeciesList,
                                    `${orderName}_GATA_HighlyConfidence.fasta`,
                                    true
                                  )
                                }
                              >
                                Highly-Confidence
                              </button>
                            </div>
                          </div>

                          <div
                            className="pl-6 space-y-4 border-l-2"
                            style={{ borderColor: "#a5b4fc" }}
                          >
                            {Object.entries(families).map(([familyName, speciesList]) => {
                              const familyGenomeCount = speciesList.length;
                              const familyTFCount = countTFsInFamily(speciesList);

                              return (
                                <div key={familyName}>
                                  {/* Family Header + Download */}
                                  <div className="flex justify-between items-center">
                                    <h5
                                      style={{ color: "#000000", fontStyle: "italic" }}
                                      className="text-md font-medium mb-2"
                                    >
                                      Family: {familyName}
                                      <span
                                        style={{ color: "#555555" }}
                                        className="ml-2 text-sm"
                                      >
                                        ({familyGenomeCount} genomes / {familyTFCount} GATA TFs)
                                      </span>
                                    </h5>
                                    <div className="flex space-x-2">
                                      <button
                                        style={{ backgroundColor: "#34d399", color: "#ffffff" }}
                                        className="px-2 py-1 rounded-md text-sm"
                                        onClick={() =>
                                          downloadFasta(speciesList, `${familyName}_GATA.fasta`)
                                        }
                                      >
                                        Protein Sequence
                                      </button>
                                      <button
                                        style={{ backgroundColor: "#06b6d4", color: "#ffffff" }}
                                        className="px-2 py-1 rounded-md text-sm"
                                        onClick={() =>
                                          downloadFasta(
                                            speciesList,
                                            `${familyName}_GATA_HighlyConfidence.fasta`,
                                            true
                                          )
                                        }
                                      >
                                        Highly-Confidence
                                      </button>
                                    </div>
                                  </div>

                                  {/* Species Cards */}
                                  <div className="grid grid-cols-9 gap-6 mb-6">
                                    {speciesList.map((s) => (
                                      <div
                                        key={s.id}
                                        className="flex flex-col items-center border rounded-xl p-4 shadow-lg"
                                        style={{
                                          maxWidth: "180px",
                                          backgroundColor: "#ffffff",
                                          color: "#000000",
                                          borderColor: "#4f46e5",
                                        }}
                                      >
                                        <img
                                          src={`${s.imageBase}.jpg`}
                                          alt={s.name}
                                          className="object-cover rounded-lg mb-4"
                                          style={{ width: "160px", height: "160px" }}
                                          loading="lazy"
                                          onError={(e) => {
                                            const base = s.imageBase;
                                            if (!e.currentTarget.dataset.png) {
                                              e.currentTarget.src = `${base}.png`;
                                              e.currentTarget.dataset.png = true;
                                            } else if (!e.currentTarget.dataset.jpeg) {
                                              e.currentTarget.src = `${base}.jpeg`;
                                              e.currentTarget.dataset.jpeg = true;
                                            } else {
                                              e.currentTarget.src = defaultImage;
                                            }
                                          }}
                                        />
                                        <Link
                                          to={`/species/${s.id}`}
                                          style={{
                                            color: "#000000",
                                            fontWeight: "bold",
                                            textAlign: "center",
                                            textDecoration: "underline",
                                          }}
                                        >
                                          {s.name}
                                          <span
                                            style={{ color: "#555555", fontWeight: "normal" }}
                                            className="ml-1 text-sm"
                                          >
                                            ({tfCountByGenome[s.name] || 0})
                                          </span>
                                        </Link>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </CardContent>
      </Card>

      <br />

      <div className="flex justify-between mt-8">
        <button
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
          className="px-6 py-2 rounded-md"
          onClick={() => navigate("/genome")}
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
