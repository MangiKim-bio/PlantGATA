import React from "react";

const TaxonomicTree = () => {
  return (
    <div className="bg-white p-4 rounded shadow text-sm">
      <h3 className="text-lg font-semibold mb-2 text-gray-800">계통수 (예시)</h3>
      <ul className="pl-4 list-disc space-y-1 text-gray-700">
        <li>Angiosperms
          <ul className="pl-4 list-disc">
            <li>Asteraceae</li>
            <li>Fabaceae</li>
            <li>Poaceae</li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default TaxonomicTree;