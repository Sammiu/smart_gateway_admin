import {get, post, deleteResource} from '@utils/request'

export function getInfraredDevices(): Promise<ApiResponse> {
  return get('/api/infrared/device/list')
}

export function getInfraredData(deviceId: unknown): Promise<ApiResponse> {
  return get(`/api/infrared/list/${deviceId}`)
}

export function infraredLearning(mac: string | undefined): Promise<ApiResponse> {
  return get(`/api/infrared/learning/${mac}`)
}

export function debugCommand(params: any): Promise<ApiResponse> {
  return post('/api/infrared/debug', params)
}

export function batchAddCommand(params: any): Promise<ApiResponse> {
  return post('/api/infrared/batchCreate', params)
}

export function deleteInfrared(id: unknown): Promise<ApiResponse> {
  return deleteResource(`/api/infrared/delete/${id}`)
}