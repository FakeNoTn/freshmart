import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, BarChart3 } from 'lucide-react';
import { cn } from '../../lib/cn';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Promotions', path: '/promotions' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-slate-100"
          : "bg-white py-4 border-slate-200"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-customer-primary font-bold text-xl group">
            <div className="bg-customer-primary/10 p-2 rounded-lg group-hover:bg-customer-primary/20 transition-all">
              <ShoppingBag className="h-6 w-6 text-customer-primary" />
            </div>
            <span className="font-extrabold tracking-tight text-slate-800 font-sans">
              Fresh<span className="text-customer-primary">Mart</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-sm font-semibold transition-colors relative py-1",
                    isActive
                      ? "text-customer-primary"
                      : "text-slate-600 hover:text-customer-primary"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-customer-primary rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Owner Dashboard link button */}
          <div className="hidden md:block">
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 bg-slate-900 text-white hover:bg-slate-850 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:shadow-md hover:scale-[1.02]"
            >
              <BarChart3 className="h-4 w-4 text-emerald-400" />
              <span>Owner Dashboard</span>
            </Link>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-customer-primary hover:bg-slate-50 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-lg px-4 py-4 space-y-3 animate-slide-in">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-2.5 rounded-lg text-base font-semibold",
                  isActive
                    ? "bg-customer-primary/10 text-customer-primary"
                    : "text-slate-600 hover:bg-slate-50 hover:text-customer-primary"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-100">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold"
            >
              <BarChart3 className="h-4 w-4 text-emerald-400" />
              <span>Owner Dashboard →</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
