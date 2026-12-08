import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { PushedRoute } from '../types';
import {
  ActiveSessionContext,
  normalizeRoute,
  type ActiveSessionPushedRoute,
  type ActiveTip,
  type SessionPassQuotas,
} from './sessionState';

const PASS_WINDOW_MS = 18 * 60 * 60 * 1000;

export const ActiveSessionProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [pushedRoute, setPushedRoute] = useState<ActiveSessionPushedRoute | null>(null);
  const [activeTips, setActiveTips] = useState<ActiveTip[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [stealthMode, setStealthMode] = useState(false);
  const [activeTravelerName, setActiveTravelerName] = useState('John D.');
  const [activeGuideName, setActiveGuideName] = useState('Marco R.');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [sessionPassQuotas, setSessionPassQuotas] = useState<SessionPassQuotas>(() => ({
    sessionsTotal: 2,
    sessionsUsed: 1,
    callLimitMinutes: 30,
    snapshotsLimit: 5,
    snapshotsUsed: 0,
    validUntil: Date.now() + PASS_WINDOW_MS,
  }));

  useEffect(() => {
    const clock = window.setInterval(() => setCurrentTime(Date.now()), 60_000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!isSessionActive) return undefined;

    const timer = window.setInterval(() => {
      setElapsedSeconds((seconds) => {
        if (seconds + 1 >= sessionPassQuotas.callLimitMinutes * 60) {
          setIsSessionActive(false);
          return sessionPassQuotas.callLimitMinutes * 60;
        }
        return seconds + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isSessionActive, sessionPassQuotas.callLimitMinutes]);

  const onPushRoute = useCallback((route: PushedRoute | ActiveSessionPushedRoute) => {
    setPushedRoute(normalizeRoute(route));
  }, []);
  const onClearRoute = useCallback(() => setPushedRoute(null), []);
  const onAddTip = useCallback((message: string) => {
    setActiveTips((tips) => [{ id: Date.now(), message, createdAt: Date.now() }, ...tips].slice(0, 8));
  }, []);
  const onEndSession = useCallback(() => setIsSessionActive(false), []);
  const onStartSession = useCallback(() => {
    if (sessionPassQuotas.validUntil < Date.now() || (!isSessionActive && sessionPassQuotas.sessionsUsed >= sessionPassQuotas.sessionsTotal)) return false;
    setSessionPassQuotas((quotas) => {
      if (quotas.validUntil < Date.now() || (!isSessionActive && quotas.sessionsUsed >= quotas.sessionsTotal)) return quotas;
      return {
        ...quotas,
        sessionsUsed: quotas.sessionsUsed + (isSessionActive ? 0 : 1),
        callLimitMinutes: 30,
        snapshotsLimit: 5,
        snapshotsUsed: 0,
      };
    });
    setElapsedSeconds(0);
    setIsSessionActive(true);
    return true;
  }, [isSessionActive, sessionPassQuotas]);
  const onToggleMuted = useCallback(() => setIsMuted((muted) => !muted), []);
  const onToggleStealth = useCallback(() => setStealthMode((enabled) => !enabled), []);
  const onAddSessions = useCallback((count = 1) => {
    setSessionPassQuotas((quotas) => ({ ...quotas, sessionsTotal: quotas.sessionsTotal + count }));
  }, []);
  const onUpgradeCallLimit = useCallback((minutes: 45 | 60) => {
    setSessionPassQuotas((quotas) => ({ ...quotas, callLimitMinutes: minutes }));
  }, []);
  const onUpgradeSnapshotLimit = useCallback((count: 12 | 20) => {
    setSessionPassQuotas((quotas) => ({ ...quotas, snapshotsLimit: count }));
  }, []);
  const onCaptureSnapshot = useCallback(() => {
    if (!isSessionActive || sessionPassQuotas.snapshotsUsed >= sessionPassQuotas.snapshotsLimit) return false;
    setSessionPassQuotas((quotas) => {
      if (!isSessionActive || quotas.snapshotsUsed >= quotas.snapshotsLimit) return quotas;
      return { ...quotas, snapshotsUsed: quotas.snapshotsUsed + 1 };
    });
    return true;
  }, [isSessionActive, sessionPassQuotas]);
  const onSetActiveTraveler = useCallback((name: string) => setActiveTravelerName(name), []);
  const onSetActiveGuideName = useCallback((name: string) => setActiveGuideName(name), []);

  const value = useMemo(
    () => ({
      pushedRoute,
      activeTips,
      isSessionActive,
      isMuted,
      stealthMode,
      elapsedSeconds,
      currentTime,
      sessionPassQuotas,
      activeTravelerName,
      activeGuideName,
      onPushRoute,
      onClearRoute,
      onAddTip,
      onEndSession,
      onStartSession,
      onToggleMuted,
      onToggleStealth,
      onAddSessions,
      onUpgradeCallLimit,
      onUpgradeSnapshotLimit,
      onCaptureSnapshot,
      onSetActiveTraveler,
      onSetActiveGuideName,
    }),
    [activeGuideName, activeTips, activeTravelerName, currentTime, elapsedSeconds, isMuted, isSessionActive, onAddSessions, onAddTip, onCaptureSnapshot, onClearRoute, onEndSession, onPushRoute, onSetActiveGuideName, onSetActiveTraveler, onStartSession, onToggleMuted, onToggleStealth, onUpgradeCallLimit, onUpgradeSnapshotLimit, pushedRoute, sessionPassQuotas, stealthMode]
  );

  return <ActiveSessionContext.Provider value={value}>{children}</ActiveSessionContext.Provider>;
};
