import { beforeEach, describe, expect, it } from 'vitest'

import {
  applyDarkMode,
  applyThemeColor,
  DEFAULT_THEME_COLOR,
  THEME_COLOR_KEY,
} from './theme'

describe('theme preferences', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.documentElement.removeAttribute('style')
  })

  it('applies an approved brand color and its Element Plus states', () => {
    expect(applyThemeColor('#168358')).toBe('#168358')
    expect(document.documentElement.style.getPropertyValue('--el-color-primary')).toBe('#168358')
    expect(document.documentElement.style.getPropertyValue('--el-color-primary-light-5')).toMatch(/^rgb\(/)
    expect(document.documentElement.style.getPropertyValue('--el-color-primary-dark-2')).toMatch(/^rgb\(/)
    expect(document.documentElement.style.getPropertyValue('--color-brand-hover')).toMatch(/^rgb\(/)
    expect(document.documentElement.style.getPropertyValue('--color-brand-soft')).toMatch(/^rgb\(/)
  })

  it('rejects arbitrary or translucent colors', () => {
    expect(applyThemeColor('rgba(255, 255, 255, 0.1)')).toBe(DEFAULT_THEME_COLOR)
    expect(applyThemeColor(null)).toBe(DEFAULT_THEME_COLOR)
    expect(localStorage.getItem(THEME_COLOR_KEY)).toBe(DEFAULT_THEME_COLOR)
  })

  it('persists dark mode on the document root', () => {
    expect(applyDarkMode(true)).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
