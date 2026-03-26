import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ComparisonCharts from './components/ComparisonCharts';
import TrendChart from './components/TrendChart';
import StationTable from './components/StationTable';
import VarietyGoals from './components/VarietyGoals';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        <SummaryCards />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ComparisonCharts />
          </div>
          <div>
            <TrendChart />
          </div>
        </div>
        <StationTable />
        <VarietyGoals />
      </main>
      <footer className="border-t border-gray-200 mt-8 py-4 text-center text-xs text-gray-400">
        J.G. Boswell Company — Chill Hour Tracker — Data as of 2/28/2026
      </footer>
    </div>
  );
}
