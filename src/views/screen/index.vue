<template>
    <main class="container" aria-labelledby="screen-title">
        <p class="screen-summary sr-only">演示运营态势：包含游客总量、性别和年龄比例、区域客流、未来趋势、热门排行、年度对比与预约渠道。</p>
        <div v-if="loading" class="screen-state">正在加载运营数据…</div>
        <div v-else-if="error" class="screen-state screen-state--error">
            <p>{{ error }}</p>
            <button type="button" @click="loadDashboard">重新加载</button>
        </div>
        <div v-else-if="dashboardData" class="screen" ref="screen">
            <div class="data-provenance">
                数据库指标 + 标记演示维度 · 更新于 {{ updatedAt }} · {{ dashboardData.meta.cacheHit ? '缓存命中' : '实时聚合' }}
            </div>
            <div class="screen-header">
                <Top></Top>
            </div>
            <div class="bottom">
                <div class="left">
                    <!-- 游客组件 -->
                    <Tourist></Tourist>
                    <!-- 性别组件 -->
                    <Sex ></Sex>
                    <!-- 年龄组件 -->
                    <Age ></Age>
                </div>
                <div class="content">
                    <Map class="map"></Map>
                    <Line class="line" ></Line>
                </div>
                <div class="right">
                    <Rank class="rank"></Rank>
                    <Year class="year"></Year>
                    <Counter class="counter"></Counter>
                </div>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts" name="screen">
import { computed, provide, ref, onMounted, onUnmounted, nextTick } from 'vue'
import Top from './components/top/index.vue'
import Tourist from './components/left/tourist/index.vue'
import Sex from './components/left/sex/index.vue'
import Age from './components/left/age/index.vue'
import Map from './components/center/map/index.vue'
import Line from './components/center/line/index.vue'
import Rank from './components/right/rank/index.vue'
import Year from './components/right/year/index.vue'
import Counter from './components/right/counter/index.vue'
import { dashboardDataKey, reqDashboardOverview, type DashboardData } from '@/domains/dashboard/data'
const screen = ref()
const dashboardData = ref<DashboardData | null>(null)
const loading = ref(true)
const error = ref('')
provide(dashboardDataKey, dashboardData)
const updatedAt = computed(() => dashboardData.value ? new Date(dashboardData.value.meta.updatedAt).toLocaleString() : '')
let timer: ReturnType<typeof setTimeout> | null = null

// 缩放函数
function getScale(w = 1920, h = 1080) {
    const ww = window.innerWidth / w
    const hh = window.innerHeight / h
    return ww < hh ? ww : hh
}

// 应用缩放
function applyScale() {
    if (screen.value) {
        screen.value.style.transform = `scale(${getScale()}) translate(-50%, -50%)`
    }
}

// 带防抖的 resize 处理
function handleResize() {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
        applyScale()
    }, 300)
}

const loadDashboard = async () => {
    loading.value = true
    error.value = ''
    try {
        dashboardData.value = (await reqDashboardOverview()).data
        loading.value = false
        await nextTick()
        applyScale()
    } catch {
        error.value = '运营数据加载失败，请检查服务后重试。'
    } finally {
        loading.value = false
    }
}
onMounted(() => {
    loadDashboard()
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    if (timer) clearTimeout(timer)
})
</script>

<style scoped lang="scss">
.container {
    width: 100vw;
    height: 100vh;
    background:
        radial-gradient(circle at 50% 28%, rgb(47 125 244 / 24%), transparent 34%),
        linear-gradient(145deg, #061427, #081d35 54%, #061427);
    overflow: hidden;

    .screen {
        position: fixed;
        width: 1920px;
        height: 1080px;
        left: 50%;
        top: 50%;
        transform-origin: left top;

        .screen-header {
            width: 100%;
            height: 76px;
            position: relative;
            z-index: 30;
        }

        .bottom {
            display: flex;
            gap: 20px;
            width: 100%;
            height: 1004px;
            position: relative;
            overflow: hidden;
            box-sizing: border-box;

            .left {
                flex: 1;
                height: 1004px;
                display: flex;
                flex-direction: column;
                position: relative;
                z-index: 20;
            }

            .content {
                flex: 2.6; // 原来是 2，调大
                height: 1004px;
                display: flex;
                flex-direction: column;
                position: relative;
                z-index: 5;
                overflow: hidden;

                .map {
                    flex: 4; // 可以稍微大一点
                    width: 100%;
                    min-height: 0;
                    pointer-events: auto;
                    position: relative;
                    z-index: 5;
                }

                .line {
                    flex: 1.1;
                    width: 100%;
                    min-height: 0;
                    position: relative;
                    z-index: 6;
                }
            }

            .right {
                flex: 1;
                height: 1004px;
                display: flex;
                flex-direction: column;
                position: relative;
                z-index: 20;
            }
        }
    }
}

.data-provenance {
    position: absolute;
    top: 82px;
    right: 24px;
    z-index: 40;
    color: #9edcff;
    font-size: 13px;
}
.screen-state { display: grid; place-content: center; gap: 16px; width: 100%; height: 100%; color: #dff5ff; font-size: 20px; text-align: center; }
.screen-state button { padding: 10px 20px; border: 1px solid #69d2ff; border-radius: 8px; color: white; background: #123a68; cursor: pointer; }
.screen-state--error { color: #ffbd9d; }

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

:deep(.line-box),
:deep(.map-box),
:deep(.age-box),
:deep(.sex-box),
:deep(.screen-tourist),
:deep(.screen-rank),
:deep(.screen-year),
:deep(.screen-counter) {
    overflow: hidden;
    border: 1px solid rgb(105 210 255 / 18%);
    border-radius: 12px;
    background:
        linear-gradient(145deg, rgb(16 47 83 / 94%), rgb(7 24 45 / 96%)) !important;
    box-shadow:
        0 16px 40px rgb(0 0 0 / 18%),
        inset 0 0 36px rgb(47 125 244 / 7%);
}

:deep(.title) {
    color: #edf6ff !important;
    font-weight: 720 !important;
    letter-spacing: 0.02em;
}

:deep(.bg) {
    height: 3px !important;
    border-radius: 999px;
    background: linear-gradient(90deg, #69d2ff, rgb(47 125 244 / 0%)) !important;
}

@media (prefers-reduced-motion: reduce) {
    :deep(canvas) {
        animation: none !important;
    }
}
</style>
