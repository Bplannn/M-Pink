import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Selamat Datang di M-ping</h1>
          <p className="hero-subtitle">
            platform penjualan emping berkualitas yang diolah dari bahan pilihan dan diproses secara higienis. Kami menghadirkan emping dengan cita rasa gurih, renyah, dan autentik—cocok untuk camilan harian, pendamping makanan, maupun oleh-oleh khas yang praktis.          </p>
          <button className="cta-button">Jelajahi Marketplace</button>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Mengapa Memilih M-ping?</h2>
          <div className="features-grid">
            <div className="card feature-card">
              <h3>🌾 Produk Lokal</h3>
              <p>Akses langsung ke produk pertanian lokal berkualitas tinggi</p>
            </div>
            <div className="card feature-card">
              <h3>💰 Harga Terjangkau</h3>
              <p>Harga bersaing tanpa perantara yang memberatkan</p>
            </div>
            <div className="card feature-card">
              <h3>🚚 Pengiriman Cepat</h3>
              <p>Sistem logistik yang efisien untuk kesegaran produk</p>
            </div>
            <div className="card feature-card">
              <h3>🤝 Mendukung UMKM</h3>
              <p>Membantu UMKM lokal meningkatkan kesejahteraan</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>100+</h3>
              <p>UMKM Bergabung</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Produk Tersedia</p>
            </div>
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Pelanggan Puas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
