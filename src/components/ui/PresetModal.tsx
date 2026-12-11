'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { MEAL_PRESETS } from '@/data/presets';
import { MealPreset } from '@/types/burger';
import { X, Sparkles, Flame, ArrowRight } from 'lucide-react';

export default function PresetModal() {
  const isPresetModalOpen = useBurgerStore(s => s.isPresetModalOpen);
  const setPresetModalOpen = useBurgerStore(s => s.setPresetModalOpen);
  const loadPreset = useBurgerStore(s => s.loadPreset);

  if (!isPresetModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-3xl bg-brand-card border border-brand-border/80 shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-border/60 bg-gradient-to-r from-brand-card to-brand-cardHover">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-gold text-brand-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white font-display">
                Chef Curated Builds
              </h3>
              <p className="text-xs text-white/50">
                1-Click load our most celebrated signature recipes into 3D
              </p>
            </div>
          </div>

          <button
            onClick={() => setPresetModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Cards Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3.5 custom-scrollbar">
          {MEAL_PRESETS.map((preset: MealPreset) => (
            <div
              key={preset.id}
              onClick={() => loadPreset(preset)}
              className="group p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-gold/50 cursor-pointer transition-all transform hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-brand-gold/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-red/20 text-brand-red border border-brand-red/30">
                    {preset.badge}
                  </span>
                  <span className="font-mono text-sm font-black text-brand-gold">
                    ${preset.price.toFixed(2)}
                  </span>
                </div>

                <h4 className="text-sm font-black text-white uppercase tracking-tight mt-2 group-hover:text-brand-gold transition-colors">
                  {preset.name}
                </h4>
                <div className="text-[11px] text-brand-yellow/80 font-medium mt-0.5">
                  {preset.tagline}
                </div>
                <p className="text-[11px] text-white/50 mt-1.5 leading-relaxed">
                  {preset.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-white/80 group-hover:text-brand-yellow">
                <span>Load in 3D Box</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
