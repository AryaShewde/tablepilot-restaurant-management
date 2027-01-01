// =============================================================================
// RESERVATION VALIDATION SCHEMAS
// =============================================================================

import { z } from 'zod';
import {
  idSchema,
  paginationSchema,
  timeSchema,
  dateSchema,
  createEnumSchema,
} from './common';

export const reservationStatusSchema = createEnumSchema([
  'REQUESTED', 'CONFIRMED', 'SEATED', 'COMPLETED', 'CANCELLED', 'NO_SHOW', 'REJECTED'
], 'reservation status');
export const tableStatusSchema = createEnumSchema([
  'AVAILABLE', 'OCCUPIED', 'RESERVED', 'MAINTENANCE'
], 'table status');

// Create Reservation
export const createReservationSchema = z.object({
  branchId: idSchema,
  reservationDate: dateSchema,
  startTime: timeSchema,
  endTime: timeSchema,
  guestCount: z.number().int().positive().max(20),
  specialRequests: z.string().max(500).optional(),
  tableId: idSchema.optional(),
}).refine(data => {
  // Validate end time is after start time
  const [startH, startM] = data.startTime.split(':').map(Number);
  const [endH, endM] = data.endTime.split(':').map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  return endMinutes > startMinutes;
}, {
  message: 'End time must be after start time',
  path: ['endTime'],
});

// Update Reservation Status
export const updateReservationStatusSchema = z.object({
  status: reservationStatusSchema,
  tableId: idSchema.optional(),
  rejectionReason: z.string().max(500).optional(),
  cancellationReason: z.string().max(500).optional(),
});

// Table
export const tableCreateSchema = z.object({
  branchId: idSchema,
  number: z.string().min(1).max(20),
  name: z.string().max(50).optional(),
  capacity: z.number().int().positive().max(50),
  positionX: z.number().optional(),
  positionY: z.number().optional(),
  shape: z.enum(['rectangle', 'circle', 'square']).default('rectangle'),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  isActive: z.boolean().default(true),
});

export const tableUpdateSchema = tableCreateSchema.partial().omit({ branchId: true });

// Filters
export const reservationFilterSchema = paginationSchema.extend({
  search: z.string().optional(),
  status: reservationStatusSchema.optional(),
  branchId: idSchema.optional(),
  userId: idSchema.optional(),
  tableId: idSchema.optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
});

export const tableFilterSchema = paginationSchema.extend({
  branchId: idSchema.optional(),
  status: tableStatusSchema.optional(),
  isActive: z.boolean().optional(),
  minCapacity: z.number().int().positive().optional(),
  maxCapacity: z.number().int().positive().optional(),
});

export type CreateReservation = z.infer<typeof createReservationSchema>;
export type UpdateReservationStatus = z.infer<typeof updateReservationStatusSchema>;
export type TableCreate = z.infer<typeof tableCreateSchema>;
export type TableUpdate = z.infer<typeof tableUpdateSchema>;
export type ReservationFilter = z.infer<typeof reservationFilterSchema>;
export type TableFilter = z.infer<typeof tableFilterSchema>;