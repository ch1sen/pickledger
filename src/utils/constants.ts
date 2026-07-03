export const DEFAULT_SPORT_TYPES = [
  'NBA',
  'WNBA',
  'World Cup',
  'CS2',
  'LoL',
  'Tennis',
]

export const SPORT_EMOJI: Record<string, string> = {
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
  sportTypes: [...DEFAULT_SPORT_TYPES],
  theme: 'system' as const,
  language: 'zh' as const,
  lastExpert: undefined as string | undefined,
}