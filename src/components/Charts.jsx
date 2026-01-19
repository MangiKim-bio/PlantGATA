import { ResponsiveContainer, PieChart as RPieChart, Pie, Cell, BarChart as RBarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"];

export function PieChart({ title, data }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RPieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </RPieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChart({ title, data }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <RBarChart data={data}>
          <XAxis
            dataKey="name"
            interval={0}
            angle={-45}
            textAnchor="end"
            height={120}
            tick={{ fontSize: 12 }}
          />
          <YAxis />
          <Tooltip />
          {/* 필요 없다면 제거 가능 */}
          {/* <Legend /> */}
          <Bar dataKey="value" fill="#4f46e5" />
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
}