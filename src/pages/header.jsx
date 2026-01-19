import { Link } from "react-router-dom";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HeaderTabsList() {
  return (
    <header
      style={{
        backgroundColor: "#d4f4dd",
        minHeight: "120px",
        padding: "1.5rem 2rem",
        position: "relative",
      }}
    >
      {/* 좌측 로고 */}
      <img
        src="/images_2/로고.png"
        alt="Plant GATA Logo"
        className="h-16 w-auto absolute left-2 top-1/2 -translate-y-1/2"
      />

      {/* 중앙 제목 */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-900 text-center">
        Plant GATA Transcription Factor Database
      </h1>

      {/* 탭 메뉴 */}
      <div className="mt-6 flex justify-center">
        <TabsList className="flex gap-6 flex-wrap">

          {/* Home */}
          <TabsTrigger value="intro" asChild>
            <Link
              to="/"
              title="Home 페이지로 이동"
              className="block px-4 py-2 rounded-md text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition"
            >
              Home
            </Link>
          </TabsTrigger>

          {/* Plant GATA TFs */}
          <TabsTrigger value="species" className="relative group">
            <Link
              to="/genome"
              title="Genome List Browser"
              className="block px-4 py-2 rounded-md text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition"
            >
              Plant GATA TFs
            </Link>
            <div className="absolute left-0 mt-2 w-72 bg-white border rounded-md shadow-lg
                            opacity-0 group-hover:opacity-100
                            pointer-events-none group-hover:pointer-events-auto
                            transition z-50">
              <Link
                to="/genome"
                className="block px-4 py-2 text-sm hover:bg-indigo-50"
              >
                Genome List Browser
              </Link>
              <Link
                to="/genome/comparison"
                className="block px-4 py-2 text-sm hover:bg-indigo-50"
              >
                GATA Comparison Browser
              </Link>
            </div>
          </TabsTrigger>

          {/* Known GATA TFs */}
          <TabsTrigger value="search" className="relative group">
            <Link
              to="/known-gata"
              className="block px-4 py-2 rounded-md text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition"
            >
              Known GATA TFs
            </Link>
            <div className="absolute left-0 mt-2 w-72 bg-white border rounded-md shadow-lg
                            opacity-0 group-hover:opacity-100
                            pointer-events-none group-hover:pointer-events-auto
                            transition z-50">
              <Link
                to="/known-gata/biological-function"
                className="block px-4 py-2 text-sm hover:bg-indigo-50"
              >
                Biological Function Resource Browser
              </Link>
              <Link
                to="/known-gata/well-curated"
                className="block px-4 py-2 text-sm hover:bg-indigo-50"
              >
                Well-curated Resource Browser
              </Link>
              <Link
                to="/known-gata/genome-wide"
                className="block px-4 py-2 text-sm hover:bg-indigo-50"
              >
                Genome-wide Identification Resource Browser
              </Link>
            </div>
          </TabsTrigger>

          {/* Contact */}
          <TabsTrigger value="contact" asChild>
            <Link
              to="/contact"
              title="Contact 페이지로 이동"
              className="block px-4 py-2 rounded-md text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition"
            >
              Contact
            </Link>
          </TabsTrigger>

        </TabsList>
      </div>
    </header>
  );
}
