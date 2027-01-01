// =============================================================================
// COMMON ZOD VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';

// Base schemas
export const idSchema = z.string().cuid();
export const emailSchema = z.string().email().toLowerCase().trim();
export const phoneSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/);
export const urlSchema = z.string().url();
export const dateTimeSchema = z.string().datetime();
export const dateSchema = z.string().date();
export const timeSchema = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/);
export const decimalSchema = z.string().regex(/^\d+(\.\d{1,2})?$/);
export const positiveDecimalSchema = z.string().regex(/^\d+(\.\d{1,2})?$/).refine(v => parseFloat(v) > 0, 'Must be positive');
export const nonNegativeDecimalSchema = z.string().regex(/^\d+(\.\d{1,2})?$/).refine(v => parseFloat(v) >= 0, 'Must be non-negative');

// Pagination
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type PaginationInput = z.infer<typeof paginationSchema>;

// Common filter schema
export const filterSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
});

// Money helpers
export const moneySchema = z.number().multipleOf(0.01).nonnegative();
export const moneyStringSchema = z.string().regex(/^\d+(\.\d{1,2})?$/);

// Coordinates
export const coordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

// Address
export const addressSchema = z.object({
  userId: idSchema.optional(),
  label: z.string().min(1).max(50),
  name: z.string().min(1).max(100),
  phone: phoneSchema,
  addressLine1: z.string().min(1).max(200),
  addressLine2: z.string().max(200).optional(),
  landmark: z.string().max(100).optional(),
  city: z.string().min(1).max(100),
  state: z.string().min(1).max(100),
  postalCode: z.string().regex(/^\d{6}$/),
  country: z.string().default('India'),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  isDefault: z.boolean().default(false),
});

// JSON schema for flexible fields
export const jsonSchema = z.record(z.string(), z.unknown());

// Enum helpers
export function createEnumSchema<T extends string>(values: T[], fieldName: string = 'value') {
  return z.enum(values as [T, ...T[]], {
    message: `Invalid ${fieldName}. Must be one of: ${values.join(', ')}`,
  });
}

// ID array
export const idArraySchema = z.array(idSchema).min(1).max(50);

// Date range
export const dateRangeSchema = z.object({
  start: dateSchema,
  end: dateSchema,
}).refine(data => new Date(data.start) <= new Date(data.end), {
  message: 'Start date must be before or equal to end date',
  path: ['end'],
});

// Money amount (in paise for Razorpay compatibility)
export const paiseSchema = z.number().int().nonnegative();

// Version/timestamp for optimistic locking
export const versionSchema = z.number().int().nonnegative().optional();