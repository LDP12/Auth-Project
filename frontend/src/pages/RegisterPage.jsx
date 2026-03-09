import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthFormCard from '../components/AuthFormCard';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/me');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
      <AuthFormCard title="Create account ✨" subtitle="Register to access the protected details page.">
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
            <div>
              <label style={labelStyle}>First name</label>
              <input name="firstName" placeholder="Jane" value={form.firstName} onChange={onChange} required />
            </div>
            <div>
              <label style={labelStyle}>Last name</label>
              <input name="lastName" placeholder="Doe" value={form.lastName} onChange={onChange} required />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Email</label>
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={onChange} required />
          </div>
          <div>
            <label style={labelStyle}>Password</label>
            <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={onChange} required />
          </div>

          {error && (
              <div style={errorStyle}>
                <span style={{ fontSize: '1rem' }}>⚠</span> {error}
              </div>
          )}

          <button type="submit" disabled={loading} style={primaryBtnStyle}>
            {loading ? 'Creating account…' : 'Register'}
          </button>
        </form>

        <p style={{ marginTop: '1.25rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: '#6366f1', fontWeight: 600 }}>Login here</Link>
        </p>
      </AuthFormCard>
  );
}

const labelStyle = {
  display: 'block', marginBottom: '0.35rem',
  fontSize: '0.85rem', fontWeight: 600, color: '#334155',
};

const primaryBtnStyle = {
  marginTop: '0.25rem',
  background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
  color: '#fff',
  padding: '0.85rem',
  fontSize: '0.95rem',
  borderRadius: 12,
  boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
};

const errorStyle = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '0.75rem 1rem', borderRadius: 12,
  background: '#fef2f2', border: '1px solid #fecaca',
  color: '#dc2626', fontSize: '0.9rem',
};