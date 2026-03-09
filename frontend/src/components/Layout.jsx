import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
    const { isAuthenticated, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navLinkStyle = (path) => ({
        padding: '0.4rem 0.85rem',
        borderRadius: 8,
        fontSize: '0.9rem',
        fontWeight: 500,
        color: isActive(path) ? '#fff' : 'rgba(255,255,255,0.7)',
        background: isActive(path) ? 'rgba(99,102,241,0.5)' : 'transparent',
        transition: 'all 0.2s',
    });

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f0f4ff 0%, #e8ecf8 40%, #faf5ff 100%)',
        }}>
            <div style={{
                position: 'fixed', top: -120, right: -120, width: 400, height: 400,
                borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.08), transparent 70%)',
                pointerEvents: 'none', zIndex: 0,
            }} />
            <div style={{
                position: 'fixed', bottom: -100, left: -100, width: 350, height: 350,
                borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.07), transparent 70%)',
                pointerEvents: 'none', zIndex: 0,
            }} />

            <header style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                padding: '0.75rem 2rem',
            }}>
                <div style={{
                    maxWidth: 1100, margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: 32, height: 32, borderRadius: 10,
                            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                            display: 'grid', placeItems: 'center',
                            color: '#fff', fontWeight: 700, fontSize: '0.85rem',
                        }}>A</div>
                        <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em' }}>
              Auth
            </span>
                    </Link>

                    <nav style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                        <Link to="/register" style={navLinkStyle('/register')}>Register</Link>
                        <Link to="/login" style={navLinkStyle('/login')}>Login</Link>
                        {isAuthenticated && (
                            <Link to="/me" style={navLinkStyle('/me')}>My Details</Link>
                        )}
                        {isAuthenticated && (
                            <button
                                onClick={logout}
                                style={{
                                    marginLeft: '0.5rem',
                                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                    color: '#fff', fontSize: '0.85rem', padding: '0.4rem 1rem',
                                    borderRadius: 8,
                                    boxShadow: '0 2px 8px rgba(239,68,68,0.3)',
                                }}
                            >
                                Logout
                            </button>
                        )}
                    </nav>
                </div>
            </header>

            <main style={{
                position: 'relative', zIndex: 1,
                maxWidth: 1100, margin: '0 auto', padding: '2.5rem 2rem',
            }}>
                {children}
            </main>
        </div>
    );
}