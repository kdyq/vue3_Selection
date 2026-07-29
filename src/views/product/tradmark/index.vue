<template>
    <div class="business-page">
        <header class="page-heading">
            <div>
                <p class="page-heading__eyebrow">PRODUCT CATALOG</p>
                <h1>品牌管理</h1>
                <p>维护品牌名称与 Logo，作为商品资料的统一品牌入口。</p>
            </div>
        </header>
        <el-card>
            <!-- 左上角添加品牌按钮 -->
            <el-button type="primary" size="default" icon="Plus" @click="addTrademark"
                v-has="`btn.Trademark.add`">添加品牌</el-button>
            <!-- 表格组件 -->
            <el-table style="margin: 10px 0;" border :data="trademarkArr">
                <el-table-column label="序号" width="90px" align="center" type="index"></el-table-column>
                <el-table-column label="品牌名称" align="center">
                    <!-- 默认是div，这里用插槽 -->
                    <template v-slot="{ row }">
                        <pre>{{ row.tmName }}</pre>
                    </template>
                </el-table-column>
                <el-table-column label="品牌LOGO" align="center">
                    <template v-slot="{ row }">
                        <div style="display: flex; justify-content: center; align-items: center;">
                            <img
                                :src="row.logoUrl"
                                :alt="`${row.tmName} 品牌 Logo`"
                                style="width: 100px; height: 100px; object-fit: contain;"
                                @error="useLogoFallback"
                            />
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="品牌操作" align="center" width="180px" fixed="right">
                    <template v-slot="{ row }">
                        <el-tooltip content="编辑" placement="top">
                            <el-button type="warning" size="default" icon="Edit" @click="changeTrademark(row as Trademark)"
                                v-has="`btn.Trademark.update`"></el-button>
                        </el-tooltip>
                        <el-popconfirm :title="`确定删除 ${row.tmName} 吗？`" width="auto" @confirm="deleteTrademark(row.id)">
                            <template #reference>
                                <el-button type="danger" icon="Delete" title="删除"
                                    v-has="`btn.Trademark.remove`"></el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>
            <!-- 分页器组件 -->
            <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]"
                :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total" :pager-count="5"
                @size-change="changePageSize" @current-change="getTrademarkList" ></el-pagination>
        </el-card>
        <!-- 对话框组件，用于添加或修改品牌 -->
        <el-dialog v-model="dialogVisible" :title="trademarkParams.id ? '修改品牌' : '添加品牌'" :close-on-click-modal="false"
            :close-on-press-escape="false">
            <!-- v-model:用于控制显示还是隐藏 -->
            <!-- form表单 -->
            <el-form style="width: 70%;margin:10px 50px;" :model="trademarkParams" :rules="rules" ref="formRef">
                <el-form-item label="品牌名称" label-width="88px" prop="tmName">
                    <el-input placeholder="请输入品牌名称" v-model="trademarkParams.tmName"></el-input>
                </el-form-item>
                <el-form-item label="品牌LOGO" label-width="100px" prop="logoUrl">
                    <el-upload class="avatar-uploader" action="/api/admin/product/fileUpload" :show-file-list="false"
                        :headers="headers" :before-upload="beforeAvatarUpload" :on-progress="handleUploadProgress"
                        :on-error="handleUploadError" :on-success="handleAvatarSuccess" :disabled="uploading">
                        <img
                            v-if="trademarkParams.logoUrl"
                            :src="trademarkParams.logoUrl"
                            :alt="`${trademarkParams.tmName || '待保存品牌'} Logo 预览`"
                            class="avatar"
                            @error="useLogoFallback"
                        />
                        <el-icon v-else class="avatar-uploader-icon">
                            <UploadFilled ></UploadFilled>
                        </el-icon>
                        <span v-if="uploading" class="upload-progress">上传中…</span>
                    </el-upload>
                    <p class="upload-hint">支持 JPG、PNG、GIF、WEBP，单张不超过 4MB。</p>
                </el-form-item>
            </el-form>
            <!-- 具名插槽 -->
            <template v-slot:footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="confirm">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts" name="tradmark">
import { ref, onMounted, reactive } from 'vue'
import { reqHasTrademark, reqAddOrUpdateTrademark, reqDeleteTrademark } from '@/api/product/trademark/index'
import type { TradeMarkResponseData, Trademark, Records } from '@/api/product/trademark/type'
import { useUserStore } from '@/store/modules/user'
import { ElMessage } from 'element-plus'
import type { UploadProps, FormItemRule } from 'element-plus'
import { validateImageUpload } from '@/utils/upload'
import { useImageFallback as useLogoFallback } from '@/utils/image'
type ValidateCallback = (error?: Error) => void
//当前页码
const currentPage = ref<number>(1)
//每页显示的条数
const pageSize = ref<number>(3)
//品牌总数
const total = ref<number>(0)
//存储已有品牌的数据
const trademarkArr = ref<Records>([])
//控制对话框的显示与隐藏
const dialogVisible = ref<boolean>(false)
// 获取用户相关的小仓库：获取仓库内部token，登录成功以后携带给服务器
const userStore = useUserStore()
const headers = { Token: userStore.token }
const formRef = ref()
const uploading = ref(false)
//定义收集新增品牌数据
const trademarkParams = reactive<Trademark>({
    tmName: '',
    logoUrl: ''
})

//封装获取品牌列表数据的方法
const getTrademarkList = async (page = 1) => {
    currentPage.value = page
    const result: TradeMarkResponseData = await reqHasTrademark(currentPage.value, pageSize.value)
    if (result.code === 200) {
        total.value = result.data.total
        trademarkArr.value = result.data.records
    }
}
onMounted(() => {
    getTrademarkList()
})
//下拉框选择每页显示的条数
const changePageSize = () => {
    getTrademarkList()
}
//添加时显示对话框
const addTrademark = () => {
    dialogVisible.value = true
    // 清空数据
    trademarkParams.tmName = ''
    trademarkParams.logoUrl = ''
    trademarkParams.id = 0
    //清空表单验证
    formRef.value?.resetFields()
}
//编辑时显示对话框,row为当前品牌数据数据
const changeTrademark = (row: Trademark) => {
    dialogVisible.value = true
    trademarkParams.tmName = row.tmName
    trademarkParams.logoUrl = row.logoUrl
    trademarkParams.id = row.id
}
//确定添加品牌
const confirm = async () => {
    //进行表单校验
    await formRef.value.validate()
    const result = await reqAddOrUpdateTrademark(trademarkParams)
    if (result.code === 200) {
        dialogVisible.value = false
        ElMessage({
            type: 'success',
            message: trademarkParams.id ? '修改成功' : '添加成功'
        })
        getTrademarkList(trademarkParams.id ? currentPage.value : 1)
    } else {
        ElMessage({
            type: 'error',
            message: trademarkParams.id ? '修改失败' : '添加失败'
        })
    }
}
//上传图片前触发的钩子，用于限制文件类型和大小
const beforeAvatarUpload: UploadProps['beforeUpload'] = validateImageUpload
const handleUploadProgress: UploadProps['onProgress'] = () => {
    uploading.value = true
}
const handleUploadError: UploadProps['onError'] = () => {
    uploading.value = false
    ElMessage.error('Logo 上传失败，请检查网络或文件后重试')
}
//图片上传成功后触发的钩子
const handleAvatarSuccess: UploadProps['onSuccess'] = (
    response,//服务器返回的数据
    uploadFile
) => {
    uploading.value = false
    if (response.code !== 200 || !response.data) {
        trademarkParams.logoUrl = ''
        ElMessage.error(response.message || 'Logo 上传失败，请重试')
        formRef.value.validateField('logoUrl')
        return
    }
    trademarkParams.logoUrl = response.data
    //清除校验效果
    formRef.value.clearValidate('logoUrl')
}
//自定义校验规则
const rules = {
    tmName: [
        { required: true, message: '请输入品牌名称', trigger: 'change' },
        { min: 2, max: 8, message: '长度在 2 到 8 个字符', trigger: 'change' },
        {
            validator(rule: FormItemRule, value: string, callback: ValidateCallback) {
                // 任何空格都不允许
                if (value.includes(' ')) {
                    callback(new Error('品牌名不能包含空格'))
                } else {
                    callback()
                }
            },
            trigger: 'change'
        }
    ] as FormItemRule[],
    logoUrl: [
        {
            required: true,
            validator(rule: FormItemRule, value: string, callback: ValidateCallback) {
                if (value) {
                    callback()
                } else {
                    callback(new Error('请上传品牌logo'))
                }
            }
        }
    ]
}
//删除品牌
const deleteTrademark = async (id: number) => {
    const result = await reqDeleteTrademark(id)
    if (result.code === 200) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        getTrademarkList(trademarkArr.value.length === 1 ? currentPage.value - 1 : currentPage.value)
    } else {
        ElMessage({
            type: 'error',
            message: '删除失败,请检查权限'
        })
    }
}
</script>

<style scoped>
.avatar-uploader .avatar {
    width: 178px;
    height: 178px;
    display: block;
}

.avatar-uploader {
    position: relative;
}

.upload-progress {
    position: absolute;
    inset: auto 8px 8px;
    padding: 5px 8px;
    border-radius: 999px;
    background: rgb(16 36 63 / 88%);
    color: #fff;
    font-size: 12px;
    text-align: center;
}
</style>

<style>
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}
</style>
