import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../components/formschema/api'

function Login() {
  const navigate = useNavigate()

  const [logindata, setLogindata] = useState({
    email: '',
    password: '',
  })

  async function handlesubmit(event) {
    event.preventDefault()

    try {
      const response = await API.post('/api/users/login', logindata)
      if (response.data.success) {
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
        }
        
        navigate('/dashboard', {
          state: response.data.user || response.data.data,
        })
      } else {
        alert(response.data.message || 'Login failed')
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed. Check your details.')
    }
  }

  function handlechange(event) {
    setLogindata({
      ...logindata,
      [event.target.name]: event.target.value,
    })
  }

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      background: 'linear-gradient(135deg, #f4d8ee, #d9b5e8)',
      fontFamily: 'Georgia, serif',
    },
    card: {
      width: '100%',
      maxWidth: '400px',
      padding: '42px 44px',
      borderRadius: '30px',
      background: 'rgba(255, 255, 255, 0.55)',
      boxShadow: '0 18px 45px rgba(120, 55, 150, 0.18)',
    },
    title: {
      margin: '0 0 28px',
      color: '#24172a',
      fontSize: '22px',
      fontWeight: 'normal',
    },
    input: {
      width: '100%',
      boxSizing: 'border-box',
      marginBottom: '22px',
      padding: '22px 24px',
      border: '2px solid #bd5bd0',
      borderRadius: '32px',
      outline: 'none',
      background: 'rgba(255, 255, 255, 0.35)',
      color: '#24172a',
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
    },
    button: {
      width: '100%',
      marginTop: '8px',
      padding: '20px',
      border: 'none',
      borderRadius: '32px',
      background: 'linear-gradient(100deg, #b85fc3, #8420a7)',
      color: 'white',
      fontFamily: 'Georgia, serif',
      fontSize: '22px',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
    footer: {
      margin: '28px 0 0',
      color: '#24172a',
      fontSize: '17px',
      textAlign: 'center',
    },
    link: {
      border: 'none',
      background: 'none',
      color: '#24172a',
      fontFamily: 'Georgia, serif',
      fontSize: '17px',
      textDecoration: 'underline',
      cursor: 'pointer',
    },
  }

  return (
    <main style={styles.page}>
      <form onSubmit={handlesubmit} style={styles.card}>
        <h1 style={styles.title}>Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={logindata.email}
          onChange={handlechange}
          required
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={logindata.password}
          onChange={handlechange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Submit
        </button>

        <p style={styles.footer}>
          Don’t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            style={styles.link}
          >
            Register
          </button>
        </p>
      </form>
    </main>
  )
}

export default Login