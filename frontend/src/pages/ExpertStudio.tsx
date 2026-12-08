import React, { useCallback, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EarningsCard } from '../components/expert/EarningsCard';
import { IncomingQueue } from '../components/expert/IncomingQueue';
import { QuickTipDispatcher } from '../components/expert/QuickTipDispatcher';
import { ExpertMapPinPusher } from '../components/expert/ExpertMapPinPusher';
import { useSessionState } from '../context/useSessionState';
import type { IncomingRequest, PushedRoute, TravelerLocation } from '../types';

const initialRequests: IncomingRequest[] = [
  { id: '1', travelerName: 'John D.', travelerTag: 'Digital Nomad', requestText: 'Quiet café recommendations nearby · Session Pass', status: 'pending' },
  { id: '2', travelerName: 'Elena S.', travelerTag: 'Cultural Explorer', requestText: 'Wheelchair accessible path to a viewpoint', status: 'pending' },
  { id: '3', travelerName: 'Mina K.', travelerTag: 'Food Scout', requestText: 'Help me avoid tourist-trap menus', status: 'pending' },
];

export const ExpertStudio: React.FC = () => {
  const { onPushRoute, onAddTip, onStartSession, onSetActiveTraveler, sessionPassQuotas, activeTravelerName, isSessionActive } = useSessionState();
  const [isOnline, setIsOnline] = useState(true);
  const [requests, setRequests] = useState(initialRequests);
  const [notification, setNotification] = useState<string | null>(null);
  const activeTravelerLocation: TravelerLocation = { lat: 41.9028, lng: 12.4964, accuracy: 10, timestamp: new Date() };

  const notify = (message: string) => {
    setNotification(message);
    window.setTimeout(() => setNotification(null), 2600);
  };

  const handleAccept = useCallback((id: string) => {
    const traveler = requests.find((request) => request.id === id)?.travelerName ?? 'Traveler';
    if (!isSessionActive && !onStartSession()) {
      notify('No sessions remain on this pass. Add a session to continue.');
      return;
    }
    onSetActiveTraveler(traveler);
    setRequests((current) => current.map((request) => ({ ...request, status: request.id === id ? 'active' : 'pending' })));
    notify(`${traveler} is now in an active call`);
  }, [isSessionActive, onSetActiveTraveler, onStartSession, requests]);

  const handleSendTip = useCallback((tip: string) => {
    onAddTip(tip);
    notify(`Audio tip sent: ${tip}`);
  }, [onAddTip]);

  const handlePushRoute = useCallback((route: PushedRoute) => {
    onPushRoute(route);
    notify(`Route to ${route.destination.name} sent to Traveler HUD`);
  }, [onPushRoute]);

  return (
    <div className="relative space-y-5">
      {notification && <div role="status" className="fixed right-4 top-20 z-40 flex items-center gap-2 rounded-xl border border-sage-200 bg-white px-4 py-3 text-xs font-bold text-sage-800 shadow-lg"><CheckCircle2 className="h-4 w-4" />{notification}</div>}
      <EarningsCard todayEarnings={0} rating={4.98} isOnline={isOnline} onToggleOnline={() => setIsOnline((online) => !online)} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
          <IncomingQueue requests={requests} onAccept={handleAccept} passQuotas={sessionPassQuotas} activeTravelerName={activeTravelerName} isSessionActive={isSessionActive} isOnline={isOnline} />
          <QuickTipDispatcher onSendTip={handleSendTip} />
        </div>
        <div className="min-w-0 lg:col-span-8">
          <ExpertMapPinPusher travelerLocation={activeTravelerLocation} travelerName={activeTravelerName} expertName="Marco R." onPushRoute={handlePushRoute} />
        </div>
      </div>
    </div>
  );
};
