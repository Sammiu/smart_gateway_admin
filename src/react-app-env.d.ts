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
  key: string
  name: string
  description: StringOrNull
  createDateTime?: string
}

declare interface DeviceModel {
  id: number
  categoryId: number
  categoryKey: string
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

declare interface FeatureDefModel {
  id?: number
  productId?: number
  name: string
  identifier: string
  dataType: string | number
  dataTypeName: string | undefined
  dataSpecs: any
  dataSpecsList: ArrayOrNull<any>
  rwFlag: string
  description: StringOrNull
  createDateTime?: string
}

declare interface SpacesItem {
  value: any;
  name: string | number
  label: string
}

declare interface ProductModel {
  id?: number
  categoryId: number
  categoryKey: string
  name: string
  nodeType: number
  key?: string
  description: StringOrNull
  createDateTime?: string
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
  value: number | string
}

declare interface TriggerModel {
  id: number
  sceneId: number
  thingId: number
  thingName: string
  type: string
  params: { [key]: unknown }
  event: string
  execMode: string
  description: string
  createDateTime: string
}

declare interface ActionModel {
  id: number
  sceneId: number
  thingId: number
  thingName: string
  type: string
  params: { [key]: unknown }
  enable: boolean
  execMode: string
  delay: number
  description: string
  createDateTime: string
}

declare interface SceneModel {
  id: number
  spaceId: number
  spaceName: string
  name: string
  icon: string
  enable: boolean
  actions: Array<Partial<ActionModel>>
  triggers: Array<Partial<TriggerModel>>
  description: string
  createDateTime: string
}

declare interface SmartDeviceModel {
  devId: number
  devName: string
  categoryId: number
  categoryName: string
  categoryKey: string
  productId: number
  productName: string
}

declare interface SmartDevFeatModel {
  id: number
  productId: number
  identifier: string
  dataType: string
  specs: { [key: string]: any }
  names: { [key: string]: string }
}

declare interface NetworkAddress {
  ipAddress: string
  subnetMask: string
}

declare interface NetworkConf {
  dhcp: true
  description: string
  networkCard: string
  addresses: Array<NetworkAddress>
  defGateways: Array<string>
}

declare interface LogModel {
  id: number
  category: number
  type: string
  userId: string
  action: string
  target: string
  result: string
  reason: string
  createDateTime: string
}