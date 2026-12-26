import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import { ApiError } from '../api/client';
import { CadenceMark } from '../components/Icons';
import AuthShowcase from '../components/AuthShowcase';

function validate({ name, email, password, confirm }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email';
  if (password.length < 8) errors.password = 'Password must be at least 8 characters';
  else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password))
    errors.password = 'Password must contain a letter and a number';
  if (confirm !== password) errors.confirm = 'Passwords do not match';
  return errors;
}

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      return;
    }
    setSubmitting(true);
    try {
      const { confirm: _confirm, ...data } = values;
      await register(data);
      navigate('/', { replace: true });
    } catch (err) {
      if (err instanceof ApiError) setErrors(err.fieldErrors);
      setFormError(err.message);
      setSubmitting(false);
    }
  };

  const field = (name) => ({ name, value: values[name], onChange: handleChange, error: errors[name] });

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
              <h1>Create your account</h1>
              <p>Start organizing your applications in seconds.</p>
            </div>
          </div>

          <Alert>{formError}</Alert>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField label="Full name" {...field('name')} placeholder="Alex Rivera" autoComplete="name" autoFocus />
            <FormField label="Email" type="email" {...field('email')} placeholder="you@example.com" autoComplete="email" />
            <FormField label="Password" type="password" {...field('password')} placeholder="8+ chars, letter & number" autoComplete="new-password" />
            <FormField label="Confirm password" type="password" {...field('confirm')} placeholder="Repeat password" autoComplete="new-password" />
            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
