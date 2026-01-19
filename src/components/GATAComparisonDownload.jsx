import React from "react";
import genomeInfo from "@/data/GenomeInformation_260116.json";

/* =========================
   UTIL FUNCTIONS
========================= */

// CSV 다운로드
function downloadCSV(rows, filename) {
  if (!rows || rows.length === 0) return;

  const header = Object.keys(rows[0]);
  const csv = [
    header.join(","),
    ...rows.map(row =>
      header.map(h => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

// FASTA 다운로드 (일반, annotation 포함)
function downloadFASTA(tfs, filename) {
  if (!tfs || tfs.length === 0) return;

  const fasta = tfs
    .map(tf => {
      // Predicted Class, Group, Order, Family, Genus, Species annotation
      const annotation = [
        tf["Predicted Class"] ?? "",
        tf["Group"] ?? "",
        tf["Order"] ?? "",
        tf["Family"] ?? "",
        tf["Genus"] ?? "",
        tf["Species"] ?? ""
      ].filter(Boolean).join(" | ");

      const header = `>${tf.Protein_ID || tf.ProteinID || tf.GeneID} | ${tf.Genome}` +
                     (annotation ? ` | ${annotation}` : "");
      const seq = tf.Protein_sequence || tf.ProteinSequence || "";
      return `${header}\n${seq}`;
    })
    .join("\n");

  const blob = new Blob([fasta], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

// FASTA 다운로드 (Highly-Confidence 전용, QC 3개 모두 Y)
function downloadHighlyConfidenceFASTA(tfs, filename) {
  if (!tfs || tfs.length === 0) return;

  const hcTFs = tfs.filter(
    tf => tf.Length_QC === "Y" && tf.Domain_QC === "Y" && tf.GATAType_QC === "Y"
  );

  if (hcTFs.length === 0) {
    alert("No Highly-Confidence sequences found.");
    return;
  }

  const fasta = hcTFs
    .map(tf => {
      const annotation = [
        tf["Predicted Class"] ?? "",
        tf["Group"] ?? "",
        tf["Order"] ?? "",
        tf["Family"] ?? "",
        tf["Genus"] ?? "",
        tf["Species"] ?? ""
      ].filter(Boolean).join(" | ");

      const header =
        `>${tf.Protein_ID || tf.ProteinID || tf.GeneID} | ${tf.Genome}` +
        (annotation ? ` | ${annotation} # Highly-Confidence` : " # Highly-Confidence");

      const seq = tf.Protein_sequence || tf.ProteinSequence || "";
      return `${header}\n${seq}`;
    })
    .join("\n");

  const blob = new Blob([fasta], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

/* =========================
   COMPONENT
========================= */

export default function GATAComparisonDownload({
  tfList,
  selectedGenomes,
}) {
  const filteredTFs =
    tfList?.filter(tf => selectedGenomes.includes(tf.Genome)) || [];

  const filteredGenomeInfo =
    genomeInfo?.filter(g => selectedGenomes.includes(g.Genome)) || [];

  const disabled = filteredTFs.length === 0;

  const genomeLabel =
    selectedGenomes.length === 1
      ? selectedGenomes[0]
      : `${selectedGenomes.length}genomes`;

  return (
    <div
      className="flex flex-col items-start gap-3 mb-6 p-4 border rounded-md"
      style={{ backgroundColor: "#f9fafb", color: "#000000" }}
    >
      <h3 className="font-bold text-base">Download</h3>

      <div className="flex flex-row flex-wrap items-center gap-3">

        {/* Genome information */}
        <button
          style={{
            backgroundColor: filteredGenomeInfo.length ? "#4f46e5" : "#9ca3af",
            color: "#ffffff",
            cursor: filteredGenomeInfo.length ? "pointer" : "not-allowed",
          }}
          className="px-4 py-1 rounded-md text-sm font-semibold"
          disabled={filteredGenomeInfo.length === 0}
          onClick={() =>
            downloadCSV(
              filteredGenomeInfo,
              `GATA_GenomeInformation_${genomeLabel}.csv`
            )
          }
        >
          [CSV] Genome information
        </button>

        {/* Protein FASTA */}
        <button
          style={{
            backgroundColor: disabled ? "#9ca3af" : "#16a34a",
            color: "#ffffff",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
          className="px-4 py-1 rounded-md text-sm font-semibold"
          disabled={disabled}
          onClick={() =>
            downloadFASTA(
              filteredTFs,
              `GATA_ProteinSequences_${genomeLabel}.fasta`
            )
          }
        >
          [FASTA] Protein Sequence
        </button>

        {/* Highly-Confidence Protein FASTA */}
        <button
          style={{
            backgroundColor: disabled ? "#9ca3af" : "#22c55e",
            color: "#ffffff",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
          className="px-4 py-1 rounded-md text-sm font-semibold"
          disabled={disabled}
          onClick={() =>
            downloadHighlyConfidenceFASTA(
              filteredTFs,
              `GATA_HighlyConfidence_ProteinSequences_${genomeLabel}.fasta`
            )
          }
        >
          [FASTA] All Highly-Confidence Protein Sequence
        </button>

        {/* Detailed GATA TFs */}
        <button
          style={{
            backgroundColor: disabled ? "#9ca3af" : "#2563eb",
            color: "#ffffff",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
          className="px-4 py-1 rounded-md text-sm font-semibold"
          disabled={disabled}
          onClick={() => {
            const removeCols = [
              "gff",
              "GeneID",
              "Taxonomic Lineage",
              "Version",
              "Source",
              "Source_URL",
              "#of total Proteins",
              "#of GATA TFs",
              "# of GATA loci",
              "GFF files",
              "Taxonomy_ID",
              "Taxonomy_URL",
              "Assembly",
              "Annotation",
            ];

            const filteredTFsForCSV = filteredTFs.map((tf, idx) => {
              const newObj = { ...tf };
              removeCols.forEach(col => delete newObj[col]);
              newObj["No."] = idx + 1;
              return newObj;
            });

            downloadCSV(
              filteredTFsForCSV,
              `GATA_DetailedTFs_${genomeLabel}.csv`
            );
          }}
        >
          [CSV] Detailed GATA TFs
        </button>

      </div>
    </div>
  );
}
