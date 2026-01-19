// src/pages/WellCuratedGATABrowser.jsx
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";
import curatedGATA from "@/data/CuratedGATA_251227.json";

export default function WellCuratedGATABrowser() {
  const navigate = useNavigate();

  // 개별 FASTA 생성
  const generateFASTA = (item) => {
    return `>${item["Protein name"]} | ${item["Species"]} | Class: ${item["Class"]} | Domain: ${item["Domain Position"]}\n${item["Protein Seq"]}`;
  };

  // 개별 FASTA 다운로드
  const downloadFASTA = (item) => {
    const element = document.createElement("a");
    const file = new Blob([generateFASTA(item)], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${item["Protein name"]}.fasta`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // 전체 FASTA 다운로드
  const downloadAllFASTA = () => {
    let fastaContent = "";
    curatedGATA.forEach((item) => {
      fastaContent += generateFASTA(item) + "\n";
    });

    const element = document.createElement("a");
    const file = new Blob([fastaContent], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `CuratedGATA_All.fasta`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      style={{ backgroundColor: "#ffffff", color: "#000000", minHeight: "100vh" }}
    >
      <Header />
      <h4><i>Home &gt; Known GATA TFs &gt; Well-Curated GATA TFs</i></h4>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <div>
          <h2 style={{ fontSize: "1.875rem", fontWeight: "700", color: "#000000" }}>
            <i>Well-curated Functional Class Resource Browser</i>
          </h2>
          <p style={{ color: "#111827" }}>
            This browser provides well-curated resources of plant GATA transcription factors.
          </p>
        </div>
        <button
          onClick={downloadAllFASTA}
          style={{
            backgroundColor: "#16a34a",
            color: "#ffffff",
            padding: "0.5rem 1rem",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Download All FASTA
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          overflowX: "auto",
          backgroundColor: "#ffffff",
          borderRadius: "0.375rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          border: "2px double #6b7280",
          marginTop: "1rem",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.875rem",
            color: "#000000",
          }}
        >
          <thead style={{ backgroundColor: "#d4f4dd", color: "#000000", fontWeight: 600 }}>
            <tr>
              {[
                "No.",
                "Taxonomic Lineage",
                "Species",
                "GATA Name",
                "Class",
                "Domain Position",
                "Protein Length",
                "Protein Seq (FASTA)",
              ].map((header) => (
                <th
                  key={header}
                  style={{
                    padding: "0.5rem 1rem",
                    border: "2px double #6b7280",
                    textAlign: "left",
                    fontWeight: 600,
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {curatedGATA.map((item, idx) => (
              <tr
                key={idx}
                style={{
                  backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f9fafb",
                  color: "#000000",
                }}
              >
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["No."]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Taxonomic Lineage"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  <i>{item["Species"]}</i>
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280", fontWeight: 500 }}>
                  {item["Protein name"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Class"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Domain Position"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Protein Len"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  <button
                    onClick={() => downloadFASTA(item)}
                    style={{
                      color: "#000000",
                      fontWeight: 500,
                      cursor: "pointer",
                      textDecoration: "underline",
                      backgroundColor: "transparent",
                      border: "none",
                      padding: 0,
                    }}
                  >
                    Download FASTA
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <br/>

      {/* BACK 버튼 */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("/known-gata")}
          style={{
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            padding: "0.5rem 1.5rem",
            borderRadius: "0.375rem",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
