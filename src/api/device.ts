import {get, post, put, deleteResource} from '@utils/request'

export function getDeviceData(): Promise<ApiResponse> {
  return get('/api/device/list')
}

export function getDeviceById(id: unknown): Promise<ApiResponse> {
  return get(`/api/device/${id}`)
}

export function getDeviceCount(productId: number): Promise<ApiResponse> {
  return get(`/api/device/count/${productId}`)
}

export function createDevice(params: DeviceModel): Promise<ApiResponse> {
  return post('/api/device/create', params)
}

export function updateDevice(params: DeviceModel): Promise<ApiResponse> {
  return put('/api/device/update', params)
}

export function deleteDevice(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/device/delete/${id}`)
}