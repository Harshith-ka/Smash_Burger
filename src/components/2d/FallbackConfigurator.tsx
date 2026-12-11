'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { INGREDIENTS } from '@/data/ingredients';
import { CONDIMENTS } from '@/data/condiments';
import { SIDES } from '@/data/sides';
import { Trash2 } from 'lucide-react';

export default function FallbackConfigurator() {
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);
  const removeLayer = useBurgerStore(s => s.removeLayer);
  const explodeFactor = useBurgerStore(s => s.explodeFactor);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#1C1C22] to-[#121216] select-none overflow-hidden">
      {/* 2D Isometric Layered Burger Stage */}
      <div className="relative w-full max-w-md h-96 flex flex-col items-center justify-end pb-8">
        {/* Greaseproof Checker Paper Mat */}
        <div className="absolute bottom-2 w-72 h-36 rounded-[50%] bg-[#FAF6EE] border-4 border-[#D62828] shadow-2xl opacity-90 transform rotate-x-60 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full opacity-30 grid grid-cols-6 grid-rows-3">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className={i % 2 === 0 ? 'bg-[#D62828]' : 'bg-transparent'}
              />
            ))}
          </div>
        </div>

        {/* 2D Layer Stack with Dynamic Explode Spacing */}
        <div className="relative z-10 flex flex-col-reverse items-center">
          {stack.map((layer, idx) => {
            const isBottom = layer.ingredientId === 'brioche-bottom';
            const isSauce = layer.ingredientId.startsWith('sauce-');
            let name = '';
            let color = '#DDD';

            if (isSauce) {
              const sId = layer.ingredientId.replace('sauce-', '');
              name = `${CONDIMENTS[sId]?.label || 'Sauce'} Ribbon`;
              color = layer.sauceColor || '#D62828';
            } else {
              const ing = INGREDIENTS[layer.ingredientId];
              name = ing?.name || 'Ingredient';
              color = ing?.color || '#DDD';
            }

            const translateY = -(idx * 16) - (explodeFactor * idx * 24);

            return (
              <div
                key={layer.layerId}
                style={{
                  transform: `translateY(${translateY}px)`,
                  transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="group relative flex items-center justify-center cursor-pointer my-[-6px]"
              >
                {/* 2D Styled Food Disc / Ribbon */}
                <div
                  className="h-8 rounded-full shadow-md flex items-center justify-center px-4 border border-white/20 transition-all group-hover:scale-105"
                  style={{
                    backgroundColor: color,
                    width: isSauce ? '160px' : `${190 - idx * 2}px`,
                    height: isSauce ? '12px' : '22px',
                  }}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-black/80 drop-shadow-sm truncate">
                    {name}
                  </span>
                </div>

                {/* Quick Delete Hover Button */}
                {!isBottom && (
                  <button
                    onClick={() => removeLayer(layer.layerId)}
                    className="absolute -right-8 p-1 rounded-full bg-brand-red text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                    title="Delete layer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2D Mode Banner */}
      <div className="mt-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/50">
        2D Isometric Layer Configurator (Accessible Fallback Mode)
      </div>
    </div>
  );
}

