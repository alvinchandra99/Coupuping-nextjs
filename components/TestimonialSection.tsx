'use client'

import { useState, useEffect } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { FaXTwitter } from 'react-icons/fa6'

interface Tweet {
  id: string
  author: string
  handle: string
  content: string
  date: string
  imageUrl?: string
}

const testimonialSlides = [
  [
    {
      id: '1',
      author: 'meii⁸¹¹⁶',
      handle: '@mockingkki',
      content: 'EH SUMPAH AKU GAK EXPECT SECEPET INI BJIR?!! TRIMAKASIII KAKK @copupings kakanya sangat ramahhh🫶🏻🫶🏻🫶🏻⭐️⭐️⭐️⭐️⭐️',
      date: 'July 22, 2025',
    },
    {
      id: '2',
      author: 'ًًًًًًًًًًًً',
      handle: '@liuxchannes',
      content: 'makaciii kaa @copupings ❤️✨🤍',
      date: 'July 25, 2025',
    },
  ],
  [
    {
      id: '3',
      author: 'caa',
      handle: '@ssmmmrrtime',
      content: 'eh buat yang mau top up robux bisa banget ke akun @copupings trusted bangettt, trus cepet jugaaa harganya jugaa ramah dikantong 😭🫶🏻, pokoknya luvv banget dehhh sksksksk thankyouu kakk 🫶🏻🫶🏻🫶🏻',
      date: 'July 24, 2025',
    },
    {
      id: '4',
      author: 'akasichu',
      handle: '@10lovelyyss',
      content: 'KYK PETIR CPET BGT @copupings',
      date: 'July 25, 2025',
    },
  ],
  [
    {
      id: '5',
      author: 'ؘ',
      handle: '@Sefenade',
      content: 'Ditinggal ngambil shopeefood bentar tiba-tiba udah selesai 😭 thank you kak 🫰🏻 @copupings',
      date: 'July 25, 2025',
    },
    {
      id: '6',
      author: 'deon.',
      handle: '@aoarashio',
      content: 'Berhasil hemat cek, beli robux udah bukan problem aku lagi eo. AKU UDAH NEMU YG TRUSTED DAN CEPEEET AAAA MI LOV. Terims kak @copupings semoga aku dapat banyak uang dan bisa jajan lagi. 💚💚🧡💚🧡💚',
      date: 'July 25, 2025',
    },
  ],
]

export default function TestimonialSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = testimonialSlides.length

  const updateCarousel = (slideIndex: number) => {
    setCurrentSlide(slideIndex)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-white p-6 rounded-2xl shadow-xl max-w-5xl mx-auto mt-20">
      <h2 className="font-heading text-3xl font-bold text-center mb-6 text-text-primary">
        Testimonial
      </h2>
      
      {/* Carousel Container */}
      <div className="relative">
        {/* Carousel Wrapper */}
        <div className="overflow-hidden rounded-lg">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonialSlides.map((slide, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {slide.map((tweet) => (
                    <div key={tweet.id} className="testimonial-embed flex justify-center">
                      <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-sm w-full">
                        <div className="flex items-start mb-3">
                          <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <div className="flex items-center">
                              <span className="font-semibold text-sm">{tweet.author}</span>
                              <span className="text-gray-500 text-sm ml-1">{tweet.handle}</span>
                            </div>
                            <p className="text-sm text-gray-800 mt-1">{tweet.content}</p>
                            <p className="text-xs text-gray-500 mt-2">{tweet.date}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white rounded-full p-2 shadow-lg hover:opacity-90 transition-all duration-300 z-10 bg-accent-primary"
          aria-label="Previous testimonial"
        >
          <HiChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white rounded-full p-2 shadow-lg hover:opacity-90 transition-all duration-300 z-10 bg-accent-primary"
          aria-label="Next testimonial"
        >
          <HiChevronRight className="w-5 h-5" />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => updateCarousel(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-accent-primary' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-gray-600 mb-4">Lihat lebih banyak testimoni di akun X kami</p>
        <a 
          href="https://x.com/copupings" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center text-white font-bold py-3 px-6 rounded-full shadow-lg hover:opacity-90 transition-all transform hover:scale-105 bg-accent-primary"
        >
          <FaXTwitter className="w-5 h-5 mr-2" />
          Kunjungi @copupings
        </a>
      </div>
    </section>
  )
}