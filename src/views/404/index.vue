<template>
    <main class="not-found">
        <div class="blueprint-grid" aria-hidden="true"></div>
        <section class="error-panel">
            <div class="error-code" aria-hidden="true">404</div>
            <p class="eyebrow">ROUTE NOT FOUND</p>
            <h1>这条运营路径不存在</h1>
            <p class="description">页面可能已移动、被删除，或当前地址输入有误。你可以返回工作台继续操作。</p>
            <div class="actions">
                <el-button type="primary" size="large" icon="House" @click="goHome">返回工作台</el-button>
                <el-button size="large" icon="Back" @click="goBack">返回上一页</el-button>
            </div>
            <p class="path">请求路径：{{ route.fullPath }}</p>
        </section>
        <aside class="route-mark" aria-hidden="true">
            <span>ERROR SIGNAL</span>
            <i></i>
            <b>NO. 404</b>
        </aside>
    </main>
</template>

<script setup lang="ts" name="notFound">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const goHome = () => router.push('/home')
const goBack = () => {
    if (window.history.length > 1) {
        router.back()
    } else {
        goHome()
    }
}
</script>

<style scoped lang="scss">
.not-found {
    position: relative;
    display: grid;
    width: 100%;
    min-height: 100vh;
    padding: clamp(24px, 7vw, 110px);
    place-items: center;
    overflow: hidden;
    background:
        radial-gradient(circle at 76% 24%, rgb(47 125 244 / 16%), transparent 28%),
        var(--color-nav-bg);
    color: #fff;
}

.blueprint-grid {
    position: absolute;
    inset: 0;
    opacity: 0.18;
    background-image:
        linear-gradient(rgb(105 210 255 / 18%) 1px, transparent 1px),
        linear-gradient(90deg, rgb(105 210 255 / 18%) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: linear-gradient(to bottom, #000, transparent 82%);
}

.error-panel {
    position: relative;
    z-index: 1;
    width: min(660px, 100%);
    padding: clamp(28px, 5vw, 58px);
    border: 1px solid rgb(255 255 255 / 14%);
    border-radius: 20px;
    background: rgb(13 35 63 / 88%);
    box-shadow: 0 30px 90px rgb(0 0 0 / 34%);
    backdrop-filter: blur(14px);
}

.error-code {
    position: absolute;
    top: -54px;
    right: 22px;
    color: rgb(105 210 255 / 12%);
    font: 850 clamp(100px, 18vw, 210px)/1 ui-monospace, Consolas, monospace;
    letter-spacing: -0.09em;
}

.eyebrow {
    position: relative;
    color: #69d2ff;
    font: 750 11px/1.2 ui-monospace, Consolas, monospace;
    letter-spacing: 0.15em;
}

h1 {
    position: relative;
    margin: 16px 0;
    font-size: clamp(32px, 5vw, 54px);
    letter-spacing: -0.05em;
}

.description {
    position: relative;
    max-width: 520px;
    color: #bdcde0;
    line-height: 1.8;
}

.actions {
    position: relative;
    display: flex;
    margin-top: 30px;
    flex-wrap: wrap;
    gap: 10px;
}

.path {
    position: relative;
    margin-top: 26px;
    color: #829ab6;
    font: 12px/1.6 ui-monospace, Consolas, monospace;
    word-break: break-all;
}

.route-mark {
    position: absolute;
    right: clamp(22px, 5vw, 80px);
    bottom: 34px;
    display: flex;
    align-items: center;
    color: #7f96b1;
    font: 700 10px/1 ui-monospace, Consolas, monospace;
    letter-spacing: 0.13em;
    gap: 10px;

    i {
        width: 38px;
        height: 1px;
        background: #d96b20;
    }

    b {
        color: #d96b20;
    }
}

@media (max-width: 560px) {
    .error-code {
        top: -26px;
    }

    .actions {
        align-items: stretch;
        flex-direction: column;
    }

    .route-mark {
        display: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .blueprint-grid {
        background-image: none;
    }
}
</style>
