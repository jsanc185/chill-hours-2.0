import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { SUMMARY_GROUPS, HOURS_GOALS, PORTIONS_GOALS } from '../data/chillData';

const SEASON_COLORS = ['#2d5016', '#6b8f47', '#a8b89a'];
const SEASONS = ['2025-26', '2024-25', '2023-24'];

const CustomTooltip = ({ active, payload, label, metric }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
      <p className="font-bold text-[#2d5016] mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-600">{entry.name}:</span>
          <span className="font-semibold">{entry.value != null ? entry.value : '—'}</span>
          <span className="text-gray-400 text-xs">{metric === 'hours' ? 'hrs' : 'pts'}</span>
        </div>
      ))}
    </div>
  );
};

const CHART_LABEL = {
  phase1: 'STV Phase 1',
  phase4: 'STV Phase 4',
  phase5: 'STV Phase 5',
};

function buildChartData(metric) {
  return SUMMARY_GROUPS.map((g) => ({
    name: CHART_LABEL[g.id] ?? g.label.replace('Avg. ', ''),
    '2025-26': g[metric === 'hours' ? 'chillHours' : 'chillPortions']['2025-26'],
    '2024-25': g[metric === 'hours' ? 'chillHours' : 'chillPortions']['2024-25'],
    '2023-24': g[metric === 'hours' ? 'chillHours' : 'chillPortions']['2023-24'],
  }));
}

export default function ComparisonCharts() {
  const [metric, setMetric] = useState('hours');

  const data = buildChartData(metric);
  const goal = metric === 'hours' ? HOURS_GOALS.maleKerm : PORTIONS_GOALS.maleKerm;
  const yDomain = metric === 'hours' ? [0, 1200] : [0, 80];
  const yLabel = metric === 'hours' ? 'Chill Hours' : 'Chill Portions';

  return (
    <section>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-lg font-bold text-[#2d5016]">3-Season Comparison</h2>
        <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
          <button
            onClick={() => setMetric('hours')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              metric === 'hours'
                ? 'bg-[#2d5016] text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Chill Hours
          </button>
          <button
            onClick={() => setMetric('portions')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              metric === 'portions'
                ? 'bg-[#2d5016] text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Chill Portions
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <p className="text-xs text-gray-500 mb-4">
          {yLabel} by district/phase group — dashed line shows primary goal ({goal})
        </p>
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={data} margin={{ top: 8, right: 20, left: 0, bottom: 8 }} barGap={2} barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#555' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={yDomain}
              tick={{ fontSize: 11, fill: '#555' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip metric={metric} />} cursor={{ fill: '#f5f5f5' }} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
              formatter={(value) => <span style={{ color: '#444' }}>{value}</span>}
            />
            <ReferenceLine
              y={goal}
              stroke="#c8a951"
              strokeDasharray="5 3"
              strokeWidth={2}
              label={{ value: `Goal: ${goal}`, position: 'insideTopRight', fontSize: 11, fill: '#c8a951' }}
            />
            {SEASONS.map((season, i) => (
              <Bar
                key={season}
                dataKey={season}
                fill={SEASON_COLORS[i]}
                radius={[3, 3, 0, 0]}
                maxBarSize={40}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
