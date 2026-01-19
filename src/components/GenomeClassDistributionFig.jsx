import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const CLASSES = ["A", "B", "C", "D"];

export default function GenomeClassDistributionFig({
  selectedGenomes,
  data,
  valueKey,
  title,
}) {
  if (!selectedGenomes || selectedGenomes.length === 0) return null;

  /* 전체 category 목록 */
  const allCategories = Array.from(
    new Set(
      data.flatMap((d) =>
        (d[valueKey] || "")
          .split(";")
          .map((v) => v.trim())
          .filter(Boolean)
      )
    )
  );

  const chartData = selectedGenomes.map((genome) => {
    const genomeTFs = data.filter((d) => d.Genome === genome);
    const row = { Genome: genome };

    allCategories.forEach((cat) => (row[cat] = 0));

    genomeTFs.forEach((tf) => {
      (tf[valueKey] || "")
        .split(";")
        .map((v) => v.trim())
        .filter(Boolean)
        .forEach((v) => {
          row[v] += 1;
        });
    });

    return row;
  });

  return (
    <div>
      <h4 className="text-lg font-semibold text-center mb-4">
        {title}
      </h4>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData} stackOffset="expand">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Genome" />
          <YAxis tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
          <Tooltip />
          <Legend />

          {allCategories.map((cat, idx) => (
            <Bar
              key={cat}
              dataKey={cat}
              stackId="a"
              fill={`hsl(${(idx * 50) % 360},70%,60%)`}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
