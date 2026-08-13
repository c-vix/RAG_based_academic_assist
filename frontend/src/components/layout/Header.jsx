import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Sun, Moon, BookOpen } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './Header.css';

export default function Header() {
  const location = useLocation();
  const { theme, toggle } = useTheme();
  const isLanding = location.pathname === '/';

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-brand">
          <div className="header-logo">
            <GraduationCap size={20} />
          </div>
          <span className="header-title">Academa</span>
        </Link>

        <nav className="header-nav">
          <Link
            to="/institutions"
            className={`header-link ${location.pathname.startsWith('/institution') ? 'active' : ''}`}
          >
            <BookOpen size={15} />
            Institutions
          </Link>
        </nav>

        <div className="header-right">
          <button
            className="theme-toggle"
            onClick={toggle}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isLanding && (
            <Link to="/institutions" className="btn btn-primary btn-sm header-cta">
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
