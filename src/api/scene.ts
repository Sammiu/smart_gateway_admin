import {get, post, put, deleteResource} from '@utils/request'

export function getSceneData(): Promise<ApiResponse> {
  return get('/api/scene/list')
}

export function getSceneWithNotInclude(sceneId: unknown): Promise<ApiResponse> {
  return get(`/api/scene/list/${sceneId}`)
}

export function getSmartDecConf(): Promise<ApiResponse> {
  return get('/api/scene/smart-dev-conf')
}

export function getSceneById(id: unknown): Promise<ApiResponse> {
  return get(`/api/scene/${id}`)
}

export function enableScene(sceneId: number): Promise<ApiResponse> {
  return put(`/api/scene/enable/${sceneId}`)
}

export function execScene(sceneId: number): Promise<ApiResponse> {
  return get(`/api/scene/execute/${sceneId}`)
}

export function disableScene(sceneId: number): Promise<ApiResponse> {
  return put(`/api/scene/disable/${sceneId}`)
}

export function createScene(params: Partial<SceneModel>): Promise<ApiResponse> {
  return post('/api/scene/create', params)
}

export function updateScene(params: Partial<SceneModel>): Promise<ApiResponse> {
  return put('/api/scene/update', params)
}

export function deleteScene(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/scene/delete/${id}`)
}