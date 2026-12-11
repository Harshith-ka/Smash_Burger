'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import {
  RotateCw,
  Layers,
  Undo2,
  RefreshCw,
  Flame,
  Utensils,
  Receipt,
  Activity,
  Share2,
} from 'lucide-react';

export default function BurgerControls() {
  const stack = useBurgerStore(s => s.stack);
  const undoLastLayer = useBurgerStore(s => s.undoLastLayer);
  const resetStack = useBurgerStore(s => s.resetStack);
  const turntable = useBurgerStore(s => s.turntable);
  const toggleTurntable = useBurgerStore(s => s.toggleTurntable);
  const exploded = useBurgerStore(s => s.exploded);
  const setExploded = useBurgerStore(s => s.setExploded);
  const macros = useBurgerStore(s => s.macros);
  const totalPrice = useBurgerStore(s => s.totalPrice);
  const hasTopBun = useBurgerStore(s => s.hasTopBun);
  const finishWithTopBun = useBurgerStore(s => s.finishWithTopBun);
  const hasProtein = useBurgerStore(s => s.hasProtein);
  const setReceiptOpen = useBurgerStore(s => s.setReceiptOpen);
  const setIsMacroModalOpen = useBurgerStore(s => s.setIsMacroModalOpen);
  const setIsShareModalOpen = useBurgerStore(s => s.setIsShareModalOpen);

  return (
    <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex-col items-center pointer-events-none">
      {/* Floating Toolbar Pill */}
      <div className="pointer-events-auto flex items-center gap-1.5 md:gap-2 px-3 py-2 rounded-full bg-brand-card/90 backdrop-blur-xl border border-brand-border/80 shadow-2xl shadow-black/80">
        {/* Calories & Protein Clickable Pill */}
        <button
          onClick={() => setIsMacroModalOpen(true)}
          className="flex items-center gap-2 pl-2 pr-3 border-r border-white/10 hover:opacity-80 transition-opacity"
          title="Click to view full macronutrient engine"
        >
          <div className="flex items-center gap-1 text-[11px] font-bold text-white/70">
            <Flame className="w-3.5 h-3.5 text-brand-red" />
            <span className="font-mono">{macros.calories}</span>
            <span className="text-[9px] text-white/40">kcal</span>
          </div>
          <span className="text-white/20">•</span>
          <div className="text-[11px] font-bold text-blue-400 font-mono">
            {macros.protein}g P
          </div>
          <span className="text-white/20">•</span>
          <div className="text-xs font-black text-brand-gold font-mono">
            ${totalPrice.toFixed(2)}
          </div>
        </button>

        {/* Undo Layer */}
        <button
          onClick={undoLastLayer}
          disabled={stack.length <= 1}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="Remove top layer"
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span>Undo</span>
        </button>

        {/* Explode / Deconstruct View Toggle */}
        <button
          onClick={() => setExploded(!exploded)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            exploded
              ? 'bg-brand-yellow text-brand-black font-black'
              : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10'
          }`}
          title="Toggle Exploded Layer View"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Explode</span>
        </button>

        {/* Turntable 360 Spin */}
        <button
          onClick={toggleTurntable}
          className={`p-1.5 md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
            turntable
              ? 'bg-brand-yellow text-brand-black font-black'
              : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10'
          }`}
          title="Auto 360° Rotate"
        >
          <RotateCw className={`w-3.5 h-3.5 ${turntable ? 'animate-spin' : ''}`} />
          <span>Spin 360°</span>
        </button>

        {/* Cap with Top Bun if not placed */}
        {!hasTopBun && hasProtein && (
          <button
            onClick={finishWithTopBun}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black bg-brand-gold text-brand-black hover:bg-white transition-all shadow-md animate-bounceSubtle"
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Cap Bun</span>
          </button>
        )}

        {/* Share Creation */}
        <button
          onClick={() => setIsShareModalOpen(true)}
          className="p-1.5 rounded-full text-white/60 hover:text-green-400 hover:bg-white/5 transition-all"
          title="Name & Share Build"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>

        {/* View Receipt Drawer Trigger */}
        <button
          onClick={() => setReceiptOpen(true)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-red hover:bg-brand-darkRed text-white transition-all shadow-md"
        >
          <Receipt className="w-3.5 h-3.5" />
          <span>Receipt</span>
        </button>

        {/* Reset Burger */}
        <button
          onClick={resetStack}
          className="p-1.5 rounded-full text-white/40 hover:text-brand-red hover:bg-white/5 transition-all"
          title="Reset burger stack"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
