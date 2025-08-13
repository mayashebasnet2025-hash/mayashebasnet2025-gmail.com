import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useFirst } from '../components/context/FirstContext'
// Import your image
import ShopImage from '../assets/icons/login.svg' // update path if needed

const Login = () => {
  const { login } = useFirst()
  const navigate = useNavigate()



  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#fff',
      padding: '40px 0'
    }}>
      {/* Left image section */}
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '500px',
        maxWidth: '600px'
      }}>
        <img src={ShopImage} alt="Shop" style={{ maxWidth: '90%', maxHeight: '90%' }} />
      </div>
      {/* Right login form section */}
      <div style={{
        flex: 1,
        maxWidth: '400px',
        padding: '48px 32px',
        background: '#fff',
        borderRadius: '16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'stretch'
      }}>
        <h2 style={{ fontWeight: 'bold', marginBottom: '12px', fontSize: '2rem', textAlign: 'left' }}>Create an account</h2>
        <p style={{ marginBottom: '32px', color: '#555', fontSize: '1rem', textAlign: 'left' }}>Enter your details below</p>
        <input type="text" placeholder="Name" style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '1rem'
        }} />
        <input type="text" placeholder="Email or Phone Number" style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '1rem'
        }} />
        <input type="password" placeholder="Password" style={{
          width: '100%',
          padding: '12px',
          marginBottom: '32px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '1rem'
        }} />
        <button
          style={{
            width: '100%',
            padding: '12px',
            background: '#db4444',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginBottom: '20px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
          onClick={login}
        >
          Create Account
        </button>
        <button
          style={{
            width: '100%',
            padding: '12px',
            background: '#fff',
            color: '#222',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" style={{ width: 40, height: 40 }} />
          Sign up with Google
        </button>
        <div style={{ textAlign: 'center', marginTop: '8px', color: '#555', fontSize: '1rem' }}>
          Already have account?{' '}
          <span
            style={{ color: '#db4444', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}
            onClick={() => navigate('/login')}
          >
            Log in
          </span>
        </div>
      </div>
    </div>
  )
}

export default Login
