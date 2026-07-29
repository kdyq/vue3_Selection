<template>
    <div class="layout_container">
        <!-- 左侧菜单 -->
        <div class="layout_slider" :class="{ fold: layoutStore.fold ? true : false }">
            <logo></logo>
            <!-- 展示菜单 -->
            <el-scrollbar class="scrollbar">
                <el-menu :default-active="route.path" :collapse="layoutStore.fold">
                    <!-- 动态生成导航菜单 -->
                    <Menu :menuList="userStore.menuRoute"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>
        <!-- 顶部导航 -->
        <div class="layout_tabbar" :class="{ fold: layoutStore.fold ? true : false }">
            <Tabbar></Tabbar>
        </div>
        <!-- 主体内容 -->
        <div class="layout_main" :class="{ fold: layoutStore.fold ? true : false }">
            <Main></Main>
        </div>
    </div>
</template>

<script setup lang="ts" name="layout">
import logo from '@/views/layout/logo/index.vue'
import Menu from '@/views/layout/menu/index.vue'
import { useUserStore } from '@/store/modules/user';
import Main from '@/views/layout/main/index.vue'
import { useRoute } from 'vue-router';
import Tabbar from '@/views/layout/tabbar/index.vue'
import { useLayoutStore } from '@/store/modules/layout';
const userStore = useUserStore();
const route = useRoute();
const layoutStore = useLayoutStore();
</script>

<style scoped lang="scss">
.layout_container {
    width: 100%;
    height: 100vh;
    background: var(--color-page);

    .layout_slider {
        position: fixed;
        z-index: 30;
        top: 0;
        left: 0;
        width: $base-menu-width;
        height: 100%;
        background-color: $base-menu-color;
        box-shadow: 8px 0 28px rgb(5 19 37 / 12%);
        transition: width var(--transition-layout);

        .scrollbar {
            width: 100%;
            height: calc(100vh - $base-tubbar-height);
        }

        &.fold {
            width: $base-menu-min-width;
        }

        :deep(.el-menu) {
            border-right: 0;
            background: transparent;
        }

        :deep(.el-menu-item),
        :deep(.el-sub-menu__title) {
            height: 48px;
            margin: 4px 10px;
            border-radius: var(--radius-sm);
            color: var(--color-nav-muted);
            line-height: 48px;
        }

        :deep(.el-menu-item:hover),
        :deep(.el-sub-menu__title:hover) {
            background: var(--color-nav-surface);
            color: var(--color-nav-text);
        }

        :deep(.el-menu-item.is-active) {
            position: relative;
            background: var(--color-nav-active);
            color: #fff;
        }

        :deep(.el-menu-item.is-active::before) {
            position: absolute;
            top: 10px;
            left: -10px;
            width: 3px;
            height: 28px;
            border-radius: 0 3px 3px 0;
            background: var(--color-focus);
            content: '';
        }
    }

    .layout_tabbar {
        position: fixed;
        z-index: 20;
        top: 0;
        left: $base-menu-width;
        width: calc(100% - $base-menu-width);
        height: $base-tubbar-height;
        transition:
            left var(--transition-layout),
            width var(--transition-layout);

        &.fold {
            width: calc(100vw - $base-menu-min-width);
            left: $base-menu-min-width;
        }
    }

    .layout_main {
        position: fixed;
        top: $base-tubbar-height;
        left: $base-menu-width;
        width: calc(100% - $base-menu-width);
        height: calc(100vh - $base-tubbar-height);
        padding: clamp(14px, 2vw, 28px);
        overflow: auto;
        background: var(--color-page);
        transition:
            left var(--transition-layout),
            width var(--transition-layout);

        &.fold {
            width: calc(100vw - $base-menu-min-width);
            left: $base-menu-min-width;
        }
    }
}

@media (max-width: 1024px) {
    .layout_container {
        .layout_slider {
            width: $base-menu-min-width;

            :deep(.logo p),
            :deep(.el-menu-item span),
            :deep(.el-sub-menu__title span),
            :deep(.el-sub-menu__icon-arrow) {
                display: none;
            }

            :deep(.el-menu-item),
            :deep(.el-sub-menu__title) {
                justify-content: center;
                padding: 0 !important;
            }
        }

        .layout_tabbar,
        .layout_main {
            left: $base-menu-min-width;
            width: calc(100vw - $base-menu-min-width);
        }
    }
}

@media (max-width: 560px) {
    .layout_container .layout_main {
        padding: 12px;
    }
}
</style>
