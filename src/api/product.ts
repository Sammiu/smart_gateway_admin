import {get, post, put, deleteResource} from '@utils/request'

export function getProductData(): Promise<ApiResponse> {
  return get('/api/product/list')
}

export function getProductById(id: unknown): Promise<ApiResponse> {
  return get(`/api/product/${id}`)
}

export function createProduct(params: ProductModel): Promise<ApiResponse> {
  return post('/api/product/create', params)
}

export function updateProduct(params: ProductModel): Promise<ApiResponse> {
  return put('/api/product/update', params)
}

export function deleteProduct(id: number): Promise<ApiResponse> {
  return deleteResource(`/api/product/delete/${id}`)
}