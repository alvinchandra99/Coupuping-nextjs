'use client'

import { useState } from 'react'
import HeroSection from '@/components/HeroSection'
import OrderForm from '@/components/OrderForm'
import TestimonialSection from '@/components/TestimonialSection'
import Modal from '@/components/Modal'

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState<{ title: string; content: string }>({
    title: '',
    content: ''
  })

  const openModal = (title: string, content: string) => {
    setModalContent({ title, content })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  return (
    <div className="container mx-auto mobile-spacing px-4 sm:px-6 py-8 sm:py-12">
      <HeroSection />
      <OrderForm openModal={openModal} />
      <TestimonialSection />
      <Modal 
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalContent.title}
        content={modalContent.content}
      />
    </div>
  )
}
