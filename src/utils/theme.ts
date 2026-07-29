export const THEME_COLOR_KEY = 'theme-color'
export const DARK_MODE_KEY = 'dark-mode'
export const DEFAULT_THEME_COLOR = '#2f7df4'

export const approvedThemeColors = [
  '#2f7df4',
  '#2764c7',
  '#168358',
  '#3776a8',
  '#7a5bc7',
  '#c65a2e',
]

function storedThemeColor() {
  const value = localStorage.getItem(THEME_COLOR_KEY)?.toLowerCase()
  return value && approvedThemeColors.includes(value) ? value : DEFAULT_THEME_COLOR
}

export function applyThemeColor(color: string | null | undefined = storedThemeColor()) {
  const normalizedColor = typeof color === 'string' ? color.toLowerCase() : ''
  const safeColor = approvedThemeColors.includes(normalizedColor) ? normalizedColor : DEFAULT_THEME_COLOR
  const mix = (target: number, weight: number) => {
    const channels = safeColor.slice(1).match(/.{2}/g)?.map(value => Number.parseInt(value, 16)) ?? [47, 125, 244]
    return `rgb(${channels.map(channel => Math.round(channel + (target - channel) * weight)).join(', ')})`
  }
  document.documentElement.style.setProperty('--el-color-primary', safeColor)
  document.documentElement.style.setProperty('--el-color-primary-light-3', mix(255, 0.3))
  document.documentElement.style.setProperty('--el-color-primary-light-5', mix(255, 0.5))
  document.documentElement.style.setProperty('--el-color-primary-light-7', mix(255, 0.7))
  document.documentElement.style.setProperty('--el-color-primary-light-8', mix(255, 0.8))
  document.documentElement.style.setProperty('--el-color-primary-light-9', mix(255, 0.9))
  document.documentElement.style.setProperty('--el-color-primary-dark-2', mix(0, 0.2))
  document.documentElement.style.setProperty('--color-brand', safeColor)
  const dark = document.documentElement.classList.contains('dark')
  document.documentElement.style.setProperty('--color-brand-hover', dark ? mix(255, 0.2) : mix(0, 0.12))
  document.documentElement.style.setProperty('--color-brand-soft', dark ? mix(0, 0.72) : mix(255, 0.88))
  localStorage.setItem(THEME_COLOR_KEY, safeColor)
  return safeColor
}

export function applyDarkMode(enabled = localStorage.getItem(DARK_MODE_KEY) === 'true') {
  document.documentElement.classList.toggle('dark', enabled)
  applyThemeColor(storedThemeColor())
  localStorage.setItem(DARK_MODE_KEY, String(enabled))
  return enabled
}

export function initializeTheme() {
  return {
    color: applyThemeColor(),
    dark: applyDarkMode(),
  }
}
