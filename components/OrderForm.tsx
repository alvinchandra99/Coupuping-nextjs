'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { Product, OrderData, ValidationResult, RobuxUnitConversionsResponse, RobuxUnitConversion } from '@/types'
import ProductSelection from './OrderForm/ProductSelection'
import AccountData from './OrderForm/AccountData'
import OrderConfirmation from './OrderForm/OrderConfirmation'
import PaymentStep from './OrderForm/PaymentStep'
import { validateAllFields } from '@/utils/validation'
import { products as fallbackProducts } from '@/data/products'

interface OrderFormProps {
  openModal: (title: string, content: string) => void
}

export default function OrderForm({ openModal }: OrderFormProps) {
  const [products, setProducts] = useState<Product[]>(fallbackProducts)
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const [orderData, setOrderData] = useState<OrderData>({
    product: null,
    username: '',
    password: '',
    backupCodes: ['', '', ''],
    notificationMethod: null,
    notificationContact: '',
    requirements: {
      playedFortyMinutes: false,
      playedThreeGames: false,
      acceptedTerms: false,
    },
  })

  const [showPayment, setShowPayment] = useState(false)
  const [showValidationNotice, setShowValidationNotice] = useState(false)
  const [showCompletionNotice, setShowCompletionNotice] = useState(false)
  const [validation, setValidation] = useState<ValidationResult>({
    allValid: false,
    productValid: false,
    usernameValid: false,
    passwordValid: false,
    backupCode1Valid: false,
    backupCode2Valid: false,
    backupCode3Valid: false,
    notificationValid: false,
    allCheckboxesChecked: false,
  })

  const updateOrderData = useCallback((updates: Partial<OrderData>) => {
    setOrderData(prev => ({ ...prev, ...updates }))
  }, [])

  const transformRobuxUnitsToProducts = (unitConversions: RobuxUnitConversion[]): Product[] => {
    return unitConversions.map((unit, index) => {
      const extractNumber = (unitName: string) => {
        const match = unitName.match(/(\d[\d.,]*)/);
        return match ? match[1].replace(/[.,]/g, '') : '0';
      };

      const product: Product = {
        id: unit.unit_id.toString(),
        name: unit.unit_name,
        amount: extractNumber(unit.unit_name),
        price: unit.sell_price_per_unit_format,
      };

      // Add badges for specific products
      if (unit.unit_name.includes('Premium')) {
        product.badge = {
          text: 'Premium',
          color: 'bg-purple-500',
        };
      } else if (unit.unit_name === '500 Robux') {
        product.badge = {
          text: 'Best Seller!',
          color: 'bg-yellow-400',
        };
      }

      return product;
    });
  };

  const fetchProducts = async () => {
    try {
      setIsLoadingProducts(true);
      const response = await fetch('/api/robux-units');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data: RobuxUnitConversionsResponse = await response.json();
      const transformedProducts = transformRobuxUnitsToProducts(data.unit_conversions);
      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Keep fallback products if API fails
      setProducts(fallbackProducts);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const handleConfirmOrder = async () => {
    const validationResult = validateAllFields(orderData)
    setValidation(validationResult)

    if (!validationResult.allValid) {
      setShowValidationNotice(true)
      const errorMessages = []
      
      if (!validationResult.productValid) {
        errorMessages.push('• Pilih nominal Robux')
      }
      if (!validationResult.usernameValid) {
        if (orderData.username.trim() === '') {
          errorMessages.push('• Masukkan Username/Email')
        } else if (orderData.username.includes('@')) {
          errorMessages.push('• Username tidak boleh menggunakan simbol "@"')
        }
      }
      if (!validationResult.passwordValid) {
        errorMessages.push('• Masukkan Password')
      }
      if (!validationResult.backupCode1Valid) {
        errorMessages.push('• Backup Code 1 harus tepat 9 karakter')
      }
      if (!validationResult.backupCode2Valid) {
        errorMessages.push('• Backup Code 2 harus tepat 9 karakter')
      }
      if (!validationResult.backupCode3Valid) {
        errorMessages.push('• Backup Code 3 harus tepat 9 karakter')
      }
      if (!validationResult.notificationValid) {
        if (!orderData.notificationMethod) {
          errorMessages.push('• Pilih metode notifikasi (WhatsApp/Telegram)')
        } else {
          errorMessages.push(`• Masukkan nomor/ID ${orderData.notificationMethod}`)
        }
      }
      if (!validationResult.allCheckboxesChecked) {
        errorMessages.push('• Centang semua persyaratan')
      }
      
      alert('Harap lengkapi semua field yang diperlukan:\n\n' + errorMessages.join('\n'))
      return
    }

    setShowValidationNotice(false)
    setShowCompletionNotice(false)

    try {
      const response = await fetch('/api/confirm-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      const data = await response.json()

      if (data.success) {
        // Check if payment URL is available and redirect
        if (data.data?.paymentUrl) {
          alert(`Pesanan berhasil dikonfirmasi!\nID Pesanan: ${data.orderId}\n\nAnda akan diarahkan ke halaman pembayaran.`)
          // Redirect to payment URL
          window.location.href = data.data.paymentUrl
        } else {
          alert(`Pesanan berhasil dikonfirmasi!\nID Pesanan: ${data.orderId}\n\nSilakan lanjutkan ke pembayaran.`)
          setShowPayment(true)
        }
      } else {
        throw new Error(data.message || 'Gagal mengkonfirmasi pesanan')
      }
    } catch (error) {
      console.error('Error confirming order:', error)
      alert('Terjadi kesalahan saat mengkonfirmasi pesanan. Silakan coba lagi.')
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const validationResult = validateAllFields(orderData)
    setValidation(validationResult)

    // Check if user has started filling
    const hasStartedFilling = 
      orderData.product !== null ||
      orderData.username !== '' ||
      orderData.password !== '' ||
      orderData.backupCodes.some(code => code !== '') ||
      orderData.notificationMethod !== null ||
      orderData.notificationContact !== '' ||
      Object.values(orderData.requirements).some(req => req === true)

    setShowCompletionNotice(hasStartedFilling && !validationResult.allValid)
  }, [orderData])

  return (
    <section id="order-section" className="bg-white mobile-spacing p-4 sm:p-6 lg:p-8 rounded-2xl shadow-xl max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
        {/* Left Side: Game Info & Steps */}
        <div className="flex flex-col">
          <div className="flex items-center mb-4 sm:mb-6">
            <div className="w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 rounded-2xl mr-3 sm:mr-4 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-xs">Roblox</span>
            </div>
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary">Roblox</h2>
              <p className="text-sm sm:text-base text-gray-500">Robux via Login</p>
            </div>
          </div>
          
          <div className="space-y-4 text-gray-600">
            {[
              'Pilih nominal Robux yang kamu inginkan.',
              'Masukkan data akun kamu dengan benar. Agar topup berjalan dengan lancar.',
              'Konfirmasi pesanan dan pilih metode notifikasi.',
              'Lakukan pembayaran melalui QRIS dan tunggu konfirmasi.',
              'Setelah Robux masuk ke akunmu, status pesanan kamu akan berubah di "Cek Pesanan" namun jika masih membutuhkan verifikasi tertentu atau topup gagal kamu akan langsung mendapatkan notifikasi melalui Telegram/Whatsapp.',
            ].map((text, index) => (
              <div key={index} className="flex items-start">
                <div className="text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold mr-4 bg-accent-secondary">
                  {index + 1}
                </div>
                <p>{text}</p>
              </div>
            ))}
          </div>
          
          {/* Additional Notes Section */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h4 className="font-heading font-semibold text-yellow-800 mb-3 flex items-center">
              <span className="mr-2">ℹ️</span>
              Catatan Penting:
            </h4>
            <div className="space-y-2 text-sm text-yellow-700">
              <div className="flex items-start">
                <span className="font-medium mr-2">a.</span>
                <p>Proses normal hanya 5-20 menit jika lebih dari itu harap bersabar karena adanya antrian order. Bisa sampai dengan 2 Jam.</p>
              </div>
              <div className="flex items-start">
                <span className="font-medium mr-2">b.</span>
                <p>
                  Waktu tunggu orderan bisa kamu cek di{' '}
                  <button 
                    onClick={() => openModal('Cek Status Pesanan', getCekPesananContent())}
                    className="text-yellow-800 hover:text-yellow-900 underline font-medium"
                  >
                    Cek Pesanan
                  </button>
                  .
                </p>
              </div>
              <div className="flex items-start">
                <span className="font-medium mr-2">c.</span>
                <p>Pengisian hanya diproses pada jam operasional setiap hari pada pukul 07.00–24.00 WIB. Jika pesananmu belum selesai hingga pukul 24.00 WIB, maka akan dilanjutkan ke hari berikutnya pada jam operasional.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Inputs */}
        <div className="space-y-6">
          {/* Completion Notice */}
          {showCompletionNotice && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-yellow-600 mt-0.5 mr-3 flex-shrink-0">ℹ️</span>
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-1">Harap Lengkapi Data</h4>
                  <p className="text-sm text-yellow-700">
                    Anda sudah mulai mengisi form pesanan. Harap lengkapi semua data yang diperlukan untuk memproses pesanan Anda.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Validation Notice */}
          {showValidationNotice && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-red-600 mt-0.5 mr-3 flex-shrink-0">⚠️</span>
                <div>
                  <h4 className="font-semibold text-red-800 mb-1">Perhatian Penting!</h4>
                  <p className="text-sm text-red-700">
                    Semua field pada form ini <strong>WAJIB DIISI</strong>. Jika ada salah satu field yang tidak diisi, 
                    tombol "Konfirmasi Pesanan" tidak akan bisa diklik. Pastikan semua data telah terisi dengan benar sebelum melanjutkan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {!showPayment ? (
            <>
              <ProductSelection 
                products={products}
                selectedProduct={orderData.product}
                onSelectProduct={(product) => updateOrderData({ product })}
                isLoading={isLoadingProducts}
              />
              
              <AccountData 
                username={orderData.username}
                password={orderData.password}
                backupCodes={orderData.backupCodes}
                onUpdateUsername={(username) => updateOrderData({ username })}
                onUpdatePassword={(password) => updateOrderData({ password })}
                onUpdateBackupCodes={(backupCodes) => updateOrderData({ backupCodes })}
                openModal={openModal}
              />
              
              <OrderConfirmation 
                notificationMethod={orderData.notificationMethod}
                notificationContact={orderData.notificationContact}
                requirements={orderData.requirements}
                onUpdateNotificationMethod={(method) => updateOrderData({ notificationMethod: method })}
                onUpdateNotificationContact={(contact) => updateOrderData({ notificationContact: contact })}
                onUpdateRequirements={(requirements) => updateOrderData({ requirements })}
                onConfirmOrder={handleConfirmOrder}
                isValid={validation.allValid}
                openModal={openModal}
              />
            </>
          ) : (
            <PaymentStep 
              orderData={orderData}
              onBack={() => setShowPayment(false)}
            />
          )}
        </div>
      </div>
    </section>
  )
}

function getCekPesananContent(): string {
  return `
    <p>Masukkan data dibawah untuk melihat status pesanan Anda.</p>
    <div class="mt-4 space-y-3">
      <input type="text" placeholder="Username/Email" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent transition">
      <input type="text" placeholder="4 Digit Akhir No. WhatsApp/ID Telegram" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent transition">
      <button class="w-full text-white font-bold py-3 px-8 rounded-lg shadow-md hover:opacity-90 transition bg-accent-primary">Cek Sekarang</button>
    </div>
  `
}