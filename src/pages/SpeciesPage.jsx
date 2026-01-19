// src/pages/SpeciesPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import GATATFTable from "@/components/GATATFTable";
import StatisticsFig from "@/components/StatisticsFig";  
import ExonIntronFig from "@/components/ExonIntronFig";
import DomainStructureFig from "@/components/DomainStructureFig";
import DownloadSection from "@/components/DownloadSection";

import tfData from "@/data/GATAdata_260118.json"; 
import Header from "./header";
import Footer from "./Footer";

/* genome name → URL-safe species ID */
function speciesToId(genomeName) {
  if (!genomeName) return "";
  return genomeName.toLowerCase().replace(/\s+/g, "_");
}

/* speciesId ↔ genome name 매핑 */
function useSpeciesIdNameMap(data) {
  return useMemo(() => {
    const map = {};
    data.forEach(({ Genome }) => {
      const id = speciesToId(Genome);
      if (!map[id]) map[id] = Genome;
    });
    return map;
  }, [data]);
}

export default function SpeciesPage() {
  const { speciesId } = useParams();
  const navigate = useNavigate();

  const speciesIdNameMap = useSpeciesIdNameMap(tfData);
  const speciesName = speciesIdNameMap[speciesId] || "";

  const [filteredTFs, setFilteredTFs] = useState([]);
  const [speciesInfo, setSpeciesInfo] = useState(null);

  /* species 기준 GATA TF 필터링 */
  useEffect(() => {
    if (!speciesName) {
      setFilteredTFs([]);
      setSpeciesInfo(null);
      return;
    }

    const filtered = tfData.filter((tf) => tf.Genome === speciesName);
    setFilteredTFs(filtered);

    if (filtered.length > 0) {
      const info = {
        "Taxonomic Lineage": filtered[0]["Taxonomic Lineage"] || "-",
        "Taxonomy_ID": filtered[0]["Taxonomy_ID"] || "-",
        "Taxonomy_URL": filtered[0]["Taxonomy_URL"] || "-",
        "Source": filtered[0]["Source"] || "-",
        "Source_URL": filtered[0]["Source_URL"] || "-",
        "Version": filtered[0]["Version"] || "-",
        "Assembly": filtered[0]["Assembly"] || "-",
        "Annotation": filtered[0]["Annotation"] || "-",
        "#of total Proteins": filtered[0]["#of total Proteins"] || "-",
        "# of GATA TFs": filtered[0]["#of GATA TFs"] || "-",
        "# of GATA loci": filtered[0]["# of GATA loci"] || "-",
        "GFF files": filtered[0]["GFF files"] || "-",
      };
      setSpeciesInfo(info);
    } else {
      setSpeciesInfo(null);
    }
  }, [speciesName]);

  const handleTFClick = (tf) => {
    if (!tf?.GeneID) return;
    navigate(`/species/${speciesId}/${tf.GeneID}`);
  };

  const imageBase = `/images/${speciesName.replace(/ /g, "_")}`;
  const defaultImage = "/images/default.png";

  return (
    <div
      className="p-6 space-y-8 max-w-7xl mx-auto"
      style={{ backgroundColor: "#ffffff", color: "#000000" }}
    >
      <Header />
      <h4><i>Home &gt; Plant GATA TFs &gt; Genome List &gt; Individual Genome</i></h4>
      {/* Species header - 이미지, 정보, 다운로드 3열 */}
      <table className="w-full mb-8">
        <tbody>
          <tr>
            {/* 왼쪽 이미지 */}
            <td className="align-top pr-2" style={{ width: "20%" }}>
              <img
                src={`${imageBase}.jpg`}
                alt={speciesName}
                className="object-cover rounded-lg shadow-md"
                style={{ width: "100%", maxWidth: 315, height: 315 }}
                loading="lazy"
                onError={(e) => {
                  if (!e.currentTarget.dataset.triedPng) {
                    e.currentTarget.src = `${imageBase}.png`;
                    e.currentTarget.dataset.triedPng = "true";
                  } else if (!e.currentTarget.dataset.triedJpeg) {
                    e.currentTarget.src = `${imageBase}.jpeg`;
                    e.currentTarget.dataset.triedJpeg = "true";
                  } else {
                    e.currentTarget.src = defaultImage;
                  }
                }}
              />
            </td>

            {/* 중앙 종 정보 */}
            <td className="align-top px-4" style={{ width: "50%" }}>
              <h2 style={{ color: "#000000" }} className="text-3xl font-bold mb-4">
                <i>{speciesName}</i>
              </h2>

              {speciesInfo && (
                <div
                  className="space-y-2 text-sm p-2 rounded-md shadow-sm"
                  style={{ backgroundColor: "#ffffff", color: "#000000" }}
                >
                  <div><strong>Taxonomic Lineage:</strong> {speciesInfo["Taxonomic Lineage"]}</div>
                  {speciesInfo["Taxonomy_ID"] !== "-" && (
                    <div>
                      <strong>Taxonomy ID:</strong>{" "}
                      <a
                        href={speciesInfo["Taxonomy_URL"]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {speciesInfo["Taxonomy_ID"]}
                      </a>
                    </div>
                  )}
                  <div>
                    <strong>Source:</strong>{" "}
                    {speciesInfo["Source_URL"] !== "-" ? (
                      <a
                        href={speciesInfo["Source_URL"]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {speciesInfo["Source"]}
                      </a>
                    ) : speciesInfo["Source"]}
                  </div>
                  <div><strong>Version:</strong> {speciesInfo["Version"]}</div>
                  <div><strong>Assembly:</strong> {speciesInfo["Assembly"]}</div>
                  <div><strong>Annotation:</strong> {speciesInfo["Annotation"]}</div>
                  <div><strong># of total Proteins:</strong> {speciesInfo["#of total Proteins"]}</div>
                  <div><strong># of GATA TFs:</strong> {speciesInfo["# of GATA TFs"]}</div>
                  <div><strong># of GATA loci:</strong> {speciesInfo["# of GATA loci"]}</div>
                  <div><strong>GFF files:</strong> {speciesInfo["GFF files"]}</div>
                </div>
              )}
            </td>

            {/* 오른쪽 다운로드 열 */}
            <td className="align-top pl-4" style={{ width: "30%" }}>
              <h3 className="text-xl font-semibold mb-3 text-center">Downloads</h3>
              <DownloadSection
                tfList={filteredTFs}
                speciesName={speciesName}
                gffFile={speciesInfo?.["GFF files"]}
              />
            </td>
          </tr>
        </tbody>
      </table>

      {/* GATA TF table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 style={{ color: "#000000" }} className="text-xl font-semibold">
            <i>List of GATA TFs</i>
          </h2>
        </div>
        <GATATFTable data={filteredTFs} onRowClick={handleTFClick} />
      </div>

      {/* Statistics section */}
      <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
        <StatisticsFig tfList={filteredTFs} />
      </div>

      {/* Exon-Intron Structure */}
      <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
        <ExonIntronFig tfList={filteredTFs} />
      </div>

      <h4 className="text-center ml-[40%] italic">
        * C: CDS, E: Exon
      </h4> 

      {/* Domain Structure */}
      <div style={{ backgroundColor: "#ffffff", color: "#000000" }}>
        <DomainStructureFig tfList={filteredTFs} />
      </div>

      <br/>

      {/* Footer buttons */}
      <div className="flex justify-between items-center mt-6">
        <button
          type="button"
          style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
          className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium"
          onClick={() => navigate("/genome/list")}
        >
          Back
        </button>
      </div>

      <Footer />
    </div>
  );
}
