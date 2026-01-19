// src/pages/BiologicalFunctionBrowser.jsx
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";
import bioFunctions from "@/data/BioFunGATA_251227.json";

export default function BiologicalFunctionBrowser() {
  const navigate = useNavigate();

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      style={{ backgroundColor: "#ffffff", color: "#000000", minHeight: "100vh" }}
    >
      <Header />
      <h4><i>Home &gt; Known GATA TFs &gt; BiologicalFunction</i></h4>
      {/* Page title */}
      <div className="space-y-2">
        <h2 style={{ fontSize: "1.875rem", fontWeight: "700", color: "#000000" }}>
          <i>Biological Function Resource Browser</i>
        </h2>
        <p style={{ color: "#111827" }}>
          This browser provides experimentally validated biological functions
          of plant GATA transcription factors curated from the literature.
        </p>
      </div>

      {/* Table */}
      <div
        style={{
          overflowX: "auto",
          backgroundColor: "#ffffff",
          borderRadius: "0.375rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          border: "2px double #6b7280",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "auto",
            fontSize: "0.875rem",
            color: "#000000",
          }}
        >
          <thead
            style={{
              backgroundColor: "#d4f4dd",
              color: "#000000",
              fontWeight: 600,
            }}
          >
            <tr>
              {[
                "No.",
                "Taxonomic Lineage",
                "Species",
                "GATA name",
                "Class",
                "Biological Function",
                "Year",
                "Reference",
                "Link",
              ].map((header) => (
                <th
                  key={header}
                  style={{
                    padding: "0.5rem 1rem",
                    border: "2px double #6b7280",
                    fontWeight: 600,
                    textAlign: "left",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {bioFunctions.map((item, idx) => (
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
                  {item["Gene"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Class"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  <span style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {item["Biological Function"]}
                  </span>
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  {item["Years"]}
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {item["Manuscript"]}
                  </span>
                </td>
                <td style={{ padding: "0.5rem 1rem", border: "2px double #6b7280" }}>
                  <a
                    href={item["Link"]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#000000", fontWeight: 500, textDecoration: "underline" }}
                  >
                    View
                  </a>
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
