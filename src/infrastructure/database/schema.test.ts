import { describe, expect, it } from 'vitest'
import { getTableConfig } from 'drizzle-orm/pg-core'
import { cartItems, carts, orderItems, products } from './schema'

describe('commerce database schema', () => {
  it('stores KSh prices as exact decimal values', () => {
    const price = getTableConfig(products).columns.find((column) => column.name === 'price_kes')

    expect(price?.getSQLType()).toBe('numeric(12, 2)')
  })

  it('enforces one active cart per customer and unique product rows per cart', () => {
    const activeCartIndex = getTableConfig(carts).indexes.find(
      (index) => index.config.name === 'carts_one_active_per_customer_idx',
    )
    const itemIndex = getTableConfig(cartItems).indexes.find(
      (index) => index.config.name === 'cart_items_cart_product_unique',
    )

    expect(activeCartIndex?.config.unique).toBe(true)
    expect(itemIndex?.config.unique).toBe(true)
  })

  it('keeps order item name and price snapshots after catalogue changes', () => {
    const columns = getTableConfig(orderItems).columns.map((column) => column.name)

    expect(columns).toContain('product_name')
    expect(columns).toContain('product_description')
    expect(columns).toContain('unit_price_kes')
    expect(columns).toContain('line_total_kes')
  })
})
