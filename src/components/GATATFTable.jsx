import { Link } from "react-router-dom";

export default function GATATFTable({ data, onRowClick }) {
  if (!data || data.length === 0) {
    return <p>No GATA TF data found for this species.</p>;
  }

  // 1️⃣ Class 순서 지정
  const classOrder = ["A", "B", "C", "D"];

  // 2️⃣ Class 순서대로 정렬
  const sortedData = [];
  classOrder.forEach((cls) => {
    const entries = data
      .filter((d) => d["Predicted Class"] === cls)
      .sort((a, b) => a["No."] - b["No."]);
    sortedData.push(...entries);
  });

  // 3️⃣ Confidence 계산 함수 (Y 개수 기준)
  const getConfidenceLevel = (entry) => {
    const qcValues = [entry.Length_QC, entry.Domain_QC, entry.GATAType_QC];
    const yCount = qcValues.filter((v) => v === "Y").length;

    if (yCount === 3) return "Highly-confidence";
    if (yCount === 2) return "Partial-confidence";
    return "Low-confidence";
  };

  // 4️⃣ QC 표시용 변환 함수 (Y/N → pass/fail)
  const renderQCStatus = (value) => {
    if (value === "Y") return "pass";
    if (value === "N") return "fail";
    return "-";
  };

  return (
    <div>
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
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Genomic Coordinates</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Strand</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Length QC</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Domain QC</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">GATA Type QC</th>
              <th className="px-4 py-2 border border-double border-gray-500 bg-[#d4f4dd] text-center">Confidence</th>
            </tr>
          </thead>

          <tbody>
            {sortedData.map((entry, idx) => (
              <tr
                key={entry.GeneID}
                className="border-t cursor-pointer hover:bg-green-50"
                onClick={() => onRowClick(entry)}
              >
                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  {idx + 1}
                </td>

                {/* GATA name */}
                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  <Link
                    to={`./${entry.GeneID}`}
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

                {/* QC 컬럼 (pass / fail) */}
                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  {renderQCStatus(entry.Length_QC)}
                </td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  {renderQCStatus(entry.Domain_QC)}
                </td>
                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  {renderQCStatus(entry.GATAType_QC)}
                </td>

                <td className="px-4 py-2 border border-double border-gray-500 text-center">
                  {getConfidenceLevel(entry)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
