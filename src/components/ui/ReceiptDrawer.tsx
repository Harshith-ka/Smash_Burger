'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { INGREDIENTS } from '@/data/ingredients';
import { CONDIMENTS } from '@/data/condiments';
import { SIDES } from '@/data/sides';
import { X, ArrowRight, Printer, Flame, Tag } from 'lucide-react';

export default function ReceiptDrawer() {
  const isReceiptOpen = useBurgerStore(s => s.isReceiptOpen);
  const setReceiptOpen = useBurgerStore(s => s.setReceiptOpen);
  const setCheckoutOpen = useBurgerStore(s => s.setCheckoutOpen);

  const burgerName = useBurgerStore(s => s.burgerName);
  const basePrice = useBurgerStore(s => s.basePrice);
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);
  const totalPrice = useBurgerStore(s => s.totalPrice);
  const macros = useBurgerStore(s => s.macros);
  const comboUnlocked = useBurgerStore(s => s.comboUnlocked);
  const comboDiscount = useBurgerStore(s => s.comboDiscount);

  if (!isReceiptOpen) return null;

  const tax = Number((totalPrice * 0.0825).toFixed(2));
  const delivery = totalPrice > 25 ? 0 : 2.99;
  const grandTotal = Number((totalPrice + tax + delivery).toFixed(2));

  const orderDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-start pointer-events-auto bg-black/60 backdrop-blur-sm animate-fade-in">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={() => setReceiptOpen(false)} />

      {/* Sliding Thermal Receipt Panel */}
      <div className="relative z-10 w-full max-w-md h-full max-h-[92vh] my-auto ml-2 md:ml-8 flex flex-col rounded-3xl bg-[#F7F5EB] text-[#1B1B1B] shadow-2xl shadow-black/90 border border-white/40 overflow-hidden transform animate-receiptSlide font-receipt">
        {/* Perforated Receipt Top Edge */}
        <div className="w-full h-4 bg-[#E8E4D3] flex items-center justify-between px-2 overflow-hidden">
          <div className="w-full flex space-x-1">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 bg-black/60 rotate-45 transform -translate-y-2"
              />
            ))}
          </div>
        </div>

        {/* Receipt Header */}
        <div className="px-6 pt-4 pb-3 border-b-2 border-dashed border-[#B5B099] text-center">
          <div className="flex justify-end">
            <button
              onClick={() => setReceiptOpen(false)}
              className="p-1.5 rounded-full hover:bg-black/5 text-black/60 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-[#1A1A1A] text-white rounded-full text-xs font-black uppercase tracking-widest font-display mb-2">
            <Flame className="w-3.5 h-3.5 text-brand-gold" />
            DOUBLE GOOD SMASH CO.
          </div>

          <p className="text-[11px] font-bold text-black/70">
            STORE #042 • 742 EVERGREEN BLVD
          </p>
          <p className="text-[10px] text-black/50 mt-0.5">
            TEL: (555) 368-2534 • WWW.DOUBLEGOOD.EAT
          </p>
          <div className="flex justify-between items-center text-[10px] text-black/60 mt-3 pt-2 border-t border-black/10">
            <span>ORD #9241-DG</span>
            <span>{orderDate}</span>
          </div>
        </div>

        {/* Itemized Order List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 custom-scrollbar text-xs">
          <div className="flex items-center justify-between font-black text-xs uppercase tracking-wider text-black/80 pb-1 border-b border-black/20">
            <span>★ {burgerName.toUpperCase()}</span>
            <span>3D BUILD</span>
          </div>

          {/* Base Platform */}
          <div className="flex justify-between font-bold">
            <span>Base Artisanal Build</span>
            <span>${basePrice.toFixed(2)}</span>
          </div>

          {/* Stack Layers Breakdown */}
          <div className="pl-2 space-y-1 text-[11px] text-black/70">
            {stack.map((layer, idx) => {
              const isSauce = layer.ingredientId.startsWith('sauce-');
              let name = '';
              let price = 0;

              if (isSauce) {
                const sId = layer.ingredientId.replace('sauce-', '');
                name = `Squirt: ${CONDIMENTS[sId]?.label || 'Sauce'}`;
                price = CONDIMENTS[sId]?.price || 0;
              } else {
                const ing = INGREDIENTS[layer.ingredientId];
                name = ing?.name || 'Custom Layer';
                price = ing?.price || 0;
              }

              return (
                <div key={layer.layerId} className="flex justify-between">
                  <span className="truncate pr-2">
                    {idx + 1}. {name}
                  </span>
                  <span className="font-mono text-black/90">
                    {price > 0 ? `+$${price.toFixed(2)}` : 'INCL'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Sides Breakdown */}
          {sides.length > 0 && (
            <div className="pt-2 border-t border-dashed border-black/20 space-y-1.5">
              <div className="font-black text-xs uppercase tracking-wider text-black/80 pb-0.5">
                ★ SIDES & DRINKS
              </div>
              {sides.map(sideId => {
                const side = SIDES[sideId];
                if (!side) return null;
                return (
                  <div key={sideId} className="flex justify-between text-[11px]">
                    <span>
                      {side.icon} {side.name}
                    </span>
                    <span className="font-mono text-black/90 font-bold">
                      ${side.price.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Combo Meal Discount */}
          {comboUnlocked && (
            <div className="p-2 rounded-lg bg-green-500/10 border border-green-600/30 text-green-800 flex items-center justify-between font-bold text-[11px]">
              <span className="flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                Combo Meal Bundle Discount
              </span>
              <span className="font-mono">-${comboDiscount.toFixed(2)}</span>
            </div>
          )}

          {/* Nutritional Breakdown */}
          <div className="pt-2 border-t border-dashed border-black/20 text-[10px] text-black/60 flex justify-between">
            <span>NUTRITION: {macros.calories} KCAL</span>
            <span>
              {macros.protein}g P • {macros.carbs}g C • {macros.fat}g F
            </span>
          </div>

          {/* Subtotal & Taxes Section */}
          <div className="pt-3 border-t-2 border-dashed border-[#B5B099] space-y-1 text-xs">
            <div className="flex justify-between text-black/70">
              <span>Items Subtotal</span>
              <span className="font-mono">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-black/70">
              <span>State Sales Tax (8.25%)</span>
              <span className="font-mono">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-black/70">
              <span>Estimated Delivery</span>
              <span className="font-mono">
                {delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`}
              </span>
            </div>
          </div>

          {/* Grand Total */}
          <div className="pt-2 border-t-2 border-black flex justify-between items-baseline font-black text-base text-black">
            <span>AMOUNT DUE:</span>
            <span className="text-xl font-mono">${grandTotal.toFixed(2)}</span>
          </div>

          {/* Barcode Mock */}
          <div className="pt-4 flex flex-col items-center justify-center opacity-70">
            <div className="flex items-end h-8 space-x-[2px]">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-black"
                  style={{
                    width: (i % 3 === 0 ? 3 : i % 2 === 0 ? 1 : 2) + 'px',
                    height: (i % 5 === 0 ? 32 : 24) + 'px',
                  }}
                />
              ))}
            </div>
            <div className="text-[9px] font-mono tracking-widest text-black/50 mt-1">
              *DG-849204-BURGER*
            </div>
          </div>
        </div>

        {/* Sticky Primary Checkout Button */}
        <div className="p-4 bg-[#EBE7D8] border-t border-[#B5B099]">
          <button
            onClick={() => {
              setReceiptOpen(false);
              setCheckoutOpen(true);
            }}
            className="w-full py-3.5 px-6 rounded-2xl bg-brand-red hover:bg-brand-darkRed text-white text-sm font-black uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-brand-red/30 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
