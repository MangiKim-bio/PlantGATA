export default function SigDomain({ tfEntry }) {
  return (
    <section className="bg-gray-50 p-4 rounded shadow">
      <h3 className="text-xl font-semibold mb-3 text-gray-700">Signature Domain</h3>
      {tfEntry.PfamID ? (
        <div className="overflow-auto">
          <table className="min-w-full text-sm text-left text-gray-700 border border-double border-gray-500">
            <thead className="bg-gray-200 text-gray-800 border border-double border-gray-500">
              <tr>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Database</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Entry ID</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Pfam Description</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Domain sequences</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Start</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>End</th>
                <th className="px-2 py-1 border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>E-value</th>
              </tr>
            </thead>
            <tbody>
              {tfEntry.PfamID.split(";").map((_, idx) => (
                <tr key={idx} className="odd:bg-white even:bg-gray-50">
                  <td className="px-2 py-1 border border-double border-gray-500">Pfam</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry.PfamID?.split(";")[idx]?.trim()}</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry.PfamDescription?.split(";")[idx]?.trim()}</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry["domain sequences"].split(";")[idx]?.trim()}</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry.PfamStart?.split(";")[idx]?.trim()}</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry.PfamEnd?.split(";")[idx]?.trim()}</td>
                  <td className="px-2 py-1 border border-double border-gray-500">{tfEntry.Evalue?.split(";")[idx]?.trim()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600">No signature domain data available.</p>
      )}
    </section>
  );
}
