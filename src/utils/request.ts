import queryString from 'qs'
import axios, {AxiosHeaders, AxiosPromise} from 'axios'
import {isObject} from '@utils/index'

/**
 * 统一处理网络异常
 * @param {Function} reject 请求被拒绝回调函数
 * @param {ErrorEvent} reason 被拒绝的原因
 * @param {boolean} handleError 是否自己处理异常
 *
 * @return {void}
 **/
function handleNetworkError(reject: Function, reason: any, handleError: boolean): void {
  try {
    reject && reject(reason)
  } catch (ex) {
  }
}

/**
 * 统一处理 接口新的数据格式
 * @param {Promise} httpRequest 请求promise 对象
 * @param {boolean} handleError 是否自己处理异常
 * @return {Promise} 返回promise 对象
 **/
function processRequest(httpRequest: AxiosPromise, handleError: boolean = false): Promise<ApiResponse> {
  return new Promise((resolve, reject) => httpRequest.then((response) => {
      const item: any = response.data
      if (response.status === 200) {
        if (item.success) {
          resolve(item)
        } else {
          handleNetworkError(reject, {code: item.code, message: item.message}, handleError)
        }
      } else {
        handleNetworkError(reject, new Error('网络访问异常'), handleError)
      }
    }, (reason) => handleNetworkError(reject, reason, handleError))
      .catch((e) => handleNetworkError(reject, e, handleError))
  )
}

/**
 * 以get方式提交数据
 *
 * @param {String} url 接口地址
 * @param {Object} params 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function get(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  if (isObject(params)) {
    if (params) {
      // @ts-ignore
      params.r = Math.random()
    } else {
      params = {r: Math.random()}
    }
  }
  return processRequest(axios.get(url, {params: params, headers: getHeaders()}), handleError)
}

/**
 * 以post方式提交数据
 * @param {String} url 接口地址
 * @param {Object} params 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function post(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  return processRequest(axios.post(url, params, {headers: getHeaders()}), handleError)
}

/**
 * 以put方式提交数据
 * @param {String} url 接口地址
 * @param {Object} params 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function put(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  return processRequest(axios.put(url, params, {headers: getHeaders()}), handleError)
}

export function putWithRaw(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  const headers = Object.assign({'Content-Type': 'text/plain'}, getHeaders())
  return processRequest(axios.put(url, params, {headers}), handleError)
}

/**
 * 以delete方式提交数据
 * @param {String} url 接口地址
 * @param {Object | Array} data 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function deleteResource(url: string, data?: unknown, handleError?: boolean): Promise<ApiResponse> {
  return processRequest(axios.delete(url, {headers: getHeaders(), data}), handleError)
}

/**
 * 以访问表单的格式提交数据
 *
 * @param {String} url 接口地址
 * @param {Object} params 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function postWithForm(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  const headers = Object.assign({'Content-Type': 'application/x-www-form-urlencoded'}, getHeaders())
  return processRequest(axios.post(url, queryString.stringify(params), {headers}), handleError)
}

export function postWithRaw(url: string, params?: unknown, handleError?: boolean): Promise<ApiResponse> {
  const headers = Object.assign({'Content-Type': 'text/plain'}, getHeaders())
  return processRequest(axios.post(url, JSON.stringify(params), {headers}), handleError)
}

/**
 * 提交文件
 *
 * @param {String} url 接口地址
 * @param {Object} params 需要提交的参数
 * @param {boolean} handleError 是否自己处理异常
 **/
export function postWithFile(url: string, params?: unknown, handleError?: boolean) {
  const headers = Object.assign({'Content-Type': 'multipart/form-data'}, getHeaders())
  return processRequest(axios.post(url, params, {headers}), handleError)
}

export function uploadFile(url: string, file: File | FileList, handleError?: boolean): Promise<ApiResponse> {
  return processRequest(axios.post(url, file), handleError)
}

/**
 * 以访问表单的格式提交数据
 *
 * @return {Object} Http 自定义头部信息
 **/
function getHeaders(): AxiosHeaders {
  return new AxiosHeaders()
}
