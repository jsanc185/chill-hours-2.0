import { useState } from 'react';
import { SUMMARY_GROUPS, SEASONS, HOURS_GOALS, PORTIONS_GOALS } from '../data/chillData';

const SEASON_DOT = {
  '2025-26': 'bg-[#c8a951]',
  '2024-25': 'bg-[#c8a951]/60',
  '2023-24': 'bg-[#c8a951]/30',
};

function pctColor(pct) {
  if (pct == null) return 'text-gray-400';
  if (pct >= 100) return 'text-emerald-600 font-semibold';
  if (pct >= 90) return 'text-amber-500 font-semibold';
  return 'text-red-500 font-semibold';
}

function GoalBar({ value, goal, color }) {
  const pct = goal ? Math.min((value / goal) * 100, 110) : 0;
  return (
    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
      <div
        className={`h-1.5 rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function CardBody({ group }) {
  const currentHours = group.chillHours['2025-26'];
  const currentPortions = group.chillPortions['2025-26'];
  const hoursPct = HOURS_GOALS.maleKerm
    ? Math.round((currentHours / HOURS_GOALS.maleKerm) * 100)
    : null;
  const portionsPct = PORTIONS_GOALS.maleKerm
    ? Math.round((currentPortions / PORTIONS_GOALS.maleKerm) * 100)
    : null;

  return (
    <>
      {/* Current season big numbers */}
      <div className="flex gap-4 mb-3">
        <div className="flex-1">
          <p className="text-xs text-gray-500 mb-0.5">Chill Hours</p>
          <p className="text-2xl font-bold text-gray-800">{currentHours ?? '—'}</p>
          <GoalBar
            value={currentHours}
            goal={HOURS_GOALS.maleKerm}
            color={hoursPct >= 100 ? 'bg-emerald-500' : hoursPct >= 90 ? 'bg-amber-400' : 'bg-red-400'}
          />
          <p className={`text-xs mt-1 ${pctColor(hoursPct)}`}>
            {hoursPct != null ? `${hoursPct}% of goal (${HOURS_GOALS.maleKerm})` : ''}
          </p>
        </div>
        <div className="w-px bg-gray-100" />
        <div className="flex-1">
          <p className="text-xs text-gray-500 mb-0.5">Chill Portions</p>
          <p className="text-2xl font-bold text-gray-800">{currentPortions ?? '—'}</p>
          <GoalBar
            value={currentPortions}
            goal={PORTIONS_GOALS.maleKerm}
            color={portionsPct >= 100 ? 'bg-emerald-500' : portionsPct >= 90 ? 'bg-amber-400' : 'bg-red-400'}
          />
          <p className={`text-xs mt-1 ${pctColor(portionsPct)}`}>
            {portionsPct != null ? `${portionsPct}% of goal (${PORTIONS_GOALS.maleKerm})` : ''}
          </p>
        </div>
      </div>

      {/* Prior season comparison */}
      <div className="border-t border-gray-100 pt-2 space-y-1">
        {SEASONS.slice(1).map((season) => (
          <div key={season} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-gray-500">
              <span className={`w-1.5 h-1.5 rounded-full inline-block shrink-0 ${SEASON_DOT[season]}`} />
              <span>{season}</span>
            </div>
            <div className="tabular-nums text-gray-500 flex items-center gap-1">
              <span className="text-gray-700 font-medium">{group.chillHours[season] ?? '—'}</span>
              <span className="text-gray-400">hrs</span>
              <span className="text-gray-300 mx-0.5">·</span>
              <span className="text-gray-700 font-medium">{group.chillPortions[season] ?? '—'}</span>
              <span className="text-gray-400">pts</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function SummaryCard({ group }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
      <h3 className="text-sm font-bold text-[#2d5016] uppercase tracking-wide mb-3">
        {group.label}
      </h3>
      <CardBody group={group} />
    </div>
  );
}

function StevensonCard({ group, expanded, onToggle, phaseGroups }) {
  return (
    <>
      {/* Parent Stevenson card */}
      <div
        className={`bg-white rounded-xl shadow-sm border p-4 transition-shadow cursor-pointer select-none
          ${expanded
            ? 'border-[#2d5016] shadow-md ring-1 ring-[#2d5016]/20'
            : 'border-[#2d5016]/40 hover:shadow-md hover:border-[#2d5016]'
          }`}
        onClick={onToggle}
        role="button"
        aria-expanded={expanded}
      >
        {/* Header with title, badge, and chevron */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#2d5016] uppercase tracking-wide">
              Stevenson
            </h3>
            <span className="text-[10px] text-[#6b8f47] font-medium mt-0.5 inline-block">
              Ph 1 · 4 · 5 avg
            </span>
          </div>
          <span
            className={`mt-0.5 text-[#2d5016]/60 transition-transform duration-200 ${expanded ? 'rotate-180' : 'rotate-0'}`}
            style={{ display: 'inline-block' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </span>
        </div>

        <CardBody group={group} />

        {/* Expand hint */}
        <p className="text-[10px] text-[#6b8f47]/80 mt-2 text-right">
          {expanded ? 'Hide phases' : 'Show phases'}
        </p>
      </div>

      {/* Phase sub-cards — rendered into the same grid flow */}
      {expanded && phaseGroups.map((pg) => (
        <div key={pg.id} className="bg-white rounded-xl shadow-sm border border-[#2d5016]/20 p-4 hover:shadow-md transition-shadow">
          <h3 className="text-sm font-bold text-[#6b8f47] uppercase tracking-wide mb-3">
            {pg.label}
          </h3>
          <CardBody group={pg} />
        </div>
      ))}
    </>
  );
}

const PHASE_IDS = ['phase1', 'phase4', 'phase5'];
const STV_ALL_ID = 'stvAll';
const OTHER_IDS = ['homeland', 'kernLake', 'buenaVista'];

export default function SummaryCards() {
  const [stevensonExpanded, setStevensonExpanded] = useState(false);

  const byId = Object.fromEntries(SUMMARY_GROUPS.map((g) => [g.id, g]));
  const stvAll = byId[STV_ALL_ID];
  const phaseGroups = PHASE_IDS.map((id) => byId[id]);
  const otherGroups = OTHER_IDS.map((id) => byId[id]);

  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-lg font-bold text-[#2d5016]">District &amp; Phase Averages</h2>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-full bg-[#2d5016] inline-block" />
          <span>2025-26 (current)</span>
          <span className="w-2 h-2 rounded-full bg-[#6b8f47] inline-block ml-2" />
          <span>2024-25</span>
          <span className="w-2 h-2 rounded-full bg-[#a8b89a] inline-block ml-2" />
          <span>2023-24</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7 gap-4">
        <StevensonCard
          group={stvAll}
          expanded={stevensonExpanded}
          onToggle={() => setStevensonExpanded((v) => !v)}
          phaseGroups={phaseGroups}
        />
        {otherGroups.map((group) => (
          <SummaryCard key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}
