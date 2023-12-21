/// <reference types="react-scripts" />

declare module "*.module.less" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare type StringOrNull = string | null
declare type ArrayOrNull<T> = T[] | null

declare interface ApiResponse {
  success: boolean
  statusCode: number
  message: string
  data: any
}

declare interface AttrModel {
  id?: number
  label: string
  name: string
  value: number
  minimum: number
  maximum: number
}

declare interface CategoryModel {
  id?: number
  name: string
  description: StringOrNull
  createDateTime?: string
}

declare interface CategoryServiceModel {
  id?: number
  name: string
  value: string
  permission: number
  description: StringOrNull
  attrs: ArrayOrNull<AttrModel>
}

