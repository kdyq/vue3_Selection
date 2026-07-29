import * as echarts from './echarts'

export const dashboardPalette = {
  background: '#07182d',
  panel: '#0c2442',
  panelRaised: '#102f53',
  brand: '#2f7df4',
  cyan: '#69d2ff',
  cyanStrong: '#22b8e6',
  amber: '#e9a34b',
  success: '#52c691',
  danger: '#ef6d6d',
  text: '#edf6ff',
  textMuted: '#9eb8d4',
  grid: 'rgba(105, 210, 255, 0.14)',
}

const themeName = 'selection-blueprint'

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

echarts.registerTheme(themeName, {
  color: [
    dashboardPalette.brand,
    dashboardPalette.cyan,
    dashboardPalette.amber,
    dashboardPalette.success,
    dashboardPalette.cyanStrong,
    dashboardPalette.danger,
  ],
  backgroundColor: 'transparent',
  textStyle: {
    color: dashboardPalette.text,
    fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  legend: {
    textStyle: {
      color: dashboardPalette.textMuted,
    },
  },
  categoryAxis: {
    axisLine: { lineStyle: { color: dashboardPalette.grid } },
    axisLabel: { color: dashboardPalette.textMuted },
  },
  valueAxis: {
    axisLine: { lineStyle: { color: dashboardPalette.grid } },
    axisLabel: { color: dashboardPalette.textMuted },
    splitLine: { lineStyle: { color: dashboardPalette.grid } },
  },
})

export function initDashboardChart(element: HTMLElement) {
  return echarts.init(element, themeName)
}

export function bindDashboardResize(chart: echarts.ECharts) {
  let frame = 0
  const resize = () => {
    if (frame) return
    frame = window.requestAnimationFrame(() => {
      frame = 0
      chart.resize()
    })
  }
  window.addEventListener('resize', resize)
  return () => {
    window.removeEventListener('resize', resize)
    if (frame) window.cancelAnimationFrame(frame)
  }
}
