<template>
    <router-view v-slot="{ Component }">
        <transition name="fade">
            <component :is="Component" v-if="flag" ></component>
        </transition>
    </router-view>
</template>

<script setup lang="ts" name="mainPage">
import { ref, watch, nextTick } from 'vue';
import { useLayoutStore } from '@/store/modules/layout';
const layoutStore = useLayoutStore();
const flag = ref(true);//用于控制组件的销毁重建
watch(() => layoutStore.refresh, () => {
    // 组件销毁重建
    flag.value = false;
    nextTick(() => {
        flag.value = true;
    })
})
</script>

<style scoped lang="scss">
.fade-enter-from {
    opacity: 0;
    transform: translateY(8px);
}

.fade-enter-active {
    transition:
        opacity 0.2s ease,
        transform 0.2s ease;
}

.fade-enter-to {
    opacity: 1;
    transform: translateY(0);
}
</style>
