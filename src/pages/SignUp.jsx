// src/pages/SignUp.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/SignUp.css';

const SignUp = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmFocused, setConfirmFocused] = useState(false);
  const [shake, setShake] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Check if already logged in
  useEffect(() => {
    if (user) {
      navigate('/home');
    }
  }, [user, navigate]);

  // Calculate password strength
  const calculatePasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 6) strength += 1;
    if (pass.length >= 10) strength += 1;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) strength += 1;
    if (/\d/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    return Math.min(strength, 4);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordStrength(calculatePasswordStrength(value));
    if (error && error.includes('password')) {
      setError('');
    }
  };

  const getStrengthColor = () => {
    const colors = ['#ef4444', '#f59e0b', '#f59e0b', '#10b981', '#10b981'];
    return colors[passwordStrength];
  };

  const getStrengthText = () => {
    const texts = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    return texts[passwordStrength];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (name.length < 2) {
      setError('Name must be at least 2 characters');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (!agreedToTerms) {
      setError('Please agree to the Terms & Conditions');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const userData = {
        id: Date.now(),
        name: name,
        email: email,
        avatar: name.charAt(0).toUpperCase(),
        joinDate: new Date().toISOString()
      };
      
      login(userData);
      navigate('/home');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="signup-page">
      {/* Animated Background */}
      <div className="signup-bg">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>
        <div className="bg-orb orb-4"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${Math.random() * 5}s`,
            '--size': `${Math.random() * 6 + 2}px`,
            '--left': `${Math.random() * 100}%`,
            '--duration': `${Math.random() * 10 + 10}s`
          }}></div>
        ))}
      </div>

      <div className="signup-container">
        <div className={`signup-card ${shake ? 'shake' : ''}`}>
          {/* Logo */}
          <div className="signup-logo">
            <div className="logo-icon">🚀</div>
            <span>IdeaVault</span>
            <span className="logo-badge">Beta</span>
          </div>

          <div className="signup-header">
            <h1>Create Account</h1>
            <p>Join the community of innovators</p>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="signup-form">
            <div className={`input-group ${nameFocused ? 'focused' : ''}`}>
              <label>Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setNameFocused(true)}
                  onBlur={() => setNameFocused(false)}
                  placeholder="Enter your full name"
                  required
                />
                {name && <span className="input-clear" onClick={() => setName('')}>✕</span>}
              </div>
              <div className="input-underline"></div>
            </div>

            <div className={`input-group ${emailFocused ? 'focused' : ''}`}>
              <label>Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  placeholder="Enter your email"
                  required
                />
                {email && <span className="input-clear" onClick={() => setEmail('')}>✕</span>}
              </div>
              <div className="input-underline"></div>
            </div>

            <div className={`input-group ${passwordFocused ? 'focused' : ''}`}>
              <label>Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={handlePasswordChange}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  placeholder="Create a password (min 6 chars)"
                  required
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <div className="input-underline"></div>
              
              {/* Password Strength Indicator */}
              {password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div 
                      className="strength-fill" 
                      style={{ 
                        width: `${(passwordStrength / 4) * 100}%`, 
                        background: getStrengthColor() 
                      }}
                    ></div>
                  </div>
                  <span className="strength-text" style={{ color: getStrengthColor() }}>
                    {getStrengthText()}
                  </span>
                </div>
              )}
            </div>

            <div className={`input-group ${confirmFocused ? 'focused' : ''}`}>
              <label>Confirm Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔐</span>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setConfirmFocused(true)}
                  onBlur={() => setConfirmFocused(false)}
                  placeholder="Confirm your password"
                  required
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <div className="input-underline"></div>
              {confirmPassword && password && (
                <div className="password-match">
                  {password === confirmPassword ? (
                    <span className="match-success">✅ Passwords match</span>
                  ) : (
                    <span className="match-error">❌ Passwords do not match</span>
                  )}
                </div>
              )}
            </div>

            <div className="form-options">
              <label className="terms-check">
                <input 
                  type="checkbox" 
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                />
                <span className="checkmark"></span>
                I agree to the <Link to="/terms" className="terms-link">Terms & Conditions</Link>
              </label>
            </div>

            <button type="submit" className="signup-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Creating Account...
                </>
              ) : (
                'Create Account →'
              )}
            </button>
          </form>

          <p className="signin-link">
            Already have an account? <Link to="/signin" className="signin-link-text">Sign In</Link>
          </p>

          <div className="signup-footer">
            <p>By creating an account, you agree to our Terms & Privacy Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;