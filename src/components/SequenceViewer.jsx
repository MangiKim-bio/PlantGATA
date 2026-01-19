const SequenceViewer = ({ sequence }) => {
  if (!sequence || sequence.trim() === "") {
    return (
      <div className="p-4 bg-gray-50 rounded shadow text-sm text-gray-500">
        <p>No amino acid sequence data available.</p>
      </div>
    );
  }

  // 100글자 단위로 줄바꿈 삽입
  const formattedSequence = sequence.match(/.{1,100}/g)?.join("\n");

  return (
    <div className="p-4 bg-gray-50 rounded shadow text-sm">
      <pre className="whitespace-pre-wrap break-words">{formattedSequence}</pre>
    </div>
  );
};

export default SequenceViewer;
