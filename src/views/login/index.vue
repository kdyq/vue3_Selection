<template>
    <div class="login_container">
        <div class="login_backdrop"></div>
        <main class="login_shell">
            <section class="brand_panel" aria-label="平台介绍">
                <div class="brand_lockup">
                    <img src="/logo.png" alt="">
                    <span>硅谷甄选运营平台</span>
                </div>
                <div class="brand_copy">
                    <p class="eyebrow">SELECTION OPERATIONS</p>
                    <h1>把复杂运营，<br>变成清晰行动。</h1>
                    <p class="brand_description">统一管理组织权限、商品资料与经营态势，让每一次操作都有明确上下文。</p>
                </div>
                <ul class="capabilities">
                    <li><span>01</span>权限与菜单统一管理</li>
                    <li><span>02</span>商品资料全链路维护</li>
                    <li><span>03</span>运营态势集中查看</li>
                </ul>
            </section>
            <section class="right_panel">
                <el-form class="login_form" :model="LoginForm" :rules="rules" ref="loginForms">
                    <p class="form_eyebrow">WELCOME BACK</p>
                    <h2>欢迎回来</h2>
                    <p class="form_description">登录后继续管理你的运营工作台</p>

                    <el-form-item prop="username">
                        <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="LoginForm.username"
                            autocomplete="username"></el-input>
                    </el-form-item>

                    <el-form-item prop="password">
                        <el-input type="password" :prefix-icon="Lock" placeholder="请输入密码" v-model="LoginForm.password"
                            show-password autocomplete="current-password" @keyup.enter="login"></el-input>
                    </el-form-item>

                    <el-form-item>
                        <el-button :loading="loading" class="login_btn" type="primary" @click="login">
                            登录
                        </el-button>
                    </el-form-item>
                    <p class="security_note"><el-icon><Lock></Lock></el-icon>登录信息将通过当前安全连接提交</p>
                </el-form>
            </section>
        </main>
    </div>
</template>

<script setup lang="ts" name="login">
import { User, Lock } from '@element-plus/icons-vue'
import { reactive, ref } from 'vue';
import { useUserStore } from '@/store/modules/user';
import { useRouter } from 'vue-router';
import { ElNotification } from 'element-plus';
//获取时间
import { getTime } from '@/utils/time';
import type { FormItemRule } from 'element-plus'
type ValidateCallback = (error?: Error) => void
const userStore = useUserStore();
const router = useRouter()
//收集表单数据
let LoginForm = reactive({ username: '', password: '' })
let loading = ref(false)
let loginForms = ref()
//登录回调
const login = async () => {
    await loginForms.value.validate();
    //设置加载
    loading.value = true
    try {
        //登录成功
        await userStore.userLogin(LoginForm);
        router.replace('/')
        ElNotification({
            type: 'success',
            message: '欢迎回来',
            title: `Hi，${getTime()}好`
        })
        loading.value = false
    } catch {
        loading.value = false
    }
}
//定义表单验证的配置对象
const rules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'change' },
        { min: 5, max: 16, message: '用户名长度为5-16位', trigger: 'change' },
        {
            validator(rule: FormItemRule, value: string, callback: ValidateCallback) {
                // 任何空格都不允许
                if (value.includes(' ')) {
                    callback(new Error('用户名不能包含空格'))
                } else {
                    callback()
                }
            },
            trigger: 'change'
        }
    ] as FormItemRule[],

    // 密码：6-16位 + 不能有任何空格
    password: [
        { required: true, message: '请输入密码', trigger: 'change' },
        { min: 6, max: 16, message: '密码长度为6-16位', trigger: 'change' },
        {
            validator(rule: FormItemRule, value: string, callback: ValidateCallback) {
                if (value.includes(' ')) {
                    callback(new Error('密码不能包含空格'))
                } else {
                    callback()
                }
            },
            trigger: 'change'
        }
    ] as FormItemRule[]
}
</script>

<style scoped lang="scss">
.login_container {
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    background: url('@/assets/images/background.jpg') no-repeat center center;
    background-size: cover;
}

.login_backdrop {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(100deg, rgb(8 25 48 / 96%) 0%, rgb(15 42 74 / 88%) 48%, rgb(13 35 63 / 72%) 100%),
        radial-gradient(circle at 18% 82%, rgb(47 125 244 / 24%), transparent 34%);
}

.login_shell {
    position: relative;
    z-index: 1;
    display: grid;
    width: min(1180px, calc(100% - 64px));
    min-height: 100vh;
    margin: 0 auto;
    grid-template-columns: minmax(0, 1.2fr) minmax(380px, 0.8fr);
}

.brand_panel {
    display: flex;
    max-width: 680px;
    padding: 52px 40px 52px 0;
    flex-direction: column;
    justify-content: space-between;
    color: #fff;
}

.brand_lockup {
    display: flex;
    align-items: center;
    gap: 13px;
    font-size: 16px;
    font-weight: 750;

    img {
        width: 42px;
        height: 42px;
        border-radius: 11px;
        background: #fff;
        box-shadow: 0 0 0 5px rgb(47 125 244 / 18%);
        object-fit: contain;
    }
}

.eyebrow,
.form_eyebrow {
    color: #69d2ff;
    font: 750 11px/1.2 ui-monospace, Consolas, monospace;
    letter-spacing: 0.16em;
}

.brand_copy h1 {
    margin: 16px 0 20px;
    font-size: clamp(44px, 5vw, 72px);
    font-weight: 780;
    line-height: 1.12;
    letter-spacing: -0.055em;
}

.brand_description {
    max-width: 520px;
    color: #b9cbe0;
    font-size: 16px;
    line-height: 1.8;
}

.capabilities {
    display: grid;
    max-width: 620px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 1px solid rgb(255 255 255 / 16%);

    li {
        padding: 18px 14px 0 0;
        color: #c9d8e9;
        font-size: 12px;
        line-height: 1.6;

        span {
            display: block;
            margin-bottom: 7px;
            color: #69d2ff;
            font: 700 11px/1 ui-monospace, Consolas, monospace;
        }
    }
}

.right_panel {
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.login_form {
    width: min(100%, 420px);
    padding: 42px 38px 34px;
    border: 1px solid rgb(255 255 255 / 18%);
    border-radius: 18px;
    background: rgb(255 255 255 / 94%);
    box-shadow: 0 28px 80px rgb(2 15 34 / 36%);
    backdrop-filter: blur(18px);

    h2 {
        margin: 10px 0 8px;
        color: #19283b;
        font-size: 32px;
        font-weight: 780;
        letter-spacing: -0.04em;
    }

    .form_description {
        margin-bottom: 30px;
        color: #687b91;
        font-size: 14px;
    }

    :deep(.el-form-item) {
        margin-bottom: 22px;
    }

    :deep(.el-input__wrapper) {
        height: 46px;
        padding: 0 14px;
        border-radius: 8px;
        background: #f4f7fb;
        box-shadow: 0 0 0 1px #d8e1ec inset;
    }

    :deep(.el-input__inner) {
        height: 46px;
        color: #19283b;
        font-size: 15px;
    }

    .login_btn {
        width: 100%;
        height: 46px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.08em;
        box-shadow: 0 8px 18px rgb(47 125 244 / 24%);
    }
}

.security_note {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: #8190a4;
    font-size: 12px;
}

@media (max-width: 900px) {
    .login_shell {
        width: min(100% - 32px, 480px);
        grid-template-columns: 1fr;
    }

    .brand_panel {
        display: none;
    }

    .right_panel {
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .login_shell {
        width: 100%;
    }

    .right_panel {
        align-items: stretch;
    }

    .login_form {
        display: flex;
        min-height: 100vh;
        padding: 36px 24px;
        border: 0;
        border-radius: 0;
        flex-direction: column;
        justify-content: center;
    }
}
</style>
