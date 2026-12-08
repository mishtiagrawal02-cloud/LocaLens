import React from 'react';
import { Camera, Clock3, Phone, Plus } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { useSessionState } from '../../context/useSessionState';

const formatTimer = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
};

export const SessionPassAndAddOns: React.FC = () => {
  const {
    elapsedSeconds,
    currentTime,
    isSessionActive,
    sessionPassQuotas: quotas,
    onAddSessions,
    onUpgradeCallLimit,
    onUpgradeSnapshotLimit,
    onCaptureSnapshot,
  } = useSessionState();
  const remainingSessions = Math.max(0, quotas.sessionsTotal - quotas.sessionsUsed);
  const remainingSeconds = Math.max(0, quotas.callLimitMinutes * 60 - elapsedSeconds);
  const secondsToLimit = remainingSeconds;
  const isNearLimit = isSessionActive && secondsToLimit <= 5 * 60;
  const hoursLeft = Math.max(0, Math.ceil((quotas.validUntil - currentTime) / 3_600_000));

  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-700">Explorer pass</p>
          <h3 className="mt-1 text-lg font-extrabold text-ink">₹150 · 2 sessions</h3>
          <p className="mt-1 text-xs font-semibold text-taupe">30 min and 5 snapshots per session · valid for 18 hours</p>
        </div>
        <button onClick={() => onAddSessions()} className="flex items-center gap-1.5 rounded-xl border border-sage-200 bg-sage-50 px-3 py-2 text-xs font-extrabold text-sage-800 transition hover:bg-sage-100">
          <Plus className="h-3.5 w-3.5" /> Add session · ₹50
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl border p-4 ${isNearLimit ? 'border-rose-300 bg-rose-50' : 'border-stone-200 bg-slate-50'}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-taupe"><Phone className="h-4 w-4 text-sage-700" /> Active call</span>
            <span className={`font-mono text-lg font-extrabold ${isNearLimit ? 'text-rose-700' : 'text-ink'}`}>{formatTimer(remainingSeconds)}</span>
          </div>
          <p className="mt-2 text-xs font-semibold text-taupe">
            Session {Math.min(quotas.sessionsUsed, quotas.sessionsTotal)}/{quotas.sessionsTotal} · {quotas.callLimitMinutes} min limit
            {isNearLimit && <span className="ml-1 font-extrabold text-rose-700">· ending soon</span>}
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-taupe"><Camera className="h-4 w-4 text-sage-700" /> Snapshots</span>
            <span className="text-lg font-extrabold text-ink">{quotas.snapshotsUsed}/{quotas.snapshotsLimit}</span>
          </div>
          <button onClick={onCaptureSnapshot} disabled={!isSessionActive || quotas.snapshotsUsed >= quotas.snapshotsLimit}
            className="mt-2 w-full rounded-xl bg-sage-600 px-3 py-2.5 text-xs font-extrabold text-white transition hover:bg-sage-700 disabled:cursor-not-allowed disabled:bg-stone-300">
            + Capture Snap
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-taupe"><Clock3 className="h-3.5 w-3.5" /> Call expansion</p>
          <div className="flex gap-2">
            <button onClick={() => onUpgradeCallLimit(45)} aria-pressed={quotas.callLimitMinutes === 45}
              className={`flex-1 rounded-xl border px-2 py-2.5 text-xs font-extrabold transition ${quotas.callLimitMinutes === 45 ? 'border-sage-500 bg-sage-50 text-sage-800' : 'border-stone-200 bg-white text-taupe hover:border-sage-300'}`}>
              45 min · ₹20
            </button>
            <button onClick={() => onUpgradeCallLimit(60)} aria-pressed={quotas.callLimitMinutes === 60}
              className={`flex-1 rounded-xl border px-2 py-2.5 text-xs font-extrabold transition ${quotas.callLimitMinutes === 60 ? 'border-sage-500 bg-sage-50 text-sage-800' : 'border-stone-200 bg-white text-taupe hover:border-sage-300'}`}>
              60 min · ₹35
            </button>
          </div>
        </div>
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-taupe"><Camera className="h-3.5 w-3.5" /> Snapshot expansion</p>
          <div className="flex gap-2">
            <button onClick={() => onUpgradeSnapshotLimit(12)} aria-pressed={quotas.snapshotsLimit === 12}
              className={`flex-1 rounded-xl border px-2 py-2.5 text-xs font-extrabold transition ${quotas.snapshotsLimit === 12 ? 'border-sage-500 bg-sage-50 text-sage-800' : 'border-stone-200 bg-white text-taupe hover:border-sage-300'}`}>
              12 snaps · ₹20
            </button>
            <button onClick={() => onUpgradeSnapshotLimit(20)} aria-pressed={quotas.snapshotsLimit === 20}
              className={`flex-1 rounded-xl border px-2 py-2.5 text-xs font-extrabold transition ${quotas.snapshotsLimit === 20 ? 'border-sage-500 bg-sage-50 text-sage-800' : 'border-stone-200 bg-white text-taupe hover:border-sage-300'}`}>
              20 snaps · ₹30
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-3 text-xs font-bold text-taupe">
        <span>{remainingSessions} sessions remaining</span>
        <span>{hoursLeft}h left in pass window</span>
      </div>
    </GlassCard>
  );
};
