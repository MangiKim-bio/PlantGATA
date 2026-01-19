import React from 'react';

const ReferenceList = ({ speciesId }) => {
  return (
    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 bg-gray-50 p-4 rounded shadow">
      {/* Sample references, replace with real ones */}
      <li>Author A et al. (2021). GATA TF analysis in {speciesId}. *Plant Journal*.</li>
      <li>Author B et al. (2019). Functional genomics of GATA genes. *BMC Genomics*.</li>
    </ul>
  );
};

export default ReferenceList;