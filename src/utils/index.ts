const _toString = Object.prototype.toString

export function isObject(objToCheck: any): boolean {
  return objToCheck && _toString.call(objToCheck) === '[Object Object]'
}

export function isNotEmptyArray(arr: any): boolean {
  return Array.isArray(arr) && arr.length > 0
}

export function isNullOrEmptyArray(arr: any): boolean {
  return !arr || (Array.isArray(arr) && arr.length === 0)
}

export function isValidMacAddress(value: string) {
  const macAddressRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/
  return macAddressRegex.test(value)
}