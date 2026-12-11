'use client';

import React, { useState } from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { SIDES_LIST } from '@/data/sides';
import { SideItem } from '@/types/burger';
import { ChevronRight, ChevronLeft, Sparkles, Plus, Check, GripVertical } from 'lucide-react';

export default function RightPanel() {
  const [collapsed, setCollapsed] = useState(false);
  const sides = useBurgerStore(s => s.sides);
  const addSide = useBurgerStore(s => s.addSide);
  const removeSide = useBurgerStore(s => s.removeSide);

  const handleDragStart = (e: React.DragEvent, side: SideItem) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ type: 'side', id: side.id }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside
      className={`hidden md:flex absolute top-20 bottom-4 right-4 z-20 transition-all duration-300 pointer-events-none ${
        collapsed ? 'translate-x-[calc(100%-2.5rem)]' : 'translate-x-0'
      }`}
    >
      {/* Collapse Tab Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="pointer-events-auto self-center -mr-1 flex items-center justify-center w-6 h-14 rounded-l-xl bg-brand-card hover:bg-brand-cardHover border-y border-l border-brand-border/80 text-white/70 hover:text-white shadow-xl transition-all"
        title={collapsed ? 'Expand Sides' : 'Collapse Sides'}
      >
        {collapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      <div className="relative pointer-events-auto flex flex-col w-[260px] lg:w-[280px] h-full rounded-3xl bg-brand-card/95 backdrop-blur-2xl border border-brand-border/80 shadow-2xl shadow-black/80 overflow-hidden">
        {/* Panel Header */}
        <div className="p-3 border-b border-brand-border/60 bg-gradient-to-l from-brand-card to-brand-cardHover">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-brand-gold/20 text-brand-gold border border-brand-gold/30">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <div>
              <h2 className="text-xs font-black uppercase tracking-wider text-white font-display">
                Better Together
              </h2>
              <p className="text-[9px] text-white/50 tracking-tight">
                Drag to compartment or click to add
              </p>
            </div>
          </div>
        </div>

        {/* Sides Grid List with Photos & Drag */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-2 custom-scrollbar">
          {SIDES_LIST.map(side => {
            const isSelected = sides.includes(side.id);

            return (
              <div
                key={side.id}
                draggable="true"
                onDragStart={e => handleDragStart(e, side)}
                onClick={() => {
                  if (isSelected) {
                    removeSide(side.id);
                  } else {
                    addSide(side.id);
                  }
                }}
                className={`group relative flex items-center justify-between p-2 rounded-xl border transition-all cursor-grab active:cursor-grabbing transform hover:-translate-y-0.5 active:translate-y-0 ${
                  isSelected
                    ? 'bg-brand-gold/15 border-brand-gold/50 shadow-md shadow-brand-gold/10'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Photo Thumbnail */}
                  <div className="relative w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 bg-black/40 border border-white/15 shadow-sm">
                    <img
                      src={side.imageUrl}
                      alt={side.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 pr-1">
                    <div className="flex items-center gap-1">
                      <h3 className="text-[11px] font-black text-white tracking-tight truncate">
                        {side.name}
                      </h3>
                      {side.badge && (
                        <span className="px-1 py-0.2 text-[7px] font-bold uppercase tracking-wider rounded-full bg-brand-red/20 text-brand-red border border-brand-red/30 flex-shrink-0">
                          {side.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[9px] text-white/50 leading-tight line-clamp-1 mt-0.5">
                      {side.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5 text-[9px] text-white/60">
                      <span className="font-mono">{side.macros.calories} kcal</span>
                      <span>•</span>
                      <span className="font-mono text-brand-gold font-bold">
                        +${side.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Toggle Action */}
                <div className="flex items-center gap-1 flex-shrink-0 ml-1">
                  <span className="text-white/20 group-hover:text-white/60 transition-colors hidden sm:block">
                    <GripVertical className="w-3.5 h-3.5" />
                  </span>
                  <button
                    className={`flex items-center justify-center w-6 h-6 rounded-lg transition-all shadow-sm ${
                      isSelected
                        ? 'bg-brand-gold text-brand-black font-bold'
                        : 'bg-white/10 group-hover:bg-brand-red text-white/70 group-hover:text-white'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compartment Status Footer */}
        <div className="p-2.5 border-t border-brand-border/60 bg-brand-card/90">
          <div className="flex items-center justify-between text-[11px] text-white/70">
            <span>Compartment:</span>
            <span className="font-mono font-bold text-brand-gold">
              {sides.length} item{sides.length === 1 ? '' : 's'} placed
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
