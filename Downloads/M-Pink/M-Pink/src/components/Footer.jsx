import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>M-ping</h3>
            <p>Memberdayakan UMKM, Menghadirkan Rasa.</p>
          </div>
          
          <div className="footer-section">
            <h4>Link Cepat</h4>
            <ul>
              <li><a href="/">Beranda</a></li>
              <li><a href="/marketplace">Marketplace</a></li>
              <li><a href="/about">Tentang</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Kontak</h4>
            <p>Email: info@m-ping.com</p>
            <p>Telepon: +62 123 4567 890</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 M-ping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
