export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: 'var(--background)',
      color: 'var(--foreground)',
      padding: '4rem 2rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ marginBottom: '4rem' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: 700, 
            marginBottom: '0.5rem',
            color: 'var(--foreground)'
          }}>
            Portfolio
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--muted)'
          }}>
            Welcome to my portfolio
          </p>
        </header>
      </div>
    </div>
  );
}
