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

export default function GenomeClassStatsFig({
  selectedGenomes,
  data,
  valueKey,
  title,
  unit = "",
}) {
  if (!selectedGenomes || selectedGenomes.length === 0) return null;

  const chartData = selectedGenomes.map((genome) => {
    const genomeTFs = data.filter((d) => d.Genome === genome);

    const row = { Genome: genome };

    CLASSES.forEach((cls) => {
      const tfs = genomeTFs.filter(
        (tf) => tf["Predicted Class"] === cls
      );

      row[cls] =
        tfs.length === 0
          ? 0
          : tfs.reduce(
              (sum, tf) => sum + Number(tf[valueKey] || 0),
              0
            ) / tfs.length;
    });

    return row;
  });

  return (
    <div>
      <h4 className="text-lg font-semibold text-center mb-4">
        {title}
      </h4>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Genome" />
          <YAxis />
          <Tooltip formatter={(v) => `${v.toFixed(2)}${unit}`} />
          <Legend />

          <Bar dataKey="A" fill="#8884d8" />
          <Bar dataKey="B" fill="#82ca9d" />
          <Bar dataKey="C" fill="#ffc658" />
          <Bar dataKey="D" fill="#ff7f50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
