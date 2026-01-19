// src/pages/PlantGATAPage.jsx

import { Link, useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";

export default function PlantGATAPage() {
  const navigate = useNavigate(); // navigate 훅 초기화

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      style={{ backgroundColor: "#ffffff", color: "#000000" }} // 배경 흰색, 글자 검정 고정
    >
      <Header />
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
          style={{ backgroundColor: "#f9fafb", color: "#000000" }} // 카드 배경색과 글자색 고정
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

      <br />

      {/* Back 버튼 */}
      <div className="flex justify-start mt-8">
        <button
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }} // 버튼 배경과 글자 색 고정
          className="px-6 py-2 rounded-md hover:bg-indigo-700"
          onClick={() => navigate("/")} // ✅ React Router 내부 경로로 이동
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
