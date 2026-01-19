import React, { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid
} from "recharts";

export default function GenomeComparisonFig({ selectedGenomes, data }) {
  if (!selectedGenomes || selectedGenomes.length === 0) {
    return (
      <div className="mt-6 text-center text-gray-500">
        Select genomes to see comparison plots.
      </div>
    );
  }

  const classes = ["A", "B", "C", "D"];
  const classColors = {
    A: "#8884d8",
    B: "#82ca9d",
    C: "#ffc658",
    D: "#ff7f50",
  };

  /* genome → TF list */
  const genomeTFMap = useMemo(() => {
    const map = {};
    selectedGenomes.forEach((g) => {
      map[g] = data.filter(d => d.Genome === g);
    });
    return map;
  }, [selectedGenomes, data]);

  /* 1️⃣ 총 GATA TF 수 */
  const totalTFData = useMemo(() => {
    return selectedGenomes.map(g => ({
      Genome: g,
      Count: genomeTFMap[g].length,
    }));
  }, [genomeTFMap, selectedGenomes]);

  /* 2️⃣ Class A–D 구성 */
  const classCompositionData = useMemo(() => {
    return selectedGenomes.map(g => {
      const tfs = genomeTFMap[g];
      const row = { Genome: g };

      classes.forEach(cls => {
        row[cls] = tfs.filter(tf => tf["Predicted Class"] === cls).length;
      });
      return row;
    });
  }, [genomeTFMap, selectedGenomes]);

  /* 3️⃣ 평균 protein length (class-wise) */
  const avgLengthData = useMemo(() => {
    return selectedGenomes.map(g => {
      const tfs = genomeTFMap[g];
      const row = { Genome: g };

      classes.forEach(cls => {
        const filtered = tfs.filter(tf => tf["Predicted Class"] === cls);
        row[cls] =
          filtered.length === 0
            ? 0
            : filtered.reduce((s, tf) => s + Number(tf.Length || 0), 0) /
              filtered.length;
      });
      return row;
    });
  }, [genomeTFMap, selectedGenomes]);

  return (
    <div className="mt-12 space-y-12">

      {/* 1️⃣ Total GATA TFs */}
      <div>
        <h3 className="text-lg font-semibold text-center mb-3">
          Total GATA TFs per Genome
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={totalTFData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Genome" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Count" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 2️⃣ Class composition */}
      <div>
        <h3 className="text-lg font-semibold text-center mb-3">
          Class Composition of GATA TFs
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={classCompositionData} stackOffset="expand">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Genome" />
            <YAxis tickFormatter={v => `${(v * 100).toFixed(0)}%`} />
            <Tooltip />
            <Legend />
            {classes.map(cls => (
              <Bar
                key={cls}
                dataKey={cls}
                stackId="a"
                fill={classColors[cls]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 3️⃣ Average protein length */}
      <div>
        <h3 className="text-lg font-semibold text-center mb-3">
          Average Protein Length by Class
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={avgLengthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Genome" />
            <YAxis />
            <Tooltip />
            <Legend />
            {classes.map(cls => (
              <Bar
                key={cls}
                dataKey={cls}
                fill={classColors[cls]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
