// src/pages/GenomeWideBrowser.jsx
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";
import gwStudies from "@/data/GWStudy_251227.json";

export default function GenomeWideBrowser() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "24px",
        backgroundColor: "#ffffff",
        color: "#000000",
        minHeight: "100vh",
      }}
    >
      <Header />
      <h4><i>Home &gt; Known GATA TFs &gt; Genome-wide Identification Resource</i></h4>
      {/* Page Title */}
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "#000000" }}>
          <i>Genome-wide Identification Resource Browser</i>
        </h2>
        <p style={{ color: "#333333" }}>
          This browser provides a curated collection of genome-wide identification studies
          of plant GATA transcription factors across diverse taxonomic lineages.
        </p>
      </div>

      {/* Table */}
      <div
        style={{
          overflowX: "auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          border: "2px double #9ca3af",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.875rem",
            textAlign: "left",
            color: "#000000",
          }}
        >
          <thead style={{ backgroundColor: "#d4f4dd" }}>
            <tr>
              {[
                "No.",
                "Type",
                "Taxonomic Lineage",
                "Species",
                "Year",
                "Reference",
                "Link",
              ].map((header) => (
                <th
                  key={header}
                  style={{
                    padding: "8px",
                    border: "2px double #9ca3af",
                    fontWeight: "600",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {gwStudies.map((item, idx) => (
              <tr
                key={idx}
                style={{
                  backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f9fafb",
                }}
              >
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  {item["No."]}
                </td>
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  {item["Types"]}
                </td>
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  {item["Taxonomic Lineage"]}
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "2px double #9ca3af",
                    fontWeight: "500",
                  }}
                >
                  <i>{item["Genome"]}</i>
                </td>
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  {item["Years"]}
                </td>
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  <span>{item["Manuscript"]}</span>
                </td>
                <td style={{ padding: "8px", border: "2px double #9ca3af" }}>
                  <a
                    href={item["Link"]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#000000", textDecoration: "underline" }}
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BACK 버튼 */}
      <div style={{ marginTop: "24px" }}>
        <button
          onClick={() => navigate("/known-gata")}
          style={{
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            padding: "8px 24px",
            borderRadius: "6px",
            border: "none",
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
