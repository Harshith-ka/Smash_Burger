'use client';

import React, { useState } from 'react';
import { useBurgerStore } from '@/store/useBurgerStore';
import { X, Share2, Copy, Check, Download, Sparkles, Flame } from 'lucide-react';

export default function ShareModal() {
  const isShareModalOpen = useBurgerStore(s => s.isShareModalOpen);
  const setIsShareModalOpen = useBurgerStore(s => s.setIsShareModalOpen);
  const burgerName = useBurgerStore(s => s.burgerName);
  const setBurgerName = useBurgerStore(s => s.setBurgerName);
  const generateShareUrl = useBurgerStore(s => s.generateShareUrl);
  const totalPrice = useBurgerStore(s => s.totalPrice);
  const macros = useBurgerStore(s => s.macros);
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);

  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isShareModalOpen) return null;

  const shareUrl = generateShareUrl();

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const handleDownloadCard = () => {
    setDownloading(true);
    // Draw branded meal card on HTML canvas and download PNG
    if (typeof document !== 'undefined') {
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Dark background
        ctx.fillStyle = '#141418';
        ctx.fillRect(0, 0, 640, 720);

        // Header band
        ctx.fillStyle = '#8F1D22';
        ctx.fillRect(0, 0, 640, 80);

        ctx.fillStyle = '#F6F0E6';
        ctx.font = '900 24px sans-serif';
        ctx.fillText('DOUBLE GOOD SMASH BURGER CO.', 40, 50);

        // Burger Name
        ctx.fillStyle = '#D4AF37';
        ctx.font = '900 32px sans-serif';
        ctx.fillText(burgerName.toUpperCase(), 40, 150);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(`$${totalPrice.toFixed(2)}  •  ${macros.calories} KCAL`, 40, 195);

        // Stats Box
        ctx.fillStyle = '#1E1E24';
        ctx.fillRect(40, 230, 560, 100);

        ctx.fillStyle = '#AAAAAA';
        ctx.font = '14px sans-serif';
        ctx.fillText('PROTEIN', 70, 265);
        ctx.fillText('CARBS', 250, 265);
        ctx.fillText('FAT', 430, 265);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(`${macros.protein}g`, 70, 305);
        ctx.fillText(`${macros.carbs}g`, 250, 305);
        ctx.fillText(`${macros.fat}g`, 430, 305);

        // Layers summary
        ctx.fillStyle = '#888888';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(`CUSTOM 3D BUILD (${stack.length} BURGER LAYERS + ${sides.length} SIDES)`, 40, 380);

        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2;
        ctx.strokeRect(40, 410, 560, 220);

        ctx.fillStyle = '#EAE2B7';
        ctx.font = '16px monospace';
        ctx.fillText('★ HAND-SMASHED ON A 450° CHROME GRIDDLE', 70, 460);
        ctx.fillText('★ 100% ARTISANAL BRIOCHE & MELTED CHEDDAR', 70, 500);
        ctx.fillText('★ CRAFT SIDES IN COMPARTMENT TAKE-OUT TRAY', 70, 540);
        ctx.fillText(`SCAN OR VISIT: ${window.location.host}`, 70, 580);

        // Download trigger
        const link = document.createElement('a');
        link.download = `${burgerName.toLowerCase().replace(/\s+/g, '-')}-meal-card.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
    }
    setTimeout(() => setDownloading(false), 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in pointer-events-auto">
      <div className="relative w-full max-w-md rounded-3xl bg-brand-card border border-brand-border/80 shadow-2xl shadow-black overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-border/60 bg-gradient-to-r from-brand-card to-brand-cardHover">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-red text-white">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white font-display">
                Name & Share Build
              </h3>
              <p className="text-xs text-white/50">
                Share your 3D custom creation with friends
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsShareModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Custom Burger Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-white/70">
              Give Your Creation a Legend Name
            </label>
            <div className="relative">
              <input
                type="text"
                value={burgerName}
                onChange={e => setBurgerName(e.target.value)}
                maxLength={36}
                placeholder="e.g. Alex's Midnight Monster"
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white font-bold text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
              />
              <span className="absolute right-3 top-3.5 text-xs text-white/30 font-mono">
                {burgerName.length}/36
              </span>
            </div>
          </div>

          {/* Branded Card Preview */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-cardHover to-black border border-brand-gold/30 shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-black uppercase text-brand-gold tracking-wider">
                  Double Good Meal Card
                </span>
              </div>
              <span className="font-mono text-xs text-white/80 font-bold">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="text-base font-black text-white uppercase font-display tracking-tight">
              {burgerName}
            </div>

            <div className="flex items-center gap-3 text-xs text-white/60 font-mono pt-1 border-t border-white/10">
              <span>{macros.calories} kcal</span>
              <span>•</span>
              <span>{macros.protein}g protein</span>
              <span>•</span>
              <span>{stack.length} layers</span>
            </div>
          </div>

          {/* Action Buttons: Copy Link & Download Meal Card */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleCopyLink}
              className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold flex items-center justify-center gap-2 border border-white/10 transition-all transform active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy 3D Link</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadCard}
              disabled={downloading}
              className="py-3 px-4 rounded-2xl bg-brand-yellow hover:bg-brand-gold text-brand-black text-xs font-black flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Exporting...' : 'Save Meal Card'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

