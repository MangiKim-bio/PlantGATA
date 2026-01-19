export default function SelectedGenomeTable({ selectedGenomes, data }) {
  if (!selectedGenomes || selectedGenomes.length === 0) {
    return (
      <div className="border p-4 rounded-md bg-white text-center text-gray-500">
        No genome selected.
      </div>
    );
  }

  /* genome별 Class A–D 개수 */
  const classCountsByGenome = (genome) => {
    const tfs = data.filter((d) => d.Genome === genome);
    const classes = ["A", "B", "C", "D"];

    const counts = {};
    classes.forEach((cls) => {
      counts[cls] = tfs.filter(
        (tf) => tf["Predicted Class"] === cls
      ).length;
    });

    return counts;
  };

  /* genome-level 대표 row */
  const selectedGenomeRows = selectedGenomes
    .map((genomeName) => data.find((d) => d.Genome === genomeName))
    .filter(Boolean);

  return (
    <div className="border p-4 rounded-md bg-white mt-8">
      <h3 className="text-xl font-semibold mb-4">
        Selected Genome Comparison
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-gray-300 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">Genome</th>
              <th className="border px-3 py-2"># of total Proteins</th>
              <th className="border px-3 py-2"># of GATA TFs</th>
              <th className="border px-3 py-2"># of GATA loci</th>
              <th className="border px-3 py-2">Class A</th>
              <th className="border px-3 py-2">Class B</th>
              <th className="border px-3 py-2">Class C</th>
              <th className="border px-3 py-2">Class D</th>
            </tr>
          </thead>

          <tbody>
            {selectedGenomeRows.map((g) => {
              const classCounts = classCountsByGenome(g.Genome);

              return (
                <tr key={g.Genome} className="hover:bg-gray-50">
                  <td className="border px-3 py-2 font-medium">
                    {g.Genome}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {g["#of total Proteins"]}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {g["#of GATA TFs"]}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {g["# of GATA loci"]}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {classCounts.A}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {classCounts.B}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {classCounts.C}
                  </td>
                  <td className="border px-3 py-2 text-right">
                    {classCounts.D}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
