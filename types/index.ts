export interface Product {
  id: string
  name: string
  price: string
  amount: string
  badge?: {
    text: string
    color: string
  }
}

export interface OrderData {
  product: Product | null
  username: string
  password: string
  backupCodes: [string, string, string]
  notificationMethod: 'whatsapp' | 'telegram' | null
  notificationContact: string
  requirements: {
    playedFortyMinutes: boolean
    playedThreeGames: boolean
    acceptedTerms: boolean
  }
}

export interface OrderSummary {
  orderId: string
  product: string
  username: string
  notification: string
  total: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
}

export interface ModalContent {
  title: string
  content: string
}

export interface TestimonialSlide {
  id: number
  tweets: Array<{
    id: string
    author: string
    handle: string
    content: string
    date: string
    imageUrl?: string
  }>
}

export interface ValidationResult {
  allValid: boolean
  productValid: boolean
  usernameValid: boolean
  passwordValid: boolean
  backupCode1Valid: boolean
  backupCode2Valid: boolean
  backupCode3Valid: boolean
  notificationValid: boolean
  allCheckboxesChecked: boolean
}

export interface RobloxUsernameCheckResult {
  exists: boolean
  username?: string
  error?: string
}