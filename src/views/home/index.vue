<template>
    <div class="home-page">
        <section class="welcome-panel">
            <div>
                <p class="eyebrow">OPERATIONS WORKSPACE</p>
                <h1>{{ userStore.username }}，{{ getTime() }}好</h1>
                <p class="welcome-copy">从最重要的运营事项开始，权限、商品与经营态势都在这里。</p>
                <div class="status-pills">
                    <span><i class="online-dot"></i>登录状态正常</span>
                    <span>{{ userStore.menuRoute.length }} 组可用菜单</span>
                    <span>{{ userStore.buttons.length }} 项按钮权限</span>
                </div>
            </div>
            <img :src="userStore.avatar || '/logo.png'" alt="当前用户头像" class="welcome-avatar">
        </section>

        <section class="workspace-section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">QUICK ACCESS</p>
                    <h2>常用入口</h2>
                </div>
                <p>入口由当前登录用户的动态路由决定</p>
            </div>
            <div class="quick-grid">
                <router-link v-if="router.hasRoute('UserAcl')" class="quick-card" to="/acl/user">
                    <span class="quick-icon"><el-icon><User></User></el-icon></span>
                    <div><strong>用户与权限</strong><small>维护账号、职位和菜单授权</small></div>
                    <el-icon class="arrow"><ArrowRight></ArrowRight></el-icon>
                </router-link>
                <router-link v-if="router.hasRoute('Trademark')" class="quick-card" to="/product/trademark">
                    <span class="quick-icon"><el-icon><Shop></Shop></el-icon></span>
                    <div><strong>商品资料</strong><small>管理品牌、属性、SPU 与 SKU</small></div>
                    <el-icon class="arrow"><ArrowRight></ArrowRight></el-icon>
                </router-link>
                <router-link class="quick-card" to="/screen">
                    <span class="quick-icon"><el-icon><DataAnalysis></DataAnalysis></el-icon></span>
                    <div><strong>数据大屏</strong><small>查看当前演示经营态势</small></div>
                    <el-icon class="arrow"><ArrowRight></ArrowRight></el-icon>
                </router-link>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts" name="home">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { getTime } from '@/utils/time'

const userStore = useUserStore()
const router = useRouter()
</script>

<style scoped lang="scss">
.home-page {
    width: min(100%, var(--content-max-width));
    margin: 0 auto;
}

.welcome-panel {
    position: relative;
    display: flex;
    min-height: 250px;
    padding: clamp(28px, 4vw, 52px);
    align-items: center;
    justify-content: space-between;
    overflow: hidden;
    border: 1px solid rgb(105 210 255 / 16%);
    border-radius: var(--radius-lg);
    background:
        radial-gradient(circle at 84% 24%, rgb(105 210 255 / 20%), transparent 24%),
        linear-gradient(120deg, var(--color-nav-bg), var(--color-nav-surface));
    color: #fff;
    box-shadow: var(--shadow-card);

    &::after {
        position: absolute;
        right: -70px;
        bottom: -120px;
        width: 330px;
        height: 330px;
        border: 1px solid rgb(255 255 255 / 9%);
        border-radius: 50%;
        box-shadow:
            0 0 0 36px rgb(255 255 255 / 3%),
            0 0 0 76px rgb(255 255 255 / 2%);
        content: '';
    }

    h1 {
        margin: 12px 0;
        font-size: clamp(30px, 4vw, 48px);
        font-weight: 780;
        letter-spacing: -0.045em;
    }
}

.eyebrow {
    color: #69d2ff;
    font: 750 11px/1.2 ui-monospace, Consolas, monospace;
    letter-spacing: 0.14em;
}

.welcome-copy {
    color: #bdcde0;
    font-size: 15px;
}

.status-pills {
    display: flex;
    margin-top: 26px;
    flex-wrap: wrap;
    gap: 8px;

    span {
        padding: 7px 10px;
        border: 1px solid rgb(255 255 255 / 12%);
        border-radius: 999px;
        background: rgb(255 255 255 / 7%);
        color: #dce8f6;
        font-size: 12px;
    }
}

.online-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    margin-right: 6px;
    border-radius: 50%;
    background: #52c691;
    box-shadow: 0 0 0 4px rgb(82 198 145 / 14%);
}

.welcome-avatar {
    position: relative;
    z-index: 1;
    width: clamp(94px, 12vw, 144px);
    height: clamp(94px, 12vw, 144px);
    border: 8px solid rgb(255 255 255 / 10%);
    border-radius: 28px;
    background: #fff;
    box-shadow: 0 24px 50px rgb(0 0 0 / 24%);
    object-fit: cover;
}

.workspace-section {
    margin-top: 26px;
}

.section-heading {
    display: flex;
    margin-bottom: 16px;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;

    h2 {
        margin-top: 7px;
        color: var(--color-text);
        font-size: 23px;
        letter-spacing: -0.03em;
    }

    > p {
        color: var(--color-text-muted);
        font-size: 13px;
    }
}

.quick-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
}

.quick-card {
    display: grid;
    min-height: 118px;
    padding: 20px;
    align-items: center;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-card);
    grid-template-columns: auto 1fr auto;
    gap: 14px;
    transition:
        transform var(--transition-fast),
        border-color var(--transition-fast);

    &:hover {
        border-color: color-mix(in srgb, var(--color-brand) 40%, var(--color-border));
        transform: translateY(-3px);
    }

    strong,
    small {
        display: block;
    }

    strong {
        color: var(--color-text);
        font-size: 15px;
    }

    small {
        margin-top: 6px;
        color: var(--color-text-secondary);
        line-height: 1.5;
    }
}

.quick-icon {
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    border-radius: 12px;
    background: var(--color-brand-soft);
    color: var(--color-brand);
    font-size: 20px;
}

.arrow {
    color: var(--color-text-muted);
}

.system-note {
    display: flex;
    margin-top: 18px;
    padding: 16px 18px;
    align-items: flex-start;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface-soft);
    gap: 12px;

    strong {
        color: var(--color-text);
        font-size: 13px;
    }

    p {
        margin-top: 4px;
        color: var(--color-text-secondary);
        font-size: 12px;
        line-height: 1.6;
    }
}

.note-mark {
    display: grid;
    width: 22px;
    height: 22px;
    flex: none;
    place-items: center;
    border-radius: 50%;
    background: var(--color-brand-soft);
    color: var(--color-brand);
    font: 750 12px/1 ui-monospace, monospace;
}

@media (max-width: 900px) {
    .quick-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 620px) {
    .welcome-panel {
        min-height: 230px;
    }

    .welcome-avatar {
        display: none;
    }

    .section-heading {
        align-items: flex-start;
        flex-direction: column;
    }
}
</style>
