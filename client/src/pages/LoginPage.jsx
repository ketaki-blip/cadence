import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import { CadenceMark, EyeIcon, EyeOffIcon } from '../components/Icons';
import AuthShowcase from '../components/AuthShowcase';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!values.email || !values.password) {
      setError('Enter your email and password');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await login(values);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <AuthShowcase />

      <div className="auth-pane">
        <div className="auth-card">
          <div>
            <div className="auth-mobile-brand">
              <CadenceMark size={24} />
              <span>Cadence</span>
            </div>
            <div className="auth-card-head">
              <h1>Welcome back</h1>
              <p>Sign in to pick up where you left off.</p>
            </div>
          </div>

          <Alert>{error}</Alert>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField
              label="Email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus
            />

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="input-with-action"
                />
                <button
                  type="button"
                  className="input-action-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="auth-switch">
            New to Cadence? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
