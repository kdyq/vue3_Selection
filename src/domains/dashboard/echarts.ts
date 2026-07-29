import {
  BarChart,
  CustomChart,
  EffectScatterChart,
  GaugeChart,
  LineChart,
  LinesChart,
  MapChart,
  PieChart,
  ScatterChart,
} from 'echarts/charts'
import {
  GeoComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import {
  graphic,
  init,
  registerMap,
  registerTheme,
  use,
} from 'echarts/core'
import type {
  EChartsType,
  EChartsCoreOption,
} from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

use([
  BarChart,
  CustomChart,
  EffectScatterChart,
  GaugeChart,
  LineChart,
  LinesChart,
  MapChart,
  PieChart,
  ScatterChart,
  GeoComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  CanvasRenderer,
])

export { graphic, init, registerMap, registerTheme }
export type ECharts = EChartsType
export type EChartsOption = EChartsCoreOption
