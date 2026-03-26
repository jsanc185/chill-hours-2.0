import { useState, useMemo } from 'react';
import {
  STATIONS, SEASONS, HOURS_GOALS, PORTIONS_GOALS,
} from '../data/chillData';

const DISTRICTS = ['All', 'Stevenson', 'Homeland', 'Kern Lake', 'Buena Vista'];
const PHASES = ['All', 'Phase 1', 'Phase 4', 'Phase 5', 'Homeland', 'Kern Lake', 'Buena Vista'];
const VARIETY_KEYS = ['maleKerm', 'femaleKerm', 'maleGH', 'femaleGH'];
const VARIETY_LABELS = {
  maleKerm:   'Male Kerm',
  femaleKerm: 'Female Kerm',
  maleGH:     'Male GH',
  femaleGH:   'Female GH',
};

function PctBadge({ pct }) {
  if (pct == null) return <span className="text-gray-300">—</span>;
  let cls = '';
  if (pct >= 100) cls = 'bg-emerald-100 text-emerald-700';
  else if (pct >= 90) cls = 'bg-amber-100 text-amber-700';
  else cls = 'bg-red-100 text-red-600';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${cls}`}>
      {pct}%
    </span>
  );
}

function FilterButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
        active
          ? 'bg-[#2d5016] text-white border-[#2d5016]'
          : 'bg-white text-gray-600 border-gray-300 hover:border-[#2d5016] hover:text-[#2d5016]'
      }`}
    >
      {label}
    </button>
  );
}

export default function StationTable() {
  const [metric, setMetric] = useState('hours');
  const [season, setSeason] = useState('2025-26');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [phaseFilter, setPhaseFilter] = useState('All');

  const filtered = useMemo(() => {
    return STATIONS.filter((s) => {
      const districtOk = districtFilter === 'All' || s.district === districtFilter;
      const phaseOk = phaseFilter === 'All' || s.phase === phaseFilter;
      return districtOk && phaseOk;
    });
  }, [districtFilter, phaseFilter]);

  const goals = metric === 'hours' ? HOURS_GOALS : PORTIONS_GOALS;
  const unit = metric === 'hours' ? 'hrs' : 'pts';

  return (
    <section>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-lg font-bold text-[#2d5016]">Station Detail</h2>
        {/* Metric Toggle */}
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

      {/* Filters Row */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="flex flex-wrap gap-4 items-start">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Season</p>
            <div className="flex gap-2">
              {SEASONS.map((s) => (
                <FilterButton key={s} label={s} active={season === s} onClick={() => setSeason(s)} />
              ))}
            </div>
          </div>
          <div className="w-px bg-gray-100 self-stretch hidden sm:block" />
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">District</p>
            <div className="flex gap-2 flex-wrap">
              {DISTRICTS.map((d) => (
                <FilterButton
                  key={d}
                  label={d}
                  active={districtFilter === d}
                  onClick={() => { setDistrictFilter(d); setPhaseFilter('All'); }}
                />
              ))}
            </div>
          </div>
          <div className="w-px bg-gray-100 self-stretch hidden sm:block" />
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Phase (STV)</p>
            <div className="flex gap-2 flex-wrap">
              {['All', 'Phase 1', 'Phase 4', 'Phase 5'].map((p) => (
                <FilterButton
                  key={p}
                  label={p}
                  active={phaseFilter === p}
                  onClick={() => setPhaseFilter(p)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#2d5016] text-white">
                <th className="px-4 py-3 text-left font-semibold w-28">Station</th>
                <th className="px-3 py-3 text-left font-semibold text-xs">District</th>
                <th className="px-3 py-3 text-left font-semibold text-xs">Phase</th>
                {/* Season value */}
                <th className="px-3 py-3 text-center font-semibold">
                  <span className="bg-[#c8a951] text-[#2d5016] px-2 py-0.5 rounded text-xs font-bold">
                    {season}
                  </span>
                </th>
                {SEASONS.filter((s) => s !== season).map((s) => (
                  <th key={s} className="px-3 py-3 text-center font-semibold text-xs opacity-80">
                    {s}
                  </th>
                ))}
                {metric === 'hours' && (
                  <th className="px-3 py-3 text-center font-semibold text-xs">
                    Hrs &lt;45°F
                  </th>
                )}
                {/* % of Goal columns */}
                {VARIETY_KEYS.map((v) => (
                  <th key={v} className="px-3 py-3 text-center font-semibold text-xs">
                    {VARIETY_LABELS[v]}
                    <br />
                    <span className="opacity-70 font-normal">goal: {goals[v]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((station, idx) => {
                const value = metric === 'hours'
                  ? station.chillHours[season]
                  : station.chillPortions[season];
                const otherSeasons = SEASONS.filter((s) => s !== season);
                const goalPcts = metric === 'hours'
                  ? station.hoursGoalPct
                  : station.portionsGoalPct;

                return (
                  <tr
                    key={station.id}
                    className={`border-t border-gray-100 hover:bg-[#f5f9f0] transition-colors ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="px-4 py-2.5 font-bold text-[#2d5016]">{station.name}</td>
                    <td className="px-3 py-2.5 text-gray-500 text-xs">{station.district}</td>
                    <td className="px-3 py-2.5 text-gray-500 text-xs">{station.phase}</td>
                    {/* Current selected season value */}
                    <td className="px-3 py-2.5 text-center font-bold text-gray-800">
                      {value != null ? value : <span className="text-gray-300">—</span>}
                      <span className="text-gray-400 text-xs ml-0.5">{value != null ? unit : ''}</span>
                    </td>
                    {/* Other seasons */}
                    {otherSeasons.map((s) => {
                      const v = metric === 'hours'
                        ? station.chillHours[s]
                        : station.chillPortions[s];
                      return (
                        <td key={s} className="px-3 py-2.5 text-center text-gray-500">
                          {v != null ? v : <span className="text-gray-300">—</span>}
                        </td>
                      );
                    })}
                    {/* Hrs < 45 */}
                    {metric === 'hours' && (
                      <td className="px-3 py-2.5 text-center text-gray-600">
                        {station.hrsBelow45 != null ? station.hrsBelow45 : '—'}
                      </td>
                    )}
                    {/* % of goal badges */}
                    {VARIETY_KEYS.map((v) => (
                      <td key={v} className="px-3 py-2.5 text-center">
                        <PctBadge pct={goalPcts[v]} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 flex items-center gap-4 text-xs text-gray-500 flex-wrap">
          <span className="font-medium text-gray-700">% of Goal:</span>
          <span className="flex items-center gap-1">
            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">≥ 100%</span>
            <span>At or above goal</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold">90–99%</span>
            <span>Near goal</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-semibold">&lt; 90%</span>
            <span>Below goal</span>
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-2">
        Showing {filtered.length} of {STATIONS.length} stations
      </p>
    </section>
  );
}
