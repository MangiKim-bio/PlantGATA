// src/pages/DocumentPage.jsx

import { Link, useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./Footer";

export default function DocumentPage() {
  const navigate = useNavigate();

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />

      <h4><i>Home &gt; Document</i></h4>

      <h2 style={{ color: "#000000" }} className="text-3xl font-bold">
        <i>Documentation</i>
      </h2>

      <p style={{ color: "#000000" }} className="leading-relaxed">
        This section provides detailed documentation for the Plant GATA
        Transcription Factor Database, including database structure, data
        collection methodology, quality control criteria, and downloadable
        resources.
      </p>

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        {/* 1. Overview */}
        <Link
          to="/document/overview"
          style={{ backgroundColor: "#f9fafb", color: "#000000" }}
          className="block p-5 border rounded-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">
            <i>Overview</i>
          </h3>
          <p className="text-sm">
            General overview of the database scope, purpose, and contents.
          </p>
        </Link>

        {/* 2. Database Schema */}
        <Link
          to="/document/schema"
          style={{ backgroundColor: "#f9fafb", color: "#000000" }}
          className="block p-5 border rounded-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">
            <i>Database Schema</i>
          </h3>
          <p className="text-sm">
            Description of data tables, fields, and relationships.
          </p>
        </Link>

        {/* 3. Methodology */}
        <Link
          to="/document/methodology"
          style={{ backgroundColor: "#f9fafb", color: "#000000" }}
          className="block p-5 border rounded-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">
            <i>Methodology</i>
          </h3>
          <p className="text-sm">
            Genome collection, GATA TF identification, QC criteria, and
            classification pipeline.
          </p>
        </Link>

        {/* 4. Download */}
        <Link
          to="/document/download"
          style={{ backgroundColor: "#f9fafb", color: "#000000" }}
          className="block p-5 border rounded-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">
            <i>Download</i>
          </h3>
          <p className="text-sm">
            Downloadable datasets, metadata, and supplementary files.
          </p>
        </Link>
      </div>

      <br />

      {/* Back 버튼 */}
      <div className="flex justify-start mt-8">
        <button
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
          className="px-6 py-2 rounded-md"
          onClick={() => navigate("/")}
        >
          BACK
        </button>
      </div>

      <Footer />
    </div>
  );
}
