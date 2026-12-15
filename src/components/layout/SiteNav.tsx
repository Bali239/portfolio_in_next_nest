import Link from 'next/link';

export function SiteNav() {
  return (
    <nav className="nav" aria-label="Primary navigation">
      <Link className="wordmark" href="/" aria-label="Portfolio home">
        B<span>.</span>
      </Link>
      <div className="nav-links">
        <Link href="/projects">Projects</Link>
        <Link href="/#about">About</Link>
      </div>
    </nav>
  );
}
