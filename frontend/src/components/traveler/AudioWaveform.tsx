import React from 'react';
import { Activity, Radio } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

interface AudioWaveformProps {
  durationText?: string;
  guideMessage?: string;
  isMuted?: boolean;
  isActive?: boolean;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  durationText = '00:14:32',
  guideMessage = '"Take the narrow alley on your left after the bakery; it opens into a quiet courtyard."',
  isMuted = false,
  isActive = true,
}) => {
  const bars = [22, 34, 18, 42, 30, 48, 24, 38, 28, 44, 20, 32];

  return (
    <GlassCard className="flex min-h-[250px] flex-col justify-between p-5">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-extrabold text-ink">
          <Activity className="h-4 w-4 text-sage-700" /> Live audio & transcript
        </h3>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 font-mono text-xs font-bold text-taupe">
          {durationText}
        </span>
      </div>

      <div className="rounded-xl border border-sage-200 bg-sage-50 p-4">
        <div className="mb-5 flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-sage-800">
            <Radio className="h-3.5 w-3.5" /> Guide audio
          </span>
          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${isMuted ? 'bg-slate-100 text-slate-600' : 'bg-white text-sage-800'}`}>
            {isMuted ? 'Mic muted' : 'Mic open'}
          </span>
        </div>

        <div className="flex h-24 items-center justify-center gap-1.5">
          {bars.map((height, index) => (
            <span
              key={index}
              className={`w-2 rounded-full bg-sage-600 ${isActive ? 'wave-bar' : 'h-2 opacity-40'}`}
              style={{
                '--wave-height': `${height}px`,
                animationDelay: `${index * 0.08}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-stone-200 bg-slate-50 p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-taupe">
          Latest live tip
        </p>
        <p className="text-sm font-semibold leading-6 text-ink">{guideMessage}</p>
      </div>
    </GlassCard>
  );
};
