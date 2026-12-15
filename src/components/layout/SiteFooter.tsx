import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer shell" id="contact">
      <p className="eyebrow" data-reveal>Available for the next good thing</p>
      <div className="footer-main">
        <p data-reveal>
          Let&apos;s make
          <br />
          something matter<span className="accent">.</span>
        </p>
        <Link className="button button-outline" href="/about">
          A little more about me <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark footer-wordmark" href="/" aria-label="Back to home">
          B<span>.</span>
        </Link>
        <span>© {new Date().getFullYear()} Bilal</span>
        <Link href="/projects">Back to work ↑</Link>
      </div>
    </footer>
  );
}
