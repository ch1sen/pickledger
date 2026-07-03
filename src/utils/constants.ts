import type { SportType } from '../types'

export const SPORT_TYPES: SportType[] = [
  'NBA',
  'WNBA',
  'World Cup',
  'CS2',
  'LoL',
  'Tennis',
]

export const SPORT_EMOJI: Record<SportType, string> = {
  NBA: '🏀',
  WNBA: '🏀',
  'World Cup': '⚽',
  CS2: '🎯',
  LoL: '🎮',
  Tennis: '🎾',
}

export const DEFAULT_SETTINGS = {
  id: 'default' as const,
  experts: [] as string[],
  theme: 'system' as const,
  language: 'zh' as const,
  lastExpert: undefined as string | undefined,
}