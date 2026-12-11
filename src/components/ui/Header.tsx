'use client';

import React from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import {
  Volume2,
  VolumeX,
  RotateCw,
  Layers,
  Sparkles,
  ShoppingBag,
  Activity,
  Share2,
  Flame,
  Radio,
} from 'lucide-react';

export default function Header() {
  const totalPrice = useBurgerStore(s => s.totalPrice);
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);
  const macros = useBurgerStore(s => s.macros);
  const comboUnlocked = useBurgerStore(s => s.comboUnlocked);
  const soundEnabled = useBurgerStore(s => s.soundEnabled);
  const toggleSound = useBurgerStore(s => s.toggleSound);
  const isSizzlePlaying = useBurgerStore(s => s.isSizzlePlaying);
  const toggleGriddleSizzle = useBurgerStore(s => s.toggleGriddleSizzle);
  const turntable = useBurgerStore(s => s.turntable);
  const toggleTurntable = useBurgerStore(s => s.toggleTurntable);
  const exploded = useBurgerStore(s => s.exploded);
  const setExploded = useBurgerStore(s => s.setExploded);
  const explodeFactor = useBurgerStore(s => s.explodeFactor);
  const setExplodeFactor = useBurgerStore(s => s.setExplodeFactor);
  const isReceiptOpen = useBurgerStore(s => s.isReceiptOpen);
  const setReceiptOpen = useBurgerStore(s => s.setReceiptOpen);
  const setPresetModalOpen = useBurgerStore(s => s.setPresetModalOpen);
  const setIsMacroModalOpen = useBurgerStore(s => s.setIsMacroModalOpen);
  const setIsShareModalOpen = useBurgerStore(s => s.setIsShareModalOpen);
  const cameraFocus = useBurgerStore(s => s.cameraFocus);
  const setCameraFocus = useBurgerStore(s => s.setCameraFocus);

  const totalItems = stack.length + sides.length;

  return (
    <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-3 py-2.5 md:px-6 md:py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none">
      {/* Brand Logo & Tagline */}
      <div className="flex items-center gap-2.5 md:gap-3 pointer-events-auto">
        <div className="flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-brand-red to-brand-darkRed shadow-lg shadow-brand-red/30 border border-brand-red/40">
          <Flame className="w-5 h-5 md:w-6 md:h-6 text-white animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg md:text-2xl font-black tracking-wider text-white uppercase font-display">
              Double Good
            </h1>
            <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brand-gold bg-brand-gold/15 rounded-full border border-brand-gold/30 shadow-sm shadow-brand-gold/10">
              Chef&apos;s Table Edition
            </span>
          </div>
          <p className="text-xs text-brand-gold/80 font-medium tracking-tight hidden sm:block">
            Artisanal Smash Burgers &amp; Craft Meal Customizer
          </p>
        </div>
      </div>

      {/* Center Controls: View modes, Turntable, Explode slider */}
      <div className="hidden lg:flex items-center gap-2 pointer-events-auto bg-brand-card/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-brand-border/60 shadow-xl">
        {/* Presets Button */}
        <button
          onClick={() => setPresetModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
          title="Staff Picks Presets"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Staff Picks</span>
        </button>

        {/* Nutritional Macros HUD */}
        <button
          onClick={() => setIsMacroModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
          title="View Nutritional Macros"
        >
          <Activity className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono">{macros.calories} kcal</span>
          <span className="text-[10px] text-white/40">({macros.protein}g P)</span>
        </button>

        {/* Name & Share Build */}
        <button
          onClick={() => setIsShareModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
          title="Share Custom Build"
        >
          <Share2 className="w-3.5 h-3.5 text-green-400" />
          <span>Share</span>
        </button>

        <div className="w-[1px] h-4 bg-white/15 mx-1" />

        {/* Camera Views */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCameraFocus('hero')}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all ${
              cameraFocus === 'hero' ? 'bg-brand-red text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            Isometric
          </button>
          <button
            onClick={() => setCameraFocus('sauce')}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all ${
              cameraFocus === 'sauce' ? 'bg-brand-red text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            Sauce Focus
          </button>
          <button
            onClick={() => setCameraFocus('sides')}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all ${
              cameraFocus === 'sides' ? 'bg-brand-red text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            Sides View
          </button>
        </div>

        <div className="w-[1px] h-4 bg-white/15 mx-1" />

        {/* Explode / Deconstruct Slider */}
        <div className="flex items-center gap-2 px-2">
          <Layers className={`w-3.5 h-3.5 ${exploded ? 'text-brand-yellow' : 'text-white/50'}`} />
          <span className="text-[11px] font-medium text-white/70">Explode</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={explodeFactor}
            onChange={e => setExplodeFactor(parseFloat(e.target.value))}
            className="w-20 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
          />
        </div>

        <div className="w-[1px] h-4 bg-white/15 mx-1" />

        {/* Griddle Ambient Sizzle Audio Toggle */}
        <button
          onClick={toggleGriddleSizzle}
          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-all ${
            isSizzlePlaying ? 'bg-brand-red/30 text-brand-gold border border-brand-red/50' : 'text-white/50 hover:text-white'
          }`}
          title="Toggle Hot Griddle Sizzle Ambient Audio"
        >
          <Radio className={`w-3 h-3 ${isSizzlePlaying ? 'animate-pulse text-brand-red' : ''}`} />
          <span className="text-[10px]">Sizzle</span>
        </button>

        {/* Turntable 360 Spin */}
        <button
          onClick={toggleTurntable}
          className={`p-1.5 rounded-full transition-all ${
            turntable ? 'bg-brand-yellow text-brand-black' : 'text-white/60 hover:text-white'
          }`}
          title="360° Auto Turntable"
        >
          <RotateCw className={`w-3.5 h-3.5 ${turntable ? 'animate-spin' : ''}`} />
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className={`p-1.5 rounded-full transition-all ${
            soundEnabled ? 'text-white/90 hover:text-white' : 'text-white/30'
          }`}
          title={soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Right: Order Tray / Receipt Cart Pill */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          onClick={() => setReceiptOpen(!isReceiptOpen)}
          className="group flex items-center gap-2.5 md:gap-3 px-3.5 py-1.5 md:px-5 md:py-2.5 rounded-full bg-brand-red hover:bg-brand-darkRed text-white shadow-xl shadow-brand-red/30 border border-white/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-white" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 flex items-center justify-center w-4 h-4 text-[10px] font-black text-brand-black bg-brand-gold rounded-full border border-black">
                {totalItems}
              </span>
            )}
          </div>
          <div className="text-left">
            <div className="text-[9px] md:text-[10px] uppercase font-bold text-white/80 tracking-wider">
              {comboUnlocked ? 'Meal Combo' : 'Meal Tray'}
            </div>
            <div className="text-xs md:text-sm font-black tracking-tight text-white font-mono">
              ${totalPrice.toFixed(2)}
            </div>
          </div>
        </button>
      </div>
    </header>
  );
}
