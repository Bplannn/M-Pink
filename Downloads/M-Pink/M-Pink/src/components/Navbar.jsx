import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'
import { useEffect, useState } from 'react'
import { getCurrentUser, logoutUser } from '../utils/auth'
import { getCart } from '../utils/cart'

function Navbar() {
  const [user, setUser] = useState(getCurrentUser())
  const [cartCount, setCartCount] = useState(() => getCart().reduce((s, i) => s + (i.quantity || 0), 0))
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onAuth = () => setUser(getCurrentUser())
    window.addEventListener('authChanged', onAuth)
    const onCart = () => setCartCount(getCart().reduce((s, i) => s + (i.quantity || 0), 0))
    window.addEventListener('cartChanged', onCart)
    // storage event for cross-tab updates
    const onStorage = (e) => { if (e.key === undefined || e.key === 'm-ping-cart') onCart() }
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('authChanged', onAuth)
      window.removeEventListener('cartChanged', onCart)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // Hide nav buttons (links and auth buttons) on auth pages
  const hideNav = ['/login', '/register'].some((p) => location.pathname.startsWith(p))

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            <h1>M-ping</h1>
            <span className="tagline">Emping Melinjo</span>
          </Link>
          
          {!hideNav && (
            <ul className="nav-links">
              <li><Link to="/">Beranda</Link></li>
              <li><Link to="/marketplace">Marketplace</Link></li>
              <li><Link to="/cart" className="cart-link">Keranjang <span className="cart-badge">{cartCount}</span></Link></li>
              <li><Link to="/about">Tentang</Link></li>
              <li><Link to="/contact">Kontak</Link></li>
              {user ? (
                <>
                  <li className="nav-user">Welcome, <strong>{user.name}</strong></li>
                    <li>
                      <Link to="/logout">Keluar</Link>
                    </li>
                </>
              ) : (
                <>
                  <li><Link to="/login">Masuk</Link></li>
                  <li><Link to="/register">Daftar</Link></li>
                </>
              )}
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
