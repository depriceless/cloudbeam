"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

// Constants
const SOCIAL_LINKS = [
  { 
    href: "https://facebook.com/cloudbeamacademy", 
    icon: FaFacebookF, 
    label: "Facebook" 
  },
  { 
    href: "https://twitter.com/cloudbeamacademy", 
    icon: FaTwitter, 
    label: "Twitter" 
  },
  { 
    href: "https://instagram.com/cloudbeamacademy", 
    icon: FaInstagram, 
    label: "Instagram" 
  },
  { 
    href: "https://linkedin.com/company/cloudbeamacademy", 
    icon: FaLinkedinIn, 
    label: "LinkedIn" 
  }
];

// Updated NAV_LINKS - Portal removed since it's handled separately
const NAV_LINKS = [
  { href: "/", label: "Home", id: 'home' },
  { href: "/about", label: "About Us", id: 'about' },
  { 
    href: "/courses", 
    label: "Our Courses", 
    id: 'courses',
    dropdown: true
  },
  { href: "/testimonials", label: "Testimonials", id: 'testimonials' },
  // Contact Us removed from here - will be added manually after Portal
];

// Course links for dropdown - BASIC COMPUTER NOW FIRST
const COURSE_LINKS = [
  { href: "/courses/basic-computer", label: "Basic Computer Skills" },
  { href: "/courses/web-development", label: "Web Development" },
  { href: "/courses/python-programming", label: "Python Programming" },
  { href: "/courses/graphic-design", label: "Graphic Design" },
  { href: "/courses/data-analysis", label: "Data Analysis" },
  { href: "/courses/digital-marketing", label: "Digital Marketing" }
];

const PORTAL_LINKS = [
  { href: "/student", label: "Student" },
  { href: "/instructor", label: "Instructor" },
  { href: "/admin", label: "Administrator" }
];

type NavLinkType = 'home' | 'about' | 'courses' | 'testimonials' | 'contact' | 'portal';

// Reusable style functions
const navLinkClasses = (isActive: boolean) => 
  `px-4 py-2.5 transition-all duration-200 font-medium text-sm relative group ${
    isActive 
      ? 'text-blue-600 font-semibold' 
      : 'text-gray-700 hover:text-blue-600'
  }`;

const mobileNavLinkClasses = (isActive: boolean) =>
  `block px-4 py-3 rounded-xl font-medium transition-all duration-200 text-sm ${
    isActive 
      ? 'bg-blue-50 text-blue-600 font-semibold' 
      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
  }`;

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobilePortalOpen, setMobilePortalOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<NavLinkType>('home');
  const [isClient, setIsClient] = useState(false);

  // Set isClient to true when component mounts on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Set active link based on current pathname - CLIENT SIDE ONLY
  useEffect(() => {
    if (!isClient) return;

    const currentPath = window.location.pathname;
    
    // Find which nav link matches the current path
    const currentNavLink = NAV_LINKS.find(link => {
      if (link.href === '/') {
        return currentPath === '/';
      }
      return currentPath.startsWith(link.href);
    });

    if (currentNavLink) {
      setActiveLink(currentNavLink.id as NavLinkType);
    } else if (currentPath.startsWith('/contact')) {
      setActiveLink('contact');
    } else if (currentPath.startsWith('/student') || 
               currentPath.startsWith('/instructor') || 
               currentPath.startsWith('/admin')) {
      setActiveLink('portal');
    }
  }, [isClient]);

  // Throttled scroll handler
  useEffect(() => {
    if (!isClient) return;

    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          setScrolled(isScrolled);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClient]);

  const handleLinkClick = (link: NavLinkType) => {
    setActiveLink(link);
    setMobileMenuOpen(false);
    setCoursesOpen(false);
    setPortalOpen(false);
    setMobileCoursesOpen(false);
    setMobilePortalOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent, type: 'courses' | 'portal') => {
    if (e.key === 'Escape') {
      if (type === 'courses') setCoursesOpen(false);
      if (type === 'portal') setPortalOpen(false);
    }
  };

  const toggleMobileCourses = () => {
    setMobileCoursesOpen(!mobileCoursesOpen);
  };

  const toggleMobilePortal = () => {
    setMobilePortalOpen(!mobilePortalOpen);
  };

  const isActive = (link: NavLinkType) => activeLink === link;

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      {/* Top Contact Bar - Shows on all devices */}
      <div className={`w-full text-white bg-gradient-to-r from-blue-800 via-blue-500 to-blue-600 transition-all duration-300 overflow-hidden ${
        scrolled ? 'max-h-0 opacity-0' : 'max-h-32 md:max-h-20 py-2 md:py-2.5 opacity-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-4 text-xs md:text-sm">
            {/* Left side - Contact Info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-6">
              <a 
                href="tel:+2348125813562" 
                className="flex items-center gap-1.5 md:gap-2 hover:text-white/90 transition-all duration-200 group"
                aria-label="Call 08125813562"
              >
                <div className="p-0.5 md:p-1 bg-white/10 rounded group-hover:bg-white/20 transition-all">
                  <Phone className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </div>
                <span className="font-medium text-xs md:text-sm">08125813562</span>
              </a>
              <a 
                href="tel:+2348141900468" 
                className="flex items-center gap-1.5 md:gap-2 hover:text-white/90 transition-all duration-200 group"
                aria-label="Call 08141900468"
              >
                <div className="p-0.5 md:p-1 bg-white/10 rounded group-hover:bg-white/20 transition-all">
                  <Phone className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </div>
                <span className="font-medium text-xs md:text-sm">08141900468</span>
              </a>
              <a 
                href="mailto:Mutiuridwan0@gmail.com" 
                className="flex items-center gap-1.5 md:gap-2 hover:text-white/90 transition-all duration-200 group"
                aria-label="Email Mutiuridwan0@gmail.com"
              >
                <div className="p-0.5 md:p-1 bg-white/10 rounded group-hover:bg-white/20 transition-all">
                  <Mail className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </div>
                <span className="font-medium text-xs md:text-sm hidden sm:inline">Mutiuridwan0@gmail.com</span>
                <span className="font-medium text-xs md:text-sm sm:hidden">Email Us</span>
              </a>
            </div>

            {/* Right side - Social Media Icons */}
            <div className="flex items-center justify-center gap-2 md:gap-3">
              <span className="text-[10px] md:text-xs font-semibold tracking-wide uppercase opacity-90">Follow Us:</span>
              <div className="flex items-center gap-1.5 md:gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a 
                    key={social.label}
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1 md:p-1.5 bg-white/10 rounded-full hover:bg-white/20 hover:scale-110 transition-all duration-200"
                    aria-label={`Follow us on ${social.label}`}
                  >
                    <social.icon className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`w-full bg-white transition-all duration-300 ${
        scrolled ? 'shadow-lg' : 'shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a 
              href="/" 
              className="flex items-center group" 
              onClick={() => handleLinkClick('home')}
              aria-label="Cloud Beam Academy Home"
            >
              <div>
                <div className="text-xl md:text-2xl font-bold leading-tight bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Cloud Beam
                </div>
                <div className="text-[8px] md:text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">
                  Academy
                </div>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {/* Main Navigation Links */}
              {NAV_LINKS.map((link) => (
                link.dropdown ? (
                  // Courses Dropdown
                  <div key={link.id} className="relative">
                    <div
                      onMouseEnter={() => setCoursesOpen(true)}
                      onMouseLeave={() => setCoursesOpen(false)}
                      onKeyDown={(e) => handleKeyDown(e, 'courses')}
                      className="relative"
                    >
                      <button 
                        className={`${navLinkClasses(isActive(link.id as NavLinkType))} flex items-center gap-1`}
                        aria-expanded={coursesOpen}
                        aria-haspopup="true"
                      >
                        {link.label}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${coursesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {coursesOpen && (
                        <div 
                          className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fadeIn z-50"
                          role="menu"
                        >
                          <div className="px-4 py-2 border-b border-gray-100">
                            <h3 className="font-bold text-gray-900 text-sm">All Courses</h3>
                          </div>
                          {COURSE_LINKS.map((courseLink) => (
                            <a 
                              key={courseLink.label}
                              href={courseLink.href} 
                              className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium text-sm border-b border-gray-50 last:border-b-0"
                              role="menuitem"
                              onClick={() => {
                                handleLinkClick('courses');
                                setCoursesOpen(false);
                              }}
                            >
                              {courseLink.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  // Regular Links
                  <a 
                    key={link.id}
                    href={link.href} 
                    onClick={() => handleLinkClick(link.id as NavLinkType)}
                    className={navLinkClasses(isActive(link.id as NavLinkType))}
                    aria-current={isActive(link.id as NavLinkType) ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                )
              ))}
              
              {/* Portal Dropdown - Comes BEFORE Contact Us */}
              <div className="relative">
                <div
                  onMouseEnter={() => setPortalOpen(true)}
                  onMouseLeave={() => setPortalOpen(false)}
                  onKeyDown={(e) => handleKeyDown(e, 'portal')}
                  className="relative"
                >
                  <button 
                    className={`${navLinkClasses(isActive('portal'))} flex items-center gap-1`}
                    aria-expanded={portalOpen}
                    aria-haspopup="true"
                  >
                    Portal
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${portalOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {portalOpen && (
                    <div 
                      className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fadeIn z-50"
                      role="menu"
                    >
                      {PORTAL_LINKS.map((portalLink) => (
                        <a 
                          key={portalLink.label}
                          href={portalLink.href} 
                          className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium text-sm"
                          role="menuitem"
                          onClick={() => {
                            handleLinkClick('portal');
                            setPortalOpen(false);
                          }}
                        >
                          {portalLink.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Us - Manually added LAST */}
              <a 
                href="/contact" 
                onClick={() => handleLinkClick('contact')}
                className={navLinkClasses(isActive('contact'))}
                aria-current={isActive('contact') ? 'page' : undefined}
              >
                Contact Us
              </a>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <button 
                className="relative px-6 md:px-8 py-2 md:py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-bold text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg overflow-hidden group"
                aria-label="Enroll Now"
              >
                <span className="relative z-10">Enroll Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 text-gray-700"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu"
            className="lg:hidden bg-white border-t border-gray-100 shadow-2xl animate-fadeIn"
            role="dialog"
            aria-label="Main navigation"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {/* Navigation Links */}
              {NAV_LINKS.map((link) => (
                link.dropdown ? (
                  // Mobile Courses Dropdown
                  <div key={link.id} className="space-y-1">
                    <button
                      onClick={toggleMobileCourses}
                      className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 text-sm flex items-center justify-between ${
                        isActive(link.id as NavLinkType) 
                          ? 'bg-blue-50 text-blue-600 font-semibold' 
                          : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                      }`}
                      aria-expanded={mobileCoursesOpen}
                      aria-haspopup="true"
                    >
                      <span>{link.label}</span>
                      <ChevronDown 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileCoursesOpen ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>
                    
                    {mobileCoursesOpen && (
                      <div className="pl-4 space-y-1 animate-fadeIn bg-gray-50 rounded-xl p-2">
                        <div className="px-3 py-2 border-b border-gray-200">
                          <h3 className="font-bold text-gray-900 text-sm">All Courses</h3>
                        </div>
                        {COURSE_LINKS.map((courseLink) => (
                          <a 
                            key={courseLink.label}
                            href={courseLink.href} 
                            className="block px-3 py-2 rounded-lg font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 text-sm"
                            onClick={() => {
                              handleLinkClick('courses');
                              setMobileMenuOpen(false);
                            }}
                          >
                            {courseLink.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  // Regular Mobile Links
                  <a 
                    key={link.id}
                    href={link.href} 
                    className={mobileNavLinkClasses(isActive(link.id as NavLinkType))}
                    onClick={() => handleLinkClick(link.id as NavLinkType)}
                    aria-current={isActive(link.id as NavLinkType) ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                )
              ))}
              
              {/* Mobile Portal Dropdown - Comes BEFORE Contact Us */}
              <div className="space-y-1">
                <button
                  onClick={toggleMobilePortal}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 text-sm flex items-center justify-between ${
                    isActive('portal') 
                      ? 'bg-blue-50 text-blue-600 font-semibold' 
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                  aria-expanded={mobilePortalOpen}
                  aria-haspopup="true"
                >
                  <span>Portal</span>
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobilePortalOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {mobilePortalOpen && (
                  <div className="pl-4 space-y-1 animate-fadeIn">
                    {PORTAL_LINKS.map((portalLink) => (
                      <a 
                        key={portalLink.label}
                        href={portalLink.href} 
                        className="block px-4 py-2 rounded-xl font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 text-sm"
                        onClick={() => {
                          handleLinkClick('portal');
                          setMobileMenuOpen(false);
                        }}
                      >
                        {portalLink.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact Us - Manually added LAST in mobile */}
              <a 
                href="/contact" 
                className={mobileNavLinkClasses(isActive('contact'))}
                onClick={() => handleLinkClick('contact')}
                aria-current={isActive('contact') ? 'page' : undefined}
              >
                Contact Us
              </a>
              
              {/* Mobile CTA Button */}
              <div className="pt-4">
                <button 
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                  aria-label="Enroll Now"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}