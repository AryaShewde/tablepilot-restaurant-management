// =============================================================================
// INVENTORY & COUPON VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';
import {
  idSchema,
  nonNegativeDecimalSchema,
  paginationSchema,
  createEnumSchema,
  dateSchema,
  dateTimeSchema,
} from './common';

export const inventoryActionSchema = createEnumSchema([
  'ADJUSTMENT_INCREASE', 'ADJUSTMENT_DECREASE', 'SALE', 'RETURN', 'WASTE', 'TRANSFER'
], 'inventory action');
export const couponTypeSchema = createEnumSchema([
  'PERCENTAGE', 'FIXED_AMOUNT', 'FREE_DELIVERY', 'BUY_ONE_GET_ONE'
], 'coupon type');
export const couponStatusSchema = createEnumSchema([
  'ACTIVE', 'INACTIVE', 'EXPIRED', 'EXHAUSTED'
], 'coupon status');
export const orderTypeSchema = createEnumSchema(['DELIVERY', 'PICKUP', 'DINE_IN'], 'order type');

// Inventory Item
export const inventoryItemCreateSchema = z.object({
  restaurantId: idSchema,
  branchId: idSchema.optional(),
  menuItemId: idSchema,
  currentStock: nonNegativeDecimalSchema.default('0'),
  minStockLevel: nonNegativeDecimalSchema.default('0'),
  maxStockLevel: nonNegativeDecimalSchema.optional(),
  unit: z.string().max(20).default('piece'),
  trackStock: z.boolean().default(true),
  allowBackorder: z.boolean().default(false),
});

export const inventoryItemUpdateSchema = inventoryItemCreateSchema.partial().omit({ restaurantId: true, menuItemId: true });

// Stock Adjustment
export const stockAdjustmentCreateSchema = z.object({
  inventoryItemId: idSchema,
  action: inventoryActionSchema,
  quantity: nonNegativeDecimalSchema,
  reason: z.string().max(500).optional(),
  referenceId: idSchema.optional(),
  referenceType: z.string().max(50).optional(),
  adjustedBy: idSchema,
});

// Filters
export const inventoryFilterSchema = paginationSchema.extend({
  restaurantId: idSchema.optional(),
  branchId: idSchema.optional(),
  trackStock: z.boolean().optional(),
  lowStock: z.boolean().optional(),
  search: z.string().optional(),
});

export const stockAdjustmentFilterSchema = paginationSchema.extend({
  inventoryItemId: idSchema.optional(),
  action: inventoryActionSchema.optional(),
  adjustedBy: idSchema.optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
});

// Coupon
export const couponCreateSchema = z.object({
  restaurantId: idSchema,
  code: z.string().min(3).max(30).regex(/^[A-Z0-9_-]+$/),
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  type: couponTypeSchema,
  value: nonNegativeDecimalSchema,
  minOrderAmount: nonNegativeDecimalSchema.default('0'),
  maxDiscountAmount: nonNegativeDecimalSchema.optional(),
  usageLimit: z.number().int().positive().optional(),
  usageLimitPerUser: z.number().int().positive().default(1),
  validFrom: dateTimeSchema,
  validTo: dateTimeSchema,
  applicableOrderTypes: z.array(orderTypeSchema).default(['DELIVERY', 'PICKUP', 'DINE_IN']),
  applicableCategories: z.array(idSchema).default([]),
  applicableItems: z.array(idSchema).default([]),
  excludedItems: z.array(idSchema).default([]),
  firstOrderOnly: z.boolean().default(false),
  newUsersOnly: z.boolean().default(false),
}).refine(data => new Date(data.validFrom) < new Date(data.validTo), {
  message: 'validFrom must be before validTo',
  path: ['validTo'],
});

export const couponUpdateSchema = couponCreateSchema.partial().omit({ restaurantId: true });

export const couponValidateSchema = z.object({
  code: z.string().min(3).max(30),
  orderAmount: nonNegativeDecimalSchema,
  orderType: orderTypeSchema,
  userId: idSchema.optional(),
  isFirstOrder: z.boolean().default(false),
  isNewUser: z.boolean().default(false),
  categoryIds: z.array(idSchema).optional(),
  itemIds: z.array(idSchema).optional(),
});

// Filters
export const couponFilterSchema = paginationSchema.extend({
  restaurantId: idSchema.optional(),
  status: couponStatusSchema.optional(),
  search: z.string().optional(),
  validFrom: dateSchema.optional(),
  validTo: dateSchema.optional(),
});

export const couponUsageFilterSchema = paginationSchema.extend({
  couponId: idSchema.optional(),
  userId: idSchema.optional(),
  orderId: idSchema.optional(),
});

export type InventoryItemCreate = z.infer<typeof inventoryItemCreateSchema>;
export type InventoryItemUpdate = z.infer<typeof inventoryItemUpdateSchema>;
export type StockAdjustmentCreate = z.infer<typeof stockAdjustmentCreateSchema>;
export type InventoryFilter = z.infer<typeof inventoryFilterSchema>;
export type StockAdjustmentFilter = z.infer<typeof stockAdjustmentFilterSchema>;
export type CouponCreate = z.infer<typeof couponCreateSchema>;
export type CouponUpdate = z.infer<typeof couponUpdateSchema>;
export type CouponValidate = z.infer<typeof couponValidateSchema>;
export type CouponFilter = z.infer<typeof couponFilterSchema>;
export type CouponUsageFilter = z.infer<typeof couponUsageFilterSchema>;