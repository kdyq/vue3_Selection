<template>
    <el-drawer v-model="visible" title="编辑 SKU" size="min(760px, 92vw)" destroy-on-close data-testid="sku-editor">
        <el-skeleton v-if="loading" :rows="10" animated></el-skeleton>
        <el-form v-else-if="context" label-width="110px" class="sku-editor">
            <el-alert v-if="!context.images.length" title="该 SPU 没有可用图片，请先在 SPU 中补充图片后再编辑。" type="warning" :closable="false"></el-alert>
            <el-form-item label="SKU 名称"><el-input v-model="context.sku.skuName" maxlength="255" data-testid="sku-name"></el-input></el-form-item>
            <el-form-item label="价格"><el-input-number v-model="context.sku.price" :min="0" :precision="0"></el-input-number></el-form-item>
            <el-form-item label="重量"><el-input v-model="context.sku.weight" maxlength="255"></el-input></el-form-item>
            <el-form-item label="描述"><el-input v-model="context.sku.skuDesc" type="textarea" :rows="3" maxlength="255"></el-input></el-form-item>
            <el-divider content-position="left">平台属性</el-divider>
            <el-form-item v-for="attr in context.attributes" :key="attr.id" :label="attr.attrName">
                <el-select v-model="attr.selectedValueId" placeholder="请选择">
                    <el-option v-for="value in attr.values" :key="value.id" :label="value.valueName" :value="value.id"></el-option>
                </el-select>
            </el-form-item>
            <el-divider content-position="left">销售属性</el-divider>
            <el-form-item v-for="attr in context.saleAttributes" :key="attr.id" :label="attr.saleAttrName">
                <el-select v-model="attr.selectedValueId" placeholder="请选择">
                    <el-option v-for="value in attr.values" :key="value.id" :label="value.valueName" :value="value.id"></el-option>
                </el-select>
            </el-form-item>
            <el-divider content-position="left">商品图片</el-divider>
            <div class="image-grid">
                <label v-for="image in context.images" :key="image.id" class="image-card" :class="{ selected: image.selected }">
                    <el-checkbox v-model="image.selected">使用</el-checkbox>
                    <img :src="image.imgUrl" :alt="image.imgName || 'SKU 图片'">
                    <el-radio v-model="defaultImageId" :label="image.id" :disabled="!image.selected">设为主图</el-radio>
                </label>
            </div>
        </el-form>
        <template #footer>
            <el-button @click="visible = false">取消</el-button>
            <el-button data-testid="sku-save" type="primary" :loading="saving" :disabled="!context?.images.length" @click="save">保存 SKU</el-button>
        </template>
    </el-drawer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { reqSkuEditContext, reqUpdateSku } from '@/api/product/sku'
import type { SkuEditContext, SkuUpdatePayload } from '@/api/product/sku/type'

const props = defineProps<{ modelValue: boolean; skuId: number | null }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; saved: [] }>()
const visible = ref(false)
const loading = ref(false)
const saving = ref(false)
const context = ref<SkuEditContext | null>(null)
const defaultImageId = ref(0)
const originalAttrSelections = new Map<number, number>()
const originalSaleSelections = new Map<number, number>()

watch(() => props.modelValue, async value => {
    visible.value = value
    if (value && props.skuId) {
        loading.value = true
        try {
            const loaded = (await reqSkuEditContext(props.skuId)).data
            originalAttrSelections.clear()
            originalSaleSelections.clear()
            loaded.attributes.forEach(item => {
                if (item.selectedValueId !== null) originalAttrSelections.set(item.id, item.selectedValueId)
            })
            loaded.saleAttributes.forEach(item => {
                if (item.selectedValueId !== null) originalSaleSelections.set(item.id, item.selectedValueId)
            })
            context.value = loaded
            defaultImageId.value = context.value.images.find(image => image.isDefault === '1')?.id ?? 0
        } finally {
            loading.value = false
        }
    }
})
watch(visible, value => emit('update:modelValue', value))

const save = async () => {
    if (!context.value) return
    const selectedImages = context.value.images.filter(image => image.selected)
    const defaultImage = selectedImages.find(image => image.id === defaultImageId.value)
    if (!defaultImage) {
        ElMessage.warning('请选择一张已使用的图片作为主图')
        return
    }
    const payload: SkuUpdatePayload = {
        id: context.value.sku.id,
        spuID: context.value.sku.spuID,
        category3Id: context.value.sku.category3Id,
        tmId: context.value.sku.tmId,
        skuName: context.value.sku.skuName,
        price: context.value.sku.price,
        weight: context.value.sku.weight,
        skuDesc: context.value.sku.skuDesc,
        skuDefaultImg: defaultImage.imgUrl,
        skuAttrValueList: context.value.attributes
            .map(item => ({ attrId: item.id, valueId: item.selectedValueId ?? originalAttrSelections.get(item.id) }))
            .filter((item): item is { attrId: number; valueId: number } => item.valueId !== undefined),
        skuSaleAttrValueList: context.value.saleAttributes
            .map(item => ({ saleAttrId: item.id, saleAttrValueId: item.selectedValueId ?? originalSaleSelections.get(item.id) }))
            .filter((item): item is { saleAttrId: number; saleAttrValueId: number } => item.saleAttrValueId !== undefined),
        skuImageList: selectedImages.map(image => ({
            imgUrl: image.imgUrl,
            spuImgId: image.id,
            isDefault: image.id === defaultImageId.value ? '1' : '0',
        })),
    }
    saving.value = true
    try {
        await reqUpdateSku(payload)
        ElMessage.success('SKU 已更新')
        visible.value = false
        emit('saved')
    } finally {
        saving.value = false
    }
}
</script>

<style scoped>
.sku-editor { padding-right: 12px; }
.image-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.image-card { display: grid; gap: 8px; padding: 10px; border: 1px solid var(--color-border); border-radius: 12px; cursor: pointer; }
.image-card.selected { border-color: var(--el-color-primary); background: var(--color-brand-soft); }
.image-card img { width: 100%; aspect-ratio: 1; border-radius: 8px; object-fit: cover; }
</style>
