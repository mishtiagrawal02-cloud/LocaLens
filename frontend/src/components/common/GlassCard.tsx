import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`rounded-2xl border border-stone-200 bg-[rgba(255,255,255,0.92)] shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
};
