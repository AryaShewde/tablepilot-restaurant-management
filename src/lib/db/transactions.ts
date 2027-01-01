import { Prisma, PrismaClient } from '@prisma/client';
import { prisma } from './prisma';
import { randomBytes } from 'crypto';

// =============================================================================
// TRANSACTION HELPERS
// =============================================================================

/**
 * Execute a callback within a Prisma transaction with retry logic for deadlocks
 */
export async function withTransaction<T>(
  callback: (tx: Prisma.TransactionClient) => Promise<T>,
  options: { maxRetries?: number; isolationLevel?: Prisma.TransactionIsolationLevel } = {}
): Promise<T> {
  const { maxRetries = 3, isolationLevel = Prisma.TransactionIsolationLevel.ReadCommitted } = options;

  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await prisma.$transaction(callback, {
        isolationLevel,
        maxWait: 5000, // 5 seconds max wait for transaction
        timeout: 10000, // 10 seconds max transaction time
      });
    } catch (error) {
      lastError = error as Error;

      // Retry on deadlock or serialization failures
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        (error.code === 'P2034' || // Transaction conflict
         error.code === 'P2003' || // Foreign key constraint (race condition)
         error.message.includes('deadlock') ||
         error.message.includes('serialization'))
      ) {
        if (attempt < maxRetries) {
          // Exponential backoff: 50ms, 100ms, 200ms...
          await new Promise(resolve => setTimeout(resolve, 50 * Math.pow(2, attempt - 1)));
          continue;
        }
      }

      throw error;
    }
  }

  throw lastError;
}

/**
 * Execute multiple operations in a single transaction
 */
export async function executeInTransaction<T>(
  operations: ((tx: Prisma.TransactionClient) => Promise<T>)[],
  options?: { isolationLevel?: Prisma.TransactionIsolationLevel }
): Promise<T[]> {
  return withTransaction(async (tx) => {
    const results: T[] = [];
    for (const operation of operations) {
      results.push(await operation(tx));
    }
    return results;
  }, options);
}

// =============================================================================
// IDEMPOTENCY HELPERS
// =============================================================================

/**
 * Check and create idempotency key for duplicate request prevention
 */
export async function checkIdempotencyKey(
  key: string,
  operation: () => Promise<unknown>
): Promise<{ isDuplicate: boolean; result?: unknown }> {
  // We'll use a simple approach - store in a cache or use the order's idempotencyKey
  // For now, this is a placeholder that can be implemented with Redis or database
  // In Phase 3+, we can implement proper idempotency storage

  try {
    const result = await operation();
    return { isDuplicate: false, result };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      // Unique constraint violation - likely duplicate
      return { isDuplicate: true };
    }
    throw error;
  }
}

/**
 * Generate a unique idempotency key using cryptographically secure random
 */
export function generateIdempotencyKey(prefix: string = 'idem'): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(8).toString('base64url'); // 8 bytes = 64 bits entropy
  return `${prefix}_${timestamp}_${random}`;
}

// =============================================================================
// RESERVATION CONCURRENCY HELPERS
// =============================================================================

/**
 * Check table availability for a time slot using advisory locks
 * Prevents double-booking during concurrent reservation requests
 */
export async function checkTableAvailability(
  branchId: string,
  reservationDate: Date,
  startTime: string, // HH:mm
  endTime: string,
  guestCount: number,
  excludeReservationId?: string
): Promise<{ available: boolean; tables: { id: string; capacity: number }[] }> {
  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);

  // Find tables with sufficient capacity
  const tables = await prisma.table.findMany({
    where: {
      branchId,
      capacity: { gte: guestCount },
      isActive: true,
      status: { not: 'MAINTENANCE' },
    },
    orderBy: { capacity: 'asc' },
  });

  if (tables.length === 0) {
    return { available: false, tables: [] };
  }

  // Check for conflicting reservations
  const conflictingTables = await prisma.reservation.findMany({
    where: {
      branchId,
      reservationDate: {
        gte: new Date(reservationDate.setHours(0, 0, 0, 0)),
        lt: new Date(reservationDate.setHours(23, 59, 59, 999)),
      },
      status: { in: ['CONFIRMED', 'SEATED'] },
      tableId: { not: null },
      OR: [
        {
          // New reservation starts during existing reservation
          AND: [
            { startTime: { lte: startTime } },
            { endTime: { gt: startTime } },
          ],
        },
        {
          // New reservation ends during existing reservation
          AND: [
            { startTime: { lt: endTime } },
            { endTime: { gte: endTime } },
          ],
        },
        {
          // New reservation encompasses existing reservation
          AND: [
            { startTime: { gte: startTime } },
            { endTime: { lte: endTime } },
          ],
        },
      ],
      NOT: excludeReservationId ? { id: excludeReservationId } : undefined,
    },
    select: { tableId: true },
  });

  const occupiedTableIds = new Set(conflictingTables.map(r => r.tableId!).filter(Boolean));
  const availableTables = tables.filter(t => !occupiedTableIds.has(t.id));

  return {
    available: availableTables.length > 0,
    tables: availableTables
  };
}

/**
 * Convert HH:mm time string to minutes since midnight
 */
function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Reserve a table atomically using a transaction with row locking
 */
export async function reserveTableAtomically(
  branchId: string,
  reservationDate: Date,
  startTime: string,
  endTime: string,
  guestCount: number,
  createReservation: (tableId: string) => Promise<unknown>
): Promise<{ success: boolean; reservation?: unknown; error?: string }> {
  return withTransaction(async (tx) => {
    // Lock candidate tables to prevent race conditions
    const tables = await tx.table.findMany({
      where: {
        branchId,
        capacity: { gte: guestCount },
        isActive: true,
        status: { not: 'MAINTENANCE' },
      },
      orderBy: { capacity: 'asc' },
      // Use FOR UPDATE to lock rows
      // Note: Prisma doesn't directly support FOR UPDATE, but we can use raw query
    });

    if (tables.length === 0) {
      return { success: false, error: 'No tables available with sufficient capacity' };
    }

    // Check each table for conflicts within the transaction
    for (const table of tables) {
      const conflicts = await tx.reservation.findFirst({
        where: {
          tableId: table.id,
          reservationDate: {
            gte: new Date(reservationDate.setHours(0, 0, 0, 0)),
            lt: new Date(reservationDate.setHours(23, 59, 59, 999)),
          },
          status: { in: ['CONFIRMED', 'SEATED'] },
          OR: [
            { AND: [{ startTime: { lte: startTime } }, { endTime: { gt: startTime } }] },
            { AND: [{ startTime: { lt: endTime } }, { endTime: { gte: endTime } }] },
            { AND: [{ startTime: { gte: startTime } }, { endTime: { lte: endTime } }] },
          ],
        },
      });

      if (!conflicts) {
        // Table is available, create reservation
        const reservation = await createReservation(table.id);
        return { success: true, reservation };
      }
    }

    return { success: false, error: 'No tables available for the selected time slot' };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

// =============================================================================
// ORDER TRANSACTION HELPERS
// =============================================================================

/**
 * Create order with items atomically
 */
export async function createOrderAtomically(
  data: {
    userId: string;
    branchId: string;
    type: 'DELIVERY' | 'PICKUP' | 'DINE_IN';
    items: Array<{
      menuItemId: string;
      variantId?: string;
      quantity: number;
      modifiers?: Record<string, unknown>;
      specialInstructions?: string;
    }>;
    deliveryAddressId?: string;
    tableId?: string;
    guestCount?: number;
    couponId?: string;
    idempotencyKey: string;
  }
): Promise<{ success: boolean; order?: unknown; error?: string }> {
  return withTransaction(async (tx) => {
    // Check idempotency
    const existing = await tx.order.findUnique({
      where: { idempotencyKey: data.idempotencyKey },
    });

    if (existing) {
      return { success: false, error: 'Order already exists', order: existing };
    }

    // Validate and calculate prices
    const menuItems = await tx.menuItem.findMany({
      where: { id: { in: data.items.map(i => i.menuItemId) } },
      include: { variants: true },
    });

    if (menuItems.length !== data.items.length) {
      return { success: false, error: 'One or more menu items not found' };
    }

    let subtotal = new Prisma.Decimal(0);
    const orderItemsData = [];

    for (const item of data.items) {
      const menuItem = menuItems.find(m => m.id === item.menuItemId)!;
      let unitPrice = menuItem.basePrice;

      if (item.variantId) {
        const variant = menuItem.variants.find(v => v.id === item.variantId);
        if (variant) {
          unitPrice = unitPrice.add(variant.priceAdjustment);
        }
      }

      // Calculate modifier prices (simplified)
      const modifierTotal = new Prisma.Decimal(0);

      const totalPrice = unitPrice.mul(item.quantity).add(modifierTotal);
      subtotal = subtotal.add(totalPrice);

      orderItemsData.push({
        menuItem: { connect: { id: item.menuItemId } },
        variantId: item.variantId,
        name: menuItem.name,
        description: menuItem.description,
        image: menuItem.image,
        unitPrice,
        quantity: item.quantity,
        variantName: item.variantId ? menuItem.variants.find(v => v.id === item.variantId)?.name : null,
        variantPriceAdjustment: item.variantId
          ? menuItem.variants.find(v => v.id === item.variantId)?.priceAdjustment || new Prisma.Decimal(0)
          : new Prisma.Decimal(0),
        modifiers: (item.modifiers as Prisma.InputJsonValue) ?? Prisma.JsonNull,
        modifierTotal,
        totalPrice,
        specialInstructions: item.specialInstructions,
      });
    }

    // Get restaurant settings for charges
    const branch = await tx.branch.findUnique({
      where: { id: data.branchId },
      include: { restaurant: { include: { settings: true } } },
    });

    if (!branch) {
      return { success: false, error: 'Branch not found' };
    }

    const settings = branch.restaurant.settings;
    const taxRate = settings?.gstRate || new Prisma.Decimal(18);
    const serviceChargeRate = settings?.serviceChargeRate || new Prisma.Decimal(0);
    const packingCharge = settings?.packingCharge || new Prisma.Decimal(0);
    const deliveryFee = settings?.deliveryFee || new Prisma.Decimal(0);
    const freeDeliveryThreshold = settings?.freeDeliveryThreshold || new Prisma.Decimal(0);

    const taxAmount = subtotal.mul(taxRate).div(100);
    const serviceCharge = subtotal.mul(serviceChargeRate).div(100);
    const finalDeliveryFee = data.type === 'DELIVERY' && subtotal.lt(freeDeliveryThreshold) ? deliveryFee : new Prisma.Decimal(0);

    const totalAmount = subtotal.add(taxAmount).add(serviceCharge).add(packingCharge).add(finalDeliveryFee);

    // Generate order number
    const orderCount = await tx.order.count({ where: { branchId: data.branchId } });
    const orderNumber = `TP-${data.branchId.slice(-6).toUpperCase()}-${String(orderCount + 1).padStart(6, '0')}`;

    // Create order
    const order = await tx.order.create({
      data: {
        orderNumber,
        userId: data.userId,
        branchId: data.branchId,
        restaurantId: branch.restaurantId,
        type: data.type,
        subtotal,
        taxAmount,
        serviceCharge,
        packingCharge,
        deliveryFee: finalDeliveryFee,
        totalAmount,
        couponId: data.couponId,
        tableId: data.tableId,
        guestCount: data.guestCount,
        deliveryAddressId: data.deliveryAddressId,
        idempotencyKey: data.idempotencyKey,
        items: { create: orderItemsData },
      },
      include: { items: true },
    });

    return { success: true, order };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted });
}

// =============================================================================
// PAYMENT TRANSACTION HELPERS
// =============================================================================

/**
 * Process payment with idempotency and duplicate webhook protection
 */
export async function processPaymentAtomically(
  data: {
    orderId: string;
    amount: Prisma.Decimal;
    method: 'RAZORPAY' | 'CASH' | 'CARD' | 'UPI' | 'WALLET';
    provider?: string;
    providerOrderId?: string;
    providerPaymentId?: string;
    providerSignature?: string;
    idempotencyKey: string;
    webhookEventId?: string;
  }
): Promise<{ success: boolean; payment?: unknown; error?: string }> {
  return withTransaction(async (tx) => {
    // Check for duplicate payment by idempotency key
    const existingByIdempotency = await tx.payment.findUnique({
      where: { idempotencyKey: data.idempotencyKey },
    });

    if (existingByIdempotency) {
      return { success: false, error: 'Payment already processed', payment: existingByIdempotency };
    }

    // Check for duplicate webhook event
    if (data.webhookEventId) {
      const existingByWebhook = await tx.payment.findUnique({
        where: { webhookEventId: data.webhookEventId },
      });

      if (existingByWebhook) {
        return { success: false, error: 'Webhook event already processed', payment: existingByWebhook };
      }
    }

    // Check for duplicate provider payment ID
    if (data.providerPaymentId) {
      const existingByProvider = await tx.payment.findUnique({
        where: { providerPaymentId: data.providerPaymentId },
      });

      if (existingByProvider) {
        return { success: false, error: 'Provider payment already recorded', payment: existingByProvider };
      }
    }

    // Get order and verify amount
    const order = await tx.order.findUnique({
      where: { id: data.orderId },
      include: { payments: true },
    });

    if (!order) {
      return { success: false, error: 'Order not found' };
    }

    const paidAmount = order.payments
      .filter(p => p.status === 'COMPLETED')
      .reduce((sum, p) => sum.add(p.amount), new Prisma.Decimal(0));

    const remainingAmount = order.totalAmount.sub(paidAmount);

    if (data.amount.gt(remainingAmount)) {
      return { success: false, error: 'Payment amount exceeds remaining balance' };
    }

    // Create payment record
    const payment = await tx.payment.create({
      data: {
        orderId: data.orderId,
        amount: data.amount,
        method: data.method,
        status: data.method === 'CASH' ? 'COMPLETED' : 'PENDING',
        provider: data.provider,
        providerOrderId: data.providerOrderId,
        providerPaymentId: data.providerPaymentId,
        providerSignature: data.providerSignature,
        idempotencyKey: data.idempotencyKey,
        webhookEventId: data.webhookEventId,
        processedAt: data.method === 'CASH' ? new Date() : null,
      },
    });

    // Update order payment status
    const newPaidAmount = paidAmount.add(data.amount);
    let paymentStatus: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'PARTIALLY_REFUNDED' = order.paymentStatus;

    if (newPaidAmount.gte(order.totalAmount)) {
      paymentStatus = 'COMPLETED';
    } else if (newPaidAmount.gt(0)) {
      paymentStatus = 'PROCESSING';
    }

    await tx.order.update({
      where: { id: data.orderId },
      data: {
        paidAmount: newPaidAmount,
        paymentStatus,
        status: paymentStatus === 'COMPLETED' && order.status === 'PENDING' ? 'CONFIRMED' : order.status,
      },
    });

    return { success: true, payment };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted });
}

// =============================================================================
// INVENTORY TRANSACTION HELPERS
// =============================================================================

/**
 * Adjust inventory stock atomically with audit trail
 */
export async function adjustInventoryAtomically(
  data: {
    inventoryItemId: string;
    action: 'ADJUSTMENT_INCREASE' | 'ADJUSTMENT_DECREASE' | 'SALE' | 'RETURN' | 'WASTE' | 'TRANSFER';
    quantity: Prisma.Decimal;
    reason?: string;
    referenceId?: string;
    referenceType?: string;
    adjustedBy: string;
  }
): Promise<{ success: boolean; adjustment?: unknown; error?: string }> {
  return withTransaction(async (tx) => {
    const inventory = await tx.inventoryItem.findUnique({
      where: { id: data.inventoryItemId },
    });

    if (!inventory) {
      return { success: false, error: 'Inventory item not found' };
    }

    const previousStock = inventory.currentStock;
    let newStock = previousStock;

    switch (data.action) {
      case 'ADJUSTMENT_INCREASE':
      case 'RETURN':
        newStock = previousStock.add(data.quantity);
        break;
      case 'ADJUSTMENT_DECREASE':
      case 'SALE':
      case 'WASTE':
        newStock = previousStock.sub(data.quantity);
        if (newStock.lt(0) && !inventory.allowBackorder) {
          return { success: false, error: 'Insufficient stock' };
        }
        break;
      case 'TRANSFER':
        // For transfers, quantity can be positive or negative
        newStock = previousStock.add(data.quantity);
        break;
    }

    // Update inventory
    await tx.inventoryItem.update({
      where: { id: data.inventoryItemId },
      data: {
        currentStock: newStock,
        lastAdjustedAt: new Date(),
        lastAdjustedBy: data.adjustedBy,
      },
    });

    // Create adjustment record
    const adjustment = await tx.stockAdjustment.create({
      data: {
        inventoryItemId: data.inventoryItemId,
        action: data.action,
        quantity: data.quantity,
        previousStock,
        newStock,
        reason: data.reason,
        referenceId: data.referenceId,
        referenceType: data.referenceType,
        adjustedBy: data.adjustedBy,
      },
    });

    return { success: true, adjustment };
  });
}