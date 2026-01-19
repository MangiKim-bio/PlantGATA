export default function SubLoc({ tfEntry }) {
  return (
    <section className="bg-gray-50 p-4 rounded shadow">
      <h3 className="text-xl font-semibold mb-3 text-gray-700">Physicochemical Properties</h3>
      <table className="table-auto w-full text-sm text-left text-gray-700 border border-double border-gray-500">
        <thead>
          <tr>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Number of Predicted Helix</th>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>TMH region</th>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Subcellular localization</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-double border-gray-500">{tfEntry["# of Predicted Helix"]}</td>
            <td className="border border-double border-gray-500">{tfEntry["TMH region"]}</td>
            <td className="border border-double border-gray-500">{tfEntry["Subcellular localization"]}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
