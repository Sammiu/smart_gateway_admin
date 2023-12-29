import {get, post, put, deleteResource} from '@utils/request'
import * as dgram from "dgram";

export function getCategoryData(): Promise<ApiResponse> {
  return get('/api/category/list')
}

export function getCategoryById(id: number): Promise<ApiResponse> {
  return get(`/api/category/${id}`)
}

export function createCategory(params: CategoryModel): Promise<ApiResponse> {
  return post('/api/category/create', params)
}

export function updateCategory(params: CategoryModel): Promise<ApiResponse> {
  return put('/api/category/update', params)
}

export function deleteCategory(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/category/delete/${id}`)
}