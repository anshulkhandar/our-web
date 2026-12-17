'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

type AccessibleModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  accent?: 'pink' | 'amber' | 'green';
  children: React.ReactNode;
};

export function AccessibleModal({
  open,
  onClose,
  title,
  subtitle,
  accent = 'pink',
  children,
}: AccessibleModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const accentBorder =
    accent === 'amber'
      ? 'border-[#EBCB63]/40'
      : accent === 'green'
      ? 'border-[#A7D17B]/40'
      : 'border-[#F3A7C4]/40';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-2xl rounded-3xl border ${accentBorder} bg-[#111116]/95 p-6 text-[#F7F3F5] shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
            {subtitle && <p className="mt-1 text-sm text-[#B7AEB4]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-white/15 bg-white/5 p-2 text-[#F7F3F5] transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#F3A7C4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

