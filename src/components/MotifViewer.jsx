import React from 'react';

const MotifViewer = ({ tfId }) => {
  return (
    <div className="p-4 bg-gray-50 rounded shadow text-sm">
      <p>🎯 Motif composition for TF ID: <strong>{tfId}</strong></p>
      <p>(Motif data will be shown here...)</p>
    </div>
  );
};

export default MotifViewer;