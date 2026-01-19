// src/components/ExonIntronFig.jsx
import React from "react";
import { Link } from "react-router-dom";
import geneStructureData from "@/data/GeneStructure_260101.json";

export default function ExonIntronFig({ tfList }) {
  if (!tfList || tfList.length === 0) return null;

  const typeColors = {
    exon: "#4ade80",
    CDS: "#2563eb",
  };

  const classOrder = ["A", "B", "C", "D"];
  let tfStructures = [];

  classOrder.forEach((cls) => {
    const entries = tfList
      .filter((tf) => tf["Predicted Class"] === cls)
      .map((tf) => {
        // 1️⃣ GeneID 끝에 .p만 제거, .t는 그대로 유지
        const normalizedID = tf.GeneID.replace(/\.p$/, "");

        // 2️⃣ JSON에서 조회
        const entry = Object.values(geneStructureData).find(
          (e) => e.gata_name === normalizedID
        );

        if (!entry)
          return {
            GeneID: tf.GeneID,
            predictedClass: tf["Predicted Class"],
            missing: true,
          };

        return {
          GeneID: tf.GeneID,
          predictedClass: tf["Predicted Class"],
          seqid: entry.seqid,
          strand: entry.strand,
          features: entry.features,
        };
      });

    tfStructures.push(...entries);
  });

  // TF 길이 계산 (mRNA 기준) → scale 계산
  const tfLengths = tfStructures.map((tf) => {
    if (tf.missing) return 0;
    const mrna = tf.features.find((f) => f.type === "mRNA");
    return mrna ? mrna.end - mrna.start : 0;
  });
  const maxLength = Math.max(...tfLengths, 1);
  const tfScales = tfLengths.map((len) => len / maxLength);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
        <i>Exon–Intron Structure</i>
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-double border-gray-500 text-gray-700 text-sm">
          <thead>
            <tr className="bg-[#d4f4dd]">
              <th style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">No.</th>
              <th style={{ width: "15%" }} className="px-2 py-2 border border-double border-gray-500 text-center">GATA name</th>
              <th style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">Predicted Class</th>
              <th style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">Scaffold</th>
              <th style={{ width: "15%" }} className="px-2 py-2 border border-double border-gray-500 text-center">Genomic Coordinates</th>
              <th style={{ width: "40%" }} className="px-2 py-2 border border-double border-gray-500 text-center">Exon–Intron Structure</th>
              <th style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">Strand</th>
            </tr>
          </thead>

          <tbody>
            {tfStructures.map((tf, idx) => {
              const scale = tfScales[idx];

              if (tf.missing) {
                return (
                  <tr key={tf.GeneID} className="border-t text-red-500">
                    <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{idx + 1}</td>
                    <td style={{ width: "15%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{tf.GeneID}</td>
                    <td style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{tf.predictedClass}</td>
                    <td style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">-</td>
                    <td style={{ width: "15%" }} className="px-2 py-2 border border-double border-gray-500 text-center">-</td>
                    <td style={{ width: "40%" }} className="px-2 py-2 border border-double border-gray-500 text-center">No data</td>
                    <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">-</td>
                  </tr>
                );
              }

              const mrna = tf.features.find((f) => f.type === "mRNA");
              if (!mrna) return null;

              const mrnaStart = mrna.start;
              const mrnaEnd = mrna.end;
              const posToPct = (pos) => ((pos - mrnaStart) / (mrnaEnd - mrnaStart)) * 100;

              const cdsFeatures = tf.features.filter((f) => f.type === "CDS");
              const exonFeatures = tf.features.filter((f) => f.type === "exon");

              return (
                <tr key={tf.GeneID} className="border-t hover:bg-green-50 cursor-pointer">
                  <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{idx + 1}</td>
                  <td style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">
                    <Link to={`./${tf.GeneID}`} className="text-blue-600 underline">{tf.GeneID}</Link>
                  </td>
                  <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{tf.predictedClass}</td>
                  <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{tf.seqid || "-"}</td>
                  <td style={{ width: "10%" }} className="px-2 py-2 border border-double border-gray-500 text-center">{mrnaStart}-{mrnaEnd}</td>
                  <td style={{ width: "60%" }} className="px-2 py-2 border border-double border-gray-500">
                    <div className="relative h-10">
                      <div className="relative h-10 bg-gray-100 border rounded" style={{ width: `${scale * 100}%` }}>
                        <div className="absolute top-1/2 h-1 bg-black transform -translate-y-1/2" style={{ left: "0%", width: "100%" }} />
                        {cdsFeatures.map((f, i) => {
                          const left = posToPct(f.start);
                          const width = posToPct(f.end) - posToPct(f.start);
                          return (
                            <div
                              key={`cds-${i}`}
                              className="absolute top-1/2 h-6 rounded flex items-center justify-center transform -translate-y-1/2 z-10 text-white text-xs"
                              style={{ left: `${left}%`, width: `${width}%`, backgroundColor: typeColors.CDS }}
                            >
                              C
                            </div>
                          );
                        })}
                        {exonFeatures.map((f, i) => {
                          let segments = [{ start: f.start, end: f.end }];
                          cdsFeatures.forEach((cds) => {
                            segments = segments.flatMap((seg) => {
                              if (cds.end <= seg.start || cds.start >= seg.end) return [seg];
                              const out = [];
                              if (seg.start < cds.start) out.push({ start: seg.start, end: cds.start });
                              if (seg.end > cds.end) out.push({ start: cds.end, end: seg.end });
                              return out;
                            });
                          });
                          return segments.map((seg, si) => {
                            const left = posToPct(seg.start);
                            const width = posToPct(seg.end) - posToPct(seg.start);
                            if (width <= 0) return null;
                            return (
                              <div
                                key={`exon-${i}-${si}`}
                                className="absolute top-1/2 h-6 rounded flex items-center justify-center transform -translate-y-1/2 text-white text-xs"
                                style={{ left: `${left}%`, width: `${width}%`, backgroundColor: typeColors.exon }}
                              >
                                E
                              </div>
                            );
                          });
                        })}
                      </div>
                    </div>
                  </td>
                  <td style={{ width: "5%" }} className="px-2 py-2 border border-double border-gray-500 text-center">
                    {tf.strand === "+" ? "+" : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
