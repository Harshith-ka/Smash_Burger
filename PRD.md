# Product Requirements Document (PRD)

**Project Name:** Double Good – Interactive 3D Smash Burger Builder & Meal Customizer  
**Document Version:** 1.1.0 (Production-Grade High-Converting Engineering Spec)  
**Target Environment:** Web (Desktop & Mobile Responsive, WebGL / Three.js / React Three Fiber / Next.js)  
**Document Type:** Production-Grade Engineering PRD (Autonomous Agent & Developer Ready)

---

## 1. Executive Summary & Product Vision

### 1.1 Vision
To transform traditional e-commerce fast-food ordering into an immersive, tactile, gamified 3D experience. Instead of static dropdowns and checkboxes, users build their meal in real time inside a branded 3D takeout box—stacking patties, placing toppings, squirting condiments from physics-driven squeeze bottles, and dropping sides into custom compartments.

### 1.2 Core Value Propositions & Business Metrics
- **Increased Average Order Value (AOV):** Dynamic cross-sell compartment items and automated Combo Meal discounts (`-$1.50 off` when adding a side and drink) maximize checkout basket sizes.
- **Reduced Order Errors & Returns:** What customers assemble on screen matches what lands in their bag, with live allergen conflict warnings.
- **Viral Brand Differentiation:** Custom burger naming (e.g. *"Alex's Midnight Monster"*), shareable base64 3D URLs (`/burger?build=...`), and downloadable branded meal card snapshots driving organic social acquisition.

---

## 2. Spatial UX & Error Prevention

### 2.1 Exploded View / Deconstruct Mode
- **Mechanic:** A Y-axis expansion slider (`explodeFactor: 0.0 → 1.0`) that vertically separates all burger layers proportionally in 3D space (`yOffset * (1 + explodeFactor * 2.8)`).
- **Interactive Layer Management:**
  - Middle toppings (pickles, cheeses, sauces) can be inspected, reordered, or deleted directly.
  - One-click **"Wipe Sauces"** action strips only condiment passes without disturbing underlying proteins or buns.

### 2.2 Smart Stacking Constraints & Physics Clamping
- **Structural Integrity Rules:**
  - Auto-starts with bottom brioche bun pre-placed on greaseproof checker paper.
  - Prevents top crown placement until at least one protein/filling is chosen.
  - Maximum consecutive sauce limit (max 2 consecutive sauces before requiring another food layer).
- **Procedural Squish & Settling Deformation:**
  - Top bun dynamically squishes down (`settlingCompression = 0.92`) over uneven stacks >4 layers to prevent unrealistic floating.

---

## 3. Micro-Interactions & Sensory Delight

### 3.1 Diegetic Audio & Web Audio API Engine
- **Synthesized Tactile Audio FX (Zero External Assets):**
  - Patty Drop: Deep griddle bass impact + procedural sizzle noise burst.
  - Cheese Slap: Soft, warm squish impact.
  - Veggie Crisp: Snappy high-frequency crunch.
  - Squeeze Bottle: Sawtooth dynamic squelch frequency sweep.
  - Thermal Printer: High-frequency mechanical dot-matrix zip.
- **Ambient Griddle Audio:** Toggleable procedural ambient chrome griddle sizzle track using filtered pink noise and grease pops.
- **Mobile Haptic Feedback:** Physical vibration feedback (`navigator.vibrate`) on layer impacts, squirts, and combo unlock.

### 3.2 Dynamic Camera Framing & Spline Extrusion
- **Focus Lerping:** When squirting ketchup, mustard, or secret sauce, camera smoothly zooms in 18% to frame the procedural nozzle extrusion, then eases back to the packaging hero view.
- **Surface Conforming Extrusion:** 3D `TubeGeometry` conformed across the top food mesh in organic zigzag and spiral patterns.

---

## 4. Commercial & Conversion Enhancements

### 4.1 Real-Time Nutritional & Macro Engine
- Tracks and displays live **Calories (kcal)**, **Protein (g)**, **Carbs (g)**, and **Fat (g)** with every dropped ingredient.
- Interactive modal with caloric percentage distribution bars and "High Protein" / "Keto" badges.

### 4.2 Dietary Badges & Allergen Conflict Warnings
- Tags: `GF` (Gluten-Free), `DF` (Dairy-Free), `Vegan`, `Vegetarian`, `Halal`, `Keto`.
- Non-blocking real-time conflict detector: alerts the user if they choose a Gluten-Free lettuce wrap but add a gluten-containing crispy chicken fillet or bun.

### 4.3 Automated Combo Meal Value Pack Logic
- When a user includes at least 1 burger + 1 side item + 1 drink, triggers an automatic **-$1.50 Combo Discount**.
- Celebratory banner and audio fanfare inside the 3D box.

### 4.4 Staff Picks / Curated Presets
- Pre-built starter templates loaded with 1 click:
  - *The Double Good OG*
  - *Oklahoma Onion Smash*
  - *The Black Truffle Melt*
  - *Nashville Fire Crunch*
  - *The Garden Smash*

---

## 5. Mobile & Touch Optimizations

### 5.1 Adaptive Viewport Layout
- **Mobile Portrait (< 768px):**
  - **Top 50–55%:** 3D WebGL viewport with touch orbit, drag, and pinch zoom.
  - **Bottom 45–50%:** Swipeable bottom sheet drawer with tabs for Buns, Patties, Cheeses, Veggies, Extras, Sauces, and Sides.
  - **Floating Checkout Pill:** Sticky bottom bar showing item count, total price, and one-click receipt rollout.

### 5.2 Performance Tiering & Auto-FPS Throttling
- Real-time framerate detector monitoring 60-frame averages. If FPS drops below 45 FPS on lower-tier mobile hardware:
  - Dynamically reduces pixel ratio to 1.
  - Relaxes shadow map passes to preserve 60 FPS touch responsiveness.

---

## 6. Social & Viral Growth Mechanics

### 6.1 "Name & Share Your Creation"
- Customizable creation naming (e.g. *"Alex's Midnight Monster"*).
- Instant shareable link encoding the exact 3D stack into a base64 query string (`/burger?build=...`).
- Automated HTML5 Canvas export of a branded Double Good Meal Card snapshot for download.

---

## 7. Data Models & State Schema

```typescript
export interface IngredientMacros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface BurgerStackLayer {
  layerId: string;
  ingredientId: string;
  yOffset: number;
  height: number;
  rotationY: number;
  jitterX: number;
  jitterZ: number;
  sauceSplineData?: [number, number, number][];
  sauceColor?: string;
  settlingCompression?: number;
  createdAt: number;
}

export interface MealCustomizerState {
  burgerName: string;
  basePrice: number;
  stack: BurgerStackLayer[];
  sides: string[];
  totalPrice: number;
  macros: IngredientMacros;
  comboUnlocked: boolean;
  comboDiscount: number;
  dietaryConflicts: DietaryConflict[];
  addIngredient: (ingredient: Ingredient) => void;
  removeLayer: (layerId: string) => void;
  clearAllSauces: () => void;
  addSauce: (sauceId: string) => Promise<void>;
  addSide: (sideId: string) => void;
  loadPreset: (preset: MealPreset) => void;
  generateShareUrl: () => string;
}
```

