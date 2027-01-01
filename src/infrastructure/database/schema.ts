import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'

const timestamps = () => ({
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
})

const money = (name: string) => numeric(name, { precision: 12, scale: 2, mode: 'string' })

export const productAvailability = pgEnum('product_availability', ['READY', 'PREORDER'])
export const cartStatus = pgEnum('cart_status', ['ACTIVE', 'CONVERTED'])
export const orderStatus = pgEnum('order_status', [
  'PENDING_CONFIRMATION',
  'CONFIRMED',
  'PREPARING',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED',
])
export const paymentMethod = pgEnum('payment_method', ['MPESA', 'CASH_ON_DELIVERY'])
export const paymentStatus = pgEnum('payment_status', [
  'UNPAID',
  'PENDING',
  'PAID',
  'FAILED',
  'REFUNDED',
])
export const deliveryStatus = pgEnum('delivery_status', [
  'NOT_SCHEDULED',
  'SCHEDULED',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'FAILED',
])
export const sessionOwnerType = pgEnum('session_owner_type', ['CUSTOMER', 'ADMIN'])

export const customers = pgTable('customers', {
  id: uuid('id').defaultRandom().primaryKey(),
  googleSubject: varchar('google_subject', { length: 255 }).unique(),
  fullName: varchar('full_name', { length: 200 }).notNull(),
  email: varchar('email', { length: 320 }).notNull().unique(),
  phone: varchar('phone', { length: 32 }),
  ...timestamps(),
})

export const customerAddresses = pgTable(
  'customer_addresses',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    customerId: uuid('customer_id').notNull().references(() => customers.id, { onDelete: 'cascade' }),
    label: varchar('label', { length: 80 }).notNull(),
    recipientName: varchar('recipient_name', { length: 200 }).notNull(),
    phone: varchar('phone', { length: 32 }).notNull(),
    county: varchar('county', { length: 100 }).notNull(),
    estate: varchar('estate', { length: 160 }).notNull(),
    locationDetails: text('location_details'),
    deliveryNotes: text('delivery_notes'),
    isDefault: boolean('is_default').default(false).notNull(),
    ...timestamps(),
  },
  (table) => [
    index('customer_addresses_customer_id_idx').on(table.customerId),
    uniqueIndex('customer_addresses_one_default_per_customer_idx')
      .on(table.customerId)
      .where(sql`${table.isDefault} = true`),
  ],
)

export const categories = pgTable(
  'categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 120 }).notNull(),
    slug: varchar('slug', { length: 140 }).notNull().unique(),
    description: text('description'),
    isActive: boolean('is_active').default(true).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    ...timestamps(),
  },
  (table) => [index('categories_active_sort_idx').on(table.isActive, table.sortOrder)],
)

export const products = pgTable(
  'products',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    categoryId: uuid('category_id').notNull().references(() => categories.id, { onDelete: 'restrict' }),
    name: varchar('name', { length: 200 }).notNull(),
    slug: varchar('slug', { length: 220 }).notNull().unique(),
    description: text('description').notNull(),
    priceKes: money('price_kes').notNull(),
    originalPriceKes: money('original_price_kes'),
    isPromotional: boolean('is_promotional').default(false).notNull(),
    promotionalLabel: varchar('promotional_label', { length: 100 }),
    availability: productAvailability('availability').default('READY').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    ...timestamps(),
  },
  (table) => [
    index('products_category_active_idx').on(table.categoryId, table.isActive),
    index('products_active_created_idx').on(table.isActive, table.createdAt),
    check('products_price_positive_check', sql`${table.priceKes} > 0`),
    check(
      'products_original_price_greater_check',
      sql`${table.originalPriceKes} is null or ${table.originalPriceKes} > ${table.priceKes}`,
    ),
  ],
)

export const productImages = pgTable(
  'product_images',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    productId: uuid('product_id').notNull().references(() => products.id, { onDelete: 'cascade' }),
    objectKey: varchar('object_key', { length: 1024 }).notNull().unique(),
    altText: varchar('alt_text', { length: 255 }).notNull(),
    isPrimary: boolean('is_primary').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('product_images_product_order_idx').on(table.productId, table.sortOrder),
    uniqueIndex('product_images_one_primary_per_product_idx')
      .on(table.productId)
      .where(sql`${table.isPrimary} = true`),
  ],
)

export const carts = pgTable(
  'carts',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    customerId: uuid('customer_id').notNull().references(() => customers.id, { onDelete: 'cascade' }),
    status: cartStatus('status').default('ACTIVE').notNull(),
    ...timestamps(),
  },
  (table) => [
    index('carts_customer_status_idx').on(table.customerId, table.status),
    uniqueIndex('carts_one_active_per_customer_idx')
      .on(table.customerId)
      .where(sql`${table.status} = 'ACTIVE'`),
  ],
)

export const cartItems = pgTable(
  'cart_items',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    cartId: uuid('cart_id').notNull().references(() => carts.id, { onDelete: 'cascade' }),
    productId: uuid('product_id').notNull().references(() => products.id, { onDelete: 'restrict' }),
    quantity: integer('quantity').notNull(),
    ...timestamps(),
  },
  (table) => [
    uniqueIndex('cart_items_cart_product_unique').on(table.cartId, table.productId),
    check('cart_items_quantity_positive_check', sql`${table.quantity} > 0`),
  ],
)

export const wishlists = pgTable('wishlists', {
  id: uuid('id').defaultRandom().primaryKey(),
  customerId: uuid('customer_id').notNull().references(() => customers.id, { onDelete: 'cascade' }).unique(),
  ...timestamps(),
})

export const wishlistItems = pgTable(
  'wishlist_items',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    wishlistId: uuid('wishlist_id').notNull().references(() => wishlists.id, { onDelete: 'cascade' }),
    productId: uuid('product_id').notNull().references(() => products.id, { onDelete: 'restrict' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex('wishlist_items_product_unique').on(table.wishlistId, table.productId)],
)

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderReference: varchar('order_reference', { length: 32 }).notNull().unique(),
    customerId: uuid('customer_id').references(() => customers.id, { onDelete: 'set null' }),
    customerName: varchar('customer_name', { length: 200 }).notNull(),
    customerEmail: varchar('customer_email', { length: 320 }).notNull(),
    customerPhone: varchar('customer_phone', { length: 32 }).notNull(),
    deliveryCounty: varchar('delivery_county', { length: 100 }).notNull(),
    deliveryEstate: varchar('delivery_estate', { length: 160 }).notNull(),
    deliveryLocationDetails: text('delivery_location_details'),
    deliveryNotes: text('delivery_notes'),
    subtotalKes: money('subtotal_kes').notNull(),
    deliveryFeeKes: money('delivery_fee_kes').notNull(),
    totalKes: money('total_kes').notNull(),
    paymentMethod: paymentMethod('payment_method').notNull(),
    status: orderStatus('status').default('PENDING_CONFIRMATION').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('orders_customer_created_idx').on(table.customerId, table.createdAt),
    index('orders_status_created_idx').on(table.status, table.createdAt),
    check('orders_subtotal_nonnegative_check', sql`${table.subtotalKes} >= 0`),
    check('orders_delivery_fee_nonnegative_check', sql`${table.deliveryFeeKes} >= 0`),
    check('orders_total_nonnegative_check', sql`${table.totalKes} >= 0`),
  ],
)

export const orderItems = pgTable(
  'order_items',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderId: uuid('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
    productId: uuid('product_id').references(() => products.id, { onDelete: 'restrict' }),
    productName: varchar('product_name', { length: 200 }).notNull(),
    productDescription: text('product_description').notNull(),
    variantDescription: varchar('variant_description', { length: 255 }),
    unitPriceKes: money('unit_price_kes').notNull(),
    quantity: integer('quantity').notNull(),
    lineTotalKes: money('line_total_kes').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('order_items_order_idx').on(table.orderId),
    check('order_items_unit_price_nonnegative_check', sql`${table.unitPriceKes} >= 0`),
    check('order_items_quantity_positive_check', sql`${table.quantity} > 0`),
    check('order_items_line_total_nonnegative_check', sql`${table.lineTotalKes} >= 0`),
  ],
)

export const payments = pgTable(
  'payments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderId: uuid('order_id').notNull().references(() => orders.id, { onDelete: 'restrict' }),
    method: paymentMethod('method').notNull(),
    status: paymentStatus('status').default('PENDING').notNull(),
    amountKes: money('amount_kes').notNull(),
    transactionReference: varchar('transaction_reference', { length: 160 }),
    providerMetadata: jsonb('provider_metadata').$type<Record<string, unknown>>(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('payments_order_created_idx').on(table.orderId, table.createdAt),
    uniqueIndex('payments_transaction_reference_unique')
      .on(table.transactionReference)
      .where(sql`${table.transactionReference} is not null`),
    check('payments_amount_nonnegative_check', sql`${table.amountKes} >= 0`),
  ],
)

export const deliveries = pgTable(
  'deliveries',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderId: uuid('order_id').notNull().references(() => orders.id, { onDelete: 'restrict' }).unique(),
    deliveryLocation: text('delivery_location').notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    status: deliveryStatus('status').default('NOT_SCHEDULED').notNull(),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    notes: text('notes'),
    ...timestamps(),
  },
  (table) => [index('deliveries_status_scheduled_idx').on(table.status, table.scheduledAt)],
)

export const authSessions = pgTable(
  'auth_sessions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    ownerType: sessionOwnerType('owner_type').notNull(),
    customerId: uuid('customer_id').references(() => customers.id, { onDelete: 'cascade' }),
    adminIdentifier: varchar('admin_identifier', { length: 320 }),
    tokenHash: varchar('token_hash', { length: 128 }).notNull().unique(),
    lastActivityAt: timestamp('last_activity_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
  },
  (table) => [
    index('auth_sessions_customer_expiry_idx').on(table.customerId, table.expiresAt),
    index('auth_sessions_admin_expiry_idx').on(table.adminIdentifier, table.expiresAt),
    check(
      'auth_sessions_exactly_one_owner_check',
      sql`(${table.ownerType} = 'CUSTOMER' and ${table.customerId} is not null and ${table.adminIdentifier} is null) or (${table.ownerType} = 'ADMIN' and ${table.customerId} is null and ${table.adminIdentifier} is not null)`,
    ),
  ],
)
