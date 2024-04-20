import {get, post, put, deleteResource} from '@utils/request'

export function getFeatureData(): Promise<ApiResponse> {
  return get('/api/feature/list')
}

export function getFeatureDataByPid(productId: string | undefined): Promise<ApiResponse> {
  return get(`/api/feature/${productId}/list`)
}

export function getFeatureById(id: number): Promise<ApiResponse> {
  return get(`/api/feature/${id}`)
}

export function createFeature(params: FeatureDefModel): Promise<ApiResponse> {
  return post('/api/feature/create', params)
}

export function updateFeature(params: FeatureDefModel): Promise<ApiResponse> {
  return put('/api/feature/update', params)
}

export function deleteFeature(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/feature/delete/${id}`)
}