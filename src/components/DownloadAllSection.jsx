import React from "react";
import asFormData from "@/data/ASform_260101.json";
import genomeInfo from "@/data/GenomeInformation_260116.json";

/* =========================
   CSV – Genome information (ALL species)
========================= */
function downloadGenomeInfoCSV(genomeData, fileName) {
  if (!genomeData || genomeData.length === 0) return;

  const keys = Array.from(
    genomeData.reduce((s, g) => {
      Object.keys(g).forEach(k => s.add(k));
      return s;
    }, new Set())
  );

  const lines = [
    keys.join(","),
    ...genomeData.map((g, idx) =>
      keys.map(k => {
        if (k === "No.") return `"${idx + 1}"`;
        return `"${String(g[k] ?? "").replace(/"/g, '""')}"`;
      }).join(",")
    )
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================
   FASTA – Protein sequences (ALL)
========================= */
function downloadAllFASTA(tfList, fileName) {
  if (!tfList || tfList.length === 0) return;

  const fastaLines = [];

  tfList.forEach(tf => {
    if (!tf.ProteinSequence) return;

    // 헤더 annotation 추가
    const annotation = [
      tf["Predicted Class"] ?? "",
      tf["Group"] ?? "",
      tf["Order"] ?? "",
      tf["Family"] ?? "",
      tf["Genus"] ?? "",
      tf["Species"] ?? ""
    ].filter(Boolean).join(" | ");

    const header = `${tf.ProteinID} | ${tf.Genome}` + (annotation ? ` | ${annotation}` : "");
    fastaLines.push(`>${header}\n${tf.ProteinSequence}`);
  });

  const blob = new Blob([fastaLines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================
   FASTA – Highly-Confidence (QC 모두 Y)
========================= */
function downloadHighlyConfFASTA(tfList, fileName) {
  if (!tfList || tfList.length === 0) return;

  const filteredTFs = tfList.filter(
    tf => tf.Length_QC === "Y" && tf.Domain_QC === "Y" && tf.GATAType_QC === "Y"
  );

  if (filteredTFs.length === 0) {
    alert("No Highly-Confidence sequences found!");
    return;
  }

  const fastaLines = [];
  filteredTFs.forEach(tf => {
    // 헤더 annotation 추가
    const annotation = [
      tf["Predicted Class"] ?? "",
      tf["Group"] ?? "",
      tf["Order"] ?? "",
      tf["Family"] ?? "",
      tf["Genus"] ?? "",
      tf["Species"] ?? ""
    ].filter(Boolean).join(" | ");

    const header = `${tf.ProteinID} | ${tf.Genome}` + (annotation ? ` | ${annotation}` : "");
    fastaLines.push(`>${header}\n${tf.ProteinSequence}`);
  });

  const blob = new Blob([fastaLines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================
   CSV – Detailed GATA TFs (ALL)
========================= */
function downloadAllCSV(tfList, fileName) {
  if (!tfList || tfList.length === 0) return;

  const excludedFields = [
    "GeneID",
    "Taxonomic Lineage",
    "Version",
    "#of total Proteins",
    "#of GATA TFs",
    "# of GATA loci",
    "Taxonomy_ID",
    "Assembly",
    "Annotation",
    "gff",
    "Source",
    "Source_URL",
    "GFF files",
    "Taxonomy_URL"
  ];

  const keys = Array.from(
    tfList.reduce((s, tf) => {
      Object.keys(tf).forEach(k => s.add(k));
      return s;
    }, new Set())
  ).filter(k => !excludedFields.includes(k));

  const lines = [
    keys.join(","),
    ...tfList.map((tf, idx) =>
      keys.map(k => (k === "No." ? `"${idx + 1}"` : `"${String(tf[k] ?? "").replace(/"/g, '""')}"`)).join(",")
    )
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================
   CSV – GATA loci mapping (ALL)
========================= */
function downloadAllLoci(tfList, fileName) {
  if (!tfList || !asFormData) return;

  const lines = [
    "GATA loci No.,GATA TF No.,GATA name,Predicted Class,Length,Scaffold,GenomicCoordination,Strand"
  ];

  const sorted = [...asFormData].sort((a, b) => a["Gene No."] - b["Gene No."]);
  let lociNo = 1;
  let tfNo = 1;
  let prev = null;

  sorted.forEach(e => {
    const tf = tfList.find(t => t["No."] === e["No."]);
    if (!tf) return;

    if (prev !== e["Gene No."]) {
      lociNo++;
      prev = e["Gene No."];
    }

    lines.push([
      lociNo - 1,
      tfNo++,
      tf.GeneID,
      tf["Predicted Class"],
      tf.Length,
      tf.Scaffolds,
      tf.GenomicCoordination,
      tf.Strand
    ].join(","));
  });

  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================
   Component
========================= */
export default function DownloadAllSection({ tfList }) {
  const disabled = !tfList || tfList.length === 0;

  return (
    <div className="flex flex-wrap items-center gap-3 justify-end mb-4">

      <span className="font-bold text-sm text-gray-700">
        <h3><b>Download</b></h3>
      </span>

      {/* Genome information */}
      <button
        style={{
          backgroundColor: genomeInfo?.length ? "#4f46e5" : "#9ca3af",
          color: "#ffffff",
          cursor: genomeInfo?.length ? "pointer" : "not-allowed"
        }}
        className="px-4 py-1 rounded-md text-sm font-semibold"
        disabled={!genomeInfo || genomeInfo.length === 0}
        onClick={() =>
          downloadGenomeInfoCSV(genomeInfo, "ALL_GenomeInformation.csv")
        }
      >
        [CSV] All Genome information
      </button>

      {/* FASTA – All Protein Sequence */}
      <button
        style={{
          backgroundColor: disabled ? "#9ca3af" : "#16a34a",
          color: "#ffffff",
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        className="px-4 py-1 rounded-md text-sm font-semibold"
        disabled={disabled}
        onClick={() => downloadAllFASTA(tfList, "ALL_ProteinSequences.fasta")}
      >
        [FASTA] All Protein Sequence
      </button>

      {/* FASTA – Highly-Confidence */}
      <button
        style={{
          backgroundColor: disabled ? "#9ca3af" : "#10b981",
          color: "#ffffff",
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        className="px-4 py-1 rounded-md text-sm font-semibold"
        disabled={disabled}
        onClick={() =>
          downloadHighlyConfFASTA(tfList, "ALL_HighlyConf_ProteinSequences.fasta")
        }
      >
        [FASTA] All Highly-Confidence Protein Sequence
      </button>

      {/* Detailed TFs */}
      <button
        style={{
          backgroundColor: disabled ? "#9ca3af" : "#2563eb",
          color: "#ffffff",
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        className="px-4 py-1 rounded-md text-sm font-semibold"
        disabled={disabled}
        onClick={() => downloadAllCSV(tfList, "ALL_GATA_TFs.csv")}
      >
        [CSV] Detailed Information of All GATA TFs
      </button>

      {/* GATA loci */}
      <button
        style={{
          backgroundColor: disabled ? "#9ca3af" : "#f59e0b",
          color: "#ffffff",
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        className="px-4 py-1 rounded-md text-sm font-semibold"
        disabled={disabled}
        onClick={() => downloadAllLoci(tfList, "ALL_GATALociMapping.csv")}
      >
        [CSV] All GATA loci - GATA TF Mapping Table
      </button>

    </div>
  );
}
