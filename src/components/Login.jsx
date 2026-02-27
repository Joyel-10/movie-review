import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Typography, Alert, CircularProgress } from '@mui/material';
import { loginAPI } from '../services/allApi';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for a logged-in user on component load
    const user = localStorage.getItem('currentUser');
    if (user) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { email, password } = formData;
    if (!email || !password) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    try {
      const response = await loginAPI(email, password);
      if (response.status === 200 && response.data.length > 0) {
        const user = response.data[0];
        localStorage.setItem('currentUser', JSON.stringify(user));
        setIsLoggedIn(true);
        navigate('/');
      } else {
        setError('Invalid email or password.');
      }
    } catch (err) {
      setError('Login failed. Please check your network connection and server status.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0a1a2e] via-[#102d51] to-[#0c1f36] min-h-screen flex items-center justify-center font-sans">
      <div className="bg-gray-900/70 p-8 rounded-lg shadow-xl w-full max-w-md border border-cyan-700/40">
        {isLoggedIn ? (
          <div className="text-center">
            <Typography variant="h5" className="text-white font-bold mb-4">
              You are already logged in.
            </Typography>
            <Button
              variant="contained"
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 transition-all duration-300 py-3"
            >
              Logout
            </Button>
          </div>
        ) : (
          <>
            <Typography variant="h4" className="text-white font-bold text-center mb-6">
              Login
            </Typography>

            {error && <Alert severity="error" className="mb-4">{error}</Alert>}

            {/* --- Login Form --- */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  variant="outlined"
                  className="bg-gray-700 rounded-lg"
                  InputProps={{ style: { color: 'white' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                />
              </div>

              {/* Password Field */}
              <div>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  variant="outlined"
                  className="bg-gray-700 rounded-lg"
                  InputProps={{ style: { color: 'white' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                />
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 py-3"
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                </Button>
              </div>
            </form>


            <Typography variant="body2" className="text-center text-gray-400 mt-4">
              Don't have an account?{' '}
              <Link to="/register" className="text-cyan-400 hover:text-cyan-300">
                Register here
              </Link>
            </Typography>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
