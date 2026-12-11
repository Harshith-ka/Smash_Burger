'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useBurgerStore } from '@/store/useBurgerStore';
import { soundFX } from '@/utils/soundEffects';
import {
  X,
  CreditCard,
  CheckCircle,
  Truck,
  Clock,
  ShieldCheck,
  Flame,
  ArrowRight,
} from 'lucide-react';

export default function CheckoutModal() {
  const isCheckoutOpen = useBurgerStore(s => s.isCheckoutOpen);
  const setCheckoutOpen = useBurgerStore(s => s.setCheckoutOpen);
  const resetStack = useBurgerStore(s => s.resetStack);

  const totalPrice = useBurgerStore(s => s.totalPrice);
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const tax = Number((totalPrice * 0.0825).toFixed(2));
  const delivery = totalPrice > 25 ? 0 : 2.99;
  const tipAmount = Number(((totalPrice * tipPercent) / 100).toFixed(2));
  const finalTotal = Number((totalPrice + tax + delivery + tipAmount).toFixed(2));

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
      soundFX.playCheckoutSuccess();

      // Trigger Confetti explosion
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8F1D22', '#D4AF37', '#C59B27', '#F6F0E6'],
        });
      } catch {
        // Confetti fallback
      }
    }, 1200);
  };

  const handleDone = () => {
    setCheckoutOpen(false);
    setStep('form');
    resetStack();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl bg-brand-card border border-brand-border/80 shadow-2xl shadow-black overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-border/60 bg-gradient-to-r from-brand-card to-brand-cardHover">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-red text-white">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white font-display">
                {step === 'form' ? 'Checkout & Delivery' : 'Order Placed!'}
              </h3>
              <p className="text-xs text-white/50">
                {step === 'form' ? 'Double Good Fresh Express' : 'Your meal is hitting the griddle!'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setCheckoutOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handlePlaceOrder} className="p-6 space-y-4">
            {/* Delivery Address */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                Delivery Address
              </label>
              <input
                type="text"
                required
                defaultValue="742 Evergreen Terrace, Apt 4B"
                placeholder="Street address and apartment"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-yellow transition-all"
              />
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-white/70">Phone Number</label>
                <input
                  type="tel"
                  required
                  defaultValue="(555) 234-5678"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-yellow"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-white/70">Name</label>
                <input
                  type="text"
                  required
                  defaultValue="Alex Johnson"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-yellow"
                />
              </div>
            </div>

            {/* Driver Tip */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-white/70">Courier Gratuity</span>
                <span className="font-mono text-brand-gold font-bold">${tipAmount.toFixed(2)}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[15, 18, 20, 25].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTipPercent(p)}
                    className={`py-1.5 rounded-xl text-xs font-bold transition-all ${
                      tipPercent === p
                        ? 'bg-brand-yellow text-brand-black font-black'
                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {p}%
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method Preview */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                Payment Method
              </label>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-brand-gold" />
                  <div>
                    <div className="text-xs font-bold text-white">Apple Pay / Visa •••• 4242</div>
                    <div className="text-[10px] text-white/50">Simulated Instant Stripe Pay</div>
                  </div>
                </div>
                <ShieldCheck className="w-4 h-4 text-green-400" />
              </div>
            </div>

            {/* Total Summary */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-white/60">
                  Total ({stack.length} burger layers + {sides.length} sides)
                </div>
                <div className="text-xl font-black text-white font-mono">
                  ${finalTotal.toFixed(2)}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="py-3 px-6 rounded-xl bg-brand-red hover:bg-brand-darkRed text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-brand-red/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>Place Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Order Confirmation / Tracking Screen */
          <div className="p-6 text-center space-y-5">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-green-500/20 text-green-400 border border-green-500/40">
              <CheckCircle className="w-9 h-9" />
            </div>

            <div>
              <h4 className="text-lg font-black text-white uppercase font-display">
                Smashing Your Burger Now!
              </h4>
              <p className="text-xs text-white/60 mt-1 max-w-sm mx-auto">
                Order <span className="font-mono text-brand-gold font-bold">#DG-9241</span> has
                been routed to Grill Station 3. Fresh Angus patties on the griddle!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-brand-yellow" />
                <div>
                  <div className="text-[10px] text-white/50">Est. Delivery</div>
                  <div className="text-xs font-bold text-white">20–30 Mins</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-brand-red" />
                <div>
                  <div className="text-[10px] text-white/50">Courier</div>
                  <div className="text-xs font-bold text-white">Express Hot-Bag</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full py-3 px-6 rounded-xl bg-brand-yellow text-brand-black text-xs font-black uppercase tracking-wider shadow-lg hover:bg-brand-gold transition-all"
            >
              Build Another Masterpiece
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
