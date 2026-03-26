// ─────────────────────────────────────────────
//  J.G. Boswell — Chill Hour / Chill Portion Data
//  Season end date: 2/28/2026
//  To update: change values in the season keys below
// ─────────────────────────────────────────────

export const SEASONS = ['2025-26', '2024-25', '2023-24'];
export const CURRENT_SEASON = '2025-26';

// ── Goals ────────────────────────────────────
export const HOURS_GOALS = {
  maleKerm:   900,
  femaleKerm: 800,
  maleGH:     800,
  femaleGH:   800,
};

export const PORTIONS_GOALS = {
  maleKerm:   65,
  femaleKerm: 58,
  maleGH:     58,
  femaleGH:   58,
};

// ── Variety requirements (misc reference) ───
export const VARIETY_REQUIREMENTS = [
  { variety: 'Kerman',  hoursMin: 750, hoursMax: null, portionsMin: 54, portionsMax: 58 },
  { variety: 'Peters',  hoursMin: 850, hoursMax: null, portionsMin: 58, portionsMax: 65 },
  { variety: 'Sirora',  hoursMin: null, hoursMax: null, portionsMin: 60, portionsMax: null },
  { variety: 'Mateur',  hoursMin: null, hoursMax: null, portionsMin: 36, portionsMax: null },
];

// ── Station-level data ───────────────────────
// chillHours[season] = hours value (null if not available)
// chillPortions[season] = portions value (null if not available)
// hrsBelow45 = hours below 45°F (current season only)
// hoursGoalPct / portionsGoalPct: % of goal for each variety type
export const STATIONS = [
  // ── Stevenson District — Phase 1 ──────────
  {
    id: 'STV28',
    name: 'STV 28',
    district: 'Stevenson',
    phase: 'Phase 1',
    chillHours: { '2025-26': 968, '2024-25': 965, '2023-24': 732 },
    chillPortions: { '2025-26': 66, '2024-25': 64, '2023-24': 56 },
    hrsBelow45: 980,
    hoursGoalPct: { maleKerm: 108, femaleKerm: 121, maleGH: 121, femaleGH: 121 },
    portionsGoalPct: { maleKerm: 101, femaleKerm: 114, maleGH: 114, femaleGH: 114 },
  },
  {
    id: 'STV27SW',
    name: 'STV 27 SW',
    district: 'Stevenson',
    phase: 'Phase 1',
    chillHours: { '2025-26': 1011, '2024-25': 1029, '2023-24': 794 },
    chillPortions: { '2025-26': 63, '2024-25': 60, '2023-24': 57 },
    hrsBelow45: 1033,
    hoursGoalPct: { maleKerm: 112, femaleKerm: 126, maleGH: 126, femaleGH: 126 },
    portionsGoalPct: { maleKerm: 97, femaleKerm: 109, maleGH: 109, femaleGH: 109 },
  },
  {
    id: 'STV27SE',
    name: 'STV 27 SE',
    district: 'Stevenson',
    phase: 'Phase 1',
    chillHours: { '2025-26': 962, '2024-25': 1006, '2023-24': 750 },
    chillPortions: { '2025-26': 65, '2024-25': 61, '2023-24': 55 },
    hrsBelow45: 982,
    hoursGoalPct: { maleKerm: 107, femaleKerm: 120, maleGH: 120, femaleGH: 120 },
    portionsGoalPct: { maleKerm: 99, femaleKerm: 112, maleGH: 112, femaleGH: 112 },
  },
  {
    id: 'STV27NE',
    name: 'STV 27 NE',
    district: 'Stevenson',
    phase: 'Phase 1',
    chillHours: { '2025-26': 983, '2024-25': 1004, '2023-24': 755 },
    chillPortions: { '2025-26': 63, '2024-25': 61, '2023-24': 57 },
    hrsBelow45: 1002,
    hoursGoalPct: { maleKerm: 109, femaleKerm: 123, maleGH: 123, femaleGH: 123 },
    portionsGoalPct: { maleKerm: 97, femaleKerm: 109, maleGH: 109, femaleGH: 109 },
  },
  {
    id: 'STV22',
    name: 'STV 22',
    district: 'Stevenson',
    phase: 'Phase 1',
    chillHours: { '2025-26': 977, '2024-25': 983, '2023-24': 773 },
    chillPortions: { '2025-26': 65, '2024-25': 58, '2023-24': 57 },
    hrsBelow45: 996,
    hoursGoalPct: { maleKerm: 109, femaleKerm: 122, maleGH: 122, femaleGH: 122 },
    portionsGoalPct: { maleKerm: 100, femaleKerm: 113, maleGH: 113, femaleGH: 113 },
  },
  // ── Stevenson District — Phase 4 ──────────
  {
    id: 'STV26D',
    name: 'STV 26D',
    district: 'Stevenson',
    phase: 'Phase 4',
    chillHours: { '2025-26': 947, '2024-25': 955, '2023-24': 724 },
    chillPortions: { '2025-26': 64, '2024-25': 59, '2023-24': 54 },
    hrsBelow45: 960,
    hoursGoalPct: { maleKerm: 105, femaleKerm: 118, maleGH: 118, femaleGH: 118 },
    portionsGoalPct: { maleKerm: 98, femaleKerm: 110, maleGH: 110, femaleGH: 110 },
  },
  {
    id: 'STV35',
    name: 'STV 35',
    district: 'Stevenson',
    phase: 'Phase 4',
    chillHours: { '2025-26': 933, '2024-25': 954, '2023-24': 690 },
    chillPortions: { '2025-26': 61, '2024-25': 64, '2023-24': 54 },
    hrsBelow45: 942,
    hoursGoalPct: { maleKerm: 104, femaleKerm: 117, maleGH: 117, femaleGH: 117 },
    portionsGoalPct: { maleKerm: 95, femaleKerm: 106, maleGH: 106, femaleGH: 106 },
  },
  {
    id: 'STV2',
    name: 'STV 2',
    district: 'Stevenson',
    phase: 'Phase 4',
    chillHours: { '2025-26': 1013, '2024-25': 994, '2023-24': 720 },
    chillPortions: { '2025-26': 65, '2024-25': 63, '2023-24': 56 },
    hrsBelow45: 1025,
    hoursGoalPct: { maleKerm: 113, femaleKerm: 127, maleGH: 127, femaleGH: 127 },
    portionsGoalPct: { maleKerm: 100, femaleKerm: 112, maleGH: 112, femaleGH: 112 },
  },
  // ── Stevenson District — Phase 5 ──────────
  {
    id: 'STV3',
    name: 'STV 3',
    district: 'Stevenson',
    phase: 'Phase 5',
    chillHours: { '2025-26': 1009, '2024-25': 1003, '2023-24': 727 },
    chillPortions: { '2025-26': 63, '2024-25': 60, '2023-24': 55 },
    hrsBelow45: 1028,
    hoursGoalPct: { maleKerm: 112, femaleKerm: 126, maleGH: 126, femaleGH: 126 },
    portionsGoalPct: { maleKerm: 98, femaleKerm: 110, maleGH: 110, femaleGH: 110 },
  },
  {
    id: 'STV4',
    name: 'STV 4',
    district: 'Stevenson',
    phase: 'Phase 5',
    chillHours: { '2025-26': 960, '2024-25': 862, '2023-24': 639 },
    chillPortions: { '2025-26': 66, '2024-25': 66, '2023-24': 58 },
    hrsBelow45: 968,
    hoursGoalPct: { maleKerm: 107, femaleKerm: 120, maleGH: 120, femaleGH: 120 },
    portionsGoalPct: { maleKerm: 101, femaleKerm: 114, maleGH: 114, femaleGH: 114 },
  },
  // ── Homeland District ─────────────────────
  {
    id: 'HL32NW',
    name: 'HL 32 NW',
    district: 'Homeland',
    phase: 'Phase 6',
    chillHours: { '2025-26': 966, '2024-25': 976, '2023-24': 637 },
    chillPortions: { '2025-26': 67, '2024-25': 65, '2023-24': 60 },
    hrsBelow45: 968,
    hoursGoalPct: { maleKerm: 107, femaleKerm: 121, maleGH: 121, femaleGH: 121 },
    portionsGoalPct: { maleKerm: 103, femaleKerm: 116, maleGH: 116, femaleGH: 116 },
  },
  // ── Kern Lake District ────────────────────
  {
    id: 'KL25',
    name: 'KL 25',
    district: 'Kern Lake',
    phase: 'Phase 5',
    chillHours: { '2025-26': 894, '2024-25': 955, '2023-24': 955 },
    chillPortions: { '2025-26': 62, '2024-25': 60, '2023-24': 59 },
    hrsBelow45: 915,
    hoursGoalPct: { maleKerm: 99, femaleKerm: 112, maleGH: 112, femaleGH: 112 },
    portionsGoalPct: { maleKerm: 95, femaleKerm: 107, maleGH: 107, femaleGH: 107 },
  },
  {
    id: 'KL12',
    name: 'KL 12',
    district: 'Kern Lake',
    phase: 'Phase 2',
    chillHours: { '2025-26': 989, '2024-25': null, '2023-24': null },
    chillPortions: { '2025-26': 63, '2024-25': null, '2023-24': null },
    hrsBelow45: 1037,
    hoursGoalPct: { maleKerm: 110, femaleKerm: 124, maleGH: 124, femaleGH: 124 },
    portionsGoalPct: { maleKerm: 96, femaleKerm: 108, maleGH: 108, femaleGH: 108 },
  },
  // ── Buena Vista District ──────────────────
  {
    id: 'BV',
    name: 'BV',
    district: 'Buena Vista',
    phase: 'Buena Vista',
    chillHours: { '2025-26': 1044, '2024-25': 950, '2023-24': 950 },
    chillPortions: { '2025-26': 63, '2024-25': 59, '2023-24': 52 },
    hrsBelow45: 1102,
    hoursGoalPct: { maleKerm: 116, femaleKerm: 131, maleGH: 131, femaleGH: 131 },
    portionsGoalPct: { maleKerm: 97, femaleKerm: 109, maleGH: 109, femaleGH: 109 },
  },
];

// ── District / Phase summary averages ────────
// These come from the Summary PDF and the data PDF misc section
export const SUMMARY_GROUPS = [
  {
    id: 'phase1',
    label: 'Avg. Phase 1',
    chillHours: { '2025-26': 980.2, '2024-25': 997, '2023-24': 760.8 },
    chillPortions: { '2025-26': 64, '2024-25': 61, '2023-24': 56 },
  },
  {
    id: 'phase4',
    label: 'Avg. Phase 4',
    chillHours: { '2025-26': 964, '2024-25': 968, '2023-24': 711 },
    chillPortions: { '2025-26': 63, '2024-25': 62, '2023-24': 55 },
  },
  {
    id: 'phase5',
    label: 'Avg. Phase 5',
    chillHours: { '2025-26': 984.5, '2024-25': 933, '2023-24': 683 },
    chillPortions: { '2025-26': 65, '2024-25': 63, '2023-24': 56 },
  },
  {
    id: 'stvAll',
    label: 'Avg. STV All',
    chillHours: { '2025-26': 976, '2024-25': 976, '2023-24': 730 },
    chillPortions: { '2025-26': 64, '2024-25': 62, '2023-24': 56 },
  },
  {
    id: 'homeland',
    label: 'Homeland',
    chillHours: { '2025-26': 966, '2024-25': 976, '2023-24': 637 },
    chillPortions: { '2025-26': 67, '2024-25': 65, '2023-24': 60 },
  },
  {
    id: 'kernLake',
    label: 'Kern Lake',
    chillHours: { '2025-26': 941.5, '2024-25': 955, '2023-24': 955 },
    chillPortions: { '2025-26': 62, '2024-25': 60, '2023-24': 59 },
  },
  {
    id: 'buenaVista',
    label: 'Buena Vista',
    chillHours: { '2025-26': 1044, '2024-25': 950, '2023-24': 950 },
    chillPortions: { '2025-26': 63, '2024-25': 59, '2023-24': 52 },
  },
];

// ── Year-over-year % comparisons (from Summary PDF) ──
export const YOY_COMPARISONS = {
  hours: {
    'phase1':     { thisDate: 98,  vsLastSeason: 98  },
    'phase4':     { thisDate: 100, vsLastSeason: 100 },
    'phase5':     { thisDate: 106, vsLastSeason: 106 },
    'stvAll':     { thisDate: 100, vsLastSeason: 100 },
    'homeland':   { thisDate: 99,  vsLastSeason: 99  },
    'kernLake':   { thisDate: 99,  vsLastSeason: 99  },
    'buenaVista': { thisDate: 110, vsLastSeason: 110 },
  },
  portions: {
    'phase1':     { thisDate: 106, vsLastSeason: 105 },
    'phase4':     { thisDate: 102, vsLastSeason: 102 },
    'phase5':     { thisDate: 102, vsLastSeason: 103 },
    'stvAll':     { thisDate: 104, vsLastSeason: 103 },
    'homeland':   { thisDate: 103, vsLastSeason: 103 },
    'kernLake':   { thisDate: 104, vsLastSeason: 104 },
    'buenaVista': { thisDate: 108, vsLastSeason: 107 },
  },
};
