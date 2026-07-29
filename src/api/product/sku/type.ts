import type { ApiResponse, PageData } from '@/api/types'

// 定义SKU对象的ts类型
// SKU 平台属性
export interface SkuAttrValue {
  attrId: string | number // 平台属性ID
  valueId: string | number // 属性值ID
  attrName: string
  id: number
  skuId: number
  valueName: string
}

// SKU 图片
export interface SkuImg {
  id: number
  skuId: number
  imgName: string
  imgUrl: string
  spuImgId: number
  isDefault: string
}

// SKU 销售属性
export interface SkuSaleAttrValue {
  saleAttrId: string | number // 销售属性ID
  saleAttrValueId: string | number // 销售属性值ID
  id: number
  saleAttrName: string
  saleAttrValueName: string
  skuId: number
}

// SKU 数据
export interface SkuData {
  category3Id: string | number // 三级分类的ID
  spuId: string | number // 已有的SPU的ID
  tmId: string | number // SPU 品牌ID
  skuName: string // SKU 名字
  price: string | number // SKU 价格
  weight: string | number // SKU 重量
  skuDesc: string // SKU 描述
  skuAttrValueList: SkuAttrValue[] // 平台属性
  skuSaleAttrValueList: SkuSaleAttrValue[] // 销售属性
  skuImageList: SkuImg[] // SKU 图片
  skuDefaultImg: string // 售卖SKU图片地址
  isSale: number // 商品上架与下架
  id: number // 商品ID
}

// 获取 SKU 接口返回的数据 ts 类型
export type SkuResponseData = ApiResponse<PageData<SkuData> & {
  orders: []
  optimizeCountSql: boolean
  hitCount: boolean
  countId: null
  maxLimit: null
  searchCount: boolean
}>

// SKU商品详细接口TS类型
export type SkuInfoData = ApiResponse<SkuData>

export interface SkuEditOption {
  id: number
  valueName: string
}

export interface SkuEditAttribute {
  id: number
  attrName: string
  selectedValueId: number | null
  values: SkuEditOption[]
}

export interface SkuEditSaleAttribute {
  id: number
  saleAttrName: string
  selectedValueId: number | null
  values: SkuEditOption[]
}

export interface SkuEditImage {
  id: number
  imgName: string
  imgUrl: string
  selected: boolean
  isDefault: string
}

export interface SkuEditContext {
  sku: {
    id: number
    spuID: number
    category3Id: number
    tmId: number
    skuName: string
    weight: string
    price: number
    skuDesc: string
    skuDefaultImg: string
    isSale: number
  }
  category: { c1Id: number; c2Id: number; c3Id: number } | null
  attributes: SkuEditAttribute[]
  saleAttributes: SkuEditSaleAttribute[]
  images: SkuEditImage[]
}

export interface SkuUpdatePayload {
  id: number
  spuID: number
  category3Id: number
  tmId: number
  skuName: string
  price: number
  weight: string
  skuDesc: string
  skuDefaultImg: string
  skuAttrValueList: { attrId: number; valueId: number }[]
  skuSaleAttrValueList: { saleAttrId: number; saleAttrValueId: number }[]
  skuImageList: { imgUrl: string; spuImgId: number; isDefault: string }[]
}

export type SkuEditContextResponse = ApiResponse<SkuEditContext>
