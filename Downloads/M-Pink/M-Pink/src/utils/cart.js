// Simple cart utilities using localStorage
const CART_KEY = 'm-ping-cart'

function _loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
  } catch (e) {
    return []
  }
}

function _saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  try {
    // notify listeners (UI) that cart changed
    window.dispatchEvent(new Event('cartChanged'))
  } catch (e) {
    // noop in non-browser environments
  }
}

export function getCart() {
  return _loadCart()
}

// helper to build a unique key for an item + variant
function _itemKey(item) {
  const variant = item.variant || ''
  return `${item.id}||${variant}`
}

export function addToCart(item) {
  const cart = _loadCart()
  const key = _itemKey(item)
  const existing = cart.find((c) => c.key === key)
  const qtyToAdd = Math.max(1, Number(item.quantity) || 1)
  if (existing) {
    existing.quantity = (existing.quantity || 1) + qtyToAdd
  } else {
    cart.push({ ...item, quantity: qtyToAdd, key })
  }
  _saveCart(cart)
}

export function removeFromCart(key) {
  const cart = _loadCart().filter((c) => c.key !== key)
  _saveCart(cart)
}

export function updateQuantity(key, qty) {
  const cart = _loadCart()
  const it = cart.find((c) => c.key === key)
  if (it) {
    it.quantity = Math.max(0, Number(qty) || 0)
    _saveCart(cart.filter((c) => c.quantity > 0))
  }
}

export function clearCart() {
  localStorage.removeItem(CART_KEY)
  try {
    window.dispatchEvent(new Event('cartChanged'))
  } catch (e) {}
}
