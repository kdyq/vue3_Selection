<template>
    <div class="business-page">
        <header class="page-heading">
            <div>
                <p class="page-heading__eyebrow">ACCOUNT SECURITY</p>
                <h1>个人资料</h1>
                <p>维护本人公开资料与登录密码，权限和账号标识不可修改。</p>
            </div>
        </header>
        <div class="profile-grid">
            <el-card>
                <template #header><strong>基本资料</strong></template>
                <el-skeleton v-if="loading" :rows="5" animated></el-skeleton>
                <el-form v-else label-width="90px" :model="profile">
                    <el-form-item label="用户名"><el-input :model-value="profile.username" disabled></el-input></el-form-item>
                    <el-form-item label="角色"><el-tag v-for="role in profile.roles" :key="role">{{ role }}</el-tag></el-form-item>
                    <el-form-item label="头像">
                        <el-upload action="/api/admin/profile/avatar" :headers="{ Token: userStore.token }"
                            :show-file-list="false" :before-upload="beforeUpload" :on-success="uploadSuccess">
                            <img v-if="profile.avatar" class="avatar" :src="profile.avatar" alt="个人头像">
                            <el-button v-else>上传头像</el-button>
                        </el-upload>
                    </el-form-item>
                    <el-form-item label="姓名"><el-input v-model="profile.name" maxlength="64" data-testid="profile-name"></el-input></el-form-item>
                    <el-form-item label="手机"><el-input v-model="profile.phone" maxlength="20"></el-input></el-form-item>
                    <el-form-item><el-button data-testid="profile-save" type="primary" :loading="saving" @click="saveProfile">保存资料</el-button></el-form-item>
                </el-form>
            </el-card>
            <el-card>
                <template #header><strong>修改密码</strong></template>
                <el-alert title="密码至少 8 位，且同时包含字母和数字。" type="info" :closable="false"></el-alert>
                <el-form label-width="100px" :model="password" class="password-form">
                    <el-form-item label="当前密码"><el-input v-model="password.oldPassword" type="password" show-password></el-input></el-form-item>
                    <el-form-item label="新密码"><el-input v-model="password.newPassword" type="password" show-password></el-input></el-form-item>
                    <el-form-item label="确认新密码"><el-input v-model="password.confirmPassword" type="password" show-password></el-input></el-form-item>
                    <el-form-item><el-button type="primary" :loading="changing" @click="changePassword">更新密码</el-button></el-form-item>
                </el-form>
            </el-card>
        </div>
    </div>
</template>

<script setup lang="ts" name="profile">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { UploadProps } from 'element-plus'
import { reqChangePassword, reqProfile, reqUpdateProfile } from '@/api/profile'
import type { Profile } from '@/api/profile/type'
import { useUserStore } from '@/store/modules/user'
import { validateImageUpload } from '@/utils/upload'

const userStore = useUserStore()
const loading = ref(true)
const saving = ref(false)
const changing = ref(false)
const profile = reactive<Profile>({ userId: 0, username: '', name: '', phone: '', avatar: '', roles: [], updatedAt: null })
const password = reactive({ oldPassword: '', newPassword: '', confirmPassword: '' })

const load = async () => {
    loading.value = true
    try {
        Object.assign(profile, (await reqProfile()).data)
    } finally {
        loading.value = false
    }
}
const beforeUpload: UploadProps['beforeUpload'] = file => validateImageUpload(file)
const uploadSuccess: UploadProps['onSuccess'] = response => {
    if (response.code === 200) profile.avatar = response.data
}
const saveProfile = async () => {
    saving.value = true
    try {
        await reqUpdateProfile({ name: profile.name, phone: profile.phone, avatar: profile.avatar })
        userStore.username = profile.name
        userStore.avatar = profile.avatar
        ElMessage.success('个人资料已保存')
        await load()
    } finally {
        saving.value = false
    }
}
const changePassword = async () => {
    changing.value = true
    try {
        await reqChangePassword(password)
        password.oldPassword = ''
        password.newPassword = ''
        password.confirmPassword = ''
        ElMessage.success('密码已更新')
    } finally {
        changing.value = false
    }
}
onMounted(load)
</script>

<style scoped>
.profile-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(320px, .85fr); gap: 20px; }
.avatar { width: 80px; height: 80px; border-radius: 18px; object-fit: cover; border: 1px solid var(--color-border); }
.password-form { margin-top: 22px; }
@media (max-width: 900px) { .profile-grid { grid-template-columns: 1fr; } }
</style>
