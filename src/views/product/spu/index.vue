<template>
    <div class="business-page">
        <header class="page-heading">
            <div>
                <p class="page-heading__eyebrow">PRODUCT CATALOG</p>
                <h1>SPU 管理</h1>
                <p>按分类维护标准产品、销售属性、图片及其 SKU。</p>
            </div>
        </header>
        <!-- 三级分类 -->
        <Category :scene="scene"></Category>
        <el-card style="margin: 10px 0;">
            <div v-show="scene == 0">
                <div>
                    <el-button type="primary" size="default" icon="Plus" :disabled="categoryStore.c3Id ? false : true"
                        @click="addSpu" v-has="`btn.Spu.add`">添加SPU</el-button>
                    <el-table border style="margin: 10px 0;" :data="records">
                        <el-table-column label="序号" type="index" align="center" width="80px">
                        </el-table-column>
                        <el-table-column label="SPU名称" prop="spuName" width="120px">
                        </el-table-column>
                        <el-table-column label="SPU描述" prop="description" show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column label="操作" width="250px" fixed="right">
                            <template v-slot="{ row }">
                                <el-button type="primary" size="default" icon="Plus" title="添加SKU"
                                    @click="addSku(row as SpuData)" v-has="`btn.Spu.addsku`"></el-button>
                                <el-button type="warning" size="default" icon="Edit" title="修改SPU"
                                    @click="updateSpu(row as SpuData)" v-has="`btn.Spu.update`"></el-button>
                                <el-button type="info" size="default" icon="View" title="查看SKU列表"
                                    @click="viewSku(row as SpuData)" v-has="`btn.Spu.skus`"></el-button>
                                <el-popconfirm :title="`你确定删除${row.spuName}吗`" width="auto" @confirm="deleteSpu(row as SpuData)">
                                    <template #reference>
                                        <el-button type="danger" size="default" icon="Delete" title="删除SPU" v-has="`btn.Spu.delete`"></el-button>
                                    </template>
                                </el-popconfirm>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <!-- 分页器 -->
                <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
                    :page-sizes="[3, 5, 7, 9]" :background="true" layout="prev, pager, next, jumper,->,sizes,total"
                    :total="total" :pager-count="5" @current-change="getHasSpu" @size-change="changePageSize" ></el-pagination>
            </div>
            <!-- 添加或修改spu -->
            <spuForm ref="spu" v-show="scene == 1" @change-scene="changeScene" ></spuForm>
            <!-- 添加SKU -->
            <skuForm ref="sku" v-show="scene == 2" @change-scene="changeScene" ></skuForm>
            <!-- dialog对话框，展示已有的sku数据 -->
            <el-dialog v-model="show" title="SKU列表">
                <el-table border stripe :data="skuArr">
                    <el-table-column label="名称" prop="skuName"></el-table-column>
                    <el-table-column label="价格" prop="price"></el-table-column>
                    <el-table-column label="重量" prop="weight"></el-table-column>
                    <el-table-column label="图片">
                        <template v-slot="{ row }">
                            <img :src="row.skuDefaultImg" :alt="`${row.skuName} 商品图片`"
                                style="width: 100px;height: 100px;" @error="useImageFallback">
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>

<script setup lang="ts" name="spu">
import { onBeforeRouteLeave } from 'vue-router'
import { ElMessage } from 'element-plus';
import { ref, watch } from 'vue';
import { reqHasSpu, reqSkuList, reqRemoveSpu } from '@/api/product/spu'
import type { HasSpuResponseData, Records, SpuData, SkuInfoData, SkuData } from '@/api/product/spu/type';
import { useCategoryStore } from '@/store/modules/catrogry';
import { useImageFallback } from '@/utils/image'
//引入子组件
import spuForm from './spuForm.vue';
import skuForm from './skuForm.vue';
const categoryStore = useCategoryStore();
const spu = ref<any>();
const sku = ref<any>();
//定义场景
const scene = ref<number>(0);//0：显示已有SPU  1：添加或修改SPU 2：添加SKU
//默认页码
const currentPage = ref<number>(1);
//默认每页显示的条数
const pageSize = ref<number>(3);
//总条数
const total = ref<number>(0);
// 存储已有的SPU数据
const records = ref<Records>([])
//存储SKU
const skuArr = ref<SkuData[]>([])
//控制dialog的显示与隐藏
const show = ref<boolean>(false)
//获取某个三级分类下的SPU列表
const getHasSpu = async (page = 1) => {
    currentPage.value = page;
    const result: HasSpuResponseData = await reqHasSpu(currentPage.value, pageSize.value, categoryStore.c3Id);
    if (result.code == 200) {
        records.value = result.data.records;
        total.value = result.data.total;
    }
}
//监听三级分类id的变化
watch(() => categoryStore.c3Id, () => {
    //清空SPU数据
    currentPage.value = 1;
    total.value = 0;
    records.value = [];
    if (categoryStore.c3Id) {
        getHasSpu();
    }
}, { immediate: true, deep: true })
//改变每页显示的条数
const changePageSize = () => {
    getHasSpu();
}
//添加SPU
const addSpu = () => {
    scene.value = 1;
    //调用子组件方法
    spu.value.initAddSpu(categoryStore.c3Id)
}
// 修改SPU
const updateSpu = (row: SpuData) => {
    //切换场景
    scene.value = 1;
    //调用子组件方法获取完整的SPU数据
    spu.value.initHasSpuData(row)
}
//子组件spuForm的自定义事件
const changeScene = ({ flag, params }: { flag: number; params: string }) => {
    scene.value = flag;
    //再次获取已有的SPU数据
    if (params == 'update') {
        //更新留在当前页
        getHasSpu(currentPage.value);
    } else {
        //添加留在第一页
        getHasSpu();
    }

}
//添加SKU回调
const addSku = (row: SpuData) => {
    scene.value = 2;
    //调用子组件的方法初始化基础数据
    sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
//查看SKU列表
const viewSku = async (row: SpuData) => {
    const result: SkuInfoData = await reqSkuList(row.id as number)
    if (result.code == 200) {
        skuArr.value = result.data
        //显示对话框
        show.value = true
    }
}
//删除SPU
const deleteSpu = async (row: SpuData) => {
    const result: any = await reqRemoveSpu(row.id as number)
    if (result.code == 200) {
        ElMessage.success('删除成功')
        getHasSpu(records.value.length > 1 ? currentPage.value : currentPage.value - 1)
    }
    else {
        ElMessage.error('删除失败，请重试')
    }
}
//路由切换时清除数据
onBeforeRouteLeave(() => {
    categoryStore.reset()

    records.value = []
    total.value = 0
    currentPage.value = 1
    pageSize.value = 3
    scene.value = 0
})
</script>

<style scoped></style>
