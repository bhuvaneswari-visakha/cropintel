
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const questions = [
    'What is your favourite colour?',
    'What was your first school?',
    'What is your favourite subject?',
    'What is your favourite sport?',
    'What is your favourite food?',
    'What is your favourite book?',
    'What is your favourite animal?',
    'What is your favourite movie?',
    'What is your favourite hobby?'
  ];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: '',
    language: 'English',
    location: false,
    soilCard: false,
    voice: false,
    question1: '',
    answer1: '',
    question2: '',
    answer2: '',
    question3: '',
    answer3: ''
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: '',
      questions: ''
    }));

    setMessage('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    if (!form.password.trim()) {
      newErrors.password = 'Password is required.';
    } else if (form.password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters.';
    }

    if (!form.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!form.role) {
      newErrors.role = 'Please select your role.';
    }

    if (!form.location) {
      newErrors.location = 'Location access consent is required.';
    }

    if (!form.soilCard) {
      newErrors.soilCard = 'Soil health card consent is required.';
    }

    if (!form.voice) {
      newErrors.voice = 'Voice features consent is required.';
    }

    if (!form.question1 || !form.answer1.trim()) {
      newErrors.question1 = 'Select a question and enter your answer.';
    }

    if (!form.question2 || !form.answer2.trim()) {
      newErrors.question2 = 'Select a question and enter your answer.';
    }

    if (!form.question3 || !form.answer3.trim()) {
      newErrors.question3 = 'Select a question and enter your answer.';
    }

    const selectedQuestions = [
      form.question1,
      form.question2,
      form.question3
    ];

    const chosen = selectedQuestions.filter(Boolean);

    if (new Set(chosen).size !== chosen.length) {
      newErrors.questions =
        'Please select three different recovery questions.';
    }

    setErrors(newErrors);
    setMessage('');

    if (Object.keys(newErrors).length === 0) {
      setMessage(
        'Registration form validation successful. Backend registration is not connected yet.'
      );
    }
  }

  return (
    <div className="register-page">
      <PageHeader
        title="Create Your Account"
        description="Join CropIntel today"
      />

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={form.name}
          maxLength={50}
          onChange={e => {
            setForm(prev => ({
              ...prev,
              name: e.target.value.replace(/[0-9]/g, '')
            }));
            setErrors(prev => ({ ...prev, name: '' }));
            setMessage('');
          }}
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

        <label>Phone Number</label>
        <input
          name="phone"
          type="tel"
          placeholder="Enter your 10-digit phone number"
          value={form.phone}
          maxLength={10}
          onChange={e => {
            setForm(prev => ({
              ...prev,
              phone: e.target.value.replace(/[^0-9]/g, '').slice(0, 10)
            }));
            setErrors(prev => ({ ...prev, phone: '' }));
            setMessage('');
          }}
        />
        {errors.phone && <p style={{ color: 'red' }}>{errors.phone}</p>}

        <label>Password</label>
        <div className="password-wrapper">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            value={form.password}
            minLength={8}
            onChange={handleChange}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(prev => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}

        <label>Confirm Password</label>
        <div className="password-wrapper">
          <input
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={form.confirmPassword}
            minLength={8}
            onChange={handleChange}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(prev => !prev)}
            aria-label={
              showConfirmPassword ? 'Hide password' : 'Show password'
            }
            title={
              showConfirmPassword ? 'Hide password' : 'Show password'
            }
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p style={{ color: 'red' }}>{errors.confirmPassword}</p>
        )}

        <label>Select Role</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="">Choose your role</option>
          <option value="farmer">Farmer</option>
          <option value="officer">Agriculture Officer</option>
        </select>
        {errors.role && <p style={{ color: 'red' }}>{errors.role}</p>}

        <label>Preferred Language</label>
        <select name="language" value={form.language} onChange={handleChange}>
          <option value="English">English</option>
          <option value="Telugu">Telugu</option>
        </select>

        <h2>Permissions and Consents</h2>

        <label>
          <input
            name="location"
            type="checkbox"
            checked={form.location}
            onChange={handleChange}
          />
          Allow location access
        </label>
        {errors.location && <p style={{ color: 'red' }}>{errors.location}</p>}

        <label>
          <input
            name="soilCard"
            type="checkbox"
            checked={form.soilCard}
            onChange={handleChange}
          />
          Allow soil health card access
        </label>
        {errors.soilCard && <p style={{ color: 'red' }}>{errors.soilCard}</p>}

        <label>
          <input
            name="voice"
            type="checkbox"
            checked={form.voice}
            onChange={handleChange}
          />
          Enable voice features
        </label>
        {errors.voice && <p style={{ color: 'red' }}>{errors.voice}</p>}

        <h2>Account Recovery Questions</h2>

        {[1, 2, 3].map(number => (
          <div key={number}>
            <label>Recovery Question {number}</label>

            <select
              name={`question${number}`}
              value={form[`question${number}`]}
              onChange={handleChange}
            >
              <option value="">Select a question</option>
              {questions.map(q => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>

            <input
              name={`answer${number}`}
              type="text"
              placeholder="Enter your answer"
              value={form[`answer${number}`]}
              onChange={handleChange}
            />

            {errors[`question${number}`] && (
              <p style={{ color: 'red' }}>{errors[`question${number}`]}</p>
            )}
          </div>
        ))}

        {errors.questions && <p style={{ color: 'red' }}>{errors.questions}</p>}

        <h2>Recovery Code</h2>
        <p>Your recovery code will be generated during registration.</p>

        <div>
          <button type="button">Generate Recovery Code</button>
          <button type="button">Copy Code</button>
          <button type="button">Download Code</button>
        </div>

        <Button type="submit">Create Account</Button>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
