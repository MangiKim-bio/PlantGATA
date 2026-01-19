import React from "react";
import { useNavigate, Link } from "react-router-dom";
import tfData from "@/data/GATAdata_260101.json";
import asFormData from "@/data/ASform_260101.json";

export default function ASform({ currentNo, speciesId }) {
  const navigate = useNavigate();

  if (!currentNo) return <p>No alternative splicing forms found.</p>;

  // 1️⃣ 현재 No.에 해당하는 Gene No. 찾기
  const geneNoEntry = asFormData.find((e) => e["No."] === currentNo);
  const geneNo = geneNoEntry?.["Gene No."];
  if (!geneNo) return <p>No alternative splicing forms found.</p>;

  // 2️⃣ 같은 Gene No.를 가진 TF No. 찾기
  const sameGeneEntriesNo = asFormData
    .filter((e) => e["Gene No."] === geneNo)
    .map((e) => e["No."]);

  // 3️⃣ tfData에서 해당 No.들에 해당하는 TF 정보만 가져오기
  const sameGeneEntries = tfData.filter((e) =>
    sameGeneEntriesNo.includes(e["No."])
  );

  if (sameGeneEntries.length <= 1) return <p>No alternative splicing forms.</p>;

  // 4️⃣ Class 순서대로 정렬 (A → B → C → D)
  const classOrder = ["A", "B", "C", "D"];
  const sortedEntries = [];
  classOrder.forEach((cls) => {
    const clsEntries = sameGeneEntries
      .filter((e) => e["Predicted Class"] === cls)
      .sort((a, b) => a["No."] - b["No."]);
    sortedEntries.push(...clsEntries);
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto border border-double border-gray-500 text-gray-700 text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">No.</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">GATA name</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Predicted Class</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Length</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center"># of Exons in CDS</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Scaffold</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Genomic Coordination</th>
            <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Strand</th>
          </tr>
        </thead>

        <tbody>
          {sortedEntries.map((entry, idx) => (
            <tr
              key={entry["No."]}
              className="border-t cursor-pointer hover:bg-green-50"
              onClick={() =>
                navigate(`/species/${speciesId}/${entry.GeneID}`)
              }
            >
              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {idx + 1}
              </td>

              {/* ✅ GATA name: 하늘색 밑줄 + URL */}
              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                <Link
                  to={`/species/${speciesId}/${entry.GeneID}`}
                  className="text-sky-500 underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {entry.GeneID}
                </Link>
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry["Predicted Class"]}
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry.Length}
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry["# of CDS"]}
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry.Scaffolds}
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry.GenomicCoordination}
              </td>

              <td className="px-4 py-2 border border-double border-gray-500 text-center">
                {entry.Strand}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
