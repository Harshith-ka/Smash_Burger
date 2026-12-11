'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { X, Activity, Flame, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function MacroModal() {
  const isMacroModalOpen = useBurgerStore(s => s.isMacroModalOpen);
  const setIsMacroModalOpen = useBurgerStore(s => s.setIsMacroModalOpen);
  const macros = useBurgerStore(s => s.macros);
  const dietaryConflicts = useBurgerStore(s => s.dietaryConflicts);
  const stack = useBurgerStore(s => s.stack);

  if (!isMacroModalOpen) return null;

  // Caloric breakdown percentages
  const proteinCals = macros.protein * 4;
  const carbsCals = macros.carbs * 4;
  const fatCals = macros.fat * 9;
  const totalCalculated = Math.max(1, proteinCals + carbsCals + fatCals);

  const proteinPct = Math.round((proteinCals / totalCalculated) * 100);
  const carbsPct = Math.round((carbsCals / totalCalculated) * 100);
  const fatPct = Math.round((fatCals / totalCalculated) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in pointer-events-auto">
      <div className="relative w-full max-w-md rounded-3xl bg-brand-card border border-brand-border/80 shadow-2xl shadow-black overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-border/60 bg-gradient-to-r from-brand-card to-brand-cardHover">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-yellow text-brand-black">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white font-display">
                Nutritional Engine
              </h3>
              <p className="text-xs text-white/50">
                Real-time macros for your custom 3D build
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMacroModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">
          {/* Total Energy Display */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-red/20 text-brand-red border border-brand-red/30">
                <Flame className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                  Total Energy
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  {macros.calories}{' '}
                  <span className="text-xs font-normal text-white/50 font-sans">kcal</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                {macros.protein > 35 ? 'High Protein 💪' : 'Balanced'}
              </span>
            </div>
          </div>

          {/* Macro Breakdown Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            {/* Protein */}
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-[10px] font-bold uppercase text-blue-400">Protein</div>
              <div className="text-lg font-black text-white font-mono mt-0.5">
                {macros.protein}g
              </div>
              <div className="text-[10px] text-white/40 font-mono mt-0.5">{proteinPct}% cals</div>
            </div>

            {/* Carbs */}
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-[10px] font-bold uppercase text-amber-400">Carbs</div>
              <div className="text-lg font-black text-white font-mono mt-0.5">
                {macros.carbs}g
              </div>
              <div className="text-[10px] text-white/40 font-mono mt-0.5">{carbsPct}% cals</div>
            </div>

            {/* Fat */}
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-[10px] font-bold uppercase text-red-400">Fat</div>
              <div className="text-lg font-black text-white font-mono mt-0.5">
                {macros.fat}g
              </div>
              <div className="text-[10px] text-white/40 font-mono mt-0.5">{fatPct}% cals</div>
            </div>
          </div>

          {/* Stacked Macro Distribution Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-white/60">
              <span>Macronutrient Ratio</span>
              <span>100%</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden flex bg-white/10">
              <div style={{ width: `${proteinPct}%` }} className="bg-blue-500 h-full" title={`Protein ${proteinPct}%`} />
              <div style={{ width: `${carbsPct}%` }} className="bg-amber-500 h-full" title={`Carbs ${carbsPct}%`} />
              <div style={{ width: `${fatPct}%` }} className="bg-red-500 h-full" title={`Fat ${fatPct}%`} />
            </div>
            <div className="flex justify-between text-[10px] text-white/50 pt-0.5">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Protein
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> Carbs
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Fat
              </span>
            </div>
          </div>

          {/* Dietary Conflict / Warning Alert */}
          {dietaryConflicts.length > 0 ? (
            <div className="p-3 rounded-2xl bg-brand-yellow/15 border border-brand-yellow/30 text-brand-gold space-y-1 text-xs">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldAlert className="w-4 h-4 text-brand-yellow" />
                <span>Dietary Alert</span>
              </div>
              {dietaryConflicts.map((c, i) => (
                <div key={i} className="text-[11px] text-white/80 pl-5">
                  • {c.message}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-2.5 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Zero allergen or dietary cross-conflicts detected.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

