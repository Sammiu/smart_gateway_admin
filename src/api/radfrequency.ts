import {get, post, deleteResource} from '@utils/request'

export function getRFDevices(): Promise<ApiResponse> {
  return get('/api/radio_frequency/device/list')
}

export function getRadFrequencyConf(deviceId: number): Promise<ApiResponse> {
  return get(`/api/radio_frequency/config/${deviceId}`)
}

export function saveRadFrequencyConf(params: any): Promise<ApiResponse> {
  return post('/api/radio_frequency/save', params)
}

export function deleteInfrared(id: unknown): Promise<ApiResponse> {
  return deleteResource(`/api/infrared/delete/${id}`)
}