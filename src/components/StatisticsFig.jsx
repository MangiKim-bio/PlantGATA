import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  CartesianGrid, Scatter
} from "recharts";

export default function StatisticsFig({ tfList }) {
  if (!tfList || tfList.length === 0) return null;

  const classes = ["A", "B", "C", "D"];
  const colors = [
    "#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#a4de6c", "#d0ed57",
    "#8dd1e1", "#a28fd0", "#ff6f91", "#ffb347", "#ffa500"
  ];

  /* 클래스별 평균 계산 + 개별 데이터 준비 (0개도 포함) */
  const calculateStats = (key) => {
    const chartData = [];
    const scatterData = [];

    classes.forEach((cls) => {
      const filtered = tfList.filter((tf) => tf["Predicted Class"] === cls);
      const avg =
        filtered.length === 0
          ? 0
          : filtered.reduce((sum, tf) => sum + Number(tf[key] || 0), 0) / filtered.length;

      chartData.push({ Class: cls, value: avg });

      filtered.forEach((tf) => {
        scatterData.push({ Class: cls, value: Number(tf[key] || 0) });
      });
    });

    return { chartData, scatterData };
  };

  /* Subcellular localization 리스트 */
  const allSubcellular = Array.from(
    new Set(tfList.map((tf) => tf["Subcellular localization"] || "Unknown"))
  );

  /* PfamDescription 리스트 */
  const allPfamDesc = Array.from(
    new Set(
      tfList.flatMap(tf =>
        (tf["PfamDescription"] || "")
          .split(";")
          .map(d => d.trim())
      )
    )
  );

  /* GATA domain type 리스트 */
  const allGataTypes = Array.from(
    new Set(
      tfList.flatMap(tf =>
        (tf["GATA domain type"] || "")
          .split(";")
          .map(d => d.trim())
      )
    )
  );

  return (
    <div className="mt-12">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center"><i>Class-wise statistics</i></h2>
      <div className="grid grid-cols-2 gap-8">

        {/* 기본 속성 */}
        {["Length", "MW(kDa)", "PI", "Aliphatic Index", "GRAVY", "# of Predicted Helix"].map(
          (key, idx) => {
            const { chartData, scatterData } = calculateStats(key);

            return (
              <div key={key}>
                <h4 className="text-md font-medium mb-2 text-center">{key}</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="Class" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill={colors[idx % colors.length]} name="Average" />
                    <Scatter
                      data={scatterData}
                      fill="#000000"
                      name="Individual TFs"
                    />
                    <Legend />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            );
          }
        )}

        {/* Subcellular localization 분포 */}
        <div className="col-span-1">
          <h4 className="text-md font-medium mb-2 text-center">Subcellular Localization Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={classes.map((cls) => {
                const filtered = tfList.filter(tf => tf["Predicted Class"] === cls);
                const locCounts = {};

                // 0개도 포함
                allSubcellular.forEach(loc => locCounts[loc] = 0);

                filtered.forEach((tf) => {
                  const loc = tf["Subcellular localization"] || "Unknown";
                  locCounts[loc] = (locCounts[loc] || 0) + 1;
                });

                return { Class: cls, ...locCounts };
              })}
              stackOffset="expand"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Class" />
              <YAxis tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
              <Tooltip formatter={(value) => `${value}`} />
              <Legend />
              {allSubcellular.map((loc, idx) => (
                <Bar key={loc} dataKey={loc} stackId="a" fill={colors[idx % colors.length]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* # of CDS / Exons */}
        <div className="col-span-1">
          <h4 className="text-md font-medium mb-2 text-center"># of Exons in CDS</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={calculateStats("# of CDS").chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Class" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ffa500" name="Average" />
              <Scatter
                data={calculateStats("# of CDS").scatterData}
                fill="#000000"
                name="Individual TFs"
              />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pfam domain distribution */}
        <div className="col-span-1">
          <h4 className="text-md font-medium mb-2 text-center">Pfam Domain Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={classes.map((cls) => {
                const filtered = tfList.filter(tf => tf["Predicted Class"] === cls);
                const counts = {};

                // 모든 PfamDesc 초기값 0
                allPfamDesc.forEach(desc => counts[desc] = 0);

                filtered.forEach((tf) => {
                  const descs = (tf["PfamDescription"] || "").split(";").map(d => d.trim());
                  descs.forEach(desc => {
                    if (desc) counts[desc] = (counts[desc] || 0) + 1;
                  });
                });

                return { Class: cls, ...counts };
              })}
              stackOffset="expand"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Class" />
              <YAxis tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
              <Tooltip formatter={(value) => value} />
              <Legend />
              {allPfamDesc.map((desc, idx) => (
                <Bar key={desc} dataKey={desc} stackId="a" fill={colors[idx % colors.length]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* # of GATA domains */}
        <div className="col-span-1">
          <h4 className="text-md font-medium mb-2 text-center"># of GATA Domains</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={calculateStats("# of GATA domains").chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Class" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ff6f91" name="Average" />
              <Scatter
                data={calculateStats("# of GATA domains").scatterData}
                fill="#000000"
                name="Individual TFs"
              />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* GATA domain type 분포 */}
        <div className="col-span-2">
          <h4 className="text-md font-medium mb-2 text-center">GATA Domain Type Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={classes.map((cls) => {
                const filtered = tfList.filter(tf => tf["Predicted Class"] === cls);
                const counts = {};

                // 모든 GATA type 초기값 0
                allGataTypes.forEach(t => counts[t] = 0);

                filtered.forEach((tf) => {
                  (tf["GATA domain type"] || "")
                    .split(";")
                    .map(t => t.trim())
                    .forEach(t => {
                      if (t) counts[t] = (counts[t] || 0) + 1;
                    });
                });

                return { Class: cls, ...counts };
              })}
              stackOffset="expand"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Class" />
              <YAxis tickFormatter={v => `${(v * 100).toFixed(0)}%`} />
              <Tooltip formatter={v => v} />
              <Legend />
              {allGataTypes.map((t, idx) => (
                <Bar key={t} dataKey={t} stackId="a" fill={colors[idx % colors.length]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}
