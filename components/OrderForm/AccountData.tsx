'use client'

import { useState, useEffect } from 'react'
import { validateUsername, validateBackupCode, cleanBackupCodeInput, debounce } from '@/utils/validation'
import { RobloxUsernameCheckResult } from '@/types'

interface AccountDataProps {
  username: string
  password: string
  backupCodes: [string, string, string]
  onUpdateUsername: (username: string) => void
  onUpdatePassword: (password: string) => void
  onUpdateBackupCodes: (codes: [string, string, string]) => void
  openModal: (title: string, content: string) => void
}

export default function AccountData({
  username,
  password,
  backupCodes,
  onUpdateUsername,
  onUpdatePassword,
  onUpdateBackupCodes,
  openModal,
}: AccountDataProps) {
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'loading' | 'valid' | 'invalid'>('idle')
  const [usernameMessage, setUsernameMessage] = useState('')
  const [showBackupCodeError, setShowBackupCodeError] = useState(false)

  const checkRobloxUsername = async (username: string): Promise<RobloxUsernameCheckResult> => {
    try {
      const response = await fetch(`/api/check-roblox-username?username=${encodeURIComponent(username)}`)
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error checking username:', error)
      return { error: 'Network error', exists: false }
    }
  }

  const debouncedUsernameCheck = debounce(async (username: string) => {
    if (!username || username.includes('@')) {
      setUsernameStatus('idle')
      return
    }

    setUsernameStatus('loading')
    const result = await checkRobloxUsername(username)

    if (result.error) {
      setUsernameStatus('invalid')
      setUsernameMessage('Error checking username')
    } else if (result.exists) {
      setUsernameStatus('valid')
      setUsernameMessage(`Username found: ${result.username}`)
    } else {
      setUsernameStatus('invalid')
      setUsernameMessage('Username not found')
    }
  }, 1000)

  useEffect(() => {
    debouncedUsernameCheck(username)
  }, [username])

  const handleBackupCodeChange = (index: number, value: string) => {
    const cleanValue = cleanBackupCodeInput(value)
    const newCodes = [...backupCodes] as [string, string, string]
    newCodes[index] = cleanValue
    onUpdateBackupCodes(newCodes)
    setShowBackupCodeError(false)
  }

  const handleBackupCodeBlur = () => {
    const hasInvalidCode = backupCodes.some(
      code => code.trim() !== '' && !validateBackupCode(code)
    )
    setShowBackupCodeError(hasInvalidCode)
  }

  const getBackupCodeTutorial = () => {
    return `
      <div class="text-center">
        <div class="bg-gray-100 rounded-lg p-6 mb-4">
          <h4 class="font-heading text-lg font-semibold mb-4">Video Tutorial</h4>
          <p class="text-gray-600 mb-4">Tonton video tutorial lengkap cara mendapatkan Backup Code</p>
          <div class="bg-black rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="315"
              src="https://www.youtube.com/embed/55xW_IDJODE"
              title="Tutorial Backup Code Roblox"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
              class="w-full aspect-video">
            </iframe>
          </div>
        </div>
        <p class="text-sm text-yellow-700 bg-yellow-100 border border-yellow-300 rounded-lg p-3">
          <strong>Penting:</strong> Backup Code diperlukan untuk mempercepat dan mempermudah proses top up. 
          Pastikan Anda mengikuti tutorial dengan benar. Anda bisa menggantinya setelah topup berhasil.
        </p>
      </div>
    `
  }

  const getForgotPasswordContent = () => {
    return `
      <div class="space-y-4">
        <div class="flex items-start">
          <div class="text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold mr-4 bg-accent-secondary">1</div>
          <div>
            <p class="font-medium">Kunjungi <a href="https://www.roblox.com/login" target="_blank" class="text-blue-600 hover:underline">website resmi</a></p>
          </div>
        </div>
        <div class="flex items-start">
          <div class="text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold mr-4 bg-accent-secondary">2</div>
          <div>
            <p class="font-medium">Klik "Forgot Password or Username?"</p>
          </div>
        </div>
        <div class="flex items-start">
          <div class="text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold mr-4 bg-accent-secondary">3</div>
          <div>
            <p class="font-medium">Ikuti langkah yang diarahkan langsung dari website.</p>
          </div>
        </div>
      </div>
    `
  }

  return (
    <div>
      <h3 className="font-heading text-lg font-semibold mb-3">
        <span className="px-2 py-1 rounded-md mr-2 text-white bg-accent-tertiary">2</span>
        Masukkan Data Akun
      </h3>
      <div className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={username}
            onChange={(e) => onUpdateUsername(e.target.value)}
            placeholder="Username/Email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent transition pr-10"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {usernameStatus === 'loading' && (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600" />
            )}
            {usernameStatus === 'valid' && (
              <span className="text-green-500">✓</span>
            )}
            {usernameStatus === 'invalid' && (
              <span className="text-red-500">✗</span>
            )}
          </div>
        </div>
        {usernameMessage && (
          <div className={`text-sm mt-1 ${usernameStatus === 'valid' ? 'text-green-600' : 'text-red-600'}`}>
            {usernameMessage}
          </div>
        )}
        
        <input
          type="password"
          value={password}
          onChange={(e) => onUpdatePassword(e.target.value)}
          placeholder="Password"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent transition"
        />
        
        <button
          onClick={() => openModal('Tutorial Mengganti Password Roblox', getForgotPasswordContent())}
          className="text-xs text-blue-500 hover:underline mt-1 inline-block"
        >
          Lupa password/username?
        </button>
        
        <div>
          <div className="grid grid-cols-3 gap-2 mb-2">
            {backupCodes.map((code, index) => (
              <input
                key={index}
                type="text"
                value={code}
                onChange={(e) => handleBackupCodeChange(index, e.target.value)}
                onBlur={handleBackupCodeBlur}
                placeholder={`Backup Code ${index + 1}`}
                maxLength={9}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent transition"
              />
            ))}
          </div>
          {showBackupCodeError && (
            <div className="text-red-600 text-sm mt-1">
              Backup code salah
            </div>
          )}
          <button
            onClick={() => openModal('Cara mendapatkan Backup Code', getBackupCodeTutorial())}
            className="text-xs text-blue-500 hover:underline mt-1 inline-block"
          >
            Cara mendapatkan Backup Code
          </button>
        </div>
      </div>
    </div>
  )
}