export type IngredientCategory = 'bun' | 'patty' | 'cheese' | 'veggie' | 'sauce' | 'extra';

export type DietaryTag = 'gluten-free' | 'dairy-free' | 'vegan' | 'vegetarian' | 'halal' | 'keto';

export interface IngredientMacros {
  calories: number;
  protein: number; // in grams
  carbs: number;   // in grams
  fat: number;     // in grams
}

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  price: number;
  thicknessMm: number; // Used to calculate stack offset in 3D scene (scale factor applied)
  description: string;
  badge?: string;
  color: string;
  imageUrl: string;
  macros: IngredientMacros;
  dietaryTags: DietaryTag[];
  containsGluten?: boolean;
  containsDairy?: boolean;
}

export interface BurgerStackLayer {
  layerId: string;
  ingredientId: string;
  yOffset: number;
  height: number;
  rotationY: number;
  jitterX: number;
  jitterZ: number;
  sauceSplineData?: [number, number, number][]; // Coordinates for squirted sauce
  sauceColor?: string;
  settlingCompression?: number; // Procedural squish factor (e.g. 0.9 for top bun settling)
  createdAt: number;
}

export interface SideItem {
  id: string;
  name: string;
  category: 'fries' | 'rings' | 'drink' | 'dip';
  price: number;
  macros: IngredientMacros;
  description: string;
  badge?: string;
  icon: string;
  color: string;
  imageUrl: string;
  dietaryTags: DietaryTag[];
}

export interface CondimentBottle {
  id: string;
  name: string;
  color: string;
  secondaryColor: string;
  capColor: string;
  label: string;
  splatColor: string;
  price: number;
  macros: IngredientMacros;
  description: string;
  dietaryTags: DietaryTag[];
}

export interface MealPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  price: number;
  ingredientIds: string[];
  sauceId?: string;
  recommendedSideId?: string;
}

export interface MealNutritionalTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DietaryConflict {
  type: 'gluten' | 'dairy' | 'vegan-violation';
  message: string;
  triggerItem: string;
}
