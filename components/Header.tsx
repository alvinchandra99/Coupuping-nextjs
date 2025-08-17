'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HiMenu, HiX } from 'react-icons/hi'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#syarat-ketentuan', label: 'Syarat & Ketentuan' },
    { href: '#faq', label: 'FAQ' },
    { href: '#cek-pesanan', label: 'Cek Pesanan' },
  ]

  return (
    <header className="bg-white/90 backdrop-blur-lg shadow-sm sticky top-0 z-40">
      <div className="container mx-auto mobile-spacing px-4 sm:px-6 py-3 flex justify-between items-center">
        <Link 
          href="/" 
          className="font-heading text-2xl sm:text-3xl font-bold text-accent-primary"
        >
          copuping
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-600 hover:text-accent-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <HiX className="w-6 h-6" />
          ) : (
            <HiMenu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mobile-spacing px-4 sm:px-6 pb-4 bg-white/95 backdrop-blur-lg border-t border-gray-100">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`mobile-nav-item block py-3 text-gray-600 hover:text-accent-primary transition-colors ${
                index < navLinks.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}