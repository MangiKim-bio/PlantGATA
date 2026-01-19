import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const METRICS = [
  { key: "Length", label: "Protein Length" },
  { key: "MW(kDa)", label: "MW (kDa)" },
  { key: "PI", label: "pI" },
  { key: "Aliphatic Index", label: "Aliphatic Index" },
  { key: "GRAVY", label: "GRAVY" },
];

export default function SelectedGenomeFigure({ data }) {
  return (
    <div className="space-y-12">
      {METRICS.map(metric => (
        <div key={metric.key} className="w-full h-[320px]">
          <h3 className="text-lg font-medium mb-2">
            {metric.label}
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 10, bottom: 40 }}
            >
              <XAxis
                dataKey="Genome"
                angle={-20}
                textAnchor="end"
                interval={0}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey={metric.key}
                name={metric.label}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}
