import React from 'react';
import { IndianRupee, ShieldCheck, Star, Wifi } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

interface EarningsCardProps {
  todayEarnings?: number;
  rating?: number;
  isOnline: boolean;
  onToggleOnline: () => void;
}

export const EarningsCard: React.FC<EarningsCardProps> = ({
  todayEarnings = 0,
  rating = 4.98,
  isOnline,
  onToggleOnline,
}) => (
  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
    <GlassCard className="p-5">
      <p className="text-xs font-bold text-taupe">Today’s payouts</p>
      <div className="mt-3 flex items-center gap-2 text-2xl font-extrabold text-ink"><IndianRupee className="h-5 w-5 text-sage-700" />₹{todayEarnings.toFixed(0)}</div>
      <p className="mt-1 text-xs font-semibold text-taupe">Session Pass earnings</p>
    </GlassCard>
    <GlassCard className="p-5">
      <p className="text-xs font-bold text-taupe">Guide rating</p>
      <div className="mt-3 flex items-center gap-2 text-2xl font-extrabold text-ink"><Star className="h-5 w-5 fill-blue-500 text-blue-500" />{rating.toFixed(2)}</div>
      <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-sage-800"><ShieldCheck className="h-3.5 w-3.5" /> Accessibility ready</p>
    </GlassCard>
    <GlassCard className="flex items-center justify-between gap-3 p-5">
      <div>
        <p className="text-xs font-bold text-taupe">Live availability</p>
        <p className="mt-2 text-lg font-extrabold text-ink">{isOnline ? 'Available' : 'Offline'}</p>
        <p className="mt-1 text-xs font-semibold text-taupe">{isOnline ? 'Ready to receive calls' : 'Calls are paused'}</p>
      </div>
      <button onClick={onToggleOnline} aria-pressed={isOnline} className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold text-white transition ${isOnline ? 'bg-sage-600 hover:bg-sage-700' : 'bg-taupe hover:bg-ink'}`}>
        <Wifi className="h-4 w-4" />{isOnline ? 'Online' : 'Go online'}
      </button>
    </GlassCard>
  </div>
);
