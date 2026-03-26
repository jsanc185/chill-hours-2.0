import { useState } from 'react';
import { VARIETY_REQUIREMENTS, HOURS_GOALS, PORTIONS_GOALS } from '../data/chillData';

const PRIMARY_VARIETIES = [
  {
    key: 'maleKerm',
    label: 'Male Kerman',
    hoursGoal: HOURS_GOALS.maleKerm,
    portionsGoal: PORTIONS_GOALS.maleKerm,
  },
  {
    key: 'femaleKerm',
    label: 'Female Kerman',
    hoursGoal: HOURS_GOALS.femaleKerm,
    portionsGoal: PORTIONS_GOALS.femaleKerm,
  },
  {
    key: 'maleGH',
    label: 'Male Golden Hills',
    hoursGoal: HOURS_GOALS.maleGH,
    portionsGoal: PORTIONS_GOALS.maleGH,
  },
  {
    key: 'femaleGH',
    label: 'Female Golden Hills',
    hoursGoal: HOURS_GOALS.femaleGH,
    portionsGoal: PORTIONS_GOALS.femaleGH,
  },
];

function formatRange(min, max) {
  if (min != null && max != null) return `${min}–${max}`;
  if (min != null) return `≥ ${min}`;
  if (max != null) return `≤ ${max}`;
  return '—';
}

export default function VarietyGoals() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mb-8">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-3 w-full text-left group"
        aria-expanded={open}
      >
        <h2 className="text-lg font-bold text-[#2d5016] group-hover:underline">
          Variety Goals &amp; Requirements
        </h2>
        <span className="text-[#2d5016] text-sm font-medium bg-[#eef4e8] px-2 py-0.5 rounded-full">
          Reference
        </span>
        <span className="ml-auto text-[#2d5016]">
          {open ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </span>
      </button>

      {open && (
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Primary crop goals */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#2d5016] px-4 py-2">
              <h3 className="text-white text-sm font-bold">Primary Crop Goals (% of Goal basis)</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#eef4e8] text-[#2d5016]">
                  <th className="px-4 py-2 text-left font-semibold">Variety</th>
                  <th className="px-4 py-2 text-center font-semibold">Chill Hours Goal</th>
                  <th className="px-4 py-2 text-center font-semibold">Chill Portions Goal</th>
                </tr>
              </thead>
              <tbody>
                {PRIMARY_VARIETIES.map((v, i) => (
                  <tr
                    key={v.key}
                    className={`border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                  >
                    <td className="px-4 py-2.5 font-medium text-gray-800">{v.label}</td>
                    <td className="px-4 py-2.5 text-center font-bold text-[#2d5016]">{v.hoursGoal}</td>
                    <td className="px-4 py-2.5 text-center font-bold text-[#2d5016]">{v.portionsGoal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Misc variety requirements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#6b8f47] px-4 py-2">
              <h3 className="text-white text-sm font-bold">Variety Chill Requirements</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#eef4e8] text-[#2d5016]">
                  <th className="px-4 py-2 text-left font-semibold">Variety</th>
                  <th className="px-4 py-2 text-center font-semibold">Chill Hours</th>
                  <th className="px-4 py-2 text-center font-semibold">Chill Portions</th>
                </tr>
              </thead>
              <tbody>
                {VARIETY_REQUIREMENTS.map((v, i) => (
                  <tr
                    key={v.variety}
                    className={`border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                  >
                    <td className="px-4 py-2.5 font-medium text-gray-800">{v.variety}</td>
                    <td className="px-4 py-2.5 text-center text-gray-600">
                      {formatRange(v.hoursMin, v.hoursMax)}
                    </td>
                    <td className="px-4 py-2.5 text-center text-gray-600">
                      {formatRange(v.portionsMin, v.portionsMax)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
