export type PredictionStatus = 'pending' | 'win' | 'loss' | 'push' | 'void'

export type SportType = 'NBA' | 'WNBA' | 'World Cup' | 'CS2' | 'LoL' | 'Tennis'

export type Language = 'zh' | 'en'

export type Theme = 'light' | 'dark' | 'system'

export interface Prediction {
  id: string
  date: string
  expert: string
  sportType: SportType
  matchName?: string
  prediction: string
  status: PredictionStatus
  notes?: string
  createdAt: number
  verifiedAt?: number
}

export interface AppSettings {
  id: 'default'
  experts: string[]
  theme: Theme
  language: Language
  lastExpert?: string
}

export interface WinRateStats {
  wins: number
  losses: number
  pushes: number
  pending: number
  void: number
  total: number
  rate: number | null
}

export type DateRange = '7d' | '30d' | 'all' | 'custom'

export interface StatsFilter {
  dateRange: DateRange
  customStart?: string
  customEnd?: string
  expert?: string
  sportType?: SportType
}