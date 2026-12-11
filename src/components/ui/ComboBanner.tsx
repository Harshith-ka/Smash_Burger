'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { Sparkles, Tag } from 'lucide-react';

export default function ComboBanner() {
  const comboUnlocked = useBurgerStore(s => s.comboUnlocked);
  const comboDiscount = useBurgerStore(s => s.comboDiscount);

  if (!comboUnlocked) return null;

  return (
    <div className="absolute top-28 md:top-32 left-1/2 -translate-x-1/2 z-20 pointer-events-none animate-bounceSubtle">
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-brand-yellow via-brand-gold to-brand-yellow text-brand-black shadow-xl shadow-brand-yellow/30 border border-white/40">
        <Sparkles className="w-4 h-4 text-brand-black animate-spin" />
        <span className="text-xs font-black uppercase tracking-wider font-display">
          Combo Meal Unlocked: -${comboDiscount.toFixed(2)} Off
        </span>
        <Tag className="w-3.5 h-3.5 text-brand-black" />
      </div>
    </div>
  );
}

