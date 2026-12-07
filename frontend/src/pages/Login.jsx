
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import API from '../components/formschema/api';

function Login() {

  const [logindata, setLogindata] = useState({
    username: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handlechange(event) {
    setLogindata({
      ...logindata,
      [event.target.name]: event.target.value
    });
  }

  async function formsubmit(event) {
    event.preventDefault();

    if (!logindata.username.trim() || !logindata.password) {
      alert('Please enter your username and password');
      return;
    }

    try {
      setLoading(true);

      const response = await API.post('/api/auth/login', {
        email: logindata.username.trim(),
        password: logindata.password
      });

      console.log('Login Response:', response.data);

      if (response.data.success === true) {

        // Store JWT token
        localStorage.setItem('token', response.data.token);

        // Decode JWT token
        const decoded = jwtDecode(response.data.token);

        console.log(decoded);

        alert('Login successful!');

        // Check user role
        if (decoded.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/dashboard', {
            state: response.data.user
          });
        }

      } else {
        alert(response.data.message || 'Login failed');
      }

    } catch (error) {

      console.log('Login Error:', error);
      console.log('Server Response:', error.response?.data);

      alert(
        error.response?.data?.message ||
        error.message ||
        'Login failed. Please check your details and try again.'
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>

      <form onSubmit={formsubmit} style={styles.form}>

        <h1 style={styles.heading}>
          Welcome Back
        </h1>

        <p style={styles.subtitle}>
          Login to your account
        </p>

        {/* Email */}
        <label htmlFor="username" style={styles.label}>
          Email / Username
        </label>

        <input
          id="username"
          type="text"
          name="username"
          placeholder="Enter your email or username"
          value={logindata.username}
          onChange={handlechange}
          required
          style={styles.input}
        />

        {/* Password */}
        <label htmlFor="password" style={styles.label}>
          Password
        </label>

        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={logindata.password}
          onChange={handlechange}
          required
          style={styles.input}
        />

        {/* Submit Button */}
        <button
          type="submit"
          style={styles.button}
          disabled={loading}
        >
          {loading ? 'Checking...' : 'Sign In'}
        </button>

        <p style={styles.registerText}>
          Don’t have an account?
        </p>

        {/* Register Button */}
        <button
          type="button"
          onClick={() => navigate('/register')}
          style={styles.registerButton}
        >
          Create Account
        </button>

      </form>
    </div>
  );
}

const styles = {

  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #fce4ec, #e1bee7, #d1c4e9)',
    fontFamily: 'Georgia, serif',
    padding: '20px'
  },

  form: {
    width: '350px',
    maxWidth: '100%',
    padding: '40px',
    borderRadius: '30px',
    background: 'rgba(255, 255, 255, 0.65)',
    boxShadow: '0 10px 30px rgba(142, 68, 173, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    backdropFilter: 'blur(10px)'
  },

  heading: {
    textAlign: 'center',
    fontSize: '32px',
    color: '#7b1fa2',
    margin: '0'
  },

  subtitle: {
    textAlign: 'center',
    color: '#c2185b'
  },

  label: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#6a1b9a'
  },

  input: {
    padding: '15px',
    borderRadius: '15px',
    border: '2px solid #ce93d8',
    background: '#fdf4ff',
    outline: 'none',
    fontSize: '16px',
    width: '100%',
    boxSizing: 'border-box'
  },

  button: {
    padding: '15px',
    borderRadius: '18px',
    border: 'none',
    background: 'linear-gradient(135deg, #ec4899, #a855f7)',
    color: 'white',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  registerText: {
    textAlign: 'center',
    color: '#6a1b9a',
    marginBottom: '0'
  },

  registerButton: {
    padding: '12px',
    borderRadius: '18px',
    border: '2px solid #a855f7',
    background: 'transparent',
    color: '#7b1fa2',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  }

};

export default Login;
