// src/components/DownloadSection.jsx
import React from "react";
import GeneStructure_260101 from "@/data/GeneStructure_260101.json";
import asFormData from "@/data/ASform_260101.json";

/* FASTA 다운로드 */
export function downloadFASTA(tfList, fileName = "GATA_TFs.fasta", sequenceKey = "ProteinSequence") {
  if (!tfList || tfList.length === 0) return;

  const fastaLines = [];

  tfList.forEach(tf => {
    let sequences = [];
    let comments = [];

    if (sequenceKey === "domain sequences" || sequenceKey === "GATA domain sequences") {
      const domains = tf[sequenceKey]?.split(";") || [];
      const pfamIDs = tf["PfamID"]?.split(";") || [];
      const pfamDescs = tf["PfamDescription"]?.split(";") || [];
      const pfamStarts = tf["PfamStart"]?.split(";") || [];
      const pfamEnds = tf["PfamEnd"]?.split(";") || [];
      const pfamEvalues = tf["Evalue"]?.split(";") || [];

      domains.forEach((seq, idx) => {
        sequences.push(seq.trim());
        comments.push(
          [
            pfamIDs[idx] ? `PfamID: ${pfamIDs[idx]}` : "",
            pfamDescs[idx] ? `Description: ${pfamDescs[idx]}` : "",
            pfamStarts[idx] ? `Start: ${pfamStarts[idx]}` : "",
            pfamEnds[idx] ? `End: ${pfamEnds[idx]}` : "",
            pfamEvalues[idx] ? `Evalue: ${pfamEvalues[idx]}` : "",
            tf["Predicted Class"] ? `Predicted Class: ${tf["Predicted Class"]}` : "",
            tf.Group ? `Group: ${tf.Group}` : "",
            tf.Order ? `Order: ${tf.Order}` : "",
            tf.Family ? `Family: ${tf.Family}` : "",
            tf.Genus ? `Genus: ${tf.Genus}` : "",
            tf.Species ? `Species: ${tf.Species}` : ""
          ].filter(Boolean).join("; ")
        );
      });
    } else {
      sequences.push(tf[sequenceKey]);
      comments.push(
        [
          tf["Predicted Class"] ? `Predicted Class: ${tf["Predicted Class"]}` : "",
          tf.Group ? `Group: ${tf.Group}` : "",
          tf.Order ? `Order: ${tf.Order}` : "",
          tf.Family ? `Family: ${tf.Family}` : "",
          tf.Genus ? `Genus: ${tf.Genus}` : "",
          tf.Species ? `Species: ${tf.Species}` : ""
        ].filter(Boolean).join("; ")
      );
    }

    sequences.forEach((seq, idx) => {
      const headerId = tf.GeneID === tf.ProteinID ? tf.GeneID : `${tf.GeneID} | ${tf.ProteinID}`;
      fastaLines.push(`>${headerId} | ${tf.Genome}${comments[idx] ? " # " + comments[idx] : ""}\n${seq}`);
    });
  });

  const blob = new Blob([fastaLines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* CSV 다운로드 - Detailed Information of GATA TFs */
export function downloadCSV(tfList, fileName = "GATA_TFs.csv") {
  if (!tfList || tfList.length === 0) return;

  const excludedFields = [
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
    "Annotation"
  ];

  const allKeys = Array.from(
    tfList.reduce((keys, tf) => {
      Object.keys(tf).forEach(k => keys.add(k));
      return keys;
    }, new Set())
  ).filter(k => !excludedFields.includes(k));

  const csvLines = [
    allKeys.join(","), // 헤더
    ...tfList.map((tf, idx) =>
      allKeys.map(k => {
        if (k === "No.") return `"${idx + 1}"`; // 1부터 순서대로
        const val = tf[k] ?? "";
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(",")
    )
  ];

  const blob = new Blob([csvLines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* CSV 다운로드 - Exon-Intron Structure */
export function downloadExonIntronCSV(tfList, geneStructureData, fileName = "ExonIntronStructure.csv") {
  if (!tfList || tfList.length === 0 || !geneStructureData) return;

  const csvLines = ["No.,GeneID,Type,Start,End,Source,Score,Phase,Strand,SeqID"];

  tfList.forEach((tf, idx) => {
    const normalizedID = tf.GeneID.replace(/\.p$/, ""); // .p 제거
    const gsEntry = Object.values(geneStructureData).find(e => e.gata_name === normalizedID);

    if (!gsEntry || !gsEntry.features) return;

    gsEntry.features.forEach(f => {
      csvLines.push([
        idx + 1,
        gsEntry.gata_name,
        f.type,
        f.start,
        f.end,
        f.source,
        f.score,
        f.phase,
        gsEntry.strand,
        gsEntry.seqid
      ].join(","));
    });
  });

  const blob = new Blob([csvLines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* CSV 다운로드 - GATA loci - GATA TF Mapping Table (Original GATA loci No. 제거) */
export function downloadGATALociMappingCSV(tfList, fileName = "GATALociMapping.csv") {
  if (!tfList || tfList.length === 0 || !asFormData) return;

  const csvLines = [
    "GATA loci No.,GATA TF No.,GATA name,Predicted Class,Length,Scaffold,Genomic Coordination,Strand"
  ];

  const sortedAsForm = [...asFormData].sort((a, b) => a["Gene No."] - b["Gene No."]);

  let newLociCounter = 1;
  let tfCounter = 1;
  let prevOriginalLoci = null;

  sortedAsForm.forEach(e => {
    const entry = tfList.find(tf => tf["No."] === e["No."]);
    if (!entry) return;

    if (prevOriginalLoci !== e["Gene No."]) {
      prevOriginalLoci = e["Gene No."];
      newLociCounter++;
    }

    csvLines.push([
      newLociCounter - 1,
      tfCounter++,
      entry.GeneID,
      entry["Predicted Class"],
      entry.Length,
      entry.Scaffolds,
      entry.GenomicCoordination,
      entry.Strand
    ].join(","));
  });

  const blob = new Blob([csvLines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* DownloadSection 컴포넌트 */
export default function DownloadSection({ tfList, speciesName }) {
  return (
    <div className="flex flex-col space-y-2">
      <button
        style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadFASTA(tfList, `${speciesName}_ProteinSequences.fasta`, "ProteinSequence")}
        disabled={tfList.length === 0}
      >
        [FASTA] Protein sequence
      </button>

      <button
        style={{ backgroundColor: "#22c55e", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadFASTA(tfList, `${speciesName}_DomainSequences.fasta`, "domain sequences")}
        disabled={tfList.length === 0}
      >
        [FASTA] Domain sequence
      </button>

      <button
        style={{ backgroundColor: "#34d399", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadFASTA(tfList, `${speciesName}_GATADomainSequences.fasta`, "GATA domain sequences")}
        disabled={tfList.length === 0}
      >
        [FASTA] GATA domain sequence
      </button>

      <button
        style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadCSV(tfList, `${speciesName}_DetailedGATA_TFs.csv`)}
        disabled={tfList.length === 0}
      >
        [CSV] Detailed Information of GATA TFs
      </button>

      <button
        style={{ backgroundColor: "#f59e0b", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadGATALociMappingCSV(tfList, `${speciesName}_GATALociMapping.csv`)}
        disabled={tfList.length === 0 || !asFormData}
      >
        [CSV] GATA loci - GATA TF Mapping Table
      </button>

      <button
        style={{ backgroundColor: "#ef4444", color: "#ffffff" }}
        className="px-4 py-2 rounded-md font-semibold text-sm"
        onClick={() => downloadExonIntronCSV(tfList, GeneStructure_260101, `${speciesName}_ExonIntronStructure.csv`)}
        disabled={tfList.length === 0 || !GeneStructure_260101}
      >
        [CSV] Exon-Intron Structure
      </button>
    </div>
  );
}
