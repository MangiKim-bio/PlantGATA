export default function FunClass({ tfEntry }) {
  const classExplanation = {
    A: "Regulates light and brassinosteroid signaling pathways.",
    B: "Controls plant growth and floral development via HAN and LLM motifs.",
    C: "Participates in flowering time regulation through TIFY and CCT domains.",
    D: "Contributes to broader transcriptional regulatory networks via an LXXLL motif.",
  };

  const predictedClass = tfEntry["Predicted Class"];

  return (
    <section className="bg-indigo-50 p-4 rounded shadow">
      <h3 className="text-xl font-semibold mb-3 text-indigo-800">
        <i>Functional Class Prediction</i>
      </h3>

      <table className="table-auto w-full text-sm text-left text-indigo-700 border border-double border-gray-500">
        <thead>
          <tr>
            <th
              className="font-semibold border border-double border-gray-500"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Predicted Class
            </th>
            <th
              className="font-semibold border border-double border-gray-500"
              style={{ backgroundColor: "#d4f4dd" }}
            >
              Explanation
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border border-double border-gray-500">
              <span className="inline-block bg-indigo-200 text-indigo-900 text-lg font-semibold px-4 py-2 rounded-full shadow">
                {predictedClass}
              </span>
            </td>

            <td className="text-sm text-gray-600 border border-double border-gray-500">
              {classExplanation[predictedClass] || "No functional description available."}
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
