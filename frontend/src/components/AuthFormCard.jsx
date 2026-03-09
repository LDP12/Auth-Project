export default function AuthFormCard({ title, subtitle, children }) {
    return (
        <div className="fade-in-up" style={{
            maxWidth: 460,
            margin: '3rem auto',
            background: 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.6)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04)',
            padding: '2.5rem 2.25rem 2rem',
            position: 'relative',
            overflow: 'hidden',
        }}>
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)',
                borderRadius: '24px 24px 0 0',
            }} />

            <h1 style={{
                marginTop: '0.5rem', marginBottom: '0.35rem',
                fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em',
                color: '#0f172a',
            }}>{title}</h1>

            <p style={{
                marginTop: 0, marginBottom: '1.75rem',
                color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5,
            }}>{subtitle}</p>

            {children}
        </div>
    );
}