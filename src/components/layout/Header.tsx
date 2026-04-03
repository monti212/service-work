import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, CalendarSearch } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../../lib/constants';
import WhatsAppButton from '../ui/WhatsAppButton';
import Button from '../ui/Button';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-105 flex-shrink-0">
              <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L44 24L24 44L4 24L24 4Z" fill="#2680e9" />
                <circle cx="24" cy="24" r="13" fill="white" />
                <text x="24" y="29" textAnchor="middle" fontFamily="serif" fontWeight="bold" fontSize="16" fill="#2680e9">NA</text>
              </svg>
            </div>
            <span className="hidden sm:block font-heading text-base text-charcoal-900 leading-snug">
              {SITE.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-teal-700 bg-teal-50'
                    : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-sand-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/meetings">
              <Button variant="outline" size="sm" icon={<CalendarSearch className="w-4 h-4" />}>
                Find a Meeting
              </Button>
            </Link>
            <WhatsAppButton size="sm" label="WhatsApp" />
          </div>

          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden p-2 rounded-xl text-charcoal-600 hover:bg-sand-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-sand-100 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-teal-700 bg-teal-50'
                    : 'text-charcoal-600 hover:bg-sand-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-sand-100 mt-3">
              <WhatsAppButton size="md" className="w-full [&>button]:w-full" />
              <Link to="/meetings" className="block">
                <Button variant="outline" size="md" icon={<CalendarSearch className="w-4 h-4" />} className="w-full">
                  Find a Meeting
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
