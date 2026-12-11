'use client';

import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import Header from '@/components/ui/Header';
import TopRack from '@/components/ui/TopRack';
import LeftTray from '@/components/ui/LeftTray';
import RightPanel from '@/components/ui/RightPanel';
import BurgerControls from '@/components/ui/BurgerControls';
import ReceiptDrawer from '@/components/ui/ReceiptDrawer';
import CheckoutModal from '@/components/ui/CheckoutModal';
import PresetModal from '@/components/ui/PresetModal';
import MacroModal from '@/components/ui/MacroModal';
import ShareModal from '@/components/ui/ShareModal';
import ComboBanner from '@/components/ui/ComboBanner';
import MobileDrawer from '@/components/ui/MobileDrawer';
import FallbackConfigurator from '@/components/2d/FallbackConfigurator';
import { useBurgerStore } from '@/store/useBurgerStore';

// Dynamically import 3D WebGL Canvas with SSR disabled
const BurgerCanvas = dynamic(() => import('@/components/3d/BurgerCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center w-full h-full bg-brand-black">
      <div className="w-12 h-12 rounded-full border-4 border-brand-red border-t-transparent animate-spin mb-4" />
      <div className="text-sm font-black uppercase tracking-widest text-brand-gold font-display">
        Firing Up Griddle & 3D Stage...
      </div>
      <div className="text-xs text-white/40 mt-1">
        Loading Double Good Smash Box
      </div>
    </div>
  ),
});

export default function BurgerStudioPage() {
  const loadFromShareCode = useBurgerStore(s => s.loadFromShareCode);
  const [is2DMode, setIs2DMode] = React.useState(false);

  // Check URL query parameters for shared custom builds (?build=...)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const buildCode = params.get('build');
      if (buildCode) {
        loadFromShareCode(buildCode);
      }
    }
  }, [loadFromShareCode]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-brand-black select-none">
      {/* 3D WebGL Canvas OR 2D Fallback Stage */}
      <div className="absolute inset-0 z-0">
        {is2DMode ? <FallbackConfigurator /> : <BurgerCanvas />}
      </div>

      {/* 2D / 3D Mode Toggle Pill in bottom-right */}
      <div className="absolute bottom-4 right-4 z-20 hidden md:block pointer-events-auto">
        <button
          onClick={() => setIs2DMode(!is2DMode)}
          className="px-3 py-1.5 rounded-full bg-brand-card/90 backdrop-blur-md border border-brand-border/80 text-[11px] font-bold text-white/70 hover:text-white hover:border-brand-gold/50 shadow-xl transition-all"
        >
          {is2DMode ? 'Switch to 3D Stage' : 'Switch to 2D Mode'}
        </button>
      </div>

      {/* Top Header Bar */}
      <Header />

      {/* Suspended Top Rack Condiment Dispenser (Desktop) */}
      <div className="hidden md:block">
        <TopRack />
      </div>

      {/* Combo Deal Celebration Banner */}
      <ComboBanner />

      {/* Left Tray: "Make It Yours" Ingredient Dispenser (Desktop) */}
      <LeftTray />

      {/* Right Panel: "Better Together" Add-ons & Sides (Desktop) */}
      <div className="hidden md:block">
        <RightPanel />
      </div>

      {/* Bottom Floating Control Bar (Desktop) */}
      <BurgerControls />

      {/* Mobile Drawer (Visible on screens < 768px) */}
      <MobileDrawer />

      {/* Sliding Thermal Receipt Drawer */}
      <ReceiptDrawer />

      {/* Checkout Modal */}
      <CheckoutModal />

      {/* Staff Picks Presets Modal */}
      <PresetModal />

      {/* Nutritional Macros Engine Modal */}
      <MacroModal />

      {/* Name & Share Build Modal */}
      <ShareModal />
    </main>
  );
}
