import { CURRENT_SEASON } from '../data/chillData';

export default function Header() {
  return (
    <header className="bg-[#2d5016] text-white shadow-lg">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 overflow-hidden p-1">
            <img
              src="/boswell-logo.png"
              alt="J.G. Boswell Company"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-[#c8a951] text-xs font-semibold uppercase tracking-widest">
              J.G. Boswell Company
            </p>
            <h1 className="text-xl font-bold leading-tight">
              Chill Hour &amp; Portion Tracker
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[#c8a951] text-xs font-semibold uppercase tracking-widest">
              Current Season
            </p>
            <p className="text-white font-bold text-lg">{CURRENT_SEASON}</p>
          </div>
          <div className="bg-[#c8a951] text-[#2d5016] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            As of 2/28/2026
          </div>
        </div>
      </div>
    </header>
  );
}
