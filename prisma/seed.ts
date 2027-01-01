// =============================================================================
// TABLEPILOT — DATABASE SEED
// =============================================================================
// Safe to run repeatedly. Uses upsert to avoid duplicates.

import { PrismaClient, UserRole, UserStatus, OrderType, TableStatus, CouponType } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // =============================================================================
  // RESTAURANT & BRANCH
  // =============================================================================
  console.log('📍 Creating restaurant and branch...');

  const restaurant = await prisma.restaurant.upsert({
    where: { slug: 'tablepilot' },
    update: {},
    create: {
      name: 'TablePilot',
      slug: 'tablepilot',
      description: 'Premium restaurant management platform and dining experience',
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      isActive: true,
      settings: {
        create: {
          prepTimeBufferMinutes: 15,
          maxDeliveryDistanceKm: 10,
          minOrderAmount: new Decimal(0),
          gstRate: new Decimal(18),
          serviceChargeRate: new Decimal(5),
          packingCharge: new Decimal(20),
          deliveryFee: new Decimal(30),
          freeDeliveryThreshold: new Decimal(500),
          defaultReservationDurationMinutes: 90,
          maxReservationPartySize: 10,
          reservationAdvanceDays: 30,
          enableCashPayments: true,
          enableCardPayments: true,
          enableUpiPayments: true,
          emailNotificationsEnabled: true,
          smsNotificationsEnabled: false,
          pushNotificationsEnabled: true,
        },
      },
    },
    include: { settings: true, branches: true },
  });

  const branch = await prisma.branch.upsert({
    where: {
      id: restaurant.branches[0]?.id || 'primary-branch',
    },
    update: {},
    create: {
      restaurantId: restaurant.id,
      name: 'TablePilot Main Branch',
      address: '123 MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      postalCode: '560001',
      country: 'India',
      phone: '+918012345678',
      email: 'hello@tablepilot.com',
      latitude: 12.9716,
      longitude: 77.5946,
      isActive: true,
      isPrimary: true,
    },
  });

  // Opening hours
  const days = [
    { day: 0, open: '11:00', close: '23:00', closed: false }, // Sunday
    { day: 1, open: '11:00', close: '23:00', closed: false }, // Monday
    { day: 2, open: '11:00', close: '23:00', closed: false }, // Tuesday
    { day: 3, open: '11:00', close: '23:00', closed: false }, // Wednesday
    { day: 4, open: '11:00', close: '23:00', closed: false }, // Thursday
    { day: 5, open: '11:00', close: '23:00', closed: false }, // Friday
    { day: 6, open: '11:00', close: '23:00', closed: false }, // Saturday
  ];

  for (const d of days) {
    await prisma.openingHour.upsert({
      where: { branchId_dayOfWeek: { branchId: branch.id, dayOfWeek: d.day } },
      update: {},
      create: {
        branchId: branch.id,
        dayOfWeek: d.day,
        openTime: d.open,
        closeTime: d.close,
        isClosed: d.closed,
      },
    });
  }

  // =============================================================================
  // USERS
  // =============================================================================
  console.log('👤 Creating users...');

  // Owner
  const owner = await prisma.user.upsert({
    where: { email: 'owner@tablepilot.com' },
    update: {},
    create: {
      email: 'owner@tablepilot.com',
      name: 'Restaurant Owner',
      role: UserRole.OWNER,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      phone: '+919876543210',
      phoneVerified: new Date(),
    },
  });

  // Manager
  const manager = await prisma.user.upsert({
    where: { email: 'manager@tablepilot.com' },
    update: {},
    create: {
      email: 'manager@tablepilot.com',
      name: 'Restaurant Manager',
      role: UserRole.MANAGER,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      phone: '+919876543211',
      phoneVerified: new Date(),
    },
  });

  // Cashier
  const cashier = await prisma.user.upsert({
    where: { email: 'cashier@tablepilot.com' },
    update: {},
    create: {
      email: 'cashier@tablepilot.com',
      name: 'Cashier',
      role: UserRole.CASHIER,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      phone: '+919876543212',
      phoneVerified: new Date(),
    },
  });

  // Delivery Staff
  const deliveryStaff = await prisma.user.upsert({
    where: { email: 'delivery@tablepilot.com' },
    update: {},
    create: {
      email: 'delivery@tablepilot.com',
      name: 'Delivery Partner',
      role: UserRole.DELIVERY_STAFF,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      phone: '+919876543213',
      phoneVerified: new Date(),
    },
  });

  // Test Customer
  const customer = await prisma.user.upsert({
    where: { email: 'customer@test.com' },
    update: {},
    create: {
      email: 'customer@test.com',
      name: 'Test Customer',
      role: UserRole.CUSTOMER,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      phone: '+919876543214',
      phoneVerified: new Date(),
      addresses: {
        create: {
          label: 'Home',
          name: 'Test Customer',
          phone: '+919876543214',
          addressLine1: '456 Residential Area',
          addressLine2: 'Apartment 101',
          city: 'Bangalore',
          state: 'Karnataka',
          postalCode: '560002',
          country: 'India',
          isDefault: true,
        },
      },
    },
    include: { addresses: true },
  });

  // Staff records
  await prisma.staff.upsert({
    where: { userId: owner.id },
    update: {},
    create: {
      restaurantId: restaurant.id,
      branchId: branch.id,
      userId: owner.id,
      role: UserRole.OWNER,
      employeeId: 'EMP001',
      hireDate: new Date('2024-01-01'),
      isActive: true,
    },
  });

  await prisma.staff.upsert({
    where: { userId: manager.id },
    update: {},
    create: {
      restaurantId: restaurant.id,
      branchId: branch.id,
      userId: manager.id,
      role: UserRole.MANAGER,
      employeeId: 'EMP002',
      hireDate: new Date('2024-01-15'),
      isActive: true,
    },
  });

  await prisma.staff.upsert({
    where: { userId: cashier.id },
    update: {},
    create: {
      restaurantId: restaurant.id,
      branchId: branch.id,
      userId: cashier.id,
      role: UserRole.CASHIER,
      employeeId: 'EMP003',
      hireDate: new Date('2024-02-01'),
      isActive: true,
    },
  });

  await prisma.staff.upsert({
    where: { userId: deliveryStaff.id },
    update: {},
    create: {
      restaurantId: restaurant.id,
      branchId: branch.id,
      userId: deliveryStaff.id,
      role: UserRole.DELIVERY_STAFF,
      employeeId: 'EMP004',
      hireDate: new Date('2024-02-15'),
      isActive: true,
    },
  });

  // =============================================================================
  // MENU CATEGORIES
  // =============================================================================
  console.log('🍽️ Creating menu categories...');

  const categories = [
    { name: 'Starters', description: 'Appetizers and small plates', order: 1 },
    { name: 'Main Course', description: 'Hearty main dishes', order: 2 },
    { name: 'Breads & Rice', description: 'Indian breads and rice dishes', order: 3 },
    { name: 'Beverages', description: 'Hot and cold drinks', order: 4 },
    { name: 'Desserts', description: 'Sweet endings', order: 5 },
  ];

  const createdCategories = [];
  for (const cat of categories) {
    const created = await prisma.menuCategory.upsert({
      where: {
        id: `cat-${cat.name.toLowerCase().replace(/\s+/g, '-')}`,
      },
      update: {},
      create: {
        id: `cat-${cat.name.toLowerCase().replace(/\s+/g, '-')}`,
        restaurantId: restaurant.id,
        name: cat.name,
        description: cat.description,
        displayOrder: cat.order,
        isActive: true,
        daysAvailable: [0, 1, 2, 3, 4, 5, 6],
      },
    });
    createdCategories.push(created);
  }

  const startersCat = createdCategories.find(c => c.name === 'Starters')!;
  const mainCat = createdCategories.find(c => c.name === 'Main Course')!;
  const breadsCat = createdCategories.find(c => c.name === 'Breads & Rice')!;
  const beveragesCat = createdCategories.find(c => c.name === 'Beverages')!;
  const dessertsCat = createdCategories.find(c => c.name === 'Desserts')!;

  // =============================================================================
  // MENU ITEMS
  // =============================================================================
  console.log('🍛 Creating menu items...');

  const menuItems = [
    // Starters
    { category: startersCat, name: 'Paneer Tikka', desc: 'Marinated cottage cheese grilled to perfection', price: 280, veg: true, vegan: false, prep: 15, featured: true },
    { category: startersCat, name: 'Chicken Tikka', desc: 'Boneless chicken marinated in yogurt and spices', price: 320, veg: false, vegan: false, prep: 20, featured: true },
    { category: startersCat, name: 'Hara Bhara Kebab', desc: 'Spinach and vegetable patties', price: 240, veg: true, vegan: true, prep: 15, featured: false },
    { category: startersCat, name: 'Fish Amritsari', desc: 'Crispy battered fish with Punjabi spices', price: 380, veg: false, vegan: false, prep: 18, featured: false },

    // Main Course
    { category: mainCat, name: 'Butter Paneer Masala', desc: 'Cottage cheese in rich tomato gravy', price: 320, veg: true, vegan: false, prep: 20, featured: true },
    { category: mainCat, name: 'Chicken Butter Masala', desc: 'Tender chicken in creamy tomato sauce', price: 380, veg: false, vegan: false, prep: 25, featured: true },
    { category: mainCat, name: 'Dal Makhani', desc: 'Slow-cooked black lentils with butter and cream', price: 260, veg: true, vegan: false, prep: 20, featured: false },
    { category: mainCat, name: 'Mutton Rogan Josh', desc: 'Kashmiri style slow-cooked mutton', price: 480, veg: false, vegan: false, prep: 30, featured: true },
    { category: mainCat, name: 'Vegetable Korma', desc: 'Mixed vegetables in mild cashew gravy', price: 280, veg: true, vegan: true, prep: 18, featured: false },

    // Breads & Rice
    { category: breadsCat, name: 'Butter Naan', desc: 'Soft leavened bread with butter', price: 60, veg: true, vegan: false, prep: 5, featured: false },
    { category: breadsCat, name: 'Garlic Naan', desc: 'Naan topped with garlic and herbs', price: 70, veg: true, vegan: false, prep: 5, featured: false },
    { category: breadsCat, name: 'Tandoori Roti', desc: 'Whole wheat bread from clay oven', price: 40, veg: true, vegan: true, prep: 5, featured: false },
    { category: breadsCat, name: 'Jeera Rice', desc: 'Basmati rice with cumin', price: 120, veg: true, vegan: true, prep: 10, featured: false },
    { category: breadsCat, name: 'Biryani Rice', desc: 'Fragrant basmati rice with spices', price: 180, veg: true, vegan: true, prep: 15, featured: false },

    // Beverages
    { category: beveragesCat, name: 'Masala Chai', desc: 'Traditional Indian spiced tea', price: 40, veg: true, vegan: false, prep: 5, featured: false },
    { category: beveragesCat, name: 'Cold Coffee', desc: 'Chilled coffee with ice cream', price: 120, veg: true, vegan: false, prep: 5, featured: true },
    { category: beveragesCat, name: 'Mango Lassi', desc: 'Sweet yogurt drink with mango', price: 100, veg: true, vegan: false, prep: 3, featured: false },
    { category: beveragesCat, name: 'Fresh Lime Soda', desc: 'Refreshing lime with soda', price: 60, veg: true, vegan: true, prep: 2, featured: false },

    // Desserts
    { category: dessertsCat, name: 'Gulab Jamun', desc: 'Milk solids dumplings in sugar syrup', price: 120, veg: true, vegan: false, prep: 5, featured: true },
    { category: dessertsCat, name: 'Rasmalai', desc: 'Cottage cheese discs in saffron milk', price: 140, veg: true, vegan: false, prep: 5, featured: false },
    { category: dessertsCat, name: 'Kulfi', desc: 'Traditional Indian ice cream', price: 100, veg: true, vegan: false, prep: 3, featured: false },
  ];

  const createdItems = [];
  for (const item of menuItems) {
    const id = `item-${item.name.toLowerCase().replace(/\s+/g, '-')}`;
    const created = await prisma.menuItem.upsert({
      where: { id },
      update: {},
      create: {
        id,
        restaurantId: restaurant.id,
        categoryId: item.category.id,
        name: item.name,
        description: item.desc,
        basePrice: new Decimal(item.price),
        isVegetarian: item.veg,
        isVegan: item.vegan,
        isAvailable: true,
        isFeatured: item.featured,
        preparationTime: item.prep,
        displayOrder: menuItems.indexOf(item),
        daysAvailable: [0, 1, 2, 3, 4, 5, 6],
      },
    });
    createdItems.push(created);
  }

  // Variants for some items
  console.log('📏 Creating variants...');

  const naan = createdItems.find(i => i.name === 'Butter Naan')!;
  await prisma.menuItemVariant.upsert({
    where: { id: `var-${naan.id}-half` },
    update: {},
    create: {
      id: `var-${naan.id}-half`,
      menuItemId: naan.id,
      name: 'Half',
      priceAdjustment: new Decimal(-20),
      isDefault: false,
      displayOrder: 1,
      isActive: true,
    },
  });

  const chai = createdItems.find(i => i.name === 'Masala Chai')!;
  await prisma.menuItemVariant.upsert({
    where: { id: `var-${chai.id}-large` },
    update: {},
    create: {
      id: `var-${chai.id}-large`,
      menuItemId: chai.id,
      name: 'Large',
      priceAdjustment: new Decimal(20),
      isDefault: false,
      displayOrder: 1,
      isActive: true,
    },
  });

  // =============================================================================
  // MODIFIER GROUPS & OPTIONS
  // =============================================================================
  console.log('🔧 Creating modifier groups...');

  const spiceGroup = await prisma.modifierGroup.upsert({
    where: { id: 'mod-spice-level' },
    update: {},
    create: {
      id: 'mod-spice-level',
      restaurantId: restaurant.id,
      name: 'Spice Level',
      description: 'Choose your preferred spice level',
      minSelection: 1,
      maxSelection: 1,
      isRequired: true,
      displayOrder: 1,
      isActive: true,
    },
  });

  const spiceOptions = [
    { name: 'Mild', adjustment: 0, isDefault: true },
    { name: 'Medium', adjustment: 0, isDefault: false },
    { name: 'Hot', adjustment: 0, isDefault: false },
    { name: 'Extra Hot', adjustment: 0, isDefault: false },
  ];

  for (const opt of spiceOptions) {
    await prisma.modifierOption.upsert({
      where: { id: `opt-spice-${opt.name.toLowerCase()}` },
      update: {},
      create: {
        id: `opt-spice-${opt.name.toLowerCase()}`,
        modifierGroupId: spiceGroup.id,
        name: opt.name,
        priceAdjustment: new Decimal(opt.adjustment),
        isDefault: opt.isDefault,
        isAvailable: true,
        displayOrder: spiceOptions.indexOf(opt),
      },
    });
  }

  const extrasGroup = await prisma.modifierGroup.upsert({
    where: { id: 'mod-extras' },
    update: {},
    create: {
      id: 'mod-extras',
      restaurantId: restaurant.id,
      name: 'Extra Toppings',
      description: 'Add extras to your dish',
      minSelection: 0,
      maxSelection: 3,
      isRequired: false,
      displayOrder: 2,
      isActive: true,
    },
  });

  const extrasOptions = [
    { name: 'Extra Cheese', adjustment: 40 },
    { name: 'Extra Butter', adjustment: 20 },
    { name: 'Mushrooms', adjustment: 50 },
    { name: 'Bell Peppers', adjustment: 30 },
  ];

  for (const opt of extrasOptions) {
    await prisma.modifierOption.upsert({
      where: { id: `opt-extra-${opt.name.toLowerCase().replace(/\s+/g, '-')}` },
      update: {},
      create: {
        id: `opt-extra-${opt.name.toLowerCase().replace(/\s+/g, '-')}`,
        modifierGroupId: extrasGroup.id,
        name: opt.name,
        priceAdjustment: new Decimal(opt.adjustment),
        isDefault: false,
        isAvailable: true,
        displayOrder: extrasOptions.indexOf(opt),
      },
    });
  }

  // Link modifiers to main course items
  const mainItems = createdItems.filter(i => i.categoryId === mainCat.id);
  for (const item of mainItems) {
    await prisma.menuItemModifier.upsert({
      where: { menuItemId_modifierGroupId: { menuItemId: item.id, modifierGroupId: spiceGroup.id } },
      update: {},
      create: {
        menuItemId: item.id,
        modifierGroupId: spiceGroup.id,
        isDefault: true,
      },
    });

    await prisma.menuItemModifier.upsert({
      where: { menuItemId_modifierGroupId: { menuItemId: item.id, modifierGroupId: extrasGroup.id } },
      update: {},
      create: {
        menuItemId: item.id,
        modifierGroupId: extrasGroup.id,
        isDefault: false,
      },
    });
  }

  // =============================================================================
  // INVENTORY
  // =============================================================================
  console.log('📦 Creating inventory...');

  for (const item of createdItems) {
    await prisma.inventoryItem.upsert({
      where: { menuItemId: item.id },
      update: {},
      create: {
        restaurantId: restaurant.id,
        branchId: branch.id,
        menuItemId: item.id,
        currentStock: new Decimal(100),
        reservedStock: new Decimal(0),
        minStockLevel: new Decimal(10),
        maxStockLevel: new Decimal(500),
        unit: 'piece',
        trackStock: true,
        allowBackorder: false,
      },
    });
  }

  // =============================================================================
  // TABLES
  // =============================================================================
  console.log('🪑 Creating tables...');

  const tables = [
    { number: '1', name: 'Window Table', capacity: 2, x: 100, y: 100 },
    { number: '2', name: 'Window Table', capacity: 2, x: 250, y: 100 },
    { number: '3', name: 'Corner Booth', capacity: 4, x: 400, y: 100 },
    { number: '4', name: 'Corner Booth', capacity: 4, x: 100, y: 250 },
    { number: '5', name: 'Center Table', capacity: 4, x: 250, y: 250 },
    { number: '6', name: 'Large Table', capacity: 6, x: 400, y: 250 },
    { number: '7', name: 'Family Table', capacity: 8, x: 100, y: 400 },
    { number: '8', name: 'Private Dining', capacity: 10, x: 400, y: 400 },
  ];

  for (const table of tables) {
    await prisma.table.upsert({
      where: { branchId_number: { branchId: branch.id, number: table.number } },
      update: {},
      create: {
        branchId: branch.id,
        restaurantId: restaurant.id,
        number: table.number,
        name: table.name,
        capacity: table.capacity,
        positionX: table.x,
        positionY: table.y,
        shape: 'rectangle',
        width: 80,
        height: 80,
        isActive: true,
        status: TableStatus.AVAILABLE,
      },
    });
  }

  // =============================================================================
  // COUPONS
  // =============================================================================
  console.log('🎫 Creating coupons...');

  const coupons = [
    {
      code: 'WELCOME10',
      name: 'Welcome 10% Off',
      description: '10% off on first order',
      type: CouponType.PERCENTAGE,
      value: new Decimal(10),
      minOrder: new Decimal(200),
      maxDiscount: new Decimal(100),
      firstOrder: true,
      newUsers: true,
    },
    {
      code: 'FLAT50',
      name: 'Flat ₹50 Off',
      description: 'Flat ₹50 off on orders above ₹300',
      type: CouponType.FIXED_AMOUNT,
      value: new Decimal(50),
      minOrder: new Decimal(300),
      firstOrder: false,
      newUsers: false,
    },
    {
      code: 'FREEDEL',
      name: 'Free Delivery',
      description: 'Free delivery on any order',
      type: CouponType.FREE_DELIVERY,
      value: new Decimal(0),
      minOrder: new Decimal(0),
      firstOrder: false,
      newUsers: false,
    },
  ];

  const validFrom = new Date();
  const validTo = new Date();
  validTo.setFullYear(validTo.getFullYear() + 1);

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {},
      create: {
        restaurantId: restaurant.id,
        code: coupon.code,
        name: coupon.name,
        description: coupon.description,
        type: coupon.type,
        value: coupon.value,
        minOrderAmount: coupon.minOrder,
        maxDiscountAmount: coupon.maxDiscount,
        usageLimit: null,
        usageLimitPerUser: 1,
        validFrom,
        validTo,
        applicableOrderTypes: [OrderType.DELIVERY, OrderType.PICKUP, OrderType.DINE_IN],
        applicableCategories: [],
        applicableItems: [],
        excludedItems: [],
        firstOrderOnly: coupon.firstOrder,
        newUsersOnly: coupon.newUsers,
        status: 'ACTIVE',
      },
    });
  }

  console.log('✅ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });