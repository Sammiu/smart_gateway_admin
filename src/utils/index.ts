const _toString = Object.prototype.toString

export function isObject(objToCheck: any): boolean {
  return objToCheck && _toString.call(objToCheck) === '[Object Object]'
}