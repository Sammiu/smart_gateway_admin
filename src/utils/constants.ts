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
export const DEVICE_AIR_CONDITIONER: string = 'air_conditioner'
export const DEVICE_TELEVISION: string = 'television'
export const DEVICE_SET_TOP_BOX: string = 'set_top_box'

export const CATEGORY_PANEL: string = 'panel'
export const CATEGORY_AIR_CONDITIONER: string = 'air_conditioner'
export const CATEGORY_TELEVISION: string = 'television'
export const CATEGORY_SET_TOP_BOX: string = 'set_top_box'
export const CATEGORY_FAN: string = 'fan'

// export const

export const PROTOCOLS: Option[] = [
  {text: mapOfProtocolName.get(PROTOCOL_IR), value: PROTOCOL_IR},
  {text: mapOfProtocolName.get(PROTOCOL_RF), value: PROTOCOL_RF},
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
  heating: '制热'
}

export const FAN_SPEED_NAME_MAP: { [key: string]: string } = {
  auto: '自动',
  low: '低风',
  middle: '中风',
  high: '高风'
}

export const TV_BUTTON_NAME_MAP: { [key: string]: string } = {
  decrease: '音量-',
  increase: '音量+',
  left: '左',
  right: '右',
  up: '上',
  down: '下',
  sure: '确定'
}

window.ACTION_SMART_DEVICE = 'smart_device_action'
window.ACTION_SMART_SCENE = 'smart_scene_action'
window.SMART_SCENE_DISABLE = 'smart_scene_disable'
window.SMART_SCENE_ENABLE = 'smart_scene_enable'
window.SMART_SCENE_EXECUTE = 'smart_scene_execute'
window.POWER_SWITCH = 'switch'
window.POWER_ON = 'on'
window.POWER_OFF = 'off'
window.TARGET_TEMPERATURE = 'targetTemperature'
window.MODE = 'mode'
window.FAN_SPEED = 'fanSpeed'
window.EXECUTE_EDGE_MODE = 'edge_mode'
window.EXECUTE_CLOUD_MODE = 'cloud_mode'
window.TRIGGER_MANUAL_CLICK_TYPE = 'manual_click_trigger'
window.TRIGGER_SMART_DEVICE_TYPE = 'smart_device_trigger'