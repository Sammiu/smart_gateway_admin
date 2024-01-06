import {get, post, put, deleteResource} from '@utils/request'

export function getSpaceData(): Promise<ApiResponse> {
  return get('/api/space/list')
}

export function getSpaceById(id: number): Promise<ApiResponse> {
  return get(`/api/space/${id}`)
}

export function createSpace(params: SpaceModel): Promise<ApiResponse> {
  return post('/api/space/create', params)
}

export function updateSpace(params: SpaceModel): Promise<ApiResponse> {
  return put('/api/space/update', params)
}

export function deleteSpace(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/space/delete/${id}`)
}