<template>
    <div class="screen-tourist" role="img" :aria-label="`业务实体总量 ${total} 项，SKU 占比 ${skuRatio}%`">
        <div class="top">
            <p class="title">实时游客统计</p>
            <p class="bg"></p>
            <p class="num">业务实体总量<span> {{ total }} </span>项</p>
        </div>
        <div class="people">
            <span v-for="(item, index) in people" :key="index">{{ item }}</span>
            <span class="people-unit">人</span>
        </div>
        <div class="water_box">
            <div class="water_ball" ref="water_ball"></div>
        </div>
    </div>
</template>

<script setup lang="ts" name="screen-tourist">
import { computed, ref, onBeforeUnmount, onMounted } from 'vue'
import * as echarts from '@/domains/dashboard/echarts'
import {
    bindDashboardResize,
    initDashboardChart,
    prefersReducedMotion
} from '@/domains/dashboard/theme'
import { useDashboardData } from '@/domains/dashboard/data'
const summary = useDashboardData().summary.data
const total = computed(() => summary.totalEntities)
const skuRatio = computed(() => Math.round(summary.skus / Math.max(summary.totalEntities, 1) * 100))
const people = ref(String(summary.totalEntities).padStart(6, '0'))
//获取节点实例
const water_ball = ref()
let chart: echarts.ECharts | undefined
let unbindResize: (() => void) | undefined
onMounted(() => {
    //创建图表实例
    chart = initDashboardChart(water_ball.value)

    chart.setOption({
        animation: !prefersReducedMotion(),
        series: [
            {
                type: 'gauge',
                radius: '90%',
                center: ['50%', '50%'],
                startAngle: 90,
                endAngle: -270,
                pointer: { show: false },
                progress: {
                    show: true,
                    roundCap: true,
                    width: 18,
                    itemStyle: { color: '#29fcff', shadowBlur: 12, shadowColor: '#29fcff' }
                },
                axisLine: {
                    lineStyle: {
                        width: 18,
                        color: [[1, '#12375a']]
                    }
                },
                axisTick: { show: false },
                splitLine: { show: false },
                axisLabel: { show: false },
                detail: {
                    offsetCenter: [0, '5%'],
                    formatter: '{value}%',
                    rich: {
                        value: {
                            fontSize: 22,
                            color: '#ffffff',
                            fontWeight: 'bold'
                        }
                    },
                    color: '#ffffff',
                    fontSize: 22
                },
                title: { offsetCenter: [0, '35%'], color: '#edf6ff', fontSize: 16 },
                data: [{
                    value: skuRatio.value,
                    name: 'SKU 占比'
                }]
            }
        ]
    })

    unbindResize = bindDashboardResize(chart)
})
onBeforeUnmount(() => {
    unbindResize?.()
    chart?.dispose()
})
</script>

<style lang="scss" scoped>
.screen-tourist {
    background: url(../../../images/dataScreen-main-lt.png) no-repeat;
    background-size: 100% 100%;
    margin-top: 10px;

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

        .num {
            color: white;
            font-size: 15px;
            float: right;

            span {
                color: #FFD700;
            }
        }
    }

    .people {
        margin-top: 10px;
        display: flex;
        justify-content: center; // 整体居中
        align-items: center;
        gap: 3px;
        padding: 0;
        width: 100%;
        padding-top: 18px;

        span:not(.people-unit) {
            // flex: 0 0 60px; // 固定宽度
            width: 60px;
            height: 60px;
            line-height: 60px;

            background: url('../../../images/total.png') no-repeat center;
            background-size: 100% 100%;

            text-align: center;
            color: #29fcff;
            font-size: 30px;
            font-weight: 500;
            text-shadow: 0 0 6px rgba(41, 252, 255, 0.9);
            box-sizing: border-box;
        }

        .people-unit {
            margin-left: 6px;
            color: #edf6ff;
            font-size: 18px;
            font-weight: 600;
        }
    }

    .water_ball {
        width: 100%;
        height: 250px;
        margin-top: 15px;
    }
}
</style>
