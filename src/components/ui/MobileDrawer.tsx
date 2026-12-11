'use client';

import React, { useState } from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { INGREDIENT_LIST, INGREDIENTS } from '@/data/ingredients';
import { CONDIMENT_LIST } from '@/data/condiments';
import { SIDES_LIST } from '@/data/sides';
import {
  ChevronUp,
  ChevronDown,
  Plus,
  Check,
  Droplet,
  Layers,
  Utensils,
  ShoppingBag,
} from 'lucide-react';

type MobileTab = 'patty' | 'cheese' | 'veggie' | 'extra' | 'bun' | 'sauces' | 'sides';

const TABS: { id: MobileTab; label: string; icon: string }[] = [
  { id: 'patty', label: 'Patties', icon: '🥩' },
  { id: 'cheese', label: 'Cheese', icon: '🧀' },
  { id: 'veggie', label: 'Veggies', icon: '🥗' },
  { id: 'extra', label: 'Extras', icon: '🥓' },
  { id: 'bun', label: 'Breads', icon: '🍞' },
  { id: 'sauces', label: 'Sauces', icon: '🍾' },
  { id: 'sides', label: 'Sides', icon: '🍟' },
];

export default function MobileDrawer() {
  const [activeTab, setActiveTab] = useState<MobileTab>('patty');
  const [expanded, setExpanded] = useState(false);

  const addIngredient = useBurgerStore(s => s.addIngredient);
  const addSauce = useBurgerStore(s => s.addSauce);
  const addSide = useBurgerStore(s => s.addSide);
  const removeSide = useBurgerStore(s => s.removeSide);
  const sides = useBurgerStore(s => s.sides);
  const totalPrice = useBurgerStore(s => s.totalPrice);
  const stack = useBurgerStore(s => s.stack);
  const hasTopBun = useBurgerStore(s => s.hasTopBun);
  const hasProtein = useBurgerStore(s => s.hasProtein);
  const finishWithTopBun = useBurgerStore(s => s.finishWithTopBun);
  const setReceiptOpen = useBurgerStore(s => s.setReceiptOpen);

  // Filter items based on activeTab
  const ingredients = INGREDIENT_LIST.filter(ing => {
    if (activeTab === 'bun') return ing.category === 'bun' && ing.id !== 'brioche-bottom';
    return ing.category === activeTab;
  });

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 pointer-events-auto">
      {/* Drawer Container */}
      <div
        className={`bg-brand-card/95 backdrop-blur-2xl border-t border-brand-border/80 rounded-t-3xl shadow-2xl transition-all duration-300 flex flex-col ${
          expanded ? 'h-[50vh]' : 'h-48'
        }`}
      >
        {/* Drag Handle & Toggle */}
        <div
          onClick={() => setExpanded(!expanded)}
          className="flex flex-col items-center justify-center pt-2 pb-1 cursor-pointer select-none"
        >
          <div className="w-10 h-1 rounded-full bg-white/20 mb-1" />
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-white/50">
            {expanded ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Swipe Down to Minimize</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Swipe Up for Full Menu</span>
              </>
            )}
          </div>
        </div>

        {/* Category Tabs Scrollbar */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 overflow-x-auto no-scrollbar border-b border-white/10">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Items Grid Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {activeTab === 'sauces' ? (
            /* Sauces Tab */
            <div className="grid grid-cols-2 gap-2">
              {CONDIMENT_LIST.map(condiment => (
                <button
                  key={condiment.id}
                  onClick={() => addSauce(condiment.id)}
                  className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-left"
                >
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: condiment.color }}
                  />
                  <div>
                    <div className="text-xs font-bold text-white">{condiment.label}</div>
                    <div className="text-[10px] text-white/50">
                      {condiment.price > 0 ? `+$${condiment.price.toFixed(2)}` : 'FREE'}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : activeTab === 'sides' ? (
            /* Sides Tab */
            <div className="grid grid-cols-2 gap-2">
              {SIDES_LIST.map(side => {
                const isSelected = sides.includes(side.id);
                return (
                  <button
                    key={side.id}
                    onClick={() => (isSelected ? removeSide(side.id) : addSide(side.id))}
                    className={`p-2 rounded-2xl border flex items-center justify-between text-left ${
                      isSelected
                        ? 'bg-brand-gold/15 border-brand-gold/40'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={side.imageUrl}
                        alt={side.name}
                        className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                        loading="lazy"
                        onError={e => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <div className="min-w-0 pr-1">
                        <div className="text-xs font-bold text-white leading-tight truncate">
                          {side.name}
                        </div>
                        <div className="text-[10px] text-brand-gold font-mono">
                          +${side.price.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    {isSelected ? (
                      <Check className="w-4 h-4 text-brand-gold flex-shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/50 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            /* Ingredients Tab */
            <div className="grid grid-cols-2 gap-2">
              {ingredients.map(ing => {
                const isTop = ing.id === 'brioche-top';
                const isTopDisabled = isTop && (!hasProtein || hasTopBun);

                return (
                  <button
                    key={ing.id}
                    disabled={isTopDisabled}
                    onClick={() => addIngredient(ing)}
                    className={`p-2 rounded-2xl border flex items-center justify-between text-left ${
                      isTopDisabled
                        ? 'opacity-30 bg-white/5 border-white/5'
                        : 'bg-white/5 border-white/10 hover:border-brand-yellow/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={ing.imageUrl}
                        alt={ing.name}
                        className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                        loading="lazy"
                        onError={e => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <div className="min-w-0 pr-1">
                        <div className="text-xs font-bold text-white leading-tight truncate">{ing.name}</div>
                        <div className="text-[10px] text-white/50">
                          {ing.price > 0 ? `+$${ing.price.toFixed(2)}` : 'INCL'}
                        </div>
                      </div>
                    </div>
                    <Plus className="w-3.5 h-3.5 text-white/50 flex-shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Mobile Checkout Bar */}
        <div className="p-3 border-t border-white/10 bg-black/60 flex items-center justify-between">
          <div className="text-left">
            <div className="text-[10px] text-white/60">
              {stack.length} layers • {sides.length} sides
            </div>
            <div className="text-base font-black text-white font-mono">
              ${totalPrice.toFixed(2)}
            </div>
          </div>

          <button
            onClick={() => setReceiptOpen(true)}
            className="py-2.5 px-5 rounded-2xl bg-brand-red text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>View Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
}

