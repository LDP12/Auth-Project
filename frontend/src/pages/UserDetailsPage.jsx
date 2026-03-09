import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function UserDetailsPage() {
    const { user, loadUser, loading } = useAuth();
    const [error, setError] = useState('');

    useEffect(() => {
        loadUser().catch((err) => setError(err.message));
    }, []);

    const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : '?';

    return (
        <div className="fade-in-up" style={{
            maxWidth: 560, margin: '3rem auto',
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.6)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
            overflow: 'hidden',
        }}>
            <div style={{
                height: 100,
                background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
            }} />

            <div style={{ padding: '0 2.25rem 2.25rem', marginTop: -44 }}>
                <div style={{
                    width: 88, height: 88, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                    border: '4px solid #fff',
                    display: 'grid', placeItems: 'center',
                    color: '#fff', fontSize: '1.5rem', fontWeight: 700,
                    boxShadow: '0 8px 24px rgba(99,102,241,0.25)',
                }}>
                    {initials}
                </div>

                <h1 style={{
                    marginTop: '1rem', marginBottom: '0.25rem',
                    fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#0f172a',
                }}>
                    User Details
                </h1>
                <p style={{ marginTop: 0, color: '#64748b', fontSize: '0.9rem' }}>
                    This page is protected and only visible to authenticated users.
                </p>

                {loading && (
                    <div style={{
                        marginTop: '1.5rem', padding: '1.25rem', textAlign: 'center',
                        borderRadius: 16, background: '#f1f5f9', color: '#64748b',
                    }}>
                        Loading user details…
                    </div>
                )}

                {error && (
                    <div style={{
                        marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.75rem 1rem', borderRadius: 12,
                        background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.9rem',
                    }}>
                        <span>⚠</span> {error}
                    </div>
                )}

                {user && (
                    <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.5rem' }}>
                        <DetailRow emoji="👤" label="First name" value={user.firstName} />
                        <DetailRow emoji="👤" label="Last name" value={user.lastName} />
                        <DetailRow emoji="✉️" label="Email" value={user.email} />
                    </div>
                )}
            </div>
        </div>
    );
}

function DetailRow({ emoji, label, value }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            padding: '1rem 1.15rem',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 14,
            transition: 'background 0.2s, border-color 0.2s',
        }}
             onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
             onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
        >
            <span style={{ fontSize: '1.25rem', width: 28, textAlign: 'center' }}>{emoji}</span>
            <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {label}
                </div>
                <div style={{ fontWeight: 500, color: '#1e293b', marginTop: 2 }}>{value}</div>
            </div>
        </div>
    );
}