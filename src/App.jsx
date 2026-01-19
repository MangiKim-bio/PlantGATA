import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MainPage from "@/pages/MainPage";
import Intro from "@/pages/Intro";
import SpeciesPage from "@/pages/SpeciesPage";
import TFDetailPage from "@/pages/TFDetailPage";
import GenomeList from "@/pages/GenomeList";
import Contact from "@/pages/Contact";

import BiologicalFunctionBrowser from "@/pages/BiologicalFunctionBrowser";
import WellCuratedBrowser from "@/pages/WellCuratedBrowser";
import GenomeWideBrowser from "@/pages/GenomeWideBrowser";
import KnownGATAPage from "@/pages/KnownGATAPage";

import PlantGATAPage from "@/pages/PlantGATAPage";
import GATAComparison from "@/pages/GATAComparison";

import FullWidthLayout from "@/layouts/FullWidthLayout";

export default function App() {
  return (
    <Router>
      <FullWidthLayout>
        <Routes>
          {/* Main */}
          <Route path="/" element={<MainPage />} />
          <Route path="/intro" element={<Intro />} />

          {/* Plant GATA TFs */}
          <Route path="/genome" element={<PlantGATAPage />} />
          <Route path="/genome/list" element={<GenomeList />} />
          <Route path="/genome/comparison" element={<GATAComparison />} />

          {/* Species / TF detail */}
          <Route path="/species/:speciesId" element={<SpeciesPage />} />
          <Route path="/species/:speciesId/:tfId" element={<TFDetailPage />} />

          {/* Known GATA TFs */}
          <Route path="/known-gata" element={<KnownGATAPage />} />
          <Route
            path="/known-gata/biological-function"
            element={<BiologicalFunctionBrowser />}
          />
          <Route
            path="/known-gata/well-curated"
            element={<WellCuratedBrowser />}
          />
          <Route
            path="/known-gata/genome-wide"
            element={<GenomeWideBrowser />}
          />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </FullWidthLayout>
    </Router>
  );
}
