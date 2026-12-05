import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <p className="eyebrow">404</p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            margin: '0 0 1rem',
          }}
        >
          Page not found
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Button to="/" variant="primary">
          Return home
        </Button>
      </div>
    </section>
  );
}
