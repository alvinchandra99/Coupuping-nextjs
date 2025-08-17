'use client'

import { useState } from 'react'
import { HiOutlineChat } from 'react-icons/hi'
import { FiSend } from 'react-icons/fi'

interface OrderConfirmationProps {
  notificationMethod: 'whatsapp' | 'telegram' | null
  notificationContact: string
  requirements: {
    playedFortyMinutes: boolean
    playedThreeGames: boolean
    acceptedTerms: boolean
  }
  onUpdateNotificationMethod: (method: 'whatsapp' | 'telegram') => void
  onUpdateNotificationContact: (contact: string) => void
  onUpdateRequirements: (requirements: {
    playedFortyMinutes: boolean
    playedThreeGames: boolean
    acceptedTerms: boolean
  }) => void
  onConfirmOrder: () => void
  isValid: boolean
  openModal: (title: string, content: string) => void
}

export default function OrderConfirmation({
  notificationMethod,
  notificationContact,
  requirements,
  onUpdateNotificationMethod,
  onUpdateNotificationContact,
  onUpdateRequirements,
  onConfirmOrder,
  isValid,
  openModal,
}: OrderConfirmationProps) {
  const [autoCheckText, setAutoCheckText] = useState('Ceklis Semua')

  const handleAutoCheck = () => {
    const allChecked = requirements.playedFortyMinutes && 
                      requirements.playedThreeGames && 
                      requirements.acceptedTerms

    if (allChecked) {
      onUpdateRequirements({
        playedFortyMinutes: false,
        playedThreeGames: false,
        acceptedTerms: false,
      })
      setAutoCheckText('Ceklis Semua')
    } else {
      onUpdateRequirements({
        playedFortyMinutes: true,
        playedThreeGames: true,
        acceptedTerms: true,
      })
      setAutoCheckText('Unceklis Semua')
    }
  }

  const getSyaratKetentuanContent = () => {
    return `
      <div class="highlight-warning">
        <h4 class="font-heading">📋 Disclaimer</h4>
        <p>Copuping adalah platform independen yang menyediakan jasa bantu top up saldo Robux atas permintaan pengguna. Kami tidak berafiliasi, tidak bekerja sama, dan tidak mewakili Roblox Corporation dalam bentuk apa pun.</p>
        <p class="mt-2">Seluruh merek dagang, logo, dan hak cipta yang terkait dengan Roblox merupakan milik resmi Roblox Corporation.</p>
        <p class="mt-2">Dengan menggunakan layanan Copuping, pengguna memahami bahwa segala risiko akibat perubahan kebijakan Roblox, bukan merupakan tanggung jawab Copuping.</p>
      </div>

      <div class="highlight-warning">
        <h4 class="font-heading">🆕 Ketentuan Khusus untuk Akun Baru</h4>
        <p>Berlaku untuk akun Roblox yang baru dibuat agar proses top up dapat berjalan lancar:</p>
        <ul>
          <li><strong>1.</strong> Akun harus sudah <strong>dimainkan minimal 3 game berbeda.</strong></li>
          <li><strong>2.</strong> Salah satu game harus <strong>dimainkan minimal 40 menit nonstop</strong> (tanpa keluar dari game).</li>
        </ul>
      </div>

      <div class="highlight-important">
        <h4 class="font-heading">❌ Jika Top Up Gagal</h4>
        <p>Jika top up gagal, maka langkah-langkah berikut harus dipatuhi:</p>
        <ul>
          <li><strong>1.</strong> Harap bermain seperti biasa terlebih dahulu, lalu coba ulang top up setelah 24 jam dari percobaan terakhir.</li>
          <li><strong>2.</strong> <strong>Pengajuan refund hanya dapat dilakukan apabila sudah melakukan percobaan ulang setelah 24 jam dan hasilnya tetap gagal.</strong></li>
          <li><strong>3.</strong> Jika top up tetap gagal setelah percobaan ulang, maka akun harus puasa top up dari toko mana pun selama 1 minggu penuh sebelum mencoba kembali di Copuping.</li>
        </ul>
      </div>
    `
  }

  return (
    <div>
      <h3 className="font-heading text-lg font-semibold mb-3">
        <span className="px-2 py-1 rounded-md mr-2 text-white bg-accent-tertiary">3</span>
        Konfirmasi Pesanan
      </h3>
      
      {/* Notification Method Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Pilih Metode Notifikasi:</label>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div
            onClick={() => onUpdateNotificationMethod('whatsapp')}
            className={`notification-card ${
              notificationMethod === 'whatsapp' ? 'selected-card' : ''
            }`}
          >
            <HiOutlineChat className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <span className="block font-medium">WhatsApp</span>
          </div>
          <div
            onClick={() => onUpdateNotificationMethod('telegram')}
            className={`notification-card ${
              notificationMethod === 'telegram' ? 'selected-card' : ''
            }`}
          >
            <FiSend className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <span className="block font-medium">Telegram</span>
          </div>
        </div>
      </div>

      {/* WhatsApp Input */}
      {notificationMethod === 'whatsapp' && (
        <div className="mb-4">
          <input
            type="text"
            value={notificationContact}
            onChange={(e) => onUpdateNotificationContact(e.target.value)}
            placeholder="Nomor WhatsApp (contoh: +628123456789)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent transition"
          />
          <p className="text-xs text-gray-500 mt-1">
            ⚠️ Pastikan WhatsApp aktif untuk menerima notifikasi konfirmasi pesanan
          </p>
        </div>
      )}

      {/* Telegram Input */}
      {notificationMethod === 'telegram' && (
        <div className="mb-4">
          <input
            type="text"
            value={notificationContact}
            onChange={(e) => onUpdateNotificationContact(e.target.value)}
            placeholder="Username/ID Telegram (contoh: @username atau +62123456789)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent transition"
          />
          <p className="text-xs text-gray-500 mt-1">
            ⚠️ Pastikan Telegram aktif untuk menerima notifikasi konfirmasi pesanan
          </p>
        </div>
      )}

      {/* Requirements Checklist */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-heading text-sm font-semibold text-gray-700">
            Konfirmasi Persyaratan:
          </h4>
          <button
            onClick={handleAutoCheck}
            className="text-xs px-3 py-1 rounded-full border border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-white transition-colors"
          >
            {autoCheckText}
          </button>
        </div>
        <div className="space-y-2 text-sm">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={requirements.playedFortyMinutes}
              onChange={(e) => onUpdateRequirements({
                ...requirements,
                playedFortyMinutes: e.target.checked
              })}
              className="mt-1 mr-3 rounded border-gray-300 text-accent-primary focus:ring-accent-primary"
            />
            <span className="text-gray-600">
              Saya telah memainkan setidaknya satu game selama lebih dari 40 menit.
            </span>
          </label>
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={requirements.playedThreeGames}
              onChange={(e) => onUpdateRequirements({
                ...requirements,
                playedThreeGames: e.target.checked
              })}
              className="mt-1 mr-3 rounded border-gray-300 text-accent-primary focus:ring-accent-primary"
            />
            <span className="text-gray-600">
              Saya telah bermain minimal 3 game yang berbeda.
            </span>
          </label>
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={requirements.acceptedTerms}
              onChange={(e) => onUpdateRequirements({
                ...requirements,
                acceptedTerms: e.target.checked
              })}
              className="mt-1 mr-3 rounded border-gray-300 text-accent-primary focus:ring-accent-primary"
            />
            <span className="text-gray-600">
              Saya telah membaca dan menyetujui{' '}
              <button
                onClick={() => openModal('Syarat & Ketentuan Layanan Copuping', getSyaratKetentuanContent())}
                className="text-accent-primary hover:underline font-medium"
              >
                Syarat & Ketentuan Copuping
              </button>
              .
            </span>
          </label>
        </div>
      </div>

      <button
        onClick={onConfirmOrder}
        disabled={!isValid}
        className={`w-full text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all duration-300 ${
          isValid
            ? 'bg-accent-primary hover:opacity-90 transform hover:scale-105'
            : 'bg-gray-400 cursor-not-allowed opacity-50'
        }`}
      >
        Konfirmasi Pesanan
      </button>
    </div>
  )
}