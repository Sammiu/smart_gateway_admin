import {get} from '@utils/request'

export function getLogs(offset: number, limit: number, queryParams: any): Promise<ApiResponse> {
  return get(`/api/log/list/${offset}/${limit}`, queryParams)
}