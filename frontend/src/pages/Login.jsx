import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/Button';
import InputField from '../components/InputField';

function Login() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    setMessage('');

    if (Object.keys(newErrors).length === 0) {
      setMessage(
        'Validation successful. Backend login is not connected yet.'
      );
    }
  }

  return (
    <div className="login-page">
      <h1>Welcome Back!</h1>
      <p>Login to your CropIntel account</p>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="Enter your 10-digit phone number"
          value={phone}
          required
          onChange={(e) => {
            setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10));
            setErrors(prev => ({ ...prev, phone: '' }));
            setMessage('');
          }}
        />

        {errors.phone && (
          <p style={{ color: 'red' }}>{errors.phone}</p>
        )}

        <div>
          <label>Password</label>

          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              required
              autoComplete="current-password"
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors(prev => ({ ...prev, password: '' }));
                setMessage('');
              }}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          {errors.password && (
            <p style={{ color: 'red' }}>{errors.password}</p>
          )}
        </div>

        <Button type="submit">Login</Button>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}

      <p>
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;