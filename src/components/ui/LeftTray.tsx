'use client';

import React, { useState } from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { INGREDIENT_LIST, INGREDIENTS } from '@/data/ingredients';
import { Ingredient } from '@/types/burger';
import {
  Layers,
  Plus,
  Trash2,
  Undo2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Check,
  Utensils,
  Eraser,
  ShieldAlert,
  GripVertical,
} from 'lucide-react';

type TrayCategory = 'bun' | 'patty' | 'cheese' | 'veggie' | 'extra';

const CATEGORIES: { id: TrayCategory; label: string; icon: string }[] = [
  { id: 'patty', label: 'Patties', icon: '🥩' },
  { id: 'cheese', label: 'Cheeses', icon: '🧀' },
  { id: 'veggie', label: 'Veggies', icon: '🥗' },
  { id: 'extra', label: 'Extras', icon: '🥓' },
  { id: 'bun', label: 'Breads', icon: '🍞' },
];

export default function LeftTray() {
  const [collapsed, setCollapsed] = useState(false);
  const [showStackInspector, setShowStackInspector] = useState(false);

  const activeCategory = useBurgerStore(s => s.activeCategory);
  const setActiveCategory = useBurgerStore(s => s.setActiveCategory);
  const addIngredient = useBurgerStore(s => s.addIngredient);
  const removeLayer = useBurgerStore(s => s.removeLayer);
  const undoLastLayer = useBurgerStore(s => s.undoLastLayer);
  const clearAllSauces = useBurgerStore(s => s.clearAllSauces);
  const finishWithTopBun = useBurgerStore(s => s.finishWithTopBun);
  const resetStack = useBurgerStore(s => s.resetStack);

  const stack = useBurgerStore(s => s.stack);
  const hasTopBun = useBurgerStore(s => s.hasTopBun);
  const hasProtein = useBurgerStore(s => s.hasProtein);
  const dietaryConflicts = useBurgerStore(s => s.dietaryConflicts);

  const filteredIngredients = INGREDIENT_LIST.filter(ing => {
    if (activeCategory === 'bun') {
      return ing.category === 'bun' && ing.id !== 'brioche-bottom';
    }
    return ing.category === activeCategory;
  });

  const hasSaucesInStack = stack.some(l => l.ingredientId.startsWith('sauce-'));

  const handleDragStart = (e: React.DragEvent, ing: Ingredient) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ type: 'ingredient', id: ing.id }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside
      className={`hidden md:flex absolute top-20 bottom-4 left-4 z-20 transition-all duration-300 pointer-events-none ${
        collapsed ? '-translate-x-[calc(100%-2.5rem)]' : 'translate-x-0'
      }`}
    >
      <div className="relative pointer-events-auto flex flex-col w-84 md:w-96 h-full rounded-3xl bg-brand-card/95 backdrop-blur-2xl border border-brand-border/80 shadow-2xl shadow-black/80 overflow-hidden">
        {/* Panel Header */}
        <div className="p-4 border-b border-brand-border/60 bg-gradient-to-r from-brand-card to-brand-cardHover">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-red/20 text-brand-red border border-brand-red/30">
                <Flame className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-white font-display">
                  Make It Yours
                </h2>
                <p className="text-[10px] text-white/50 tracking-tight">
                  Drag items onto the 3D box or click to stack
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={undoLastLayer}
                disabled={stack.length <= 1}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                title="Undo last layer"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowStackInspector(!showStackInspector)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  showStackInspector
                    ? 'bg-brand-yellow text-brand-black font-black'
                    : 'bg-white/5 hover:bg-white/10 text-white/70'
                }`}
                title="Inspect stacked layers"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{stack.length} Layers</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 mt-3 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-brand-red text-white shadow-md shadow-brand-red/30 border border-brand-red/50'
                      : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <span className="text-xs">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dietary Warning Alert Banner */}
        {dietaryConflicts.length > 0 && (
          <div className="px-4 py-2 bg-brand-yellow/15 border-b border-brand-yellow/30 text-[11px] text-brand-gold flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{dietaryConflicts[0].message}</span>
          </div>
        )}

        {/* Stacking Rules Notice */}
        {!hasProtein && (
          <div className="px-4 py-1.5 bg-brand-yellow/15 border-b border-brand-yellow/30 text-[11px] text-brand-gold font-medium flex items-center justify-between">
            <span>Add at least one protein patty</span>
            <span className="animate-pulse font-bold">1 Required</span>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
          {showStackInspector ? (
            /* Stack Layers Inspector */
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-white/60 px-1">
                <span>Top of Burger</span>
                <div className="flex items-center gap-2">
                  {hasSaucesInStack && (
                    <button
                      onClick={clearAllSauces}
                      className="text-brand-yellow hover:underline text-[11px] flex items-center gap-1"
                      title="Wipe only sauce layers"
                    >
                      <Eraser className="w-3 h-3" />
                      <span>Wipe Sauces</span>
                    </button>
                  )}
                  <button
                    onClick={resetStack}
                    className="text-brand-red hover:underline text-[11px]"
                  >
                    Reset All
                  </button>
                </div>
              </div>

              {stack
                .slice()
                .reverse()
                .map(layer => {
                  const isBottom = layer.ingredientId === 'brioche-bottom';
                  const isSauce = layer.ingredientId.startsWith('sauce-');
                  let title = '';
                  let price = 0;
                  let color = '#FFF';

                  if (isSauce) {
                    title = layer.ingredientId.replace('sauce-', '').toUpperCase() + ' SQUIRT';
                    price = 0.5;
                    color = layer.sauceColor || '#8F1D22';
                  } else {
                    const ing = INGREDIENTS[layer.ingredientId];
                    title = ing?.name || 'Custom Layer';
                    price = ing?.price || 0;
                    color = ing?.color || '#FFF';
                  }

                  return (
                    <div
                      key={layer.layerId}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-3.5 h-3.5 rounded-full shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                        <div>
                          <div className="text-xs font-bold text-white tracking-tight">
                            {title}
                          </div>
                          <div className="text-[10px] text-white/50 font-mono">
                            {price > 0 ? `+$${price.toFixed(2)}` : 'Included'}
                          </div>
                        </div>
                      </div>

                      {!isBottom && (
                        <button
                          onClick={() => removeLayer(layer.layerId)}
                          className="p-1 rounded-md text-white/40 hover:text-brand-red hover:bg-brand-red/10 opacity-70 group-hover:opacity-100 transition-all"
                          title="Delete layer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}

              <div className="text-xs font-bold text-white/60 px-1 pt-1">
                Bottom Bun (Pre-placed)
              </div>
            </div>
          ) : (
            /* Dispenser Bins Grid with Realistic Photos & Drag-and-Drop */
            <div className="grid grid-cols-1 gap-2.5">
              {filteredIngredients.map(ing => {
                const isTopBun = ing.id === 'brioche-top';
                const isTopBunDisabled = isTopBun && (!hasProtein || hasTopBun);

                return (
                  <div
                    key={ing.id}
                    draggable={!isTopBunDisabled}
                    onDragStart={e => handleDragStart(e, ing)}
                    onClick={() => {
                      if (!isTopBunDisabled) addIngredient(ing);
                    }}
                    className={`group relative flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-grab active:cursor-grabbing transform hover:-translate-y-0.5 active:translate-y-0 ${
                      isTopBunDisabled
                        ? 'opacity-40 cursor-not-allowed bg-white/5 border-white/5'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-brand-yellow/50 hover:shadow-xl hover:shadow-brand-yellow/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Realistic High-Res Food Photo Thumbnail */}
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-black/40 border border-white/15 shadow-md">
                        <img
                          src={ing.imageUrl}
                          alt={ing.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 pr-1">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-xs font-black text-white tracking-tight truncate">
                            {ing.name}
                          </h3>
                          {ing.badge && (
                            <span className="px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider rounded-full bg-brand-yellow/20 text-brand-yellow border border-brand-yellow/30 flex-shrink-0">
                              {ing.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-white/50 leading-relaxed line-clamp-1 mt-0.5">
                          {ing.description}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-white/60">
                          <span className="font-mono">{ing.macros.calories} kcal</span>
                          <span>•</span>
                          <span className="font-mono text-blue-400">{ing.macros.protein}g P</span>
                          <span>•</span>
                          <span className="font-mono text-brand-gold font-bold">
                            {ing.price > 0 ? `+$${ing.price.toFixed(2)}` : 'Included'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Drag Grip / Add Button */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className="text-white/20 group-hover:text-white/60 transition-colors hidden sm:block">
                        <GripVertical className="w-4 h-4" />
                      </span>
                      <button
                        disabled={isTopBunDisabled}
                        className="flex items-center justify-center w-8 h-8 rounded-xl bg-white/10 group-hover:bg-brand-red text-white/80 group-hover:text-white transition-all shadow-sm"
                        title="Click to Stack or Drag to 3D Stage"
                      >
                        <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Panel Footer */}
        <div className="p-3 border-t border-brand-border/60 bg-brand-card/90">
          {!hasTopBun ? (
            <button
              onClick={finishWithTopBun}
              disabled={!hasProtein}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${
                hasProtein
                  ? 'bg-gradient-to-r from-brand-yellow to-brand-gold text-brand-black hover:opacity-95 transform hover:scale-[1.01]'
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Cap with Brioche Crown Bun</span>
            </button>
          ) : (
            <div className="w-full py-2 px-3 rounded-xl bg-green-500/15 border border-green-500/30 text-green-400 text-xs font-bold flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              <span>Burger Crown Placed</span>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Tab Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="pointer-events-auto self-center -ml-1 flex items-center justify-center w-6 h-14 rounded-r-xl bg-brand-card hover:bg-brand-cardHover border-y border-r border-brand-border/80 text-white/70 hover:text-white shadow-xl transition-all"
        title={collapsed ? 'Expand Tray' : 'Collapse Tray'}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
