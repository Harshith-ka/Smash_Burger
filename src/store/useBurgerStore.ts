import { create } from 'zustand';
import { BurgerStackLayer, Ingredient, MealPreset, MealNutritionalTotals, DietaryConflict } from '@/types/burger';
import { INGREDIENTS } from '@/data/ingredients';
import { CONDIMENTS } from '@/data/condiments';
import { SIDES } from '@/data/sides';
import { soundFX } from '@/utils/soundEffects';
import { generateSauceSplinePoints } from '@/utils/proceduralSauce';

const SCALE_FACTOR = 0.024; // Converts mm to Three.js scene units
const COMBO_DISCOUNT_AMOUNT = 1.5;

interface BurgerStoreState {
  // Burger Identity
  burgerName: string;
  setBurgerName: (name: string) => void;

  // Pricing & Macros
  basePrice: number;
  stack: BurgerStackLayer[];
  sides: string[];
  totalPrice: number;
  macros: MealNutritionalTotals;
  comboUnlocked: boolean;
  comboDiscount: number;
  dietaryConflicts: DietaryConflict[];

  // Stacking Status
  hasTopBun: boolean;
  hasProtein: boolean;

  // Condiment Animation State
  activeSauceSquirt: {
    condimentId: string;
    progress: number; // 0 to 1
  } | null;

  // View & Camera Controls
  exploded: boolean;
  explodeFactor: number; // 0 to 1
  turntable: boolean;
  cameraFocus: 'hero' | 'top' | 'sauce' | 'sides';

  // Audio & Sizzle
  soundEnabled: boolean;
  isSizzlePlaying: boolean;

  // UI Drawers & Modals
  isReceiptOpen: boolean;
  isCheckoutOpen: boolean;
  isPresetModalOpen: boolean;
  isMacroModalOpen: boolean;
  isShareModalOpen: boolean;
  isMobileDrawerOpen: boolean;
  activeCategory: 'bun' | 'patty' | 'cheese' | 'veggie' | 'extra';

  // Actions
  addIngredient: (ingredient: Ingredient) => void;
  removeLayer: (layerId: string) => void;
  undoLastLayer: () => void;
  clearAllSauces: () => void;
  addSauce: (condimentId: string) => Promise<void>;
  addSide: (sideId: string) => void;
  removeSide: (sideId: string) => void;
  finishWithTopBun: () => void;
  resetStack: () => void;
  loadPreset: (preset: MealPreset) => void;
  generateShareUrl: () => string;
  loadFromShareCode: (code: string) => boolean;

  // Controls Actions
  setExploded: (exploded: boolean) => void;
  setExplodeFactor: (factor: number) => void;
  toggleTurntable: () => void;
  setCameraFocus: (focus: 'hero' | 'top' | 'sauce' | 'sides') => void;
  setReceiptOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setPresetModalOpen: (open: boolean) => void;
  setIsMacroModalOpen: (open: boolean) => void;
  setIsShareModalOpen: (open: boolean) => void;
  setIsMobileDrawerOpen: (open: boolean) => void;
  toggleSound: () => void;
  toggleGriddleSizzle: () => void;
  setActiveCategory: (cat: 'bun' | 'patty' | 'cheese' | 'veggie' | 'extra') => void;
}

// Helper: Calculate totals, macros, combo discount, and conflicts
function calculateOrderTotals(stack: BurgerStackLayer[], sides: string[], basePrice: number = 6.5) {
  let price = basePrice;
  let calories = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;

  // Check for dietary preferences
  const isLettuceWrap = stack.some(l => l.ingredientId === 'lettuce-wrap');
  const isPlantPatty = stack.some(l => l.ingredientId === 'plant-smash');
  const conflicts: DietaryConflict[] = [];

  stack.forEach(layer => {
    if (layer.ingredientId.startsWith('sauce-')) {
      const sauceId = layer.ingredientId.replace('sauce-', '');
      const sauce = CONDIMENTS[sauceId];
      if (sauce) {
        price += sauce.price;
        calories += sauce.macros.calories;
        protein += sauce.macros.protein;
        carbs += sauce.macros.carbs;
        fat += sauce.macros.fat;
      }
    } else {
      const ing = INGREDIENTS[layer.ingredientId];
      if (ing) {
        price += ing.price;
        calories += ing.macros.calories;
        protein += ing.macros.protein;
        carbs += ing.macros.carbs;
        fat += ing.macros.fat;

        // Conflict check: if user picked lettuce wrap for gluten-free but added crispy chicken
        if (isLettuceWrap && ing.containsGluten && ing.id !== 'brioche-bottom') {
          conflicts.push({
            type: 'gluten',
            message: `Lettuce wrap is Gluten-Free, but ${ing.name} contains gluten!`,
            triggerItem: ing.name,
          });
        }

        // Conflict check: vegan patty + dairy cheese
        if (isPlantPatty && ing.containsDairy) {
          conflicts.push({
            type: 'dairy',
            message: `Plant smash is Vegan, but ${ing.name} contains dairy!`,
            triggerItem: ing.name,
          });
        }
      }
    }
  });

  // Calculate Sides & Drinks
  let hasSideFood = false;
  let hasDrink = false;

  sides.forEach(sideId => {
    const side = SIDES[sideId];
    if (side) {
      price += side.price;
      calories += side.macros.calories;
      protein += side.macros.protein;
      carbs += side.macros.carbs;
      fat += side.macros.fat;

      if (side.category === 'fries' || side.category === 'rings') {
        hasSideFood = true;
      }
      if (side.category === 'drink') {
        hasDrink = true;
      }
    }
  });

  // Combo Deal: Burger + Side + Drink unlocks -$1.50
  const hasBurger = stack.length > 1;
  const comboUnlocked = hasBurger && hasSideFood && hasDrink;
  const comboDiscount = comboUnlocked ? COMBO_DISCOUNT_AMOUNT : 0;
  const finalPrice = Math.max(0, price - comboDiscount);

  const hasTop = stack.some(l => l.ingredientId === 'brioche-top' || (l.ingredientId.includes('bun') && l.layerId !== 'layer-bottom-bun'));
  const hasProt = stack.some(l => {
    const ing = INGREDIENTS[l.ingredientId];
    return ing && ing.category === 'patty';
  });

  return {
    totalPrice: Number(finalPrice.toFixed(2)),
    macros: {
      calories: Math.round(calories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat),
    },
    comboUnlocked,
    comboDiscount,
    dietaryConflicts: conflicts,
    hasTopBun: hasTop,
    hasProtein: hasProt,
  };
}

export const useBurgerStore = create<BurgerStoreState>((set, get) => {
  const initialBottom = INGREDIENTS['brioche-bottom'];
  const initialLayer: BurgerStackLayer = {
    layerId: 'layer-bottom-bun',
    ingredientId: initialBottom.id,
    yOffset: (initialBottom.thicknessMm * SCALE_FACTOR) / 2,
    height: initialBottom.thicknessMm * SCALE_FACTOR,
    rotationY: 0,
    jitterX: 0,
    jitterZ: 0,
    settlingCompression: 1,
    createdAt: Date.now(),
  };

  const initialTotals = calculateOrderTotals([initialLayer], []);

  return {
    burgerName: 'My Double Good Smash',
    setBurgerName: (name: string) => set({ burgerName: name }),

    basePrice: 6.5,
    stack: [initialLayer],
    sides: [],
    totalPrice: initialTotals.totalPrice,
    macros: initialTotals.macros,
    comboUnlocked: initialTotals.comboUnlocked,
    comboDiscount: initialTotals.comboDiscount,
    dietaryConflicts: initialTotals.dietaryConflicts,
    hasTopBun: false,
    hasProtein: false,

    activeSauceSquirt: null,
    exploded: false,
    explodeFactor: 0,
    turntable: false,
    cameraFocus: 'hero',
    soundEnabled: true,
    isSizzlePlaying: false,

    isReceiptOpen: false,
    isCheckoutOpen: false,
    isPresetModalOpen: false,
    isMacroModalOpen: false,
    isShareModalOpen: false,
    isMobileDrawerOpen: false,
    activeCategory: 'patty',

    addIngredient: (ingredient: Ingredient) => {
      const state = get();

      if (ingredient.id === 'brioche-top' && state.hasTopBun) {
        return;
      }

      const stack = [...state.stack];
      const topBunIndex = stack.findIndex(l => l.ingredientId === 'brioche-top');
      const insertIndex = topBunIndex !== -1 ? topBunIndex : stack.length;

      const layerHeight = ingredient.thicknessMm * SCALE_FACTOR;

      let prevTop = 0;
      if (insertIndex > 0) {
        const prev = stack[insertIndex - 1];
        prevTop = prev.yOffset + prev.height / 2;
      }

      const newYOffset = prevTop + layerHeight / 2;
      const rotationY = (Math.random() - 0.5) * 0.25;
      const jitterX = (Math.random() - 0.5) * 0.04;
      const jitterZ = (Math.random() - 0.5) * 0.04;

      // Top bun settling squish factor
      const isTopBun = ingredient.id === 'brioche-top';
      const settlingCompression = isTopBun && stack.length > 4 ? 0.92 : 1;

      const newLayer: BurgerStackLayer = {
        layerId: `layer-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        ingredientId: ingredient.id,
        yOffset: newYOffset,
        height: layerHeight * settlingCompression,
        rotationY,
        jitterX,
        jitterZ,
        settlingCompression,
        createdAt: Date.now(),
      };

      stack.splice(insertIndex, 0, newLayer);

      // Recalculate heights for all subsequent layers
      let currentTop = 0;
      for (let i = 0; i < stack.length; i++) {
        if (i === 0) {
          stack[i].yOffset = stack[i].height / 2;
          currentTop = stack[i].height;
        } else {
          stack[i].yOffset = currentTop + stack[i].height / 2;
          currentTop += stack[i].height;
        }
      }

      if (ingredient.category === 'patty') {
        soundFX.playPattyDrop();
      } else if (ingredient.category === 'cheese' || ingredient.category === 'bun') {
        soundFX.playSoftSlap();
      } else {
        soundFX.playVeggieSnap();
      }

      const totals = calculateOrderTotals(stack, state.sides, state.basePrice);
      set({
        stack,
        ...totals,
      });
    },

    removeLayer: (layerId: string) => {
      const state = get();
      if (layerId === 'layer-bottom-bun') return;

      const filtered = state.stack.filter(l => l.layerId !== layerId);

      let currentTop = 0;
      for (let i = 0; i < filtered.length; i++) {
        if (i === 0) {
          filtered[i].yOffset = filtered[i].height / 2;
          currentTop = filtered[i].height;
        } else {
          filtered[i].yOffset = currentTop + filtered[i].height / 2;
          currentTop += filtered[i].height;
        }
      }

      soundFX.playUndoPop();
      const totals = calculateOrderTotals(filtered, state.sides, state.basePrice);
      set({
        stack: filtered,
        ...totals,
      });
    },

    undoLastLayer: () => {
      const state = get();
      if (state.stack.length <= 1) return;
      const lastLayer = state.stack[state.stack.length - 1];
      state.removeLayer(lastLayer.layerId);
    },

    clearAllSauces: () => {
      const state = get();
      const filtered = state.stack.filter(l => !l.ingredientId.startsWith('sauce-'));
      if (filtered.length === state.stack.length) return; // No sauces were present

      let currentTop = 0;
      for (let i = 0; i < filtered.length; i++) {
        if (i === 0) {
          filtered[i].yOffset = filtered[i].height / 2;
          currentTop = filtered[i].height;
        } else {
          filtered[i].yOffset = currentTop + filtered[i].height / 2;
          currentTop += filtered[i].height;
        }
      }

      soundFX.playUndoPop();
      const totals = calculateOrderTotals(filtered, state.sides, state.basePrice);
      set({
        stack: filtered,
        ...totals,
      });
    },

    addSauce: async (condimentId: string) => {
      const state = get();
      const condiment = CONDIMENTS[condimentId];
      if (!condiment || state.activeSauceSquirt) return;

      // Smart stacking constraint: check if last 2 layers are already sauces
      const topLayers = state.stack.slice(-2);
      const consecutiveSauces = topLayers.filter(l => l.ingredientId.startsWith('sauce-')).length;
      if (consecutiveSauces >= 2) {
        // Prevent floating sauce on sauce absurdity
        soundFX.playUndoPop();
        return;
      }

      set({
        activeSauceSquirt: { condimentId, progress: 0 },
        cameraFocus: 'sauce',
      });

      soundFX.playSauceSquirt();

      const startTime = Date.now();
      const duration = 1200;

      await new Promise<void>(resolve => {
        const interval = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);

          set({
            activeSauceSquirt: { condimentId, progress },
          });

          if (progress >= 1) {
            clearInterval(interval);
            resolve();
          }
        }, 16);
      });

      const stack = [...get().stack];
      const topBunIndex = stack.findIndex(l => l.ingredientId === 'brioche-top');
      const insertIndex = topBunIndex !== -1 ? topBunIndex : stack.length;

      const sauceHeight = 0.035;
      let prevTop = 0;
      if (insertIndex > 0) {
        const prev = stack[insertIndex - 1];
        prevTop = prev.yOffset + prev.height / 2;
      }

      const splinePoints = generateSauceSplinePoints(
        Math.random() > 0.4 ? 'zigzag' : 'spiral',
        0.85,
        24
      );

      const sauceLayer: BurgerStackLayer = {
        layerId: `sauce-${Date.now()}`,
        ingredientId: `sauce-${condimentId}`,
        yOffset: prevTop + sauceHeight / 2,
        height: sauceHeight,
        rotationY: (Math.random() - 0.5) * 0.4,
        jitterX: 0,
        jitterZ: 0,
        sauceSplineData: splinePoints,
        sauceColor: condiment.splatColor,
        createdAt: Date.now(),
      };

      stack.splice(insertIndex, 0, sauceLayer);

      let currentTop = 0;
      for (let i = 0; i < stack.length; i++) {
        if (i === 0) {
          stack[i].yOffset = stack[i].height / 2;
          currentTop = stack[i].height;
        } else {
          stack[i].yOffset = currentTop + stack[i].height / 2;
          currentTop += stack[i].height;
        }
      }

      const totals = calculateOrderTotals(stack, get().sides, get().basePrice);

      set({
        stack,
        ...totals,
        activeSauceSquirt: null,
        cameraFocus: 'hero',
      });
    },

    addSide: (sideId: string) => {
      const state = get();
      if (state.sides.includes(sideId)) return;
      const newSides = [...state.sides, sideId];
      soundFX.playSideDrop();

      const prevCombo = state.comboUnlocked;
      const totals = calculateOrderTotals(state.stack, newSides, state.basePrice);

      // If combo deal just got unlocked, play celebration sound
      if (!prevCombo && totals.comboUnlocked) {
        soundFX.playComboUnlock();
      }

      set({
        sides: newSides,
        ...totals,
      });
    },

    removeSide: (sideId: string) => {
      const state = get();
      const newSides = state.sides.filter(id => id !== sideId);
      soundFX.playUndoPop();
      const totals = calculateOrderTotals(state.stack, newSides, state.basePrice);
      set({
        sides: newSides,
        ...totals,
      });
    },

    finishWithTopBun: () => {
      const state = get();
      if (state.hasTopBun) return;
      const topBun = INGREDIENTS['brioche-top'];
      state.addIngredient(topBun);
    },

    resetStack: () => {
      const bottom = INGREDIENTS['brioche-bottom'];
      const initialLayer: BurgerStackLayer = {
        layerId: 'layer-bottom-bun',
        ingredientId: bottom.id,
        yOffset: (bottom.thicknessMm * SCALE_FACTOR) / 2,
        height: bottom.thicknessMm * SCALE_FACTOR,
        rotationY: 0,
        jitterX: 0,
        jitterZ: 0,
        settlingCompression: 1,
        createdAt: Date.now(),
      };
      soundFX.playUndoPop();
      const totals = calculateOrderTotals([initialLayer], []);
      set({
        stack: [initialLayer],
        sides: [],
        ...totals,
        exploded: false,
        explodeFactor: 0,
      });
    },

    loadPreset: (preset: MealPreset) => {
      const stack: BurgerStackLayer[] = [];
      let currentTop = 0;

      preset.ingredientIds.forEach((ingId, idx) => {
        const ing = INGREDIENTS[ingId];
        if (!ing) return;
        const layerHeight = ing.thicknessMm * SCALE_FACTOR;
        const yOffset = idx === 0 ? layerHeight / 2 : currentTop + layerHeight / 2;
        currentTop += layerHeight;

        stack.push({
          layerId: `preset-layer-${idx}-${Date.now()}`,
          ingredientId: ing.id,
          yOffset,
          height: layerHeight,
          rotationY: (Math.random() - 0.5) * 0.2,
          jitterX: (Math.random() - 0.5) * 0.03,
          jitterZ: (Math.random() - 0.5) * 0.03,
          settlingCompression: idx === preset.ingredientIds.length - 1 ? 0.92 : 1,
          createdAt: Date.now() + idx * 5,
        });

        if (preset.sauceId && idx === 2) {
          const sauce = CONDIMENTS[preset.sauceId];
          if (sauce) {
            const sauceHeight = 0.035;
            stack.push({
              layerId: `preset-sauce-${Date.now()}`,
              ingredientId: `sauce-${preset.sauceId}`,
              yOffset: currentTop + sauceHeight / 2,
              height: sauceHeight,
              rotationY: 0,
              jitterX: 0,
              jitterZ: 0,
              sauceSplineData: generateSauceSplinePoints('zigzag', 0.82, 24),
              sauceColor: sauce.splatColor,
              createdAt: Date.now() + 3,
            });
            currentTop += sauceHeight;
          }
        }
      });

      const sides = preset.recommendedSideId ? [preset.recommendedSideId] : [];
      const totals = calculateOrderTotals(stack, sides, get().basePrice);

      soundFX.playPattyDrop();
      set({
        burgerName: preset.name,
        stack,
        sides,
        ...totals,
        isPresetModalOpen: false,
      });
    },

    // Generates a compact base64 shareable code
    generateShareUrl: () => {
      const state = get();
      const payload = {
        name: state.burgerName,
        stack: state.stack.map(l => l.ingredientId),
        sides: state.sides,
      };
      if (typeof window === 'undefined') return '';
      try {
        const encoded = btoa(JSON.stringify(payload));
        return `${window.location.origin}${window.location.pathname}?build=${encoded}`;
      } catch {
        return window.location.href;
      }
    },

    loadFromShareCode: (code: string) => {
      try {
        if (typeof atob === 'undefined') return false;
        const decoded = JSON.parse(atob(code));
        if (decoded && Array.isArray(decoded.stack)) {
          const stack: BurgerStackLayer[] = [];
          let currentTop = 0;

          decoded.stack.forEach((ingId: string, idx: number) => {
            let height = 0.2;
            let sauceSpline: [number, number, number][] | undefined = undefined;
            let sauceColor: string | undefined = undefined;

            if (ingId.startsWith('sauce-')) {
              height = 0.035;
              const sId = ingId.replace('sauce-', '');
              sauceColor = CONDIMENTS[sId]?.splatColor || '#D62828';
              sauceSpline = generateSauceSplinePoints('zigzag', 0.82, 24);
            } else {
              const ing = INGREDIENTS[ingId];
              if (ing) height = ing.thicknessMm * SCALE_FACTOR;
            }

            const yOffset = idx === 0 ? height / 2 : currentTop + height / 2;
            currentTop += height;

            stack.push({
              layerId: `shared-layer-${idx}-${Date.now()}`,
              ingredientId: ingId,
              yOffset,
              height,
              rotationY: (Math.random() - 0.5) * 0.2,
              jitterX: 0,
              jitterZ: 0,
              sauceSplineData: sauceSpline,
              sauceColor,
              createdAt: Date.now() + idx,
            });
          });

          const sides = Array.isArray(decoded.sides) ? decoded.sides : [];
          const totals = calculateOrderTotals(stack, sides, get().basePrice);

          set({
            burgerName: decoded.name || 'Shared Double Good Burger',
            stack,
            sides,
            ...totals,
          });
          return true;
        }
      } catch (err) {
        console.error('Failed to parse share code', err);
      }
      return false;
    },

    setExploded: (exploded: boolean) => {
      set({
        exploded,
        explodeFactor: exploded ? 0.8 : 0,
      });
    },

    setExplodeFactor: (factor: number) => {
      set({
        explodeFactor: factor,
        exploded: factor > 0.05,
      });
    },

    toggleTurntable: () => {
      set(state => ({ turntable: !state.turntable }));
    },

    setCameraFocus: (focus: 'hero' | 'top' | 'sauce' | 'sides') => {
      set({ cameraFocus: focus });
    },

    setReceiptOpen: (open: boolean) => {
      if (open) {
        soundFX.playReceiptPrint();
      }
      set({ isReceiptOpen: open });
    },

    setCheckoutOpen: (open: boolean) => {
      set({ isCheckoutOpen: open });
    },

    setPresetModalOpen: (open: boolean) => {
      set({ isPresetModalOpen: open });
    },

    setIsMacroModalOpen: (open: boolean) => {
      set({ isMacroModalOpen: open });
    },

    setIsShareModalOpen: (open: boolean) => {
      set({ isShareModalOpen: open });
    },

    setIsMobileDrawerOpen: (open: boolean) => {
      set({ isMobileDrawerOpen: open });
    },

    toggleSound: () => {
      const next = !get().soundEnabled;
      soundFX.enabled = next;
      if (!next) {
        soundFX.stopGriddleSizzle();
      }
      set({ soundEnabled: next, isSizzlePlaying: soundFX.isSizzlePlaying });
    },

    toggleGriddleSizzle: () => {
      const playing = soundFX.toggleGriddleSizzle();
      set({ isSizzlePlaying: playing });
    },

    setActiveCategory: (cat: 'bun' | 'patty' | 'cheese' | 'veggie' | 'extra') => {
      set({ activeCategory: cat });
    },
  };
});
