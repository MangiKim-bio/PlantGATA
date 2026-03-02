export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: '#d4f4dd' }} // 표 색상과 동일한 연한 녹색
      className="text-indigo-800 text-sm py-4 mt-8 border-t border-indigo-300"
    >
      <div className="max-w-7xl mx-auto px-4 text-center leading-relaxed">
        <p><b><i>©2026–Present PlantGATA</i></b></p>
        <p><b><i>Last Updated: 2026-03-02</i></b></p>
      </div>
    </footer>
  );
}
