import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { SUMMARY_GROUPS, HOURS_GOALS } from '../data/chillData';

// Approximate monthly accumulation trend data (hours only — from PDF chart data)
// Interpolated from Nov 1 start through Feb 28 end
const TREND_DATA = [
  { month: 'Nov 1',   '2025-26': 0,   '2024-25': 0,   '2023-24': 0 },
  { month: 'Dec 1',   '2025-26': 220, '2024-25': 230, '2023-24': 110 },
  { month: 'Jan 1',   '2025-26': 540, '2024-25': 560, '2023-24': 310 },
  { month: 'Feb 1',   '2025-26': 810, '2024-25': 820, '2023-24': 530 },
  { month: 'Feb 28',  '2025-26': 976, '2024-25': 976, '2023-24': 730 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
      <p className="font-bold text-[#2d5016] mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-600">{entry.name}:</span>
          <span className="font-semibold">{entry.value}</span>
          <span className="text-gray-400 text-xs">hrs</span>
        </div>
      ))}
    </div>
  );
};

export default function TrendChart() {
  return (
    <section>
      <h2 className="text-lg font-bold text-[#2d5016] mb-4">Accumulation Trend (Avg. STV All)</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <p className="text-xs text-gray-500 mb-4">
          Seasonal chill hour accumulation from Nov 1 through Feb 28 — comparing all three seasons
        </p>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={TREND_DATA} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#555' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 1100]} tick={{ fontSize: 11, fill: '#555' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
              formatter={(value) => <span style={{ color: '#444' }}>{value}</span>}
            />
            <ReferenceLine
              y={HOURS_GOALS.maleKerm}
              stroke="#c8a951"
              strokeDasharray="5 3"
              strokeWidth={2}
              label={{ value: `Goal: ${HOURS_GOALS.maleKerm}`, position: 'insideTopRight', fontSize: 11, fill: '#c8a951' }}
            />
            <Line
              type="monotone"
              dataKey="2025-26"
              stroke="#2d5016"
              strokeWidth={3}
              dot={{ r: 4, fill: '#2d5016' }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="2024-25"
              stroke="#6b8f47"
              strokeWidth={2}
              strokeDasharray="5 3"
              dot={{ r: 3, fill: '#6b8f47' }}
            />
            <Line
              type="monotone"
              dataKey="2023-24"
              stroke="#a8b89a"
              strokeWidth={2}
              strokeDasharray="2 4"
              dot={{ r: 3, fill: '#a8b89a' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
