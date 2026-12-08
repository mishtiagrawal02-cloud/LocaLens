import React, { useCallback, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Mic, MicOff, PhoneOff, Wifi } from 'lucide-react';
import { AudioWaveform } from '../components/traveler/AudioWaveform';
import { GuideDiscoveryOverlay } from '../components/traveler/GuideDiscoveryOverlay';
import { MicroActions } from '../components/traveler/MicroActions';
import { TranslationModal } from '../components/common/TranslationModal';
import { PostSessionModal } from '../components/common/PostSessionModal';
import { TravelerRouteCard } from '../components/traveler/TravelerRouteCard';
import { SessionPassAndAddOns } from '../components/traveler/SessionPassAndAddOns';
import { useSessionState } from '../context/useSessionState';
import type { SessionReview } from '../types';

const formatElapsed = (totalSeconds: number) => `${String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:${String(totalSeconds % 60).padStart(2, '0')}`;

export const TravelerHUD: React.FC = () => {
  const {
    pushedRoute, onClearRoute, isMuted, isSessionActive, stealthMode, activeGuideName, onSetActiveGuideName,
    elapsedSeconds, sessionPassQuotas, onToggleMuted, onEndSession, onToggleStealth, onStartSession, activeTips,
  } = useSessionState();
  const [isTranslationOpen, setIsTranslationOpen] = useState(false);
  const [isPostSessionOpen, setIsPostSessionOpen] = useState(false);
  const [spotStatus, setSpotStatus] = useState<'idle' | 'requested' | 'verified'>('idle');
  const [toast, setToast] = useState<string | null>(null);
  const elapsedText = useMemo(() => formatElapsed(elapsedSeconds), [elapsedSeconds]);
  const remainingSeconds = Math.max(0, sessionPassQuotas.callLimitMinutes * 60 - elapsedSeconds);
  const remainingText = formatElapsed(remainingSeconds);
  const latestTip = activeTips[0]?.message ?? 'Take the quieter path ahead; it opens into a calm courtyard.';

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleSessionToggle = useCallback(() => {
    if (isSessionActive) {
      onEndSession();
      setIsPostSessionOpen(true);
    } else if (!onStartSession()) {
      notify('No sessions remain on this pass. Add a session to continue.');
    }
  }, [isSessionActive, notify, onEndSession, onStartSession]);

  const handleGuideCall = useCallback((guideName: string) => {
    if (!isSessionActive && !onStartSession()) {
      notify('No sessions remain on this pass. Add a session to continue.');
      return;
    }
    onSetActiveGuideName(guideName);
    if (isMuted) onToggleMuted();
    notify(`Connected with ${guideName}`);
  }, [isMuted, isSessionActive, notify, onSetActiveGuideName, onStartSession, onToggleMuted]);

  const handleSpotCheck = useCallback(() => {
    setSpotStatus('requested');
    notify('Spot verification sent to your guide');
    window.setTimeout(() => setSpotStatus('verified'), 1200);
  }, [notify]);

  const handlePostSessionSubmit = useCallback((review: SessionReview) => {
    notify(`Thank you for your ${review.rating}-star review!`);
    setIsPostSessionOpen(false);
  }, [notify]);

  return (
    <div className="relative" data-stealth={stealthMode}>
      {toast && <div role="status" className="fixed right-4 top-[72px] z-40 flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-3 text-xs font-bold text-sky-900 shadow-lg"><CheckCircle2 className="h-4 w-4" />{toast}</div>}

      <div className={`grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-5 ${stealthMode ? 'rounded-2xl bg-slate-200/55 p-2 contrast-95' : ''}`}>
        <section className="relative flex min-w-0 flex-col gap-3 lg:col-span-8">
          {pushedRoute && <div className="pointer-events-none absolute inset-x-3 top-20 z-[600] animate-routeBannerIn sm:inset-x-5"><div className="pointer-events-auto"><TravelerRouteCard route={pushedRoute} onDismiss={onClearRoute} onPlayAudio={(text) => {
            if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
            notify('Playing voice directions');
          }} /></div></div>}
          <GuideDiscoveryOverlay onStartCall={handleGuideCall} />
        </section>

        <aside className="flex min-w-0 flex-col gap-4 lg:col-span-4">
          <section className="rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] backdrop-blur-md sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-taupe">Live earpiece</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-extrabold text-ink"><span className={`h-2.5 w-2.5 rounded-full ${isSessionActive ? 'bg-teal-500' : 'bg-slate-300'}`} />{isSessionActive ? `Connected · ${activeGuideName}` : 'Session paused'}</p>
              </div>
              <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-900">{elapsedText} / {sessionPassQuotas.callLimitMinutes}m</span>
            </div>
            <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-taupe"><span className="flex items-center gap-1.5"><Wifi className="h-3.5 w-3.5 text-teal-600" />Connected · 42ms</span><span>{remainingText} remaining</span></div>
            <AudioWaveform durationText={elapsedText} guideMessage={latestTip} isMuted={isMuted} isActive={isSessionActive} />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <button onClick={onToggleMuted} aria-pressed={isMuted} className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2 py-2.5 text-[11px] font-bold text-ink hover:bg-slate-50">{isMuted ? <MicOff className="h-3.5 w-3.5 text-sky-700" /> : <Mic className="h-3.5 w-3.5 text-teal-600" />}{isMuted ? 'Unmute' : 'Mute'}</button>
              <button onClick={onToggleStealth} aria-pressed={stealthMode} className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2 py-2.5 text-[11px] font-bold text-ink hover:bg-slate-50">{stealthMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}{stealthMode ? 'Dimmed' : 'Stealth'}</button>
              <button onClick={handleSessionToggle} className="flex items-center justify-center gap-1.5 rounded-xl bg-sage-600 px-2 py-2.5 text-[11px] font-extrabold text-white hover:bg-sage-700"><PhoneOff className="h-3.5 w-3.5" />{isSessionActive ? 'End' : 'Resume'}</button>
            </div>
          </section>
          <SessionPassAndAddOns />
          <MicroActions onTranslationClick={() => setIsTranslationOpen(true)} onSpotCheckClick={handleSpotCheck} spotStatus={spotStatus} />
        </aside>
      </div>

      <TranslationModal isOpen={isTranslationOpen} onClose={() => setIsTranslationOpen(false)} onPlay={() => notify('Translated phrase played to earpiece')} />
      <PostSessionModal isOpen={isPostSessionOpen} onClose={() => setIsPostSessionOpen(false)} onSubmit={handlePostSessionSubmit} guideName={activeGuideName} sessionDuration={elapsedText} totalCost={150} />
    </div>
  );
};
