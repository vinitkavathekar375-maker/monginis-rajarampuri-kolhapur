import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';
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

export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`relative z-30 ${
        overlay ? 'bg-transparent' : 'bg-surface border-b border-outline-variant/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-md">
        <Link
          to="/"
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-sage-dark rounded-full"
        >
          <span className="w-11 h-11 rounded-full bg-sage-light/80 border border-sage-dark/25 flex items-center justify-center text-sage-dark shadow-botanical-sm transition-transform group-hover:scale-105">
            <Leaf className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-title-lg text-sage-dark leading-tight">
              Monginis
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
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
                  isActive
                    ? 'text-sage-dark'
                    : 'text-on-surface-variant hover:text-sage-dark'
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest text-sage-dark border border-sage-dark/25 shadow-botanical-sm"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="lg:hidden overflow-hidden mx-page-margin mb-gutter-md rounded-md bg-surface-container-lowest border border-outline-variant shadow-botanical-md"
          >
            <nav aria-label="Mobile" className="p-gutter-md flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-label text-label-lg py-2 border-b border-outline-variant/50 last:border-b-0 ${
                      isActive ? 'text-sage-dark font-semibold' : 'text-on-surface-variant'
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
