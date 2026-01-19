import React from "react";

const SpeciesGrid = () => {
  const mockSpecies = ["Arabidopsis", "Rice", "Maize", "Tomato", "Wheat"];

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-2 text-gray-800">대표 종 목록</h3>
      <div className="grid grid-cols-2 gap-2 text-gray-700">
        {mockSpecies.map((sp, idx) => (
          <div
            key={idx}
            className="p-2 bg-gray-100 rounded hover:bg-indigo-100 transition"
          >
            {sp}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpeciesGrid;