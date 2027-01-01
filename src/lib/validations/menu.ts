// =============================================================================
// MENU VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';
import {
  idSchema,
  decimalSchema,
  nonNegativeDecimalSchema,
  timeSchema,
  paginationSchema,
  jsonSchema,
  idArraySchema,
} from './common';

// Menu Category
export const menuCategoryCreateSchema = z.object({
  restaurantId: idSchema,
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  image: z.instanceof(Buffer).optional(), // Will be handled by upload
  displayOrder: z.number().int().nonnegative().default(0),
  isActive: z.boolean().default(true),
  availableFrom: timeSchema.optional(),
  availableTo: timeSchema.optional(),
  daysAvailable: z.array(z.number().int().min(0).max(6)).default([0,1,2,3,4,5,6]),
});

export const menuCategoryUpdateSchema = menuCategoryCreateSchema.partial().omit({ restaurantId: true });

// Menu Item
export const menuItemCreateSchema = z.object({
  categoryId: idSchema,
  name: z.string().min(1).max(150),
  description: z.string().max(1000).optional(),
  image: z.instanceof(Buffer).optional(),
  basePrice: nonNegativeDecimalSchema,
  isVegetarian: z.boolean().default(false),
  isVegan: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  preparationTime: z.number().int().positive().default(15),
  displayOrder: z.number().int().nonnegative().default(0),
  calories: z.number().int().positive().optional(),
  protein: decimalSchema.optional(),
  carbs: decimalSchema.optional(),
  fat: decimalSchema.optional(),
  availableFrom: timeSchema.optional(),
  availableTo: timeSchema.optional(),
  daysAvailable: z.array(z.number().int().min(0).max(6)).default([0,1,2,3,4,5,6]),
});

export const menuItemUpdateSchema = menuItemCreateSchema.partial().omit({ categoryId: true });

// Menu Item Variant
export const menuItemVariantCreateSchema = z.object({
  menuItemId: idSchema,
  name: z.string().min(1).max(50),
  priceAdjustment: decimalSchema.default('0'),
  isDefault: z.boolean().default(false),
  displayOrder: z.number().int().nonnegative().default(0),
  isActive: z.boolean().default(true),
});

export const menuItemVariantUpdateSchema = menuItemVariantCreateSchema.partial().omit({ menuItemId: true });

// Modifier Group
export const modifierGroupCreateSchema = z.object({
  restaurantId: idSchema,
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  minSelection: z.number().int().nonnegative().default(0),
  maxSelection: z.number().int().positive().default(1),
  isRequired: z.boolean().default(false),
  displayOrder: z.number().int().nonnegative().default(0),
  isActive: z.boolean().default(true),
});

export const modifierGroupUpdateSchema = modifierGroupCreateSchema.partial().omit({ restaurantId: true });

// Modifier Option
export const modifierOptionCreateSchema = z.object({
  modifierGroupId: idSchema,
  name: z.string().min(1).max(100),
  priceAdjustment: decimalSchema.default('0'),
  isDefault: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  displayOrder: z.number().int().nonnegative().default(0),
});

export const modifierOptionUpdateSchema = modifierOptionCreateSchema.partial().omit({ modifierGroupId: true });

// Menu Item Modifier (linking)
export const menuItemModifierCreateSchema = z.object({
  menuItemId: idSchema,
  modifierGroupId: idSchema,
  modifierOptionId: idSchema.optional(),
  isDefault: z.boolean().default(false),
});

// Combo
export const comboItemCreateSchema = z.object({
  comboItemId: idSchema,
  componentItemId: idSchema,
  quantity: z.number().int().positive().default(1),
  isRequired: z.boolean().default(true),
});

// Cart
export const cartItemCreateSchema = z.object({
  menuItemId: idSchema,
  variantId: idSchema.optional(),
  quantity: z.number().int().positive().max(99).default(1),
  modifiers: jsonSchema.optional(),
  specialInstructions: z.string().max(500).optional(),
});

export const cartItemUpdateSchema = z.object({
  quantity: z.number().int().positive().max(99).optional(),
  modifiers: jsonSchema.optional(),
  specialInstructions: z.string().max(500).optional(),
});

// Filters
export const menuFilterSchema = paginationSchema.extend({
  search: z.string().optional(),
  categoryId: idSchema.optional(),
  isVegetarian: z.boolean().optional(),
  isVegan: z.boolean().optional(),
  isAvailable: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  minPrice: nonNegativeDecimalSchema.optional(),
  maxPrice: nonNegativeDecimalSchema.optional(),
});

export type MenuCategoryCreate = z.infer<typeof menuCategoryCreateSchema>;
export type MenuCategoryUpdate = z.infer<typeof menuCategoryUpdateSchema>;
export type MenuItemCreate = z.infer<typeof menuItemCreateSchema>;
export type MenuItemUpdate = z.infer<typeof menuItemUpdateSchema>;
export type MenuItemVariantCreate = z.infer<typeof menuItemVariantCreateSchema>;
export type MenuItemVariantUpdate = z.infer<typeof menuItemVariantUpdateSchema>;
export type ModifierGroupCreate = z.infer<typeof modifierGroupCreateSchema>;
export type ModifierGroupUpdate = z.infer<typeof modifierGroupUpdateSchema>;
export type ModifierOptionCreate = z.infer<typeof modifierOptionCreateSchema>;
export type ModifierOptionUpdate = z.infer<typeof modifierOptionUpdateSchema>;
export type MenuItemModifierCreate = z.infer<typeof menuItemModifierCreateSchema>;
export type ComboItemCreate = z.infer<typeof comboItemCreateSchema>;
export type CartItemCreate = z.infer<typeof cartItemCreateSchema>;
export type CartItemUpdate = z.infer<typeof cartItemUpdateSchema>;
export type MenuFilter = z.infer<typeof menuFilterSchema>;