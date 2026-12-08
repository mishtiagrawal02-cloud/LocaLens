import React from 'react';
import { CheckCircle, Users } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import type { IncomingRequest } from '../../types';
import type { SessionPassQuotas } from '../../context/sessionState';

interface IncomingQueueProps {
  requests: IncomingRequest[];
  onAccept: (id: string) => void;
  passQuotas: SessionPassQuotas;
  activeTravelerName: string;
  isSessionActive: boolean;
  isOnline: boolean;
}

export const IncomingQueue: React.FC<IncomingQueueProps> = ({ requests, onAccept, passQuotas, activeTravelerName, isSessionActive, isOnline }) => {
  return (
    <GlassCard className="p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-extrabold text-ink">
          <Users className="h-4 w-4 text-sage-600" /> Incoming Traveler Queue
        </h3>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-bold text-taupe">
          {requests.filter((request) => request.travelerName !== activeTravelerName || !isSessionActive).length} waiting
        </span>
      </div>

      <div className="space-y-3">
        {requests.map((req) => (
          <div
            key={req.id}
            className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-sage-300 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-stone-100 font-extrabold text-taupe">
                {req.travelerName
                  .split(' ')
                  .map((name) => name[0])
                  .join('')}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-ink">
                  {req.travelerName}
                  <span className="ml-2 rounded-full bg-sage-50 px-2 py-0.5 text-[11px] font-bold text-sage-700">
                    {req.travelerTag}
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-taupe">{req.requestText}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-teal-50 px-2 py-1 text-[11px] font-bold text-teal-800">
                    Session {Math.min(passQuotas.sessionsUsed, passQuotas.sessionsTotal)}/{passQuotas.sessionsTotal} · {passQuotas.callLimitMinutes}m cap · {passQuotas.snapshotsLimit} snaps
                  </span>
                </div>
              </div>
            </div>

            {req.travelerName === activeTravelerName && isSessionActive ? (
              <span className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-sage-100 px-4 py-2.5 text-xs font-extrabold text-sage-800 sm:w-auto">
                <CheckCircle className="h-3.5 w-3.5" /> Active Call
              </span>
            ) : (
              <button
                onClick={() => onAccept(req.id)}
                disabled={!isOnline}
                className="w-full rounded-xl bg-sage-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-sage-700 disabled:cursor-not-allowed disabled:bg-stone-300 sm:w-auto"
              >
                {!isOnline ? 'Offline' : req.travelerName === activeTravelerName ? 'Resume Session' : 'Accept Session'}
              </button>
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
