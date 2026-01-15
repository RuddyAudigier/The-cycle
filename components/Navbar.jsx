import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link href="/" className="navbar-logo">
          <h1>THE CYCLE</h1>
        </Link>

        <div className="navbar-links">
          <Link href="/about" className={router.pathname === '/about' ? 'active' : ''}>
            Notre Mission
          </Link>
          <Link href="/composition" className={router.pathname === '/composition' ? 'active' : ''}>
            Composition
          </Link>
          <Link href="/contact" className={router.pathname === '/contact' ? 'active' : ''}>
            Contact
          </Link>
        </div>

        <div className="navbar-actions">
          <Link href="/order" className="nav-cta">
            Commander
          </Link>
        </div>
      </div>
    </nav>
  );
}
