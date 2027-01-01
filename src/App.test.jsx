import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

beforeEach(() => {
  localStorage.clear()
  HTMLElement.prototype.scrollIntoView = vi.fn()
})

afterEach(() => {
  cleanup()
})

describe('Mwaka storefront', () => {
  it('shows Deras and Mabuyu products and categories', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Top deals' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Classic Floral Dera' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Classic Mabuyu Pack' })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /Dera Dresses/ }).length).toBeGreaterThan(0)
  })

  it('filters products by search text', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole('textbox', { name: 'Search products' }), 'mabuyu')

    expect(screen.getByRole('heading', { name: 'Spicy Chilli Mabuyu' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Classic Floral Dera' })).toBeNull()
  })

  it('increments an existing cart item and displays its quantity', async () => {
    const user = userEvent.setup()
    render(<App />)
    const addButtons = screen.getAllByRole('button', { name: 'Add to cart' })

    await user.click(addButtons[0])
    await user.click(addButtons[0])
    await user.click(screen.getAllByRole('button', { name: /^Cart/ })[0])

    expect(screen.getByRole('heading', { name: 'My Cart (2 items)' })).toBeTruthy()
    expect(screen.getAllByText('Classic Floral Dera').length).toBe(2)
    expect(JSON.parse(localStorage.getItem('mwaka-cart'))[0].quantity).toBe(2)
  })

  it('saves a product to the wishlist and displays it in the account view', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getAllByRole('button', { name: 'Toggle wishlist' })[0])
    await user.click(screen.getAllByRole('button', { name: /Account/ })[0])
    await user.click(screen.getByRole('button', { name: 'My wishlist' }))

    expect(screen.getByRole('heading', { name: 'My wishlist' })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /Classic Floral Dera/ }).length).toBeGreaterThan(0)
    expect(JSON.parse(localStorage.getItem('mwaka-wishlist'))).toEqual([1])
  })

  it('hydrates previously saved shopping state without a server/client mismatch', async () => {
    localStorage.setItem('mwaka-cart', JSON.stringify([
      { id: 1, name: 'Classic Floral Dera', price: 1899, quantity: 1, image: '/dera.jpg' },
    ]))
    localStorage.setItem('mwaka-wishlist', JSON.stringify([1]))

    const container = document.createElement('div')
    container.innerHTML = renderToString(<App />)
    document.body.appendChild(container)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    let root

    await act(async () => {
      root = hydrateRoot(container, <App />)
    })

    expect(consoleError.mock.calls.flat().join(' ')).not.toContain('Hydration failed')
    expect(container.querySelector('.header-actions b')?.textContent).toBe('1')

    await act(async () => root.unmount())
    container.remove()
  })
})
