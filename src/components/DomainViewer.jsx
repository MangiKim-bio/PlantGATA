import React from "react";
import tfData from "@/data/GATAdata_260101.json";

export default function DomainViewer({ tfId }) {
  const tfEntry = tfData.find((e) => e.GeneID === tfId);

  if (!tfEntry) {
    return (
      <div className="p-4 bg-gray-50 rounded shadow text-sm text-red-500">
        No TF data found for <b>{tfId}</b>
      </div>
    );
  }

  // -----------------------------
  // 1️⃣ Protein 길이 & Domain 정보
  // -----------------------------
  const proteinLength = Number(
    tfEntry.Length || tfEntry.ProteinSequence?.length || 1
  );

  const domainStarts = tfEntry.PfamStart?.split(";").map(Number) || [];
  const domainEnds = tfEntry.PfamEnd?.split(";").map(Number) || [];
  const domainNames = tfEntry.PfamID?.split(";").map((d) => d.trim()) || [];
  const domainDescriptions =
    tfEntry.PfamDescription?.split(";").map((d) => d.trim()) || [];

  // -----------------------------
  // 2️⃣ Domain 색상 (DomainStructureFig와 동일)
  // -----------------------------
  const DOMAIN_COLOR_PALETTE = [
    "#1f77b4", // blue
    "#ff7f0e", // orange
    "#2ca02c", // green
    "#d62728", // red
    "#9467bd", // purple
    "#8c564b", // brown
    "#e377c2", // pink
    "#7f7f7f", // gray
    "#bcbd22", // olive
    "#17becf", // cyan
    "#393b79", // dark blue
    "#637939", // dark green
    "#8c6d31", // dark yellow
    "#843c39", // dark red
    "#7b4173", // dark purple
  ];

  // PFam ID → 고정 색상
  const domainToColor = (domain) => {
    let hash = 0;
    for (let i = 0; i < domain.length; i++) {
      hash = (hash * 31 + domain.charCodeAt(i)) >>> 0;
    }
    return DOMAIN_COLOR_PALETTE[hash % DOMAIN_COLOR_PALETTE.length];
  };

  // 위치를 %로 변환
  const posToPct = (pos) => (pos / proteinLength) * 100;

  return (
    <section className="bg-gray-50 p-4 rounded shadow space-y-4">
      {/* -----------------------------
          2️⃣ Domain Visualization
      ----------------------------- */}
      <div className="relative h-16 bg-gray-50 rounded mb-2 border border-gray-200">
        {/* Protein baseline (유지) */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-black transform -translate-y-1/2 rounded" />

        {/* Domains */}
        {domainStarts.map((start, idx) => {
          const end = domainEnds[idx];
          let left = posToPct(start);
          let width = posToPct(end) - left;
          if (width < 1) width = 1; // 최소 width 보장

          const domainName = domainNames[idx];
          const color = domainToColor(domainName);

          return (
            <div
              key={idx}
              className="absolute top-1/2 h-10 rounded text-xs text-white flex items-center justify-center transform -translate-y-1/2"
              style={{
                left: `${left}%`,
                width: `${width}%`,
                backgroundColor: color,
              }}
              title={`${domainName}: ${domainDescriptions[idx]} (${start}-${end})`}
            >
              {domainName}
            </div>
          );
        })}
      </div>

      <br />

      {/* -----------------------------
          3️⃣ Domain Table
      ----------------------------- */}
      {tfEntry.PfamID ? (
        <div className="overflow-auto">
          <table className="min-w-full text-sm text-left text-gray-700 border border-double border-gray-500">
            <thead className="bg-gray-200 text-gray-800 border border-double border-gray-500">
              <tr>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  Database
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  Entry ID
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  Pfam Description
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  Domain sequences
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  Start
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  End
                </th>
                <th className="px-2 py-1 border border-double border-gray-500 bg-[#d4f4dd]">
                  E-value
                </th>
              </tr>
            </thead>
            <tbody>
              {domainNames.map((_, idx) => (
                <tr key={idx} className="odd:bg-white even:bg-gray-50">
                  <td className="px-2 py-1 border border-double border-gray-500">
                    Pfam
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry.PfamID?.split(";")[idx]?.trim()}
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry.PfamDescription?.split(";")[idx]?.trim()}
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry["domain sequences"]?.split(";")[idx]?.trim()}
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry.PfamStart?.split(";")[idx]?.trim()}
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry.PfamEnd?.split(";")[idx]?.trim()}
                  </td>
                  <td className="px-2 py-1 border border-double border-gray-500">
                    {tfEntry.Evalue?.split(";")[idx]?.trim()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600">No signature domain data available.</p>
      )}
    </section>
  );
}
