
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';

function ForgotPassword() {
  const [method, setMethod] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [answers, setAnswers] = useState(['', '', '']);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showNewPassword, setShowNewPassword] = useState(false);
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

  const [selectedQuestions, setSelectedQuestions] = useState([
    '', '', ''
  ]);

  function selectMethod(value) {
    setMethod(value);
    setVerified(false);
    setErrors({});
    setMessage('');
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  }

  function verifyRecovery() {
    const newErrors = {};

    if (method === 'code' && !recoveryCode.trim()) {
      newErrors.code = 'Please enter your recovery code.';
    }

    if (method === 'questions') {
      selectedQuestions.forEach((question, index) => {
        if (!question) {
          newErrors[`question${index}`] =
            'Please select a recovery question.';
        }
      });

      answers.forEach((answer, index) => {
        if (!answer.trim()) {
          newErrors[`answer${index}`] =
            'Please enter your answer.';
        }
      });

      const chosen = selectedQuestions.filter(Boolean);

      if (new Set(chosen).size !== chosen.length) {
        newErrors.duplicate =
          'Please select three different recovery questions.';
      }
    }

    if (method === 'passkey') {
      setMessage(
        'Passkey verification requires backend integration.'
      );
      return;
    }

    if (!method) {
      setErrors({ method: 'Please select a recovery method.' });
      return;
    }

    setErrors(newErrors);
    setMessage('');

    if (Object.keys(newErrors).length === 0) {
      setVerified(true);
      setMessage(
        'Demo verification successful. You can now test the password reset form. Actual account verification requires backend integration.'
      );
    }
  }

  function resetPassword() {
    const newErrors = {};

    if (!verified) {
      newErrors.verification =
        'Complete identity verification before resetting your password.';
    }

    if (!newPassword.trim()) {
      newErrors.newPassword = 'New password is required.';
    } else if (newPassword.length < 8) {
      newErrors.newPassword =
        'Password must contain at least 8 characters.';
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword =
        'Please confirm your new password.';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    setMessage('');

    if (Object.keys(newErrors).length === 0) {
      setMessage(
        'Password form validation successful. Backend password reset is not connected yet.'
      );
    }
  }

  return (
    <div className="forgot-password-page">
      <PageHeader
        title="Reset Your Password"
        description="Choose one method to recover your account."
      />

      <h2>Select Recovery Method</h2>

      <label>
        <input
          type="radio"
          name="method"
          value="passkey"
          checked={method === 'passkey'}
          onChange={() => selectMethod('passkey')}
        />
        Passkey (Fingerprint / Face Recognition / Phone PIN)
      </label>

      <label>
        <input
          type="radio"
          name="method"
          value="code"
          checked={method === 'code'}
          onChange={() => selectMethod('code')}
        />
        Recovery Code
      </label>

      <label>
        <input
          type="radio"
          name="method"
          value="questions"
          checked={method === 'questions'}
          onChange={() => selectMethod('questions')}
        />
        Recovery Questions
      </label>

      {errors.method && (
        <p style={{ color: 'red' }}>{errors.method}</p>
      )}

      {method === 'passkey' && (
        <section>
          <h2>Passkey Recovery</h2>
          <p>Use your device's supported passkey authentication.</p>
          <Button type="button" onClick={verifyRecovery}>
            Continue with Passkey
          </Button>
        </section>
      )}

      {method === 'code' && (
        <section>
          <h2>Recovery Code</h2>
          <input
            type="text"
            placeholder="Enter your recovery code"
            value={recoveryCode}
            onChange={e => {
              setRecoveryCode(e.target.value);
              setErrors({});
              setMessage('');
            }}
          />

          {errors.code && (
            <p style={{ color: 'red' }}>{errors.code}</p>
          )}

          <Button type="button" onClick={verifyRecovery}>
            Verify Recovery Code
          </Button>
        </section>
      )}

      {method === 'questions' && (
        <section>
          <h2>Recovery Questions</h2>
          <p>Answer all three questions correctly.</p>

          {[0, 1, 2].map(index => (
            <div key={index}>
              <label>Recovery Question {index + 1}</label>

              <select
                value={selectedQuestions[index]}
                onChange={e => {
                  const updated = [...selectedQuestions];
                  updated[index] = e.target.value;
                  setSelectedQuestions(updated);
                  setErrors({});
                  setMessage('');
                }}
              >
                <option value="">Select your question</option>

                {questions.map(question => (
                  <option key={question} value={question}>
                    {question}
                  </option>
                ))}
              </select>

              {errors[`question${index}`] && (
                <p style={{ color: 'red' }}>
                  {errors[`question${index}`]}
                </p>
              )}

              <input
                type="text"
                placeholder="Enter your answer"
                value={answers[index]}
                onChange={e => {
                  const updated = [...answers];
                  updated[index] = e.target.value;
                  setAnswers(updated);
                  setErrors({});
                  setMessage('');
                }}
              />

              {errors[`answer${index}`] && (
                <p style={{ color: 'red' }}>
                  {errors[`answer${index}`]}
                </p>
              )}
            </div>
          ))}

          {errors.duplicate && (
            <p style={{ color: 'red' }}>{errors.duplicate}</p>
          )}

          <Button type="button" onClick={verifyRecovery}>
            Verify Recovery Answers
          </Button>
        </section>
      )}

      {message && <p>{message}</p>}

      <h2>Create New Password</h2>

      <p>
        This section becomes available after demo verification.
        Actual identity verification requires backend integration.
      </p>

      <label>New Password</label>
      <div className="password-wrapper">
        <input
          type={showNewPassword ? 'text' : 'password'}
          placeholder="Enter new password"
          value={newPassword}
          disabled={!verified}
          onChange={e => {
            setNewPassword(e.target.value);
            setErrors(prev => ({ ...prev, newPassword: '' }));
            setMessage('');
          }}
        />

        <button
          type="button"
          className="password-toggle"
          disabled={!verified}
          onClick={() => setShowNewPassword(prev => !prev)}
          aria-label={showNewPassword ? 'Hide password' : 'Show password'}
        >
          {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {errors.newPassword && (
        <p style={{ color: 'red' }}>{errors.newPassword}</p>
      )}

      <label>Confirm New Password</label>
      <div className="password-wrapper">
        <input
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="Confirm new password"
          value={confirmPassword}
          disabled={!verified}
          onChange={e => {
            setConfirmPassword(e.target.value);
            setErrors(prev => ({ ...prev, confirmPassword: '' }));
            setMessage('');
          }}
        />

        <button
          type="button"
          className="password-toggle"
          disabled={!verified}
          onClick={() => setShowConfirmPassword(prev => !prev)}
          aria-label={
            showConfirmPassword ? 'Hide password' : 'Show password'
          }
        >
          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {errors.confirmPassword && (
        <p style={{ color: 'red' }}>{errors.confirmPassword}</p>
      )}

      {errors.verification && (
        <p style={{ color: 'red' }}>{errors.verification}</p>
      )}

      <Button
        type="button"
        disabled={!verified}
        onClick={resetPassword}
      >
        Reset Password
      </Button>

      <p><Link to="/login">Back to Login</Link></p>
    </div>
  );
}

export default ForgotPassword;
