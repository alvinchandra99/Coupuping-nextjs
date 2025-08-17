import Link from 'next/link'
import { FiZap, FiDollarSign, FiShield, FiAward } from 'react-icons/fi'

export default function HeroSection() {
  return (
    <section className="text-center mb-12 sm:mb-20">
      <h1 className="hero-title font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4 px-2">
        Top Up Robux Aman & Cepat di{' '}
        <span className="text-accent-primary">Copuping!</span>
      </h1>
      <p className="text-base sm:text-lg text-gray-500 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
        Proses instan, harga bersahabat, dan pastinya terpercaya.
      </p>
      
      <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-8 sm:mb-10 px-2">
        <span className="bg-white rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium flex items-center shadow-md">
          <FiZap className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2 text-yellow-500" />
          Tercepat
        </span>
        <span className="bg-white rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium flex items-center shadow-md">
          <FiDollarSign className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2 text-green-500" />
          Termurah
        </span>
        <span className="bg-white rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium flex items-center shadow-md">
          <FiShield className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2 text-blue-500" />
          Aman
        </span>
        <span className="bg-white rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium flex items-center shadow-md">
          <FiAward className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2 text-accent-secondary" />
          Bergaransi
        </span>
      </div>
      
      <Link 
        href="#order-section" 
        className="mobile-button inline-block text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:opacity-90 transition-all transform hover:scale-105 text-sm sm:text-base bg-accent-primary"
      >
        Mulai Top Up Sekarang!
      </Link>
    </section>
  )
}