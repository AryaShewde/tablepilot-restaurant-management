// =============================================================================
// ORDER VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';
import {
  idSchema,
  nonNegativeDecimalSchema,
  paginationSchema,
  jsonSchema,
  createEnumSchema,
  timeSchema,
  dateSchema,
} from './common';

export const orderTypeSchema = createEnumSchema(['DELIVERY', 'PICKUP', 'DINE_IN'], 'order type');
export const orderStatusSchema = createEnumSchema([
  'PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY',
  'DELIVERED', 'COMPLETED', 'CANCELLED', 'REFUNDED'
], 'order status');
export const paymentStatusSchema = createEnumSchema([
  'PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED'
], 'payment status');
export const paymentMethodSchema = createEnumSchema([
  'RAZORPAY', 'CASH', 'CARD', 'UPI', 'WALLET'
], 'payment method');

// Order Item
export const orderItemCreateSchema = z.object({
  menuItemId: idSchema,
  variantId: idSchema.optional(),
  quantity: z.number().int().positive().max(99),
  modifiers: jsonSchema.optional(),
  specialInstructions: z.string().max(500).optional(),
});

// Create Order
export const createOrderSchema = z.object({
  branchId: idSchema,
  type: orderTypeSchema,
  items: z.array(orderItemCreateSchema).min(1).max(50),
  deliveryAddressId: idSchema.optional(),
  tableId: idSchema.optional(),
  guestCount: z.number().int().positive().max(20).optional(),
  couponId: idSchema.optional(),
  couponCode: z.string().max(50).optional(),
  deliveryInstructions: z.string().max(500).optional(),
  pickupTime: z.string().datetime().optional(),
  notes: z.string().max(1000).optional(),
  idempotencyKey: z.string().min(1).max(100),
}).refine(data => {
  if (data.type === 'DELIVERY' && !data.deliveryAddressId) {
    return false;
  }
  if (data.type === 'DINE_IN' && !data.tableId) {
    return false;
  }
  if (data.type === 'PICKUP' && !data.pickupTime) {
    return false;
  }
  return true;
}, {
  message: 'Delivery orders require address, dine-in requires table, pickup requires pickup time',
  path: ['type'],
});

// Update Order Status
export const updateOrderStatusSchema = z.object({
  status: orderStatusSchema,
  cancellationReason: z.string().max(500).optional(),
});

// Payment
export const createPaymentSchema = z.object({
  orderId: idSchema,
  amount: nonNegativeDecimalSchema,
  method: paymentMethodSchema,
  provider: z.string().max(50).optional(),
  providerOrderId: z.string().max(100).optional(),
  providerPaymentId: z.string().max(100).optional(),
  providerSignature: z.string().optional(),
  idempotencyKey: z.string().min(1).max(100),
  webhookEventId: z.string().max(100).optional(),
});

// Refund
export const createRefundSchema = z.object({
  paymentId: idSchema,
  amount: nonNegativeDecimalSchema,
  reason: z.string().min(1).max(500),
  requestedBy: idSchema,
});

// Filters
export const orderFilterSchema = paginationSchema.extend({
  search: z.string().optional(),
  status: orderStatusSchema.optional(),
  paymentStatus: paymentStatusSchema.optional(),
  type: orderTypeSchema.optional(),
  userId: idSchema.optional(),
  branchId: idSchema.optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
  minAmount: nonNegativeDecimalSchema.optional(),
  maxAmount: nonNegativeDecimalSchema.optional(),
});

export type CreateOrder = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatus = z.infer<typeof updateOrderStatusSchema>;
export type CreatePayment = z.infer<typeof createPaymentSchema>;
export type CreateRefund = z.infer<typeof createRefundSchema>;
export type OrderFilter = z.infer<typeof orderFilterSchema>;
export type OrderItemCreate = z.infer<typeof orderItemCreateSchema>;