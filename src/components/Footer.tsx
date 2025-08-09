import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };



  return (
    <footer className="bg-clean-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 flex items-center justify-center">
                  <img 
                    src="/assets/ESC LOGO.png" 
                    alt="Earl Shilton Cleaners Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Earl Shilton Cleaners</h3>
                  <p className="text-clean-300 text-sm">Professional Cleaning Services</p>
                </div>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed font-medium">
                Your trusted partner for professional cleaning services in Earl Shilton 
                and surrounding areas. We're committed to delivering exceptional results 
                with attention to detail.
              </p>
              <div className="flex space-x-4">
                <button
                  className="w-10 h-10 bg-clean-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 bg-clean-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 bg-clean-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 bg-clean-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/testimonials"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Residential Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Commercial Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Deep Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Carpet & Upholstery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    onClick={() => {
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white/90 hover:text-white transition-colors font-medium"
                  >
                    Regular Maintenance
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white/90 font-medium">Address</div>
                    <div className="text-white">Earl Shilton, Leicestershire</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white/90 font-medium">Phone</div>
                    <a href="tel:+447594470952" className="text-white hover:text-primary-400 transition-colors">
                      +44 7594 470 952
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white/90 font-medium">Email</div>
                    <a href="mailto:info@earlshiltoncleaners.co.uk" className="text-white hover:text-primary-400 transition-colors">
                      info@earlshiltoncleaners.co.uk
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white/90 font-medium">Hours</div>
                    <div className="text-white">Mon-Sat: 8AM-8PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-clean-800 py-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Space?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto font-medium">
              Join hundreds of satisfied customers who trust Earl Shilton Cleaners 
              with their cleaning needs. Get your free quote today!
            </p>
            <Link
              to="/booking"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className="btn-primary"
            >
              Book an Appointment
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-clean-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/90 text-sm font-medium">
              © {new Date().getFullYear()} Earl Shilton Cleaners. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <button className="text-white/90 hover:text-white transition-colors font-medium">
                Privacy Policy
              </button>
              <button className="text-white/90 hover:text-white transition-colors font-medium">
                Terms of Service
              </button>
              <button className="text-white/90 hover:text-white transition-colors font-medium">
                Cookie Policy
              </button>
            </div>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 