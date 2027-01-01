'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  UserRound,
  Heart,
  ShoppingCart,
  Menu,
  ChevronRight,
  X,
  Minus,
  Plus,
  Trash2,
  Truck,
  ShieldCheck,
  RotateCcw,
  PackageCheck,
  MapPin,
  Home,
  Grid3X3,
  ShoppingBag,
  Check,
  ArrowRight,
  Phone,
  Mail,
} from 'lucide-react'

const categories = [
  { name: 'Dera Dresses', icon: '👗' },
  { name: 'Cotton Deras', icon: '🧵' },
  { name: 'Occasion Deras', icon: '✨' },
  { name: 'Mabuyu Sweets', icon: '🍬' },
  { name: 'Spiced Mabuyu', icon: '🌶️' },
  { name: 'Sweet Packs', icon: '🎁' },
  { name: 'Gift Sets', icon: '🛍️' },
  { name: 'New Arrivals', icon: '🆕' },
]

const products = [
  {
    id: 1,
    name: 'Classic Floral Dera',
    price: 1899,
    oldPrice: 2499,
    category: 'Dera Dresses',
    badge: '-11%',
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 2,
    name: 'Soft Pink Cotton Dera',
    price: 1499,
    oldPrice: 1999,
    category: 'Cotton Deras',
    badge: '-38%',
    rating: 4.6,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 3,
    name: 'Premium Ankara Dera',
    price: 2299,
    oldPrice: 2899,
    category: 'Occasion Deras',
    badge: 'Official',
    rating: 4.7,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 4,
    name: 'Classic Mabuyu Pack',
    price: 249,
    oldPrice: 299,
    category: 'Mabuyu Sweets',
    badge: '-24%',
    rating: 4.9,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 5,
    name: 'Spicy Chilli Mabuyu',
    price: 299,
    oldPrice: 349,
    category: 'Spiced Mabuyu',
    badge: '-27%',
    rating: 4.5,
    reviews: 41,
    image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 6,
    name: 'Mabuyu Party Pack',
    price: 999,
    oldPrice: 1299,
    category: 'Sweet Packs',
    badge: '-28%',
    rating: 4.7,
    reviews: 96,
    image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 7,
    name: 'Dera & Mabuyu Gift Set',
    price: 2499,
    oldPrice: null,
    category: 'Gift Sets',
    badge: 'New',
    rating: 4.4,
    reviews: 32,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 8,
    name: 'New Season Printed Dera',
    price: 1799,
    oldPrice: 2199,
    category: 'New Arrivals',
    badge: '-31%',
    rating: 4.6,
    reviews: 77,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85',
  },
]

const formatPrice = (value) =>
  `KSh ${value.toLocaleString('en-US')}`

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [storageReady, setStorageReady] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('mwaka-cart') || '[]')
      const savedWishlist = JSON.parse(localStorage.getItem('mwaka-wishlist') || '[]')

      if (!Array.isArray(savedCart) || !Array.isArray(savedWishlist)) {
        throw new Error('Stored cart and wishlist data must be arrays.')
      }

      // Restore browser-only state after server rendering to avoid hydration mismatches.
      // oxlint-disable-next-line react/set-state-in-effect
      setCart(savedCart)
      // oxlint-disable-next-line react/set-state-in-effect
      setWishlist(savedWishlist)
    } catch (error) {
      console.error('Unable to restore saved shopping data.', error)
      setToast('Saved shopping data could not be restored')
    } finally {
      setStorageReady(true)
    }
  }, [])

  useEffect(() => {
    if (storageReady) localStorage.setItem('mwaka-cart', JSON.stringify(cart))
  }, [cart, storageReady])

  useEffect(() => {
    if (storageReady) localStorage.setItem('mwaka-wishlist', JSON.stringify(wishlist))
  }, [wishlist, storageReady])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) =>
      (activeCategory === 'All' || product.category === activeCategory) &&
      (!query || `${product.name} ${product.category}`.toLowerCase().includes(query))
    )
  }, [activeCategory, search])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const addToCart = (product, quantity = 1) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id)
      if (found) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [...items, { ...product, quantity }]
    })
    setToast(`${product.name} added to cart`)
  }

  const toggleWishlist = (product) => {
    setWishlist((items) =>
      items.includes(product.id)
        ? items.filter((id) => id !== product.id)
        : [...items, product.id]
    )
  }

  const updateQuantity = (id, change) => {
    setCart((items) =>
      items
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
        .filter((item) => item.quantity > 0)
    )
  }

  const chooseCategory = (name) => {
    setActiveCategory(name)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  const buyNow = (product) => {
    addToCart(product)
    setSelectedProduct(null)
    setCheckoutOpen(true)
  }

  return (
    <div className="app">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>Fast delivery across Nairobi</span>
          <div>
            <button type="button" onClick={() => setAccountOpen(true)}>Track order</button>
            <button type="button" onClick={() => setAccountOpen(true)}>Help Center</button>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <button className="icon-button mobile-menu" type="button" aria-label="Open menu">
            <Menu size={24} />
          </button>
          <button className="brand" type="button" onClick={() => { setActiveCategory('All'); setSearch('') }}>
            <span className="brand-mark">M</span>
            <span>Mwaka</span>
          </button>
          <div className="search-wrap">
            <Search size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products and categories"
              aria-label="Search products"
            />
            {search && (
              <button type="button" aria-label="Clear search" onClick={() => setSearch('')}>
                <X size={16} />
              </button>
            )}
          </div>
          <nav className="header-actions">
            <button type="button" onClick={() => setAccountOpen(true)}>
              <UserRound size={21} />
              <span>Account</span>
              <ChevronRight size={14} />
            </button>
            <button type="button" onClick={() => setAccountOpen(true)}>
              <Heart size={21} />
              <span>Wishlist</span>
              {wishlist.length > 0 && <b>{wishlist.length}</b>}
            </button>
            <button type="button" onClick={() => setCartOpen(true)}>
              <ShoppingCart size={21} />
              <span>Cart</span>
              {cartCount > 0 && <b>{cartCount}</b>}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="container hero-section">
          <aside className="category-panel">
            <button
              className={activeCategory === 'All' ? 'active' : ''}
              type="button"
              onClick={() => chooseCategory('All')}
            >
              <Grid3X3 size={17} /> All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.name}
                className={activeCategory === category.name ? 'active' : ''}
                type="button"
                onClick={() => chooseCategory(category.name)}
              >
                <span>{category.icon}</span>{category.name}<ChevronRight size={14} />
              </button>
            ))}
          </aside>

          <div className="hero-banner">
            <div className="hero-copy">
              <span className="hero-kicker">FRESH DERAS & MABUYU</span>
              <h1>Style it.<br /><em>Sweeten it.</em></h1>
              <p>Beautiful deràs and delicious mabuyu for every moment.</p>
              <button type="button" onClick={() => chooseCategory('Dera Dresses')}>
                Shop dresses <ArrowRight size={17} />
              </button>
            </div>
            <div className="hero-visual">
              <div className="discount-stamp">UP TO<br /><strong>40%</strong><br />OFF</div>
              <img
                src={['https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=90',
                  'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=1000&q=90',
                  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=90'][heroIndex]}
                alt="Featured deràs and mabuyu"
              />
            </div>
            <div className="hero-dots">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  type="button"
                  className={heroIndex === index ? 'active' : ''}
                  aria-label={`Show promotion ${index + 1}`}
                  onClick={() => setHeroIndex(index)}
                />
              ))}
            </div>
          </div>

          <aside className="hero-side">
            <div>
              <Truck size={23} />
              <span><strong>Fast delivery</strong><small>around Nairobi</small></span>
            </div>
            <div>
              <ShieldCheck size={23} />
              <span><strong>Secure payments</strong><small>Pay safely</small></span>
            </div>
          </aside>
        </section>

        <section className="container category-tiles">
          {categories.slice(0, 6).map((category) => (
            <button key={category.name} type="button" onClick={() => chooseCategory(category.name)}>
              <span>{category.icon}</span>
              <small>{category.name}</small>
            </button>
          ))}
        </section>

        <section className="container product-section" id="products">
          <div className="section-heading">
            <div>
              <span className="heading-label">Handpicked for you</span>
              <h2>{search ? `Search results for "${search}"` : activeCategory === 'All' ? 'Top deals' : activeCategory}</h2>
            </div>
            {activeCategory !== 'All' && (
              <button type="button" onClick={() => setActiveCategory('All')}>View all <ChevronRight size={16} /></button>
            )}
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image" type="button" onClick={() => setSelectedProduct(product)}>
                    <span className="badge">{product.badge}</span>
                    <img src={product.image} alt={product.name} />
                  </button>
                  <button
                    className={`wishlist-button ${wishlist.includes(product.id) ? 'active' : ''}`}
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product)}
                  >
                    <Heart size={18} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button className="product-info" type="button" onClick={() => setSelectedProduct(product)}>
                    <h3>{product.name}</h3>
                    <div className="price-row">
                      <strong>{formatPrice(product.price)}</strong>
                      {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
                    </div>
                    <div className="rating"><span>★</span> {product.rating} <small>({product.reviews})</small></div>
                  </button>
                  <button className="add-button" type="button" onClick={() => addToCart(product)}>
                    <ShoppingCart size={17} /> Add to cart
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={36} />
              <h3>No products found</h3>
              <p>Try another search or browse all categories.</p>
              <button type="button" onClick={() => { setSearch(''); setActiveCategory('All') }}>View all products</button>
            </div>
          )}
        </section>

        <section className="container trust-row">
          <div><Truck /><span><strong>Fast delivery</strong><small>Across Nairobi</small></span></div>
          <div><RotateCcw /><span><strong>Easy returns</strong><small>Within 7 days</small></span></div>
          <div><ShieldCheck /><span><strong>Secure shopping</strong><small>Buyer protection</small></span></div>
          <div><PackageCheck /><span><strong>Quality checked</strong><small>Fresh & well packed</small></span></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <div className="brand light"><span className="brand-mark">M</span><span>Mwaka</span></div>
            <p>Beautiful dresses and sweet mabuyu, delivered to you.</p>
          </div>
          <div><h4>Shop</h4><button type="button">Dera Dresses</button><button type="button">Cotton Deras</button><button type="button">Mabuyu</button></div>
          <div><h4>Customer Care</h4><button type="button">Help Center</button><button type="button">Track Order</button><button type="button">Returns</button></div>
          <div><h4>Contact us</h4><p><Phone size={15} /> +254 700 000 000</p><p><Mail size={15} /> hello@mwaka.co.ke</p></div>
        </div>
      </footer>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isWishlisted={wishlist.includes(selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAdd={(quantity) => addToCart(selectedProduct, quantity)}
          onBuy={() => buyNow(selectedProduct)}
          onWishlist={() => toggleWishlist(selectedProduct)}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          subtotal={subtotal}
          onClose={() => setCartOpen(false)}
          onQuantity={updateQuantity}
          onRemove={(id) => setCart((items) => items.filter((item) => item.id !== id))}
          onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }}
        />
      )}

      {accountOpen && (
        <AccountModal
          wishlist={products.filter((product) => wishlist.includes(product.id))}
          onClose={() => setAccountOpen(false)}
          onProduct={setSelectedProduct}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          subtotal={subtotal}
          onClose={() => setCheckoutOpen(false)}
          onComplete={() => { setCart([]); setCheckoutOpen(false); setToast('Order placed successfully') }}
        />
      )}

      {toast && <div className="toast"><Check size={17} /> {toast}</div>}

      <nav className="bottom-nav">
        <button type="button" className="active" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Home size={20} /><span>Home</span>
        </button>
        <button type="button" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
          <Grid3X3 size={20} /><span>Categories</span>
        </button>
        <button type="button" onClick={() => setAccountOpen(true)}>
          <Heart size={20} /><span>Wishlist</span>
        </button>
        <button type="button" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={20} /><span>Cart</span>
          {cartCount > 0 && <b>{cartCount}</b>}
        </button>
        <button type="button" onClick={() => setAccountOpen(true)}>
          <UserRound size={20} /><span>Account</span>
        </button>
      </nav>
    </div>
  )
}

function ProductModal({ product, isWishlisted, onClose, onAdd, onBuy, onWishlist }) {
  const [quantity, setQuantity] = useState(1)
  const isDera = product.category.includes('Dera') || product.category === 'Occasion Deras'
  const isMabuyu = product.category.includes('Mabuyu') || product.category === 'Sweet Packs'
  const [variant, setVariant] = useState(isDera ? 'Medium' : isMabuyu ? 'Medium Pack' : 'Standard')
  const variants = isDera ? ['Small', 'Medium', 'Large', 'XL'] : isMabuyu ? ['Small Pack', 'Medium Pack', 'Large Pack'] : ['Standard']

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="product-modal">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="detail-gallery">
          <img src={product.image} alt={product.name} />
          <div className="gallery-thumbs">
            {[product.image, product.image, product.image].map((image, index) => (
              <button type="button" className={index === 0 ? 'active' : ''} key={index}><img src={image} alt="" /></button>
            ))}
          </div>
        </div>
        <div className="detail-content">
          <span className="detail-category">{product.category}</span>
          <h2>{product.name}</h2>
          <div className="detail-rating"><span>★</span> {product.rating} <small>{product.reviews} verified ratings</small></div>
          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
            {product.oldPrice && <span>{product.badge}</span>}
          </div>
          <p className="stock"><span /> In stock — ready for delivery</p>
          {variants.length > 1 && (
            <div className="variant-section">
              <strong>{isDera ? 'Size' : 'Pack size'}</strong>
              <div>{variants.map((item) => (
                <button type="button" className={variant === item ? 'active' : ''} key={item} onClick={() => setVariant(item)}>{item}</button>
              ))}</div>
            </div>
          )}
          <div className="quantity-section">
            <strong>Quantity</strong>
            <div className="quantity-control">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)}><Plus size={15} /></button>
            </div>
          </div>
          <div className="detail-actions">
            <button className="primary" type="button" onClick={() => onAdd(quantity)}><ShoppingCart size={18} /> Add to cart</button>
            <button className="buy" type="button" onClick={onBuy}>Buy now</button>
            <button className={`detail-wishlist ${isWishlisted ? 'active' : ''}`} type="button" onClick={onWishlist} aria-label="Wishlist">
              <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="delivery-note"><MapPin size={18} /><span><strong>Nairobi delivery</strong><small>Delivery across Nairobi in 1–2 days</small></span></div>
        </div>
      </div>
    </div>
  )
}

function CartDrawer({ cart, subtotal, onClose, onQuantity, onRemove, onCheckout }) {
  return (
    <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-drawer">
        <div className="drawer-header">
          <h2>My Cart <span>({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span></h2>
          <button type="button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingCart size={48} />
              <h3>Your cart is empty</h3>
              <p>Add products to start shopping.</p>
              <button type="button" onClick={onClose}>Continue shopping</button>
            </div>
          ) : cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <strong>{formatPrice(item.price)}</strong>
                <div className="cart-item-actions">
                  <div className="quantity-control small">
                    <button type="button" onClick={() => onQuantity(item.id, -1)}><Minus size={13} /></button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onQuantity(item.id, 1)}><Plus size={13} /></button>
                  </div>
                  <button className="remove" type="button" onClick={() => onRemove(item.id)}><Trash2 size={15} /> Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-summary">
            <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <small>Delivery fee calculated at checkout</small>
            <button type="button" onClick={onCheckout}>Proceed to checkout <ChevronRight size={18} /></button>
          </div>
        )}
      </aside>
    </div>
  )
}

function AccountModal({ wishlist, onClose, onProduct }) {
  const [tab, setTab] = useState('account')
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="account-modal">
        <button className="modal-close" type="button" onClick={onClose}><X size={20} /></button>
        <aside>
          <div className="avatar">MW</div>
          <strong>Welcome, Mwaka</strong>
          <nav>
            {['account', 'orders', 'wishlist', 'addresses'].map((item) => (
              <button type="button" className={tab === item ? 'active' : ''} key={item} onClick={() => setTab(item)}>
                {item === 'account' ? 'My account' : item === 'orders' ? 'My orders' : item === 'wishlist' ? 'My wishlist' : 'Saved addresses'}
              </button>
            ))}
          </nav>
        </aside>
        <section>
          {tab === 'account' && (
            <div>
              <h2>My account</h2>
              <form className="account-form" onSubmit={(event) => event.preventDefault()}>
                <label>Full name<input defaultValue="Mwaka Student" /></label>
                <label>Email address<input defaultValue="student@university.ac.ke" /></label>
                <label>Phone number<input defaultValue="+254 700 000 000" /></label>
                <button type="submit">Save changes</button>
              </form>
            </div>
          )}
          {tab === 'orders' && (
            <div>
              <h2>My orders</h2>
              <div className="order-card"><div><strong>#MWK-24018</strong><small>Placed 18 Jan 2027</small></div><span>Delivered</span><p>Minimalist Everyday Backpack</p></div>
              <div className="order-card"><div><strong>#MWK-24002</strong><small>Placed 04 Jan 2027</small></div><span className="pending">On the way</span><p>Portable Bluetooth Speaker</p></div>
            </div>
          )}
          {tab === 'wishlist' && (
            <div>
              <h2>My wishlist</h2>
              {wishlist.length ? <div className="wishlist-grid">{wishlist.map((product) => (
                <button type="button" key={product.id} onClick={() => onProduct(product)}>
                  <img src={product.image} alt={product.name} /><strong>{product.name}</strong><span>{formatPrice(product.price)}</span>
                </button>
              ))}</div> : <div className="simple-empty"><Heart size={36} /><p>Your wishlist is empty</p></div>}
            </div>
          )}
          {tab === 'addresses' && (
            <div>
              <h2>Saved addresses</h2>
              <div className="address-card"><MapPin size={20} /><div><strong>Home address</strong><p>Nairobi, Kenya</p></div></div>
              <button className="add-address" type="button"><Plus size={16} /> Add new address</button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function CheckoutModal({ cart, subtotal, onClose, onComplete }) {
  const [step, setStep] = useState(1)
  const [payment, setPayment] = useState('M-PESA')
  const delivery = subtotal >= 2500 ? 0 : 150

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="checkout-modal">
        <div className="checkout-header">
          <div className="brand"><span className="brand-mark">M</span><span>Mwaka</span></div>
          <button type="button" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="checkout-progress">
          {[['1', 'Delivery'], ['2', 'Payment'], ['3', 'Review']].map(([number, label], index) => (
            <div key={number} className={step >= index + 1 ? 'active' : ''}><span>{step > index + 1 ? <Check size={14} /> : number}</span><small>{label}</small></div>
          ))}
        </div>
        {step === 1 && (
          <div className="checkout-step">
            <h2>Delivery information</h2>
            <div className="checkout-form">
              <label>Full name<input defaultValue="Mwaka Student" /></label>
              <label>Phone number<input defaultValue="+254" /></label>
              <label className="wide">Estate / delivery address<input defaultValue="Nairobi, Kenya" /></label>
              <label className="wide">Delivery notes<textarea placeholder="Add hostel, building or landmark details" /></label>
            </div>
            <button className="checkout-next" type="button" onClick={() => setStep(2)}>Continue to payment <ArrowRight size={17} /></button>
          </div>
        )}
        {step === 2 && (
          <div className="checkout-step">
            <h2>Payment method</h2>
            <div className="payment-options">
              {['M-PESA', 'Card', 'Pay on delivery'].map((method) => (
                <button type="button" className={payment === method ? 'active' : ''} key={method} onClick={() => setPayment(method)}>
                  <span>{payment === method && <Check size={14} />}</span>
                  <strong>{method}</strong>
                  <small>{method === 'M-PESA' ? 'Pay from your mobile wallet' : method === 'Card' ? 'Visa or Mastercard' : 'Pay when your order arrives'}</small>
                </button>
              ))}
            </div>
            {payment === 'M-PESA' && <label className="mpesa-phone">M-PESA phone number<input defaultValue="+254 700 000 000" /></label>}
            <div className="checkout-nav"><button type="button" onClick={() => setStep(1)}>Back</button><button type="button" onClick={() => setStep(3)}>Review order <ArrowRight size={17} /></button></div>
          </div>
        )}
        {step === 3 && (
          <div className="checkout-step">
            <h2>Review order</h2>
            <div className="review-list">
              {cart.map((item) => <div key={item.id}><img src={item.image} alt="" /><span>{item.name}<small>Qty: {item.quantity}</small></span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}
            </div>
            <div className="review-totals"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Delivery</span><strong>{delivery === 0 ? 'Free' : formatPrice(delivery)}</strong></div><div className="total"><span>Total</span><strong>{formatPrice(subtotal + delivery)}</strong></div></div>
            <div className="checkout-nav"><button type="button" onClick={() => setStep(2)}>Back</button><button type="button" onClick={onComplete}>Place order <ArrowRight size={17} /></button></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
