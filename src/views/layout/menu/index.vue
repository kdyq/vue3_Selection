<!-- 根据路由动态生成导航菜单 -->
<template>
    <template v-for="item in menuList" :key="item.path">
        <!-- 没有子路由 -->
        <el-menu-item v-if="!item.children && !item.meta.hidden" :index="item.path" :title="item.meta.title" @click="goRoute">
            <el-icon>
                <component :is="item.meta.icon"></component>
            </el-icon>
            <template #title>
                <span>{{ item.meta.title }}</span>
            </template>
        </el-menu-item>
        <!-- 有但只有一个 -->
        <el-menu-item v-if="item.children && item.children.length == 1 && !item.children[0].meta.hidden"
            :index="item.children[0].path" :title="item.children[0].meta.title" @click="goRoute">
            <el-icon>
                <component :is="item.children[0].meta.icon"></component>
            </el-icon>
            <template #title>
                <span>{{ item.children[0].meta.title }}</span>
            </template>
        </el-menu-item>
        <!-- 有且有多个 -->
        <el-sub-menu :index="item.path" v-if="item.children && item.children.length > 1" :title="item.meta.title">

            <template #title>
                <el-icon>
                    <component :is="item.meta.icon"></component>
                </el-icon>
                <span>{{ item.meta.title }}</span>
            </template>
            <SidebarMenu :menuList="item.children"></SidebarMenu>
        </el-sub-menu>
    </template>
</template>

<script setup lang="ts" name="menu">
import { useRouter } from 'vue-router';
defineProps(['menuList'])
const router = useRouter();
const goRoute = (vc: any) => {
    router.push(vc.index)
    // console.log(vc.index);
}
</script>
<script lang="ts">
export default {
    name: 'SidebarMenu'
}
</script>

<style scoped></style>
