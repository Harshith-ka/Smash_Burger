# 🍔 Double Good – Interactive 3D Smash Burger Builder & Meal Customizer

> **Production-Grade Engineering PRD Implementation**  
> An immersive, tactile, gamified 3D meal customizer built with Next.js, Three.js, React, Tailwind CSS, and Zustand.

---

## ✨ Features & Architecture

### 1. 📦 3D Stage & Packaging Environment
- **Branded "Double Good" Carton Meal Tray**: Split into two distinct functional sections:
  - **Main Cavity**: Fitted with procedural branded red-and-white greaseproof checker paper and crinkle folds.
  - **Side Compartment**: Dedicated slot for sides (curly fries, waffle fries, onion rings, drinks, dips).
- **Camera Rig**: Isometric hero camera with smooth mouse/touch parallax tilt and focus transitions (`hero`, `top`, `sauce`, `sides`).
- **Studio Lighting**: Triple-point studio lighting with warm key light, cool fill light, and golden rim backlight for appetizing highlights on glossy brioche buns and juicy smash edges.

### 2. 🥩 Ingredient Dispenser Tray ("Make It Yours" – Left Panel)
- **Dispenser Bins**: Categorized grid for **Breads**, **Patties**, **Cheeses**, **Veggies**, and **Extras**.
- **Dynamic Stacking Engine**:
  - Auto-starts with bottom brioche bun pre-placed.
  - Dynamically calculates height offsets, organic rotational jitter, and spring drop bounce animations.
  - Enforces stacking rules (requires at least one protein before capping with the brioche crown).
- **Interactive Stack Inspector**: Real-time layer manager allowing layer deletion, undo, and reset.

### 3. 🍾 Dynamic Condiment Dispenser (Top Rack Squeeze Bottles)
- **Squeeze Bottles**: Mustard (Yellow), Ketchup (Red), Secret Smash Sauce (Orange/Mayo), Smokey BBQ, and Truffle Aioli.
- **Animation Pipeline**:
  1. Bottle lifts off its resting metal rack.
  2. Moves over the current top surface of the burger.
  3. Tilts down ~50°.
  4. Squeezes with squash-and-stretch mesh deformation.
  5. Extrudes a procedural 3D tube spline in an organic zigzag/spiral ribbon onto the active food layer.
  6. Returns smoothly to its resting stand.
- Sauce splats remain persistent 3D layers in the stack and receipt breakdown.

### 4. 🍟 "Better Together" Upsell & Sides Panel (Right Panel)
- **3D Rendered Add-ons**:
  - Seasoned Curly Fries in a branded paper carton sleeve.
  - Criss-Cross Waffle Fries.
  - Crispy Beer-Battered Onion Rings stack.
  - Double Good Cane Soda aluminum can.
  - Malted Vanilla Shake cup with whipped cream swirl and straw.
  - Buttermilk Herb Ranch dipping tub.
- **Drop Mechanic**: Soft damping drop physics into the right compartment of the box.

### 5. 🧾 Thermal Receipt Drawer & Checkout
- **Authentic Thermal Order Slip**: Perforated jagged top edge, monospace thermal font, store #042 metadata, itemized pricing for base build, modifiers, sauces, sides, taxes, and calorie summary.
- **Full Checkout Flow**: Delivery address, courier gratuity selector (15%, 18%, 20%, 25%), simulated 1-click payment, confetti particle burst, and live order tracking screen.

### 6. 🔊 Web Audio API Synthesizer
- Built-in real-time audio synthesizer for zero-dependency sound effects:
  - Patty griddle impact & sizzle
  - Soft cheese slap
  - Veggie crisp snap
  - Sauce bottle squirt sweep
  - Side fry rattle
  - Undo pop
  - Thermal printer mechanical zip
  - Celebration victory chime

### 7. 🔍 Extra Delight Features
- **Explode / Deconstruct Slider**: Proportional separation of all layers along the Y axis in isometric 3D space.
- **360° Turntable Mode**: Smooth continuous rotation for showcase viewing.
- **Curated Chef Presets**: 1-Click load for *The Double Good OG*, *The Black Truffle Melt*, *Nashville Fire Crunch*, and *The Garden Smash*.

---

## 🚀 Getting Started

### Development Server
```bash
pnpm dev
# or
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
pnpm build
pnpm start
```
