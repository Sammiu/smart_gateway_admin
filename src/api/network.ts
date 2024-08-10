import {get, put} from '@utils/request'

export function getNetworkInfo(): Promise<ApiResponse> {
  return get('/api/network/configs')
}

export function updateNetworkConfig(params: any): Promise<ApiResponse> {
  return put('/api/network/conf', params)
}

