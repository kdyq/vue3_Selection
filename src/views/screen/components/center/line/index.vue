<template>
    <div class="line-box" role="img" aria-label="未来30天游客量趋势，纵轴单位为访问人次">
        <div class="top">
            <p class="title">未来30天游客量趋势图</p>
            <p class="bg"></p>
        </div>
        <div class="line" ref="line"></div>
    </div>
</template>

<script setup lang="ts" name="screen-line">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from '@/domains/dashboard/echarts'
import {
    bindDashboardResize,
    initDashboardChart,
    prefersReducedMotion
} from '@/domains/dashboard/theme'
import { useDashboardData } from '@/domains/dashboard/data'

const line = ref<HTMLDivElement>()
let myChart: echarts.ECharts | null = null
let unbindResize: (() => void) | undefined

onMounted(() => {
    if (!line.value) return

    myChart = initDashboardChart(line.value)

    const trend = useDashboardData().futureTrend.data
    const xData = trend.labels
    const yData = trend.values

    const option: echarts.EChartsOption = {
        animation: !prefersReducedMotion(),
        grid: {
            left: 45,
            right: 18,
            top: 20,
            bottom: 25
        },

        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(19, 105, 178, 0.85)',
            borderColor: '#2ec7ff',
            borderWidth: 1,
            padding: [10, 14],
            textStyle: {
                color: '#fff',
                fontSize: 15
            },
            axisPointer: {
                type: 'line',
                lineStyle: {
                    color: '#6f8fdc',
                    width: 1,
                    type: 'dashed'
                }
            },
            formatter(params: any) {
                const item = params[0]
                return `${item.axisValue} | ${item.data} 人次访问`
            }
        },

        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: xData,
            axisTick: {
                show: false
            },
            axisLine: {
                show: false
            },
            axisLabel: {
                color: '#b8d8ff',
                fontSize: 15,
                interval: 1
            },
            splitLine: {
                show: false
            }
        },

        yAxis: {
            type: 'value',
            min: 0,
            max: 21000,
            interval: 3000,
            name: '访问量',
            nameTextStyle: {
                color: '#b8d8ff',
                fontSize: 12,
                padding: [0, 0, 5, -20]
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#b8d8ff',
                fontSize: 15,
                formatter(value: number | string) {
                    const num = Number(value)

                    if (num >= 10000) {
                        return `${(num / 10000).toFixed(1)}w`
                    }

                    return `${num}`
                }
            },
            splitLine: {
                show: false
            }
        },

        series: [
            {
                name: '游客量',
                type: 'line',
                data: yData,
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    width: 1,
                    color: '#69d2ff'
                },
                areaStyle: {
                    opacity: 1,
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                            offset: 0,
                            color: 'rgba(47, 125, 244, 0.72)'
                        },
                        {
                            offset: 0.55,
                            color: 'rgba(34, 184, 230, 0.28)'
                        },
                        {
                            offset: 1,
                            color: 'rgba(26, 46, 91, 0.08)'
                        }
                    ])
                },
                emphasis: {
                    focus: 'series',
                    itemStyle: {
                        color: '#fff',
                        borderColor: '#e9a34b',
                        borderWidth: 2
                    }
                }
            }
        ]
    }

    myChart.setOption(option)

    unbindResize = bindDashboardResize(myChart)
})

onBeforeUnmount(() => {
    unbindResize?.()
    myChart?.dispose()
})
</script>

<style scoped lang="scss">
.line-box {
    width: 100%;
    height: 100%;
    background: url(../../../images/dataScreen-main-cb.png) no-repeat;
    background-size: 100% 100%;

    .top {
        margin-left: 20px;
        padding-top: 6px;

        .title {
            color: white;
            font-size: 20px;
            font-weight: 700;
            margin: 0;
        }

        .bg {
            width: 68px;
            height: 7px;
            background: url(../../../images/dataScreen-title.png) no-repeat;
            background-size: 100% 100%;
            margin-top: 4px;
        }
    }

    .line {
        width: 100%;
        height: calc(100% - 48px);
    }
}
</style>
