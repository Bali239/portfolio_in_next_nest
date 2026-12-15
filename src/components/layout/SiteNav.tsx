import Link from 'next/link';

export function SiteNav() {
  return (
    <header className="site-header" data-motion="nav">
      <nav className="nav" aria-label="Primary navigation">
        <Link className="wordmark" href="/" aria-label="Bilal, home">
          B<span>.</span>
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/projects">Work</Link>
          <Link href="/about">About</Link>
          
        </div>
        <Link className="nav-availability" href="/#contact">
          <span className="availability-dot" aria-hidden="true" />
          <span>Available for opportunities</span>
          <span className="nav-arrow" aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
