import React from "react";
import SequenceViewer from "@/components/SequenceViewer";

export default function BasicInfo({ tfEntry }) {
  // QC Confidence 계산 (Y 개수 기준)
  const qcValues = [tfEntry.Length_QC, tfEntry.Domain_QC, tfEntry.GATAType_QC];
  const yCount = qcValues.filter((v) => v === "Y").length;

  let confidenceLevel = "Low-confidence";
  if (yCount === 3) confidenceLevel = "Highly-confidence";
  else if (yCount === 2) confidenceLevel = "Partial-confidence";

  // QC 표시용 변환 함수 (Y/N → pass/fail)
  const renderQCStatus = (value) => {
    if (value === "Y") return "pass";
    if (value === "N") return "fail";
    return "-";
  };

  return (
    <section className="bg-gray-50 p-4 rounded shadow">
      <h3 className="text-xl font-semibold mb-3 text-gray-700">
        <i>Basic Information</i>
      </h3>

      <table className="table-auto w-full text-sm text-left text-gray-700 border border-double border-gray-500">
        <tbody>
          <tr>
            <th
              className="font-semibold border border-double border-gray-500 w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              GATA name
            </th>
            <td className="border border-double border-gray-500">
              {tfEntry.GeneID}
            </td>
          </tr>

          <tr>
            <th
              className="font-semibold border border-double border-gray-500 w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Taxonomic Lineage
            </th>
            <td className="border border-double border-gray-500">
              {[tfEntry.Group, tfEntry.Order, tfEntry.Family, tfEntry.Genus, tfEntry.Genome]
                .filter(Boolean)
                .join("; ")}
            </td>
          </tr>

          <tr>
            <th
              className="font-semibold border border-double border-gray-500 w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Family
            </th>
            <td className="border border-double border-gray-500">GATA</td>
          </tr>

          <tr>
            <th
              className="font-semibold border border-double border-gray-500 w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Physicochemical Properties
            </th>
            <td className="border border-double border-gray-500">
              <strong>Length (aa): </strong>{tfEntry.Length} <br />
              <strong>Molecular Weight (kDa): </strong>{tfEntry["MW(kDa)"]?.toFixed(2)} <br />
              <strong>Isoelectric Point (pI): </strong>{tfEntry.PI} <br />
              <strong>Aliphatic Index: </strong>{tfEntry["Aliphatic Index"]?.toFixed(3)} <br />
              <strong>GRAVY: </strong>{tfEntry.GRAVY} <br />
              <strong>Number of Predicted Helix: </strong>{tfEntry["# of Predicted Helix"]} <br />
              <strong>TMH region: </strong>{tfEntry["TMH region"]} <br />
              <strong>Subcellular localization: </strong>{tfEntry["Subcellular localization"]}
            </td>
          </tr>

          <tr>
            <th
              className="font-semibold border border-double border-gray-500 align-top w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Protein Sequence
            </th>
            <td className="border border-double border-gray-500">
              {tfEntry.ProteinSequence ? (
                <SequenceViewer sequence={tfEntry.ProteinSequence} />
              ) : (
                "Sequence data not available."
              )}
            </td>
          </tr>

          {/* Quality Control */}
          <tr>
            <th
              className="font-semibold border border-double border-gray-500 align-top w-1/5"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Quality Control
            </th>
            <td className="border border-double border-gray-500">
              {/* Confidence Level */}
              <div className="mb-2 font-bold">
                <b>Confidence:</b> {confidenceLevel}
              </div>

              {/* 개별 QC 값 (pass / fail) */}
              <div>
                <strong>Length QC: </strong>{renderQCStatus(tfEntry.Length_QC)} <br />
                <strong>Domain QC: </strong>{renderQCStatus(tfEntry.Domain_QC)} <br />
                <strong>GATA Type QC: </strong>{renderQCStatus(tfEntry.GATAType_QC)}
              </div>
            </td>
          </tr>

        </tbody>
      </table>
    </section>
  );
}
