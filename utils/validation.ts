import { OrderData, ValidationResult } from '@/types'

export function validateBackupCode(value: string): boolean {
  const cleanValue = value.replace(/\s/g, '')
  return cleanValue.length === 9 && /^[a-zA-Z0-9]{9}$/.test(cleanValue)
}

export function validateUsername(value: string): boolean {
  return value.trim() !== '' && !value.includes('@')
}

export function validateAllFields(orderData: OrderData): ValidationResult {
  const productValid = orderData.product !== null
  const usernameValid = validateUsername(orderData.username)
  const passwordValid = orderData.password.trim() !== ''
  const backupCode1Valid = validateBackupCode(orderData.backupCodes[0])
  const backupCode2Valid = validateBackupCode(orderData.backupCodes[1])
  const backupCode3Valid = validateBackupCode(orderData.backupCodes[2])
  
  let notificationValid = false
  if (orderData.notificationMethod) {
    notificationValid = orderData.notificationContact.trim() !== ''
  }
  
  const allCheckboxesChecked = 
    orderData.requirements.playedFortyMinutes &&
    orderData.requirements.playedThreeGames &&
    orderData.requirements.acceptedTerms

  const allValid = 
    productValid &&
    usernameValid &&
    passwordValid &&
    backupCode1Valid &&
    backupCode2Valid &&
    backupCode3Valid &&
    notificationValid &&
    allCheckboxesChecked

  return {
    allValid,
    productValid,
    usernameValid,
    passwordValid,
    backupCode1Valid,
    backupCode2Valid,
    backupCode3Valid,
    notificationValid,
    allCheckboxesChecked,
  }
}

export function cleanBackupCodeInput(value: string): string {
  return value.replace(/\s/g, '')
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }
    
    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}