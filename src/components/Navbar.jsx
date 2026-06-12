"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

const logoImg = '/assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);            // sidebar
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false); // mobile slide-down nav
  const [scrolled, setScrolled] = useState(false);
  
  const router = useRouter();
  const pathname = usePathname();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Warranty scroll handler
  const handleWarrantyClick = (e) => {
    e.preventDefault();
    setIsMobileNavOpen(false);
    router.push('/');
    setTimeout(() => {
      const el = document.getElementById('warranty');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Navigation Links
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Products', href: '/products' },
    { name: 'Warranty', href: '/#warranty', isWarranty: true },
    { name: 'Media', href: '/media' },
    { name: 'Our Team', href: '/team' },
    { name: 'Distributor', href: '/distributor' },
    { name: 'Contact us', href: '/contact' },
  ];

  // Product Links
  const products = [
    { name: 'Paint Protection Film - Gloss/Matte/Color', path: '/paint-protection-film' },
    { name: 'Safety Glaze', path: '/safety-glaze' },
    { name: 'Sunroof Protection Film', path: '/sunroof-protection-film' },
    { name: 'Windshield Protection Film', path: '/windshield-protection-film' },
  ];

  const checkIsActive = (link) => {
    if (pathname === link.href) return true;

    if (link.name === 'Products') {
      const isInsideProductPage = products.some(product => pathname === product.path);
     
      const isNestedProductRoute = pathname.startsWith('/products/');
      
      if (isInsideProductPage || isNestedProductRoute) {
        return true;
      }
    }
    return false;
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0e27] shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Desktop Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src={logoImg}
                alt="HOGO Autofilms"
                width={160}
                height={56}
                className="h-14 w-auto object-contain cursor-pointer"
                priority
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                // Yahan naya check function use kiya
                const isActive = checkIsActive(link);

                return link.isWarranty ? (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={handleWarrantyClick}
                    className="text-sm font-medium transition-colors duration-300 hover:text-red-500 text-white cursor-pointer"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-300 hover:text-red-500 ${
                      isActive ? 'text-red-500' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile: Two Hamburger Buttons */}
            <div className="flex items-center gap-3 lg:hidden">

              {/* Ham 1 — Mobile slide-down nav */}
              <button
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="flex flex-col justify-center items-center w-10 h-10 z-50 relative"
                aria-label="Toggle mobile nav"
              >
                <span className="block w-6 h-0.5 bg-white transition-all duration-300"></span>
                <span className="block w-6 h-0.5 bg-white mt-1 transition-all duration-300"></span>
                <span className="block w-6 h-0.5 bg-white mt-1 transition-all duration-300"></span>
              </button>

              {/* Ham 2 — Sidebar */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-col justify-center items-center w-10 h-10 z-50 relative"
                aria-label="Toggle sidebar"
              >
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
                  }`}
                ></span>
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'
                  }`}
                ></span>
              </button>

            </div>

            {/* Desktop-only Sidebar Hamburger */}
            <div className="hidden lg:flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-col justify-center items-center w-10 h-10 z-50 relative"
                aria-label="Toggle sidebar"
              >
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
                  }`}
                ></span>
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'
                  }`}
                ></span>
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-Down Nav */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0a0e27] ${
            isMobileNavOpen ? 'max-h-screen py-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col px-6 space-y-1">
            {navLinks.map((link) => {
              const isActive = checkIsActive(link);

              return link.isWarranty ? (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleWarrantyClick}
                  className="py-3 border-b border-gray-700 text-sm font-medium text-white hover:text-red-500 transition-colors duration-300 cursor-pointer"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileNavOpen(false)}
                  className={`py-3 border-b border-gray-700 text-sm font-medium transition-colors duration-300 hover:text-red-500 ${
                    isActive ? 'text-red-500' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

      </nav>

      {/* Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#0a0e27] z-50 shadow-2xl transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 text-white hover:text-red-500"
          aria-label="Close sidebar"
        >
          ✕
        </button>

        <div className="px-8 py-12">

          {/* Sidebar Logo */}
          <div className="mb-10">
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center">
              <Image
                src={logoImg}
                alt="HOGO Autofilms"
                width={80}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div className="ml-2 text-xs text-gray-400 uppercase tracking-widest">
                Autofilms
              </div>
            </Link>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mb-8"></div>

          {/* Products */}
          <div className="mb-10">
            <h3 className="text-white text-lg font-semibold mb-6">Our Products</h3>
            <div className="space-y-4">
              {products.map((product) => (
                <Link
                  key={product.name}
                  href={product.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-sm transition-colors duration-300 ${
                    pathname === product.path ? 'text-red-500' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {product.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mb-8"></div>

          {/* Contact */}
          <div className="mb-10">
            <h3 className="text-white text-lg font-semibold mb-6">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="mailto:info@hogoautofilms.in"
                className="block text-sm text-gray-400 hover:text-white"
              >
                info@hogoautofilms.in
              </a>
              <a
                href="mailto:sales@hogoautofilms.in"
                className="block text-sm text-gray-400 hover:text-white"
              >
                sales@hogoautofilms.in
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mb-8"></div>

          {/* Distributor Login */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Distributor Login</h3>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded transition duration-300">
              Distributor Login
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Navbar;