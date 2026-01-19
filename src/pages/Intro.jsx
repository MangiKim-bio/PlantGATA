import { Link } from "react-router-dom";

// src/pages/Intro.jsx
export default function Intro() {
  return (
    <div className="p-8 max-w-4xl mx-auto text-gray-800 space-y-6">
      <h1 className="text-4xl font-bold">Welcome to PlantGATA</h1>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold pt-2 border-t border-gray-300">Introduction</h2>

        <p className="text-lg leading-relaxed">
          Plant GATA Transcription Factor Database (PlantGATA) is a comprehensive database dedicated to the GATA transcription factor (TF) family across the plant kingdom. With <strong>14,404 GATA TFs identified from 378 plant species</strong>, this platform provides an integrated resource to explore their structural features, functional classifications, and evolutionary relationships.
        </p>

        <p className="text-lg leading-relaxed">
          Plants exhibit immense diversity, with more than 300,000 species described worldwide, ranging from ancient gymnosperms to the dominant angiosperms that comprise nearly 90% of terrestrial flora. Understanding this diversity at the molecular level has been propelled by rapid advances in genome sequencing technologies, enabling detailed investigations of key regulatory elements like transcription factors.
        </p>

        <p className="text-lg leading-relaxed">
          GATA transcription factors are essential regulators of plant growth, development, chloroplast function, and environmental responses. Their distinctive zinc finger domains and varied domain architectures underpin a classification into four functional classes (A–D), each associated with specific biological roles. However, until now, a unified, taxonomy-aware platform for plant GATA TFs has been lacking.
        </p>

        <p className="text-lg leading-relaxed">
          PlantGATA addresses this gap by integrating extensive genomic data with an AI-powered classifier that accurately predicts GATA TF functional classes based on protein sequence embeddings. The platform features:
        </p>

        <ul className="list-disc list-inside text-gray-700">
          <li><strong>Detailed annotations</strong> including domain architectures, zinc finger types, splicing variants, and transmembrane domains</li>
          <li><strong>A powerful GATA TF Class Classifier</strong> leveraging ProtBERT and support vector machines for precise functional categorization</li>
          <li><strong>Hierarchical browsing</strong> from broad taxonomic groups down to individual species</li>
          <li><strong>Interactive visualization tools</strong> for exploring taxonomic profiles, species-specific data, and download options</li>
        </ul>

        <p className="text-lg leading-relaxed">
          Whether you are a computational biologist, molecular plant scientist, or evolutionary researcher, PlantGATA offers a scalable and user-friendly environment to support your research on plant GATA transcription factors.
        </p>

        <p className="text-lg leading-relaxed italic text-gray-600">
          Explore the diversity and function of plant GATA TFs with PlantGATA — your gateway to comprehensive structural and functional insights.
        </p>
      </section>

      {/* 저자 소개 및 Publication 파트 */}
      <section className="pt-8 border-t border-gray-300 space-y-4">
        <h2 className="text-2xl font-semibold">Author</h2>
        <p className="text-md leading-relaxed whitespace-pre-line">
          Mangi Kim1,2{'\n\n'}
          1Department of Computer Science, Sangmyung University, 20 Hongjimun 2-gil, Jongno-gu, Seoul, Republic of Korea, 07766{'\n'}
          2Department of Biotechnology, Sangmyung University, 20 Hongjimun 2-gil, Jongno-gu, Seoul, Republic of Korea, 07766
        </p>
      </section>

      <section className="pt-8 border-t border-gray-300 space-y-4">
        <h2 className="text-2xl font-semibold">Publications</h2>
        <ol className="list-decimal list-inside space-y-2 text-md leading-relaxed">
          <li>
            Kim, Mangi, Hong Xi, and Jongsun Park. "Genome-wide comparative analyses of GATA transcription factors among 19 Arabidopsis ecotype genomes: Intraspecific characteristics of GATA transcription factors." PloS one 16.5 (2021): e0252181.
          </li>
          <li>
            Kim, Mangi, et al. "Genome-wide comparative analyses of GATA transcription factors among seven Populus genomes." Scientific reports 11.1 (2021): 16578.
          </li>
          <li>
            Kim, Mangi. "Comparative analysis of amino acid sequence level in plant GATA transcription factors." Scientific Reports 14.1 (2024): 29786.
          </li>
          <li>
            Kim, Mangi. "GATA TF Class Classifier: AI-Based Functional Prediction and Taxonomic Profiling in Angiosperm GATA Transcription Factors." Biosystems. 7.1 (2017): 44598.
          </li>
          <li>
            PlantGATA: A Centralized Database for Structural, Functional, and Taxonomic Annotation of Plant GATA Transcription Factors
          </li>
        </ol>
      </section>

      {/* MainPage로 이동하는 링크 버튼 */}
      <div className="pt-8 border-t border-gray-300">
        <Link
          to="/"
          className="inline-block mt-4 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
        >
          Go to Main Page
        </Link>
      </div>
    </div>
  );
}
