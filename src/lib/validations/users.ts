// =============================================================================
// USER & STAFF VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';
import {
  idSchema,
  emailSchema,
  phoneSchema,
  paginationSchema,
  createEnumSchema,
  addressSchema,
} from './common';

export const userRoleSchema = createEnumSchema([
  'CUSTOMER', 'OWNER', 'MANAGER', 'CASHIER', 'DELIVERY_STAFF'
], 'user role');
export const userStatusSchema = createEnumSchema([
  'ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION'
], 'user status');

// User
export const userCreateSchema = z.object({
  email: emailSchema,
  phone: phoneSchema.optional(),
  password: z.string().min(8).max(128).optional(),
  name: z.string().min(1).max(100).optional(),
  role: userRoleSchema.default('CUSTOMER'),
  status: userStatusSchema.default('PENDING_VERIFICATION'),
});

export const userUpdateSchema = z.object({
  email: emailSchema.optional(),
  phone: phoneSchema.optional(),
  name: z.string().min(1).max(100).optional(),
  avatar: z.instanceof(Buffer).optional(),
  role: userRoleSchema.optional(),
  status: userStatusSchema.optional(),
});

// Address
export const addressCreateSchema = addressSchema.omit({ userId: true });
export const addressUpdateSchema = addressCreateSchema.partial();

// Staff
export const staffCreateSchema = z.object({
  restaurantId: idSchema,
  branchId: idSchema.optional(),
  userId: idSchema,
  role: userRoleSchema,
  employeeId: z.string().max(50).optional(),
  hireDate: z.string().date().optional(),
  isActive: z.boolean().default(true),
  permissions: z.record(z.string(), z.unknown()).optional(),
});

export const staffUpdateSchema = staffCreateSchema.partial().omit({ restaurantId: true, userId: true });

// Filters
export const userFilterSchema = paginationSchema.extend({
  search: z.string().optional(),
  role: userRoleSchema.optional(),
  status: userStatusSchema.optional(),
  emailVerified: z.boolean().optional(),
  phoneVerified: z.boolean().optional(),
});

export const staffFilterSchema = paginationSchema.extend({
  restaurantId: idSchema.optional(),
  branchId: idSchema.optional(),
  role: userRoleSchema.optional(),
  isActive: z.boolean().optional(),
});

// Auth (for later phase)
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
  rememberMe: z.boolean().default(false),
});

export const registerSchema = z.object({
  email: emailSchema,
  password: z.string().min(8).max(128),
  name: z.string().min(1).max(100),
  phone: phoneSchema.optional(),
});

export const passwordResetRequestSchema = z.object({
  email: emailSchema,
});

export const passwordResetSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8).max(128),
  confirmPassword: z.string().min(8).max(128),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type UserCreate = z.infer<typeof userCreateSchema>;
export type UserUpdate = z.infer<typeof userUpdateSchema>;
export type AddressCreate = z.infer<typeof addressCreateSchema>;
export type AddressUpdate = z.infer<typeof addressUpdateSchema>;
export type StaffCreate = z.infer<typeof staffCreateSchema>;
export type StaffUpdate = z.infer<typeof staffUpdateSchema>;
export type UserFilter = z.infer<typeof userFilterSchema>;
export type StaffFilter = z.infer<typeof staffFilterSchema>;
export type Login = z.infer<typeof loginSchema>;
export type Register = z.infer<typeof registerSchema>;
export type PasswordResetRequest = z.infer<typeof passwordResetRequestSchema>;
export type PasswordReset = z.infer<typeof passwordResetSchema>;