<template>
    <div class="age-box" role="img" aria-label="年龄比例：10岁以下16%，10至18岁8%，18至30岁12%，30至40岁24%，40至60岁20%，60岁以上20%">
        <div class="top">
            <p class="title">年龄比例</p>
            <p class="bg"></p>
        </div>
        <div class="pie" ref="pie"></div>
    </div>

</template>

<script setup lang="ts" name="screen-age">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from '@/domains/dashboard/echarts'
import {
    bindDashboardResize,
    dashboardPalette,
    initDashboardChart,
    prefersReducedMotion
} from '@/domains/dashboard/theme'
import { useDashboardData } from '@/domains/dashboard/data'

const pie = ref<HTMLDivElement>()
let chart: echarts.ECharts | null = null
let unbindResize: (() => void) | undefined
onMounted(() => {
    if (!pie.value) return
    chart = initDashboardChart(pie.value)
    const ageData = useDashboardData().age.data.map(item => ({ value: item.value, name: item.label }))

    const colorList = [
        dashboardPalette.amber,
        dashboardPalette.danger,
        dashboardPalette.cyanStrong,
        dashboardPalette.brand,
        dashboardPalette.cyan,
        dashboardPalette.success
    ]

    const option = {
        animation: !prefersReducedMotion(),
        color: colorList,
        tooltip: {
            trigger: 'item',
            formatter: '{b}：{d}%'
        },
        legend: {
            orient: 'vertical',
            right: 20,
            top: 'center',
            itemWidth: 20,
            itemHeight: 20,
            itemGap: 12,
            icon: 'roundRect',
            textStyle: {
                color: '#fff',
                fontSize: 16,
                rich: {
                    name: {
                        width: 70,
                        color: '#fff',
                        fontSize: 16
                    },
                    value: {
                        width: 35,
                        align: 'right',
                        color: '#fff',
                        fontSize: 15
                    }
                }
            },
            formatter(name: string) {
                const item = ageData.find(item => item.name === name)
                return `{name|${name}}{value|${item?.value}%}`
            }
        },
        graphic: {
            elements: [
                {
                    type: 'text',
                    left: '34%',
                    top: '48%',
                    style: {
                        text: '本日总数',
                        fill: '#9fa8da',
                        fontSize: 15,
                        textAlign: 'center',
                        textVerticalAlign: 'middle'
                    }
                }
            ]
        },
        series: [
            {
                name: '年龄比例',
                type: 'pie',
                radius: ['35%', '90%'],
                center: ['40%', '52%'],
                avoidLabelOverlap: false,
                padAngle: 2,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#10145a',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{d}%',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 'bold'
                },
                emphasis: {
                    scale: true,
                    scaleSize: 8,
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.35)'
                    }
                },
                labelLine: {
                    show: false
                },
                data: ageData
            }
        ]
    }
    chart.setOption(option)
    unbindResize = bindDashboardResize(chart)
})

onBeforeUnmount(() => {
    unbindResize?.()
    chart?.dispose()
    chart = null
})
</script>

<style lang="scss" scoped>
.age-box {
    width: 100%;
    height: 100%;
    background: url(../../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;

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

    .pie {
        width: 100%;
        height: 230px;
    }
}
</style>
