import { useState } from 'react';
import { ChevronDown, Compass, Headphones, Mic } from 'lucide-react';
import { TravelerHUD } from './pages/TravelerHUD';
import { ExpertStudio } from './pages/ExpertStudio';
import { ActiveSessionProvider } from './context/ActiveSessionProvider';
import { useSessionState } from './context/useSessionState';
import { SessionPassAndAddOns } from './components/traveler/SessionPassAndAddOns';

function Workspace() {
  const [activeTab, setActiveTab] = useState<'traveler' | 'expert'>('traveler');
  const [passOpen, setPassOpen] = useState(false);
  const { sessionPassQuotas } = useSessionState();
  const remainingSessions = Math.max(0, sessionPassQuotas.sessionsTotal - sessionPassQuotas.sessionsUsed);

  return (
    <div className="min-h-screen bg-[#F4F7FA] font-sans text-ink antialiased">
      <header className="sticky top-0 z-50 h-[60px] border-b border-stone-200 bg-white/95 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] backdrop-blur-md">
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-600 text-white"><Compass className="h-5 w-5" /></div>
            <div className="hidden min-w-0 sm:block">
              <h1 className="truncate text-sm font-extrabold tracking-tight text-ink sm:text-base">Local Lens</h1>
              <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-taupe">Tourist audio co-pilot</p>
            </div>
          </div>

          <div className="relative">
            <button onClick={() => setPassOpen((open) => !open)} aria-expanded={passOpen} aria-controls="pass-drawer" className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-[10px] font-extrabold text-sky-900 transition hover:bg-sky-100 sm:gap-2 sm:px-3 sm:text-xs">
              <span className="sm:hidden">₹150 · {remainingSessions} left · 18h</span>
              <span className="hidden sm:inline">18-Hr Explorer Pass · ₹150 Base · {sessionPassQuotas.sessionsTotal} Sessions · 30m/call · 5 Snaps</span>
              <ChevronDown className={`h-3.5 w-3.5 transition ${passOpen ? 'rotate-180' : ''}`} />
            </button>
            {passOpen && <div id="pass-drawer" className="absolute left-1/2 top-[calc(100%+12px)] z-[60] max-h-[calc(100vh-80px)] w-[min(92vw,560px)] -translate-x-1/2 overflow-auto rounded-2xl border border-stone-200 bg-white p-3 shadow-[0_18px_50px_-16px_rgba(15,23,42,0.28)]"><SessionPassAndAddOns /></div>}
          </div>

          <nav aria-label="Workspace" className="ml-auto grid grid-cols-2 rounded-full border border-stone-200 bg-slate-100 p-1">
            <button onClick={() => { setActiveTab('traveler'); setPassOpen(false); }} aria-pressed={activeTab === 'traveler'} className={`flex items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold transition sm:px-3 ${activeTab === 'traveler' ? 'bg-white text-ink shadow-sm' : 'text-taupe hover:text-ink'}`}>
              <Headphones className="h-3.5 w-3.5" /><span className="sr-only sm:not-sr-only">Traveler Co-Pilot</span><span className="sm:hidden">HUD</span>
            </button>
            <button onClick={() => { setActiveTab('expert'); setPassOpen(false); }} aria-pressed={activeTab === 'expert'} className={`flex items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold transition sm:px-3 ${activeTab === 'expert' ? 'bg-white text-ink shadow-sm' : 'text-taupe hover:text-ink'}`}>
              <Mic className="h-3.5 w-3.5" /><span className="sr-only sm:not-sr-only">Local Expert Desk</span><span className="sm:hidden">Expert</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1600px] p-3 sm:p-5 lg:p-6">
        <div key={activeTab} className="animate-slideInUp">{activeTab === 'traveler' ? <TravelerHUD /> : <ExpertStudio />}</div>
      </main>
    </div>
  );
}

export function App() {
  return <ActiveSessionProvider><Workspace /></ActiveSessionProvider>;
}

export default App;
