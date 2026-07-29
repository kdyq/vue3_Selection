<template>
    <div class="screen-year" role="img" aria-label="2021年至2023年每月客流量趋势对比，单位为人数">
        <div class="top">
            <p class="title">年度客流量对比</p>
            <p class="bg"></p>
        </div>
        <div class="year-line" ref="year_line"></div>
    </div>
</template>

<script setup lang="ts" name="screen-year">
import { ref, onBeforeUnmount, onMounted } from 'vue';
import * as echarts from '@/domains/dashboard/echarts';
import {
    bindDashboardResize,
    initDashboardChart,
    prefersReducedMotion
} from '@/domains/dashboard/theme'
import { useDashboardData } from '@/domains/dashboard/data'
const year_line = ref<HTMLDivElement>()
let chart: echarts.ECharts | undefined
let unbindResize: (() => void) | undefined
onMounted(() => {
    if (!year_line.value) return
    chart = initDashboardChart(year_line.value)
    const annualTrend = useDashboardData().annualTrend.data

    const option = {
        animation: !prefersReducedMotion(),
        backgroundColor: 'transparent',

        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(6, 18, 55, 0.85)',
            borderColor: '#2f78ff',
            textStyle: {
                color: '#fff'
            },
            axisPointer: {
                type: 'line',
                lineStyle: {
                    color: '#4b8cff'
                }
            }
        },

        legend: {
            right: 28,
            top: 8,
            itemWidth: 18,
            itemHeight: 10,
            textStyle: {
                color: '#fff',
                fontSize: 15
            },
            data: ['SPU 新增']
        },

        grid: {
            left: 48,
            right: 24,
            top: 48,
            bottom: 32
        },

        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: annualTrend.labels,
            axisLine: {
                shou:false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#b8c7ff',
                fontSize: 14
            },
            splitLine: {
                show: false
            }
        },

        yAxis: {
            type: 'value',
            name: '(人数)',
            min: 0,
            max: 600,
            interval: 100,
            nameTextStyle: {
                color: '#fff',
                fontSize: 14,
                padding: [0, 0, 0, -26]
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#b8c7ff',
                fontSize: 15
            },
            splitLine: {
                show:false
            }
        },

        series: [
            {
                name: 'SPU 新增',
                type: 'line',
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 2,
                    color: '#f6a21a'
                },
                areaStyle: {
                    opacity: 0.55,
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(246, 162, 26, 0.85)' },
                        { offset: 1, color: 'rgba(246, 162, 26, 0.08)' }
                    ])
                },
                data: annualTrend.values
            }
        ]
    };

    chart.setOption(option);

    unbindResize = bindDashboardResize(chart)
});
onBeforeUnmount(() => {
    unbindResize?.()
    chart?.dispose()
})
</script>

<style scoped lang="scss">
.screen-year {
    width: 100%;
    height: 330px;
    background: url(../../../images/dataScreen-main-rc.png) no-repeat;
    background-size: 100% 100%;
    margin: 25px 0;

    .top {
        margin-left: 20px;

        .title {
            color: white;
            font-size: 20px;
        }

        .bg {
            width: 68px;
            height: 7px;
            background: url(../../../images/dataScreen-title.png) no-repeat;
            background-size: 100% 100%;
            margin-top: 10px;
        }
    }

    .year-line {
        width: 100%;
        height: 260px;
        margin: 0 auto;
    }
}
</style>
