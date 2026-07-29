// SKU 模块接口管理
import request from '@/utils/request'
import type { SkuEditContextResponse, SkuInfoData, SkuResponseData, SkuUpdatePayload } from './type'
import type { EmptyApiResponse } from '@/api/types'
// 枚举地址
enum API {
  // 获取已有的商品的数据-SKU
  SKU_URL = '/admin/product/list/',
  // 商品上架
  SALE_URL = '/admin/product/onSale/',
  // 商品下架
  CANCELSALE_URL = '/admin/product/cancelSale/',
  // 获取商品详情
  SKUINFO_URL = '/admin/product/getSkuInfo/',
  // 删除已有的商品
  DELETESKU_URL = '/admin/product/deleteSku/',
  SKU_EDIT_CONTEXT_URL = '/admin/product/skuEditContext/',
  UPDATE_SKU_URL = '/admin/product/updateSkuInfo',
}

// 获取商品SKU的接口
export const reqSkuList = (page: number, limit: number) =>
  request.get<unknown, SkuResponseData>(API.SKU_URL + `${page}/${limit}`)

// 已有商品上架的请求
export const reqSaleSku = (skuId: number) => request.get<unknown, EmptyApiResponse>(API.SALE_URL + skuId)

// 商品下架
export const reqCancelSale = (skuId: number) => request.get<unknown, EmptyApiResponse>(API.CANCELSALE_URL + skuId)

// 获取商品详情的接口
export const reqSkuInfo = (skuId: number) => request.get<unknown, SkuInfoData>(API.SKUINFO_URL + skuId)

// 删除已有的商品
export const reqRemoveSku = (skuId: number) => request.delete<unknown, EmptyApiResponse>(API.DELETESKU_URL + skuId)

export const reqSkuEditContext = (skuId: number) =>
  request.get<unknown, SkuEditContextResponse>(API.SKU_EDIT_CONTEXT_URL + skuId)

export const reqUpdateSku = (payload: SkuUpdatePayload) =>
  request.put<unknown, EmptyApiResponse>(API.UPDATE_SKU_URL, payload)
