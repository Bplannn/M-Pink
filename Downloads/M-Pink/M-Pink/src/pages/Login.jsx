import { useState, useEffect } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { loginUser } from '../utils/auth'
import './Login.css'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (location && location.state && location.state.message) {
      setNotice(location.state.message)
      const t = setTimeout(() => setNotice(''), 3500)
      return () => clearTimeout(t)
    }
  }, [location])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const res = loginUser(form)
    if (!res.success) return setError(res.message)
    // success
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card card">
          <h2>Masuk</h2>
          {error && <div className="error">{error}</div>}
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={form.password} onChange={onChange} required />
            </div>
            <button type="submit">Masuk</button>
          </form>

          <div className="auth-switch">
            <p>Belum punya akun? <Link to="/register" className="link-button">Daftar</Link></p>
          </div>
        </div>
        {notice && <div className="notice auth-notice">{notice}</div>}
      </div>
    </div>
  )
}

export default Login
