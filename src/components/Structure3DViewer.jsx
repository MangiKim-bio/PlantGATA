import React from 'react';

const Structure3DViewer = ({ tfId }) => {
  return (
    <div className="p-4 bg-gray-50 rounded shadow text-sm">
      <p>🧬 3D structure viewer for TF ID: <strong>{tfId}</strong></p>
      <p>(Structure visualization will be rendered here...)</p>
    </div>
  );
};

export default Structure3DViewer;