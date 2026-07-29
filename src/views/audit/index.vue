<template>
    <div class="business-page">
        <header class="page-heading">
            <div>
                <p class="page-heading__eyebrow">OPERATION GOVERNANCE</p>
                <h1>操作审计</h1>
                <p>追踪关键授权、删除和商品写操作；敏感请求内容不会进入日志。</p>
            </div>
        </header>
        <el-card>
            <el-form inline :model="query">
                <el-form-item label="操作者"><el-input v-model="query.actor" clearable placeholder="用户名"></el-input></el-form-item>
                <el-form-item label="模块">
                    <el-select v-model="query.resourceType" clearable placeholder="全部模块">
                        <el-option v-for="item in resources" :key="item" :label="item" :value="item"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="结果">
                    <el-select v-model="query.result" clearable placeholder="全部结果">
                        <el-option label="成功" value="success"></el-option>
                        <el-option label="失败" value="failure"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item><el-button type="primary" @click="load(1)">查询</el-button></el-form-item>
            </el-form>
            <el-table :data="records" border stripe v-loading="loading">
                <el-table-column prop="occurredAt" label="发生时间" min-width="180"></el-table-column>
                <el-table-column prop="actorUsername" label="操作者" min-width="120"></el-table-column>
                <el-table-column prop="action" label="操作" min-width="180"></el-table-column>
                <el-table-column prop="resourceType" label="模块" width="110"></el-table-column>
                <el-table-column prop="resourceId" label="资源 ID" width="120"></el-table-column>
                <el-table-column label="结果" width="100">
                    <template #default="{ row }"><el-tag :type="row.result === 'success' ? 'success' : 'danger'">{{ row.result === 'success' ? '成功' : '失败' }}</el-tag></template>
                </el-table-column>
                <el-table-column prop="businessCode" label="业务码" width="90"></el-table-column>
                <el-table-column prop="durationMs" label="耗时(ms)" width="100"></el-table-column>
                <el-table-column prop="requestId" label="请求 ID" min-width="260" show-overflow-tooltip></el-table-column>
            </el-table>
            <el-pagination v-model:current-page="query.page" v-model:page-size="query.limit" :total="total"
                layout="prev, pager, next, sizes, total" :page-sizes="[10, 20, 50]" @current-change="load"
                @size-change="load(1)"></el-pagination>
        </el-card>
    </div>
</template>

<script setup lang="ts" name="audit">
import { onMounted, reactive, ref } from 'vue'
import { reqAuditOperations } from '@/api/audit'
import type { AuditRecord } from '@/api/audit/type'

const resources = ['user', 'role', 'trademark', 'spu', 'sku', 'profile']
const query = reactive({ page: 1, limit: 20, actor: '', resourceType: '', result: '' })
const records = ref<AuditRecord[]>([])
const total = ref(0)
const loading = ref(false)
const load = async (page = query.page) => {
    query.page = page
    loading.value = true
    try {
        const response = await reqAuditOperations(query)
        records.value = response.data.records
        total.value = response.data.total
    } finally {
        loading.value = false
    }
}
onMounted(() => load())
</script>
