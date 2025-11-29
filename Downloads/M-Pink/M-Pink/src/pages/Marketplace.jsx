import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addToCart } from '../utils/cart'
import './Marketplace.css'
// product images (local assets)
const imgOriginal = new URL('../assets/products/mping_ori.jpg', import.meta.url).href
const imgPedas = new URL('../assets/products/mping_pedas.jpeg', import.meta.url).href
const imgAsin = new URL('../assets/products/mping_asin.jpeg', import.meta.url).href
const imgGurih = new URL('../assets/products/mping_gurih.jpg', import.meta.url).href
const imgRumput = new URL('../assets/products/mping_balado.jpeg', import.meta.url).href

const PRODUCTS = [
  { id: 1, name: 'Emping Melinjo Original (200gr)', category: 'kecil', priceLabel: 'Rp 20.000', priceValue: 20000, stock: 20, image: imgOriginal },
  { id: 2, name: 'Emping Melinjo Original (500gr)', category: 'sedang', priceLabel: 'Rp 40.000', priceValue: 40000, stock: 40, image: imgOriginal },
  { id: 3, name: 'Emping Melinjo Original (1000gr)', category: 'besar', priceLabel: 'Rp 70.000', priceValue: 70000, stock: 15, image: imgOriginal },
  { id: 4, name: 'Emping Melinjo Pedas (200gr)', category: 'kecil', priceLabel: 'Rp 22.000', priceValue: 22000, stock: 23, image: imgPedas },
  { id: 5, name: 'Emping Melinjo Pedas (500gr)', category: 'sedang', priceLabel: 'Rp 42.000', priceValue: 42000, stock: 30, image: imgPedas },
  { id: 6, name: 'Emping Melinjo Pedas (1000gr)', category: 'besar', priceLabel: 'Rp 72.000', priceValue: 72000, stock: 40, image: imgPedas },
  { id: 7, name: 'Emping Melinjo Asin (200gr)', category: 'kecil', priceLabel: 'Rp 22.000', priceValue: 22000, stock: 25, image: imgAsin },
  { id: 8, name: 'Emping Melinjo Asin (500gr)', category: 'sedang', priceLabel: 'Rp 42.000', priceValue: 42000, stock: 34, image: imgAsin },
  { id: 9, name: 'Emping Melinjo Asin (1000gr)', category: 'besar', priceLabel: 'Rp 72.000', priceValue: 72000, stock: 20, image: imgAsin },
  { id: 10, name: 'Emping Melinjo Gurih (200gr)', category: 'kecil', priceLabel: 'Rp 22.000', priceValue: 22000, stock: 15, image: imgGurih },
  { id: 11, name: 'Emping Melinjo Gurih (500gr)', category: 'sedang', priceLabel: 'Rp 42.000', priceValue: 42000, stock: 27, image: imgGurih },
  { id: 12, name: 'Emping Melinjo Gurih (1000gr)', category: 'besar', priceLabel: 'Rp 72.000', priceValue: 72000, stock: 32, image: imgGurih },
  { id: 13, name: 'Emping Melinjo Balado (200gr)', category: 'kecil', priceLabel: 'Rp 24.000', priceValue: 24000, stock: 22, image: imgRumput },
  { id: 14, name: 'Emping Melinjo Balado (500gr)', category: 'sedang', priceLabel: 'Rp 44.000', priceValue: 44000, stock: 38, image: imgRumput },
  { id: 15, name: 'Emping Melinjo Balado (1000gr)', category: 'besar', priceLabel: 'Rp 74.000', priceValue: 74000, stock: 15, image: imgRumput },
]

// ensure numeric priceValue matches the human-friendly `priceLabel`
function parseRp(label) {
  try {
    // remove non-digits, e.g. 'Rp 20.000' -> '20000'
    const digits = String(label).replace(/[^0-9]/g, '')
    return Number(digits || 0)
  } catch (e) {
    return 0
  }
}

for (const p of PRODUCTS) {
  const parsed = parseRp(p.priceLabel)
  if (!p.priceValue || p.priceValue !== parsed) p.priceValue = parsed
}

export default function Marketplace() {
  const [category, setCategory] = useState('all')
  const navigate = useNavigate()

  const filtered = category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  function add(product) {
    const item = {
      id: product.id,
      name: product.name,
      priceValue: product.priceValue,
      priceLabel: product.priceLabel,
      quantity: 1,
      variant: 'Default',
    }
    addToCart(item)
    navigate('/cart')
  }

  return (
    <div className="marketplace">
      <div className="container">
        <h1>Emping Lokal Berkualitas, Dari Tangan UMKM</h1>
        <p className="subtitle">Memberdayakan UMKM, Menghadirkan Rasa</p>

        <div className="categories">
          <button className={`category-btn ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>Semua Produk</button>
          <button className={`category-btn ${category === 'kecil' ? 'active' : ''}`} onClick={() => setCategory('kecil')}>Ukuran Kecil</button>
          <button className={`category-btn ${category === 'sedang' ? 'active' : ''}`} onClick={() => setCategory('sedang')}>Ukuran Sedang</button>
          <button className={`category-btn ${category === 'besar' ? 'active' : ''}`} onClick={() => setCategory('besar')}>Ukuran Besar</button>
        </div>

        <div className="products-grid">
          {filtered.map((p) => (
            <div key={p.id} className="card product-card">
              <div className="product-image">
                <img className="product-thumb" src={p.image} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p className="price">{p.priceLabel}</p>
              <p className="stock">Stok: <strong>{p.stock}</strong></p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button className="add-button" onClick={() => add(p)}>Tambah ke Keranjang</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
