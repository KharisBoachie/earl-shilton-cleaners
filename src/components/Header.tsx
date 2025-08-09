import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const isAtBottom = currentScrollY + windowHeight >= documentHeight - 10; // 10px threshold
      
      // Only show white background when scrolling down, not when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsScrolled(true);
      } else if (currentScrollY < lastScrollY || currentScrollY <= 50) {
        setIsScrolled(false);
      }
      
      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY || currentScrollY <= 100) {
        setIsHidden(false);
      }
      
      // Always hide when at bottom of page
      if (isAtBottom) {
        setIsHidden(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      isHidden ? '-translate-y-full' : 'translate-y-0'
    } ${
      isScrolled ? 'bg-white shadow-xl border-b border-blue-100' : ''
    }`}>

      <div className="container-custom">
        <div className="flex items-center justify-between py-3 sm:py-4 md:py-6 lg:py-8">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => {
              setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }, 100);
            }}
            className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 flex items-center justify-center">
              <img 
                src="/assets/ESC LOGO.png" 
                alt="Earl Shilton Cleaners Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">Earl Shilton Cleaners</h1>
              <p className="text-xs sm:text-sm text-white/80 font-medium">Premium Cleaning Services</p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-base font-bold text-white tracking-tight">Earl Shilton</h1>
              <p className="text-xs text-white/80 font-medium">Cleaners</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 2xl:space-x-10">
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-bold transition-colors tracking-wide ${
                location.pathname === '/' ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-bold transition-colors tracking-wide ${
                location.pathname === '/services' ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
            >
              Services
            </Link>
            <Link
              to="/about"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-bold transition-colors tracking-wide ${
                location.pathname === '/about' ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
            >
              About
            </Link>
            <Link
              to="/testimonials"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-bold transition-colors tracking-wide ${
                location.pathname === '/testimonials' ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
            >
              Reviews
            </Link>
            <Link
              to="/contact"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-bold transition-colors tracking-wide ${
                location.pathname === '/contact' ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+447594470952" className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors">
              <Phone size={16} />
              <span className="font-bold tracking-wide text-sm xl:text-base">+44 7594 470 952</span>
            </a>
            <Link
              to="/booking"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base touch-friendly"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-blue-400"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
            <nav className="py-4 space-y-1 px-4">
              <Link
                to="/"
                onClick={() => {
                  closeMenu();
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className={`block w-full text-left px-4 py-3 font-bold transition-colors ${
                  location.pathname === '/' ? 'text-blue-600 bg-blue-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              <Link
                to="/services"
                onClick={() => {
                  closeMenu();
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className={`block w-full text-left px-4 py-3 font-bold transition-colors ${
                  location.pathname === '/services' ? 'text-blue-600 bg-blue-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                Services
              </Link>
              <Link
                to="/about"
                onClick={() => {
                  closeMenu();
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className={`block w-full text-left px-4 py-3 font-bold transition-colors ${
                  location.pathname === '/about' ? 'text-blue-600 bg-blue-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                About
              </Link>
              <Link
                to="/testimonials"
                onClick={() => {
                  closeMenu();
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className={`block w-full text-left px-4 py-3 font-bold transition-colors ${
                  location.pathname === '/testimonials' ? 'text-blue-600 bg-blue-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                Reviews
              </Link>
              <Link
                to="/contact"
                onClick={() => {
                  closeMenu();
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
                className={`block w-full text-left px-4 py-3 font-bold transition-colors ${
                  location.pathname === '/contact' ? 'text-blue-600 bg-blue-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                Contact
              </Link>
                              <div className="px-4 pt-4 border-t border-slate-200">
                  <a href="tel:+447594470952" className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 mb-4">
                    <Phone size={16} />
                    <span className="font-medium">+44 7594 470 952</span>
                  </a>
                  <Link
                    to="/booking"
                    onClick={() => {
                      closeMenu();
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 block text-center"
                  >
                    Book Now
                  </Link>
                </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header; 