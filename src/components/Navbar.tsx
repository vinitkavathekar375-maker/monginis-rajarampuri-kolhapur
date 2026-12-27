import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LinkButton } from './Button';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/products', label: 'Our Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-state-change border-b border-outline-variant ${
        scrolled ? 'bg-surface/95 backdrop-blur-md shadow-cocoa-sm' : 'bg-surface/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        {/* Typographic monogram from Stitch design (no fictional SVG logo) */}
        <Link
          to="/"
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-sm transition-transform duration-state-change group-hover:scale-105">
            M
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface leading-none">
              Monginis
            </span>
            <span className="font-label text-label-sm text-secondary mt-0.5">
              Rajarampuri · Kolhapur
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link font-label text-label-lg transition-colors ${
                  isActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <LinkButton to="/contact" variant="primary" size="md" className="hidden sm:inline-flex">
            Order Now
          </LinkButton>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-vanilla transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="lg:hidden overflow-hidden bg-surface-container-lowest border-t border-outline-variant"
          >
            <nav aria-label="Mobile" className="px-gutter-md py-gutter-lg flex flex-col gap-gutter-sm">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-label text-label-lg py-2 px-3 rounded-sm transition-colors ${
                      isActive
                        ? 'bg-vanilla text-on-surface'
                        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <LinkButton to="/contact" variant="primary" size="md" className="mt-gutter-sm w-full">
                Order Now
              </LinkButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
