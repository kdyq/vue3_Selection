<template>
    <!-- 左侧图标 -->
    <button class="fold-button" type="button" :aria-label="layoutStore.fold ? '展开侧栏' : '折叠侧栏'"
        :title="layoutStore.fold ? '展开侧栏' : '折叠侧栏'" @click="changeIcon">
      <el-icon>
        <component :is="layoutStore.fold ? 'Fold' : 'Expand'"></component>
      </el-icon>
    </button>
    <!-- 左侧面包屑 -->
    <el-breadcrumb class="route-breadcrumb" separator-icon="ArrowRight">
        <el-breadcrumb-item v-for="item in route.matched" :key="item.path" v-show="item.meta.title" :to="item.path">
            <!-- 图标 -->
            <el-icon style="margin: 0 5px;">
                <component :is="item.meta.icon"></component>
            </el-icon> <!-- 面包屑标题 -->
            <span>{{ item.meta.title }}</span>
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>

<script setup lang="ts" name="breadcrumb">
import { useLayoutStore } from '@/store/modules/layout';
import { useRoute } from 'vue-router';
//控制图标切换标识
const layoutStore = useLayoutStore();
const route = useRoute();
const changeIcon = () => {
    layoutStore.fold = !layoutStore.fold
};
</script>

<style scoped lang="scss">
.fold-button {
    display: grid;
    width: 36px;
    height: 36px;
    margin-right: 10px;
    place-items: center;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-text-secondary);

    &:hover {
        background: var(--color-brand-soft);
        color: var(--color-brand);
    }
}

@media (max-width: 620px) {
    .route-breadcrumb {
        display: none;
    }
}
</style>
