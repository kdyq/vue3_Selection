<template>
    <div class="tabbar">
        <div class="tabbar_left">
            <Breadcrumb></Breadcrumb>
        </div>
        <div class="tabbar_right">
            <Setbutton></Setbutton>
        </div>
    </div>
</template>

<script setup lang="ts" name="tabbar">
import Setbutton from "./setbutton/index.vue";
import Breadcrumb from "./breadcrumb/index.vue";
</script>

<style scoped lang="scss">
.tabbar {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid var(--color-border);
    background: color-mix(in srgb, var(--color-surface) 94%, transparent);
    box-shadow: 0 4px 16px rgb(25 40 59 / 5%);
    backdrop-filter: blur(14px);

    .tabbar_left {
        display: flex;
        align-items: center;
        min-width: 0;
        margin-left: 18px;
    }

    .tabbar_right {
        display: flex;
        align-items: center;
        flex: none;
        margin-right: 18px;
    }
}

@media (max-width: 760px) {
    .tabbar {
        .tabbar_left {
            margin-left: 10px;
        }

        .tabbar_right {
            margin-right: 10px;
        }
    }
}
</style>
