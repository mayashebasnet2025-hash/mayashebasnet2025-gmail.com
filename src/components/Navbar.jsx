import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFirst } from '../components/context/FirstContext'

// Import your icons
import SearchIcon from '../assets/icons/searchh.svg'
import HeartIcon from '../assets/icons/heart.svg'
import CartIcon from '../assets/icons/side.svg'

const Navbar = () => {
  const { login, logout, isAuthenticated } = useFirst()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (isAuthenticated == true) {
      navigate("/")
    } else {
      navigate("/login")
    }
  }, [])

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 200px 17px 0px', 
      borderBottom: '1px solid #eee',
      fontFamily: 'sans-serif'
    }}>
      {/* Left: Logo & Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '35px', flex: 1 }}>
        <span style={{ fontWeight: 'bold', fontSize: '2rem', marginLeft: '400px' }}>Exclusive</span>
        <div style={{ display: 'flex', gap: '35px', fontSize: '1rem', marginLeft: '150px' }}>
          <a href="/" style={{ textDecoration: 'none', color: '#222' }}>Home</a>
          <a href="/contact" style={{ textDecoration: 'none', color: '#222' }}>Contact</a>
          <a href="/about" style={{ textDecoration: 'none', color: '#222' }}>About</a>
          <span
            style={{ textDecoration: 'none', color: '#222', cursor: 'pointer' }}
            onClick={() => navigate('/login')}
          >
            Sign Up
          </span>
        </div>
      </div>

      {/* Right: Search & Icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '30px', flex: 1, justifyContent: 'flex-end' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '4px 8px',
          background: '#fff',
          minWidth: '260px',
          marginRight: '24px'
        }}>
          <input
            type="text"
            placeholder="What are you looking for?"
            style={{
              border: 'none',
              outline: 'none',
              fontSize: '0.9rem',
              width: '180px',
              background: 'transparent'
            }}
          />
          <img src={SearchIcon} alt="Search" style={{ width: 18, height: 18, cursor: 'pointer' }} />
        </div>
        <img src={HeartIcon} alt="Wishlist" style={{ width: 28, height: 28, cursor: 'pointer' }} />
        <img src={CartIcon} alt="Cart" style={{ width: 28, height: 28, cursor: 'pointer' }} />
      </div>
    </nav>
  )
}

export default Navbar