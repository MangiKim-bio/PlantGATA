import React from "react";

const DownloadPanel = () => {
  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">다운로드 옵션</h3>
      <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
        <li>
          전체 GATA TF 서열 (FASTA) – <a href="#" className="text-indigo-600 underline">다운로드</a>
        </li>
        <li>
          분류 결과 (CSV) – <a href="#" className="text-indigo-600 underline">다운로드</a>
        </li>
        <li>
          종별 통계 요약 – <a href="#" className="text-indigo-600 underline">다운로드</a>
        </li>
      </ul>
    </div>
  );
};

export default DownloadPanel;