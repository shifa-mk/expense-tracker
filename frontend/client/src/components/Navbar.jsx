import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.js'
import api from '../api/api.js'

function Navbar() {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogout = async () => {
    setError('')
    setLoading(true)
    try {
      await api.get('/user/logout')
      setUser(null)
      navigate('/login', { replace: true })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to log out. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <nav className="app-navbar" aria-label="Main navigation">
        <div className="app-navbar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/expenses">Expenses</Link>
        </div>
        <button type="button" onClick={handleLogout} disabled={loading}>
          {loading ? 'Logging out…' : 'Log out'}
        </button>
      </nav>
      {error && <p className="auth-error navbar-error" role="alert">{error}</p>}
    </>
  )
}

export default Navbar
