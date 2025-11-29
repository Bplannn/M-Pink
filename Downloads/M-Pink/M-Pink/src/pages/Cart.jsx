import React, { useEffect, useState } from 'react'
import { getCart, updateQuantity, removeFromCart, clearCart } from '../utils/cart'
import { useNavigate } from 'react-router-dom'
import './Cart.css'

export default function Cart() {
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    setItems(getCart())
  }, [])

  const handleQty = (key, value) => {
    const q = Math.max(1, Number(value) || 1)
    updateQuantity(key, q)
    setItems(getCart())
  }

  const handleRemove = (key) => {
    removeFromCart(key)
    setItems(getCart())
  }

  const handleClear = () => {
    clearCart()
    setItems([])
  }

  const total = items.reduce((sum, it) => sum + (it.priceValue || 0) * it.quantity, 0)

  return (
    <div className="cart-page">
      <h2>Keranjang Anda</h2>
      {items.length === 0 ? (
        <div className="empty">Keranjang kosong. Silakan kembali ke Marketplace untuk menambah barang.</div>
      ) : (
        <div className="cart-list">
          {items.map((it) => (
            <div key={it.key} className="cart-item">
              <div className="cart-left">
                <div className="cart-name">{it.name} {it.variant ? `- ${it.variant}` : ''}</div>
                <div className="cart-price">{it.priceLabel}</div>
              </div>
              <div className="cart-right">
                <input
                  type="number"
                  min="1"
                  value={it.quantity}
                  onChange={(e) => handleQty(it.key, e.target.value)}
                />
                <div className="cart-sub">Subtotal: Rp {((it.priceValue || 0) * it.quantity).toLocaleString('id-ID')}</div>
                <button className="remove" onClick={() => handleRemove(it.key)}>Hapus</button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <div>Total: Rp {total.toLocaleString('id-ID')}</div>
            <div className="cart-actions">
              <button className="clear" onClick={handleClear}>Kosongkan Keranjang</button>
              <button className="checkout" onClick={() => navigate('/checkout')}>Lanjut ke Pembayaran</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
