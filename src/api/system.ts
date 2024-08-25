import {get, uploadFile} from '@utils/request'

export function getVersion(): Promise<ApiResponse> {
  return get('/api/system/version')
}

export function manualUpgrade(file: any): Promise<ApiResponse> {
  return uploadFile('/api/system/upgrade', file)
}

export function recoveryFactorySetting(): Promise<ApiResponse> {
  return get('/api/system/recovery-factory-setting')
}

export function createDataBackup(): Promise<ApiResponse> {
  return get('/api/system/data-backup')
}

export function recoveryData(file: any): Promise<ApiResponse> {
  return uploadFile('/api/system/recovery-data', file)
}