import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../utils/auth'
import './Register.css'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const res = registerUser(form)
    if (!res.success) return setError(res.message)
    // success
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card card">
          <h2>Daftar</h2>
          {error && <div className="error">{error}</div>}
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nama</label>
              <input id="name" name="name" type="text" value={form.name} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={form.password} onChange={onChange} required />
            </div>
            <button type="submit">Daftar</button>
          </form>

          <div className="auth-switch">
            <p>Sudah punya akun? <Link to="/login" className="link-button">Masuk</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
