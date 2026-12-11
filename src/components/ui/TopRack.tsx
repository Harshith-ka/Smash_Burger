'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { CONDIMENT_LIST } from '@/data/condiments';
import { Droplet, Sparkles } from 'lucide-react';

export default function TopRack() {
  const activeSauceSquirt = useBurgerStore(s => s.activeSauceSquirt);
  const addSauce = useBurgerStore(s => s.addSauce);

  return (
    <div className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
      {/* Condiment Dispenser Rack UI Bar */}
      <div className="pointer-events-auto flex items-center gap-2 md:gap-3 px-3 py-2 md:px-4 md:py-2.5 rounded-2xl bg-brand-card/90 backdrop-blur-xl border border-brand-border/80 shadow-2xl shadow-black/60">
        <div className="hidden sm:flex items-center gap-1.5 pr-2 border-r border-white/10">
          <Droplet className="w-4 h-4 text-brand-yellow" />
          <span className="text-[11px] font-black uppercase tracking-wider text-white/70">
            Squirt Rack
          </span>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2">
          {CONDIMENT_LIST.map(condiment => {
            const isSquirtActive = activeSauceSquirt?.condimentId === condiment.id;

            return (
              <button
                key={condiment.id}
                onClick={() => addSauce(condiment.id)}
                disabled={Boolean(activeSauceSquirt)}
                className={`relative group flex items-center gap-2 px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isSquirtActive
                    ? 'ring-2 ring-white scale-105 shadow-lg'
                    : 'bg-white/5 hover:bg-white/10 border border-white/5'
                }`}
                style={{
                  background: isSquirtActive
                    ? `linear-gradient(135deg, ${condiment.color}44, ${condiment.color}22)`
                    : undefined,
                }}
              >
                {/* Bottle Cap Pip */}
                <div
                  className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full shadow-sm flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: condiment.color }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                </div>

                <div className="text-left">
                  <div className="text-[11px] md:text-xs font-bold text-white tracking-tight flex items-center gap-1">
                    {condiment.label}
                    {condiment.price > 0 && (
                      <span className="text-[9px] text-brand-gold font-mono">
                        +${condiment.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="text-[9px] text-white/50 hidden md:block">
                    {condiment.macros.calories} kcal
                  </div>
                </div>

                {isSquirtActive && (
                  <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-yellow"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Action Notification */}
      {activeSauceSquirt && (
        <div className="mt-2 flex items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow text-brand-black text-xs font-black uppercase tracking-wider animate-bounce shadow-lg">
          <Sparkles className="w-3.5 h-3.5" />
          Squirting Extruded Sauce Spline...
        </div>
      )}
    </div>
  );
}
