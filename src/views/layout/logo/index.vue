<template>
    <div class="logo" v-if="setting.logoHidden">
        <img :src="setting.logo" alt="" />
        <p>{{ setting.title }}</p>
    </div>
</template>
<script lang="ts" setup name="Logo">
// 引入设置标题和logo的配置文件
import setting from '@/setting'
</script>
<style scoped lang="scss">
.logo {
    width: 100%;
    height: $base-menu-logo-height;
    color: white;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    border-bottom: 1px solid rgb(255 255 255 / 8%);

    img {
        width: 38px;
        height: 38px;
        flex: none;
        border-radius: 10px;
        background: #fff;
        box-shadow: 0 0 0 4px rgb(47 125 244 / 16%);
        object-fit: contain;
    }

    p {
        font-size: $base-logo-title-fontSize;
        overflow: hidden;
        margin-left: 0;
        font-weight: 750;
        letter-spacing: -0.02em;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}
</style>
