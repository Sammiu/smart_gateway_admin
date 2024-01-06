/// <reference types="react-scripts" />

declare module "*.module.less" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare type StringOrNull = string | null
declare type ArrayOrNull<T> = T[] | null
declare type ArrayOrUndefined<T> = T[] | undefined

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
  type: number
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

declare interface DeviceModel {
  id: number
  categoryId: number
  spaceId: number
  remoteId: string
  name: string
  mac: string
  protocol: number
  serialNumber: string
  sort: number
  description: string
  createDateTime: string
}

declare interface SpaceModel {
  children: ArrayOrNull<SpaceModel>;
  id: number
  parentId: number
  name: string
  level: number
  description: StringOrNull
  createDateTime?: string
}

declare interface Option {
  text: string | undefined
  value: number
}