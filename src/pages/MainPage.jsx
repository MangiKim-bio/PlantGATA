import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { BarChart, PieChart } from "@/components/Charts";
import DownloadPanel from "@/components/DownloadPanel";
import SearchSpeciesPanel from "@/components/SearchSpeciesPanel";

import Footer from "./Footer";
import Contact from "./Contact";
import HeaderTabsList from "./header";

import data from "@/data/GATAdata_260115.json";
import genomeStats from "@/data/TotalGenomeStatistics_260101.json";

// -----------------------------
// Data 처리
// -----------------------------
const speciesCountMap = data.reduce((acc, curr) => {
  acc[curr.Genome] = (acc[curr.Genome] || 0) + 1;
  return acc;
}, {});
const mockBarData = Object.entries(speciesCountMap)
  .sort((a, b) => b[1] - a[1])
  .map(([name, value]) => ({ name, value }));

const groupCountMap = data.reduce((acc, curr) => {
  const group = curr.Group || "Unknown";
  acc[group] = (acc[group] || 0) + 1;
  return acc;
}, {});
const orderCountMap = data.reduce((acc, curr) => {
  acc[curr.Order] = (acc[curr.Order] || 0) + 1;
  return acc;
}, {});
const familyCountMap = data.reduce((acc, curr) => {
  acc[curr.Family] = (acc[curr.Family] || 0) + 1;
  return acc;
}, {});
const genusCountMap = data.reduce((acc, curr) => {
  const genus = curr.Genus || "Unknown";
  acc[genus] = (acc[genus] || 0) + 1;
  return acc;
}, {});
const speciesCountMapIntra = data.reduce((acc, curr) => {
  const species = curr.Species || "Unknown";
  acc[species] = (acc[species] || 0) + 1;
  return acc;
}, {});

const topN = (obj, n = 7) => {
  const entries = Object.entries(obj).sort((a, b) => b[1] - a[1]);
  const top = entries.slice(0, n).map(([name, value]) => ({ name, value }));
  const others = entries.slice(n).reduce((sum, [, value]) => sum + value, 0);
  if (others > 0) top.push({ name: "Other", value: others });
  return top;
};

const groupPieData = topN(groupCountMap);
const orderPieData = topN(orderCountMap);
const familyPieData = topN(familyCountMap);
const genusPieData = topN(genusCountMap);
const speciesPieData = topN(speciesCountMapIntra);

// -----------------------------
// MainPage 컴포넌트
// -----------------------------
export default function MainPage() {
  return (
    <div style={{ backgroundColor: '#ffffff' }} className="p-6 space-y-8 w-full">
      <Tabs defaultValue="chart" className="w-full">
        <HeaderTabsList />

        {/* Top Info Section (2-column, 7:3 비율) */}
        <div className="grid grid-cols-[7fr_3fr] gap-6 w-full">
          {/* Left Column: About PlantGATA */}
          <Card className="h-full">
            <CardContent className="space-y-2 py-4">
              <i><h1 className="text-2xl font-semibold">About PlantGATA</h1></i>
              <p className="text-gray-700">
                <strong>PlantGATA</strong> is a <strong>comprehensive database</strong> dedicated to the <strong>plant GATA transcription factor (TF) family</strong>, which regulates key biological processes such as growth, development, and environmental responses. The database encompasses <strong>13,969 GATA TFs (11,109 loci) derived from 374 plant genomes</strong> and provides detailed annotations for each TF, including <strong>physicochemical properties, structural features, alternative splicing forms, and functional classes</strong>. Furthermore, PlantGATA integrates <strong>taxonomy-aware exploration and interactive visualization tools</strong> within a scalable platform, enabling systematic investigation of the structural diversity and functional characteristics of plant GATA TFs across diverse taxa.
              </p>

              <p className="text-gray-700 mt-6 font-semibold">
                <strong>Citing PlantGATA:</strong> Kim, Mangi. "PlantGATA: A Comprehensive Database for Plant GATA Transcription Factors", <strong><i>Functional & Integrative Genomics</i></strong>, (2026).
              </p>
            </CardContent>
          </Card>

          {/* Right Column: Recent Genome Releases */}
          <Card className="h-full bg-green-50 border-green-400">
            <CardContent className="py-4 h-full flex flex-col justify-center">
              <i>
                <h2 className="text-xl font-semibold mb-4 text-center">Recent Genome Releases</h2>
              </i>
              <div className="overflow-x-auto flex-grow flex items-center justify-center">
                <table
                  className="min-w-full table-auto border border-gray-300 text-sm h-full"
                  style={{
                    backgroundColor: "#f0fff4", // Tailwind green-50
                    borderCollapse: "collapse",
                    WebkitAppearance: "none", // Chrome OS/브라우저 기본 스타일 무시
                    MozAppearance: "none",
                    appearance: "none",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "#bbf7d0", // Tailwind green-200
                        color: "#000000",
                      }}
                    >
                      <th
                        className="px-3 py-2 border border-gray-300"
                        style={{ backgroundColor: "#bbf7d0", color: "#000000" }}
                      >
                        Genome
                      </th>
                      <th
                        className="px-3 py-2 border border-gray-300"
                        style={{ backgroundColor: "#bbf7d0", color: "#000000" }}
                      >
                        Release Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ backgroundColor: "#f0fff4" }}>
                      <td
                        className="px-3 py-2 border border-gray-300 text-center italic font-medium"
                        colSpan={2}
                        style={{ verticalAlign: "middle", height: "100%", backgroundColor: "#f0fff4", color: "#000000" }}
                      >
                        No recent genome updates available.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
        <br/>
        {/* 차트 탭 콘텐츠 */}
        <TabsContent value="chart">
          <div className="grid grid-cols-5 gap-6 mb-6 justify-items-center">
            <div className="text-center">
              <i><h3 className="text-lg font-semibold mb-2">Group-Level GATA TF Counts</h3></i>
              <PieChart title="" data={groupPieData} />
            </div>
            <div className="text-center">
              <i><h3 className="text-lg font-semibold mb-2">Order-Level GATA TF Counts</h3></i>
              <PieChart title="" data={orderPieData} />
            </div>
            <div className="text-center">
              <i><h3 className="text-lg font-semibold mb-2">Family-Level GATA TF Counts</h3></i>
              <PieChart title="" data={familyPieData} />
            </div>
            <div className="text-center">
              <i><h3 className="text-lg font-semibold mb-2">Genus-Level GATA TF Counts</h3></i>
              <PieChart title="" data={genusPieData} />
            </div>
            <div className="text-center">
              <i><h3 className="text-lg font-semibold mb-2">Intraspecies-Level GATA TF Counts</h3></i>
              <PieChart title="" data={speciesPieData} />
            </div>
          </div>

          {/* Top 10 Genomes Bar Chart */}
          <div className="text-center mb-10">
            <i><h2 className="text-lg font-semibold mb-2">Top 10 Genomes by GATA TF Counts</h2></i>
            <BarChart
              data={mockBarData.slice(0, 10)}
              valueLabel="Number of GATA TFs"
              title=""
            />
          </div>

          {/* Data Statistics Table */}
          <div className="mt-10">
            <i><h2 className="text-xl font-semibold mb-4 text-center">Data Statistics</h2></i>
            <div className="overflow-x-auto">
              <table
                style={{ borderCollapse: "collapse" }}
                className="min-w-full table-auto border border-double border-gray-500 text-sm"
              >
                <thead>
                  <tr style={{ backgroundColor: "#d4f4dd", color: "#000000" }}>
                    {Object.keys(genomeStats[0]).map((key) => (
                      <th
                        key={key}
                        style={{ backgroundColor: "#d4f4dd", color: "#000000" }}
                        className="px-4 py-2 border border-double border-gray-500"
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {genomeStats.map((row, idx) => {
                    const isTotal = row.Group.trim() === "Total";
                    return (
                      <tr
                        key={idx}
                        style={{
                          backgroundColor: isTotal ? "#f0fdf4" : "#ffffff",
                          color: "#000000",
                        }}
                        className="border-t border-double border-gray-500"
                      >
                        {Object.entries(row).map(([key, val], i) => {
                          const isNumber = typeof val === "number";
                          const displayVal = isNumber ? val.toLocaleString() : val;
                          return (
                            <td
                              key={i}
                              style={{ textAlign: isNumber ? "center" : "left", color: "#000000" }}
                              className={`px-4 py-2 border border-double border-gray-500 ${isTotal ? "font-semibold" : ""}`}
                            >
                              {displayVal}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <br />

          {/* Data Summary 이미지 */}
          <div className="mt-10">
            <i><h2 className="text-xl font-semibold mb-4 text-center">Pipeline</h2></i>
            <div className="flex justify-center">
              <img
                src="/images_2/구조.png"
                alt="Data summary of PlantGATA"
                className="max-w-full h-auto rounded-xl shadow-md"
              />
            </div>
          </div>
        </TabsContent>

        {/* BLAST 탭 */}
        <TabsContent value="search">
          <SearchSpeciesPanel />
        </TabsContent>

        {/* Download 탭 */}
        <TabsContent value="download">
          <DownloadPanel />
        </TabsContent>

        {/* Contact 탭 */}
        <TabsContent value="contact">
          <Contact />
        </TabsContent>
      </Tabs>

      <Footer />
    </div>
  );
}
