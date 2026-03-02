// src/pages/PlantGATAPage.jsx

import { Link, useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";

export default function PlantGATAPage() {
  const navigate = useNavigate(); // navigate 훅 초기화

  return (
    <div
      className="flex flex-col min-h-screen" // Footer 최하단 고정
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />

      {/* 콘텐츠 영역 */}
      <main className="flex-1 p-6 max-w-7xl mx-auto space-y-8">
        <h4><i>Home &gt; Plant GATA TFs</i></h4>
        <h2 style={{ color: "#000000" }} className="text-3xl font-bold">
          <i>Plant GATA Transcription Factors</i>
        </h2>

        <p style={{ color: "#000000" }}>
          Genome-wide identification and comparative analysis of plant GATA
          transcription factors across plant species.
        </p>

        {/* 두 개의 하위 Browser로 안내 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <Link
            to="/genome/list"
            style={{ backgroundColor: "#f9fafb", color: "#000000" }}
            className="p-6 border rounded-lg transition"
          >
            <h3 style={{ color: "#000000" }} className="text-xl font-semibold mb-2">
              <i>Plant GATA TF Browser</i>
            </h3>
            <p style={{ color: "#000000" }} className="text-sm">
              Browse plant genomes and explore identified GATA transcription
              factors.
            </p>
          </Link>

          <Link
            to="/genome/comparison"
            style={{ backgroundColor: "#f9fafb", color: "#000000" }}
            className="p-6 border rounded-lg transition"
          >
            <h3 style={{ color: "#000000" }} className="text-xl font-semibold mb-2">
              <i>GATA TF Comparison Browser</i>
            </h3>
            <p style={{ color: "#000000" }} className="text-sm">
              Compare GATA transcription factors across species, functional
              classes, and domain architectures.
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