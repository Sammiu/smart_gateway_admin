export const PROTOCOL_UNKNOWN: number = 0
export const PROTOCOL_IR: number = 1
export const PROTOCOL_RF: number = 2

export const mapOfProtocolName: Map<number, string> = new Map<number, string>([
  [PROTOCOL_UNKNOWN, "未知协议"],
  [PROTOCOL_IR, "红外"],
  [PROTOCOL_RF, "射频"]
])

export const DEVICE_UNKNOWN: number = 0;
export const DEVICE_SWITCH: number = 1;
export const DEVICE_AIR_CONDITIONER: number = 2;
export const DEVICE_TELEVISION: number = 3;
export const DEVICE_SET_TOP_BOX: number = 4;

export const mapOfDeviceTypeName: Map<number, string> = new Map<number, string>([
  [DEVICE_UNKNOWN, "未知设备"],
  [DEVICE_SWITCH, "开关"],
  [DEVICE_AIR_CONDITIONER, "空调"],
  [DEVICE_TELEVISION, "电视机"],
  [DEVICE_SET_TOP_BOX, "机顶盒"]
])

export const PROTOCOLS: Option[] = [
  {text: mapOfProtocolName.get(PROTOCOL_IR), value: PROTOCOL_IR},
  {text: mapOfProtocolName.get(PROTOCOL_RF), value: PROTOCOL_RF},
]

export const DEVICE_TYPES: Option[] = [
  {text: mapOfDeviceTypeName.get(DEVICE_SWITCH), value: DEVICE_SWITCH},
  {text: mapOfDeviceTypeName.get(DEVICE_AIR_CONDITIONER), value: DEVICE_AIR_CONDITIONER},
  {text: mapOfDeviceTypeName.get(DEVICE_TELEVISION), value: DEVICE_TELEVISION},
  {text: mapOfDeviceTypeName.get(DEVICE_SET_TOP_BOX), value: DEVICE_SET_TOP_BOX}
]

export const NODE_TYPES: Option[] = [
  {text: '设备', value: 1},
  {text: '网关', value: 2}
]

export const DATA_TYPES: Option[] = [
  {text: 'int32 (整数型)', value: 'int'},
  {text: 'float (浮点型)', value: 'float'},
  {text: 'double (双精度型)', value: 'double'},
  {text: 'enum (枚举型)', value: 'enum'},
  {text: 'bool (布尔型)', value: 'bool'}
]

export const UNIT_TYPES: Option[] = [
  {text: '%/百分比', value: '%'},
  {text: '°c/摄氏度', value: '°c'},
  {text: 'K/开尔文', value: 'K'},
]

export const MODE_NAME_MAP: { [key: string]: string } = {
  cooling: '制冷',
  dehumidify: '除湿',
  fan: '通风',
  auto: '自动',
  hot: '制热'
}

export const FAN_SPEED_NAME_MAP: { [key: string]: string } = {
  auto: '自动',
  low: '低风',
  middle: '中风',
  high: '高风'
}

window.POWER_SWITCH = 'switch'
window.TARGET_TEMPERATURE = 'targetTemperature'
window.MODE = 'mode'
window.FAN_SPEED = 'fanSpeed'