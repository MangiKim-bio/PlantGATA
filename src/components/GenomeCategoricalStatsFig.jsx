import React, { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid
} from "recharts";

const COLORS = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7f50",
  "#8dd1e1"
];

/* ===== Pfam domain major grouping ===== */
const PFAM_MAJOR_DOMAINS = [
  "GATA zinc finger",
  "TIFY domain",
  "CCT motif",
  "ASX homology domain",
  "Other domains"
];

function mapPfamToMajor(desc) {
  if (!desc) return "Other domains";
  const d = desc.toLowerCase();

  if (d.includes("gata")) return "GATA zinc finger";
  if (d.includes("tify")) return "TIFY domain";
  if (d.includes("cct")) return "CCT motif";
  if (d.includes("asx")) return "ASX homology domain";

  return "Other domains";
}

export default function GenomeCategoricalStatsFig({
  selectedGenomes,
  data,
  valueKey,
  title
}) {
  const categories = useMemo(() => {
    if (valueKey === "PfamDescription") {
      return PFAM_MAJOR_DOMAINS;
    }

    return Array.from(
      new Set(
        data.flatMap(d =>
          (d[valueKey] || "Unknown")
            .split(";")
            .map(v => v.trim())
            .filter(Boolean)
        )
      )
    );
  }, [data, valueKey]);

  const chartData = useMemo(() => {
    return selectedGenomes.map(genome => {
      const row = { Genome: genome };

      categories.forEach(c => (row[c] = 0));

      data
        .filter(d => d.Genome === genome)
        .forEach(d => {
          let values = [];

          if (valueKey === "PfamDescription") {
            values = (d.PfamDescription || "")
              .split(";")
              .map(v => mapPfamToMajor(v));
          } else {
            values = (d[valueKey] || "Unknown")
              .split(";")
              .map(v => v.trim());
          }

          values.forEach(v => {
            if (v && row[v] !== undefined) {
              row[v] += 1;
            }
          });
        });

      return row;
    });
  }, [selectedGenomes, data, categories, valueKey]);

  if (chartData.length === 0) return null;

  return (
    <div className="mt-14">
      <h3 className="text-lg font-semibold text-center mb-4">
        {title}
      </h3>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData} stackOffset="expand">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Genome" />
          <YAxis tickFormatter={v => `${(v * 100).toFixed(0)}%`} />
          <Tooltip />
          <Legend />
          {categories.map((c, idx) => (
            <Bar
              key={c}
              dataKey={c}
              stackId="a"
              fill={COLORS[idx % COLORS.length]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
