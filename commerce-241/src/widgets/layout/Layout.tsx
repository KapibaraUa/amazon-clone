import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';

export default function Layout() {
  return <>
    <header>
      <div className="logo">
        Commerce-241
      </div>
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <nav>
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/contact">Contact</Link>
      </nav>
    </header>

    <main>
      <Outlet />
    </main>

    <footer>
      <div className="footer-bottom">
        <div className="footer-links">
          <Link to="/contact">Customer Service</Link>
          <Link to="/about">About Commerce-241</Link>
          <Link to="/">Conditions of Use</Link>
          <Link to="/">Privacy Notice</Link>
          <Link to="/">Consumer Health Data Privacy Disclosure</Link>
          <Link to="/" className="privacy-choice">
            Your Ads Privacy Choices

          </Link>
        </div>

        <div className="footer-copy">
          Розробка комерційних додатків, &copy; ITSTEP, KN-P-241, 2026
        </div>
      </div>
    </footer>
  </>;
}