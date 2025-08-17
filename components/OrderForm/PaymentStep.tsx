import { OrderData } from '@/types'

interface PaymentStepProps {
  orderData: OrderData
  onBack: () => void
}

export default function PaymentStep({ orderData, onBack }: PaymentStepProps) {
  const handlePayment = () => {
    alert('Redirecting to QRIS payment...\n\nDalam implementasi nyata, ini akan mengarahkan ke halaman pembayaran QRIS.')
  }

  return (
    <div>
      <h3 className="font-heading text-lg font-semibold mb-3">
        <span className="px-2 py-1 rounded-md mr-2 text-white bg-accent-tertiary">4</span>
        Pembayaran
      </h3>
      
      {/* Order Summary */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="font-heading text-sm font-semibold text-gray-700 mb-3">
          Ringkasan Pesanan:
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Produk:</span>
            <span className="font-medium">{orderData.product?.name || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Username:</span>
            <span className="font-medium">{orderData.username || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Notifikasi:</span>
            <span className="font-medium">
              {orderData.notificationMethod 
                ? `${orderData.notificationMethod === 'whatsapp' ? 'WhatsApp' : 'Telegram'}: ${orderData.notificationContact}`
                : '-'}
            </span>
          </div>
          <div className="flex justify-between border-t pt-2 mt-2">
            <span className="text-gray-800 font-semibold">Total:</span>
            <span className="font-bold text-lg text-accent-primary">
              {orderData.product?.price || '-'}
            </span>
          </div>
        </div>
      </div>

      {/* QRIS Payment Method */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Metode Pembayaran:</label>
        <div className="border-2 border-gray-200 p-4 rounded-lg bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h6v2H7v-2z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">QRIS</h4>
                <p className="text-xs text-gray-500">Semua E-Wallet & Bank</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-400">OVO</span>
              <span className="text-xs text-gray-400">DANA</span>
              <span className="text-xs text-gray-400">GoPay</span>
              <span className="text-xs text-gray-400">BCA</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handlePayment}
        className="w-full text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all duration-300 hover:opacity-90 transform hover:scale-105 bg-accent-primary"
      >
        Bayar Sekarang via QRIS
      </button>
      
      <button
        onClick={onBack}
        className="w-full mt-3 text-gray-600 font-medium py-2 px-8 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all duration-300"
      >
        Kembali Edit Pesanan
      </button>
    </div>
  )
}