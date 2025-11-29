import './About.css'

function About() {
  return (
    <div className="about">
      <div className="container">
        <section className="about-header">
          <h1>Tentang M-ping</h1>
          <p className="lead">
            platform penjualan emping berkualitas yang diolah dari bahan pilihan dan diproses secara higienis.
          </p>
        </section>

        <section className="mission">
          <h2>Misi Kami</h2>
          <div className="mission-grid">
            <div className="card mission-card">
              <h3>🎯 Visi</h3>
              <p>
                Menjadi platform emping lokal terbaik yang dikenal luas sebagai pilihan utama masyarakat Indonesia, dengan menghadirkan produk emping berkualitas tinggi yang diproduksi oleh UMKM lokal secara higienis, modern, dan berkelanjutan.
              </p>
            </div>
            <div className="card mission-card">
              <h3>💡 Misi</h3>
              <p>
                menyediakan emping berkualitas premium yang diproduksi secara higienis oleh UMKM lokal, sekaligus membantu memperluas pemasaran produk tradisional melalui platform digital yang modern dan mudah digunakan.
              </p>
            </div>
          </div>
        </section>

        <section className="values">
          <h2>Nilai-Nilai Kami</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>🌱 Keberlanjutan</h3>
              <p>Mendukung produksi emping yang ramah lingkungan dan menjaga kualitas bahan baku lokal.</p>
            </div>
            <div className="value-item">
              <h3>🤝 Kemitraan</h3>
              <p>Membangun hubungan jangka panjang dengan UMKM penghasil emping untuk berkembang bersama.</p>
            </div>
            <div className="value-item">
              <h3>💪 Pemberdayaan</h3>
              <p>Memberdayakan pelaku UMKM lokal melalui pemasaran digital yang modern dan mudah dijangkau.</p>
            </div>
            <div className="value-item">
              <h3>✨ Kualitas</h3>
              <p>Menjamin emping yang gurih, renyah, higienis, dan dikemas dengan standar terbaik.</p>
            </div>
          </div>
        </section>

        <section className="impact">
          <h2>Dampak Kami</h2>
          <p>
            m-ping telah membantu banyak UMKM lokal meningkatkan penjualan dan memperluas jangkauan pemasaran mereka secara online. Melalui platform yang modern dan efisien, m-ping berkontribusi dalam meningkatkan pendapatan pengrajin emping hingga puluhan persen serta membantu meminimalkan produk tidak terjual melalui sistem pemesanan dan distribusi yang lebih tepat sasaran. Kami berkomitmen terus menghadirkan dampak positif bagi UMKM agar produk lokal semakin kuat dan dikenal luas.
          </p>
        </section>
      </div>
    </div>
  )
}

export default About
