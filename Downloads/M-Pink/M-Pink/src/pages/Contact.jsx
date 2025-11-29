import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Terima kasih! Pesan Anda telah dikirim.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="contact">
      <div className="container">
        <h1>Hubungi Kami</h1>
        <p className="subtitle">Kami siap membantu Anda. Jangan ragu untuk menghubungi kami!</p>

        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-card card">
              <h3>📧 Email</h3>
              <p>info@m-ping.com</p>
              <p>support@m-ping.com</p>
            </div>
            
            <div className="info-card card">
              <h3>📞 Telepon</h3>
              <p>+62 123 4567 890</p>
              <p>+62 987 6543 210</p>
            </div>
            
            <div className="info-card card">
              <h3>📍 Alamat</h3>
              <p>Jl. Menuju kesuksesan. 123</p>
              <p>Jakarta, Indonesia 12345</p>
            </div>
            
            <div className="info-card card">
              <h3>🕒 Jam Operasional</h3>
              <p>Senin - Jumat: 08:00 - 17:00</p>
              <p>Sabtu: 08:00 - 14:00</p>
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit}>
            <h2>Kirim Pesan</h2>
            
            <div className="form-group">
              <label htmlFor="name">Nama</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subjek</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-button">Kirim Pesan</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
