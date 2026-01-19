export default function GATAType({ tfEntry }) {
  return (
    <section className="bg-gray-50 p-4 rounded shadow">
      <h3 className="text-xl font-semibold mb-3 text-gray-700"><i>Detail Information of GATA domain</i></h3>
      <table className="table-auto w-full text-sm text-left text-gray-700 border border-double border-gray-500">
        <thead>
          <tr>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>Number of GATA domains</th>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>GATA domain sequences</th>
            <th className="font-semibold border border-double border-gray-500" style={{ backgroundColor: "#d4f4dd" }}>GATA zinc finger type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-double border-gray-500">{tfEntry["# of GATA domains"]}</td>
            <td className="border border-double border-gray-500">{tfEntry["GATA domain sequences"]}</td>
            <td className="border border-double border-gray-500">{tfEntry["GATA domain type"]}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
