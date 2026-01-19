import React from "react";
import geneStructureData from "@/data/GeneStructure_260101.json";

export default function GeneStructureViewer({ geneNo }) {
  const entry = geneStructureData[geneNo];

  if (!entry) {
    return (
      <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded">
        No gene structure data available for <b>{geneNo}</b>
      </div>
    );
  }

  const { strand, features, seqid } = entry;

  if (!features || features.length === 0) {
    return (
      <div className="text-sm text-red-500 bg-gray-50 p-4 rounded">
        No features available for <b>{geneNo}</b>
      </div>
    );
  }

  // mRNA 전체 범위 계산
  const mrnaStart = Math.min(...features.map((f) => f.start));
  const mrnaEnd = Math.max(...features.map((f) => f.end));

  // 위치를 %로 변환
  const posToPct = (pos) =>
    ((pos - mrnaStart) / (mrnaEnd - mrnaStart)) * 100;

  const typeColors = {
    exon: "#4ade80",
    CDS: "#2563eb",
  };

  const cdsFeatures = features.filter((f) => f.type === "CDS");
  const exonFeatures = features.filter((f) => f.type === "exon");

  return (
    <div className="bg-gray-50 p-4 rounded shadow space-y-4">
      {/* strand 표시: 왼쪽 정렬 */}
      <h4 className="text-md font-semibold text-gray-700 mb-2 text-left">
        strand: {strand === "+" ? "→" : "←"}
      </h4>

      {/* 구조 시각화 */}
      <div className="relative h-16 bg-gray-50 rounded border border-gray-200">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-black transform -translate-y-1/2 rounded z-0" />

        {cdsFeatures.map((f, idx) => {
          const left = posToPct(f.start);
          const width = posToPct(f.end) - left;
          return (
            <div
              key={`cds-${idx}`}
              className="absolute top-1/2 h-10 rounded text-xs text-white flex items-center justify-center transform -translate-y-1/2 z-10"
              style={{
                left: `${left}%`,
                width: `${width}%`,
                backgroundColor: typeColors.CDS,
              }}
              title={`CDS (${f.start}-${f.end})`}
            >
              CDS
            </div>
          );
        })}

        {exonFeatures.map((f, idx) => {
          let segments = [{ start: f.start, end: f.end }];

          cdsFeatures.forEach((cds) => {
            segments = segments.flatMap((seg) => {
              if (cds.end <= seg.start || cds.start >= seg.end) return [seg];
              const out = [];
              if (seg.start < cds.start)
                out.push({ start: seg.start, end: cds.start });
              if (seg.end > cds.end)
                out.push({ start: cds.end, end: seg.end });
              return out;
            });
          });

          return segments.map((seg, sidx) => {
            const left = posToPct(seg.start);
            const width = posToPct(seg.end) - left;
            if (width <= 0) return null;
            return (
              <div
                key={`exon-${idx}-${sidx}`}
                className="absolute top-1/2 h-10 rounded text-xs text-white flex items-center justify-center transform -translate-y-1/2 z-5"
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  backgroundColor: typeColors.exon,
                }}
                title={`Exon (${seg.start}-${seg.end})`}
              >
                Exon
              </div>
            );
          });
        })}
      </div>

      <br />

      {/* ✅ 테이블: 모든 열 가운데 정렬 */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-double border-gray-500 text-gray-700 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">No.</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Scaffold</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Type</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Start</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">End</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Strand</th>
            </tr>
          </thead>

          <tbody>
            {features.map((f, idx) => (
              <tr
                key={idx}
                className={`border-t cursor-default ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-green-50`}
              >
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{idx + 1}</td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{seqid}</td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{f.type}</td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{f.start}</td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{f.end}</td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">{strand}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
