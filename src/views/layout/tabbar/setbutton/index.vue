<template>
    <!-- 右侧按钮和头像 -->
    <el-tooltip content="刷新" placement="bottom">
        <el-button size="default" icon="Refresh" circle title="刷新" aria-label="刷新当前页面"
            @click="changeRefresh"></el-button>
    </el-tooltip>
    <el-tooltip content="全屏" placement="bottom">
        <el-button size="default" icon="FullScreen" circle title="切换全屏" aria-label="切换全屏"
            @click="fullScreen"></el-button>
    </el-tooltip>
    <el-popover placement="bottom" title="主题设置" :width="300" trigger="click">
        <!-- 表单元素 -->
        <el-form label-width="80px">
            <el-form-item label="主题颜色" label-for="theme-color">
                <el-color-picker id="theme-color" @change="setColor" v-model="color" size="small"
                    :predefine="predefineColors" :teleported="false" ></el-color-picker>
            </el-form-item>
            <el-form-item label="暗黑模式" label-for="dark-mode">
                <el-switch @change="changeDark" v-model="dark" id="dark-mode" size="default" active-icon="MoonNight"
                    inactive-icon="Sunny" inline-prompt ></el-switch>
            </el-form-item>
        </el-form>

        <template #reference>
            <el-button size="default" icon="Setting" circle title="设置" aria-label="打开主题设置"></el-button>
        </template>
    </el-popover>
    <img :src="userStore.avatar || '/logo.png'" class="user-avatar" alt="当前用户头像">
    <!-- 下拉菜单 -->
    <el-dropdown>
        <span class="el-dropdown-link">
            {{ userStore.username }}
            <el-icon class="el-icon--right">
                <arrow-down ></arrow-down>
            </el-icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item @click="router.push('/profile')">个人资料</el-dropdown-item>
                <el-dropdown-item v-if="userStore.roles.includes('超级管理员')" divided
                    @click="router.push('/audit')">操作审计</el-dropdown-item>
                <el-dropdown-item @click="logut">退出登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<script setup lang="ts" name="setbutton">
import { useLayoutStore } from '@/store/modules/layout';
import { useUserStore } from '@/store/modules/user';
import { useRouter } from 'vue-router';
import { ref } from 'vue'
import {
    approvedThemeColors,
    applyDarkMode,
    applyThemeColor,
    DARK_MODE_KEY,
    DEFAULT_THEME_COLOR,
    THEME_COLOR_KEY,
} from '@/utils/theme'
const router = useRouter();
const userStore = useUserStore();
const layoutStore = useLayoutStore();
//颜色数据
const color = ref(localStorage.getItem(THEME_COLOR_KEY) || DEFAULT_THEME_COLOR)
const predefineColors = ref(approvedThemeColors)
// 主题设置
const dark = ref(localStorage.getItem(DARK_MODE_KEY) === 'true')
// 刷新
const changeRefresh = () => {
    layoutStore.refresh = !layoutStore.refresh;
};
//全屏实现
const fullScreen = () => {
    //document的一个属性，可以判断当前是否是全屏
    const full = document.fullscreenElement;
    //切换为全屏
    if (!full) {
        document.documentElement.requestFullscreen();
    } else {
        //取消全屏
        document.exitFullscreen();
    }
}
//退出登录
const logut = async () => {
    await userStore.userLogout()
    //跳转到登录页
    router.replace('/login')
};
//暗黑模式
const changeDark = () => {
    applyDarkMode(dark.value)
}
//主题颜色设置
const setColor = () => {
    color.value = applyThemeColor(color.value)
}
</script>

<style lang="scss" scoped>
.user-avatar {
    width: 34px;
    height: 34px;
    margin: 0 10px 0 14px;
    border: 2px solid var(--color-surface);
    border-radius: 50%;
    background: var(--color-brand-soft);
    box-shadow: 0 0 0 1px var(--color-border);
    object-fit: cover;
}

.el-dropdown-link {
    display: inline-flex;
    align-items: center;
    color: var(--color-text-secondary);
    font-size: 14px;
    font-weight: 650;
    cursor: pointer;
}

@media (max-width: 760px) {
    .el-dropdown-link {
        max-width: 90px;
    }
}
</style>
