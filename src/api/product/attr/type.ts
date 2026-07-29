import type { ApiResponse } from '@/api/types'

// 分类ts类型
export interface CategoryObj {
  id: number | string
  name: string
  category1Id?: number
  category2Id?: number
}

// 分类接口返回数据的类型
export type CategoryResponseData = ApiResponse<CategoryObj[]>

// 属性与属性值的数据类型

// 属性值对象的ts类型
export interface AttrValue {
  id?: number
  valueName: string
  attrId?: number
  flag?: boolean
}

// 存储每一个属性值的数组类型
export type AttrValueList = AttrValue[]

// 属性对象
export interface Attr {
  id?: number
  attrName: string
  categoryId: number | string
  categoryLevel: number
  attrValueList: AttrValueList
  attrIdAndValueId?: string
}

// 存储每一个属性对象数组类型
export type AttrList = Attr[]

// 属性接口返回的数据类型
export type AttrResponseData = ApiResponse<AttrList>
