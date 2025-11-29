import React from 'react'
import { getCart, clearCart } from '../utils/cart'
import { useNavigate } from 'react-router-dom'
import './Checkout.css'

export default function Checkout() {
  const items = getCart()
  const navigate = useNavigate()
  const total = items.reduce((s, it) => s + (it.priceValue || 0) * it.quantity, 0)

  const handlePay = () => {
    // simulate payment
    clearCart()
    alert('Pembayaran berhasil! Terima kasih atas pembelian Anda.')
    navigate('/marketplace')
  }

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      {items.length === 0 ? (
        <div className="empty">Tidak ada barang di keranjang.</div>
      ) : (
        <div className="checkout-box">
          <div className="items">
            {items.map((it) => (
              <div key={it.key || it.id} className="checkout-item">
                <div>{it.name} {it.variant ? `- ${it.variant}` : ''} x {it.quantity}</div>
                <div>Rp {(it.priceValue * it.quantity).toLocaleString('id-ID')}</div>
              </div>
            ))}
          </div>
          <div className="checkout-total">Total: Rp {total.toLocaleString('id-ID')}</div>
          <div className="payment-actions">
            <button className="pay" onClick={handlePay}>Bayar Sekarang</button>
          </div>
        </div>
      )}
    </div>
  )
}
