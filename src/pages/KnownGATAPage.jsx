// src/pages/KnownGATAPage.jsx

import { Link, useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";

export default function KnownGATAPage() {
  const navigate = useNavigate(); // navigate 훅 초기화

  return (
    <div
      className="flex flex-col min-h-screen" // Footer 최하단 고정
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />

      {/* 콘텐츠 영역 */}
      <main className="flex-1 p-6 max-w-7xl mx-auto space-y-8">
        <h4><i>Home &gt; Known GATA TFs</i></h4>
        <h2 style={{ color: "#000000" }} className="text-3xl font-bold">
          <i>Known GATA Transcription Factors</i>
        </h2>

        <p style={{ color: "#000000" }} className="leading-relaxed">
          This section provides curated knowledge resources for plant GATA
          transcription factors, including experimentally characterized genes,
          well-curated reference datasets, and genome-wide identification
          studies.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {/* 1 */}
          <Link
            to="/known-gata/biological-function"
            style={{ backgroundColor: "#f9fafb", color: "#000000" }}
            className="block p-5 border rounded-lg transition"
          >
            <h3 style={{ color: "#000000" }} className="text-lg font-semibold mb-2">
              <i>Biological Function Resource Browser</i>
            </h3>
            <p style={{ color: "#000000" }} className="text-sm">
              Experimentally validated plant GATA TFs with known biological
              functions.
            </p>
          </Link>

          {/* 2 */}
          <Link
            to="/known-gata/well-curated"
            style={{ backgroundColor: "#f9fafb", color: "#000000" }}
            className="block p-5 border rounded-lg transition"
          >
            <h3 style={{ color: "#000000" }} className="text-lg font-semibold mb-2">
              <i>Well-curated Functional Class Resource Browser</i>
            </h3>
            <p style={{ color: "#000000" }} className="text-sm">
              High-confidence reference datasets curated from literature.
            </p>
          </Link>

          {/* 3 */}
          <Link
            to="/known-gata/genome-wide"
            style={{ backgroundColor: "#f9fafb", color: "#000000" }}
            className="block p-5 border rounded-lg transition"
          >
            <h3 style={{ color: "#000000" }} className="text-lg font-semibold mb-2">
              <i>Genome-wide Identification Resource Browser</i>
            </h3>
            <p style={{ color: "#000000" }} className="text-sm">
              Genome-scale identification and classification results of GATA TFs.
            </p>
          </Link>
        </div>

        {/* Back 버튼 */}
        <div className="flex justify-start mt-8">
          <button
            style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
            className="px-6 py-2 rounded-md hover:bg-indigo-700"
            onClick={() => navigate("/")}
          >
            BACK
          </button>
        </div>
      </main>

      {/* Footer 항상 화면 최하단 */}
      <Footer />
    </div>
  );
}