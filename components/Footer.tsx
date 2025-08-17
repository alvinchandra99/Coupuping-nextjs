import Link from 'next/link'
import { FiSend, FiInstagram } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className="bg-white mt-20 border-t border-gray-200">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-3">Tautan Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#home" className="text-gray-500 hover:text-accent-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#order-section" className="text-gray-500 hover:text-accent-primary transition-colors">
                  Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link href="#syarat-ketentuan" className="text-gray-500 hover:text-accent-primary transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-gray-500 hover:text-accent-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-3">Hubungi Kami</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-center md:justify-start">
                <FiSend className="w-4 h-4 mr-2 text-blue-500" />
                <a 
                  href="https://t.me/+vamkeXOvsTY5YmVl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-accent-primary transition-colors"
                >
                  Telegram
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <FaXTwitter className="w-4 h-4 mr-2" />
                <a 
                  href="https://x.com/copupings" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-accent-primary transition-colors"
                >
                  X
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <FiInstagram className="w-4 h-4 mr-2 text-pink-500" />
                <a 
                  href="https://instagram.com/copuping" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-accent-primary transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 pt-8 border-t border-gray-200 text-center text-gray-400 text-xs">
          <p className="mb-4 text-gray-500 leading-relaxed">
            Copuping adalah platform independen yang menyediakan layanan jual beli produk digital seputar game Roblox 
            dengan cara yang aman, mudah, dan nyaman. Tidak berafiliasi, disponsori, atau didukung oleh Roblox Corporation. 
            Semua merek dagang, logo, dan hak cipta tetap menjadi milik masing-masing pemiliknya.
          </p>
          <p>&copy; 2025 Copuping. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}