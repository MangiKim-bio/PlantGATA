import React from "react";
import { Link } from "react-router-dom";
import tfData from "@/data/GATAdata_260101.json";

export default function DomainStructureFig({ tfList }) {
  if (!tfList || tfList.length === 0) return null;

  // -----------------------------
  // 0️⃣ Class 순서 정렬
  // -----------------------------
  const classOrder = ["A", "B", "C", "D"];
  const sortedTfList = [];
  classOrder.forEach((cls) => {
    sortedTfList.push(
      ...tfList.filter((tf) => tf["Predicted Class"] === cls)
    );
  });

  // -----------------------------
  // 1️⃣ TF 데이터 매핑
  // -----------------------------
  const tfEntries = sortedTfList.map((tf) => {
    const entry = tfData.find((e) => e.GeneID === tf.GeneID);
    if (!entry) return { GeneID: tf.GeneID, missing: true };

    const proteinLength = Number(
      entry.Length || entry.ProteinSequence?.length || 1
    );

    return {
      GeneID: tf.GeneID,
      predictedClass: tf["Predicted Class"],
      proteinLength,
      domainStarts: entry.PfamStart?.split(";").map(Number) || [],
      domainEnds: entry.PfamEnd?.split(";").map(Number) || [],
      domainNames: entry.PfamID?.split(";").map((d) => d.trim()) || [],
    };
  });

  // -----------------------------
  // 2️⃣ TF 간 최대 길이 계산
  // -----------------------------
  const maxProteinLength = Math.max(...tfEntries.map((t) => t.proteinLength || 1), 1);

  // -----------------------------
  // 3️⃣ Domain 색상 팔레트
  // -----------------------------
  const DOMAIN_COLOR_PALETTE = [
    "#1f77b4","#ff7f0e","#2ca02c","#d62728","#9467bd",
    "#8c564b","#e377c2","#7f7f7f","#bcbd22","#17becf",
    "#393b79","#637939","#8c6d31","#843c39","#7b4173"
  ];

  const domainToColor = (domain) => {
    let hash = 0;
    for (let i = 0; i < domain.length; i++) {
      hash = (hash * 31 + domain.charCodeAt(i)) >>> 0;
    }
    return DOMAIN_COLOR_PALETTE[hash % DOMAIN_COLOR_PALETTE.length];
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
        <i>Domain Structure</i>
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-double border-gray-500 text-gray-700 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-2 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center" style={{ width: "5%" }}>No.</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center" style={{ width: "15%" }}>GATA name</th>
              <th className="px-2 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center" style={{ width: "10%" }}>Predicted Class</th>
              <th className="px-2 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center" style={{ width: "10%" }}>Length</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center" style={{ width: "60%" }}>Domain Structure</th>
            </tr>
          </thead>

          <tbody>
            {tfEntries.map((tf, idx) => {
              if (tf.missing) {
                return (
                  <tr key={tf.GeneID} className="border-t bg-white text-red-500">
                    <td className="px-2 py-2 border border-double border-gray-500 text-center" style={{ width: "5%" }}>{idx + 1}</td>
                    <td className="px-4 py-2 border border-double border-gray-500 text-center" style={{ width: "15%" }}>{tf.GeneID}</td>
                    <td className="px-2 py-2 border border-double border-gray-500 text-center" style={{ width: "10%" }}>-</td>
                    <td className="px-2 py-2 border border-double border-gray-500 text-center" style={{ width: "10%" }}>-</td>
                    <td className="px-4 py-2 border border-double border-gray-500 text-center" style={{ width: "60%" }}>No domain data</td>
                  </tr>
                );
              }

              const scale = tf.proteinLength / maxProteinLength;
              const posToPct = (pos) => (pos / tf.proteinLength) * 100;

              return (
                <tr key={tf.GeneID} className="border-t bg-white hover:bg-green-50">
                  <td className="px-2 py-2 border border-double border-gray-500 text-center" style={{ width: "5%" }}>{idx + 1}</td>

                  <td className="px-4 py-2 border border-double border-gray-500 text-center" style={{ width: "15%" }}>
                    <Link to={`./${tf.GeneID}`} className="text-blue-600 underline hover:text-blue-800">{tf.GeneID}</Link>
                  </td>

                  <td className="px-2 py-2 border border-double border-gray-500 text-center font-semibold" style={{ width: "10%" }}>{tf.predictedClass}</td>

                  <td className="px-2 py-2 border border-double border-gray-500 text-center" style={{ width: "10%" }}>{tf.proteinLength}</td>

                  <td className="px-4 py-2 border border-double border-gray-500" style={{ width: "60%" }}>
                    <div className="relative h-10">
                      {/* TF container width = scale * 100% */}
                      <div
                        className="relative h-10 bg-gray-100 rounded border border-gray-300"
                        style={{ width: `${scale * 100}%` }}
                      >
                        {/* 검은 선 = container 전체 */}
                        <div
                          className="absolute top-1/2 h-1 bg-black transform -translate-y-1/2 rounded"
                          style={{ left: "0%", width: "100%" }}
                        />

                        {/* Domain 박스 */}
                        {tf.domainStarts.map((start, i) => {
                          const end = tf.domainEnds[i];
                          const left = posToPct(start);
                          const width = Math.max(posToPct(end) - posToPct(start), 0.8);

                          const name = tf.domainNames[i];
                          const color = domainToColor(name);

                          return (
                            <div
                              key={i}
                              className="absolute top-1/2 h-6 rounded text-xs text-white flex items-center justify-center transform -translate-y-1/2 z-10"
                              style={{
                                left: `${left}%`,
                                width: `${width}%`,
                                backgroundColor: color,
                              }}
                              title={`${name} (${start}-${end})`}
                            >
                              {name}
                            </div>
                          );
                        })}
                      </div>
                    </div>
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
