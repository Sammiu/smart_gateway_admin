import SceneDining from '@img/scene_dining.png'
import SceneGarden from '@img/scene_garden.png'
import SceneGoHome from '@img/scene_go_home.png'
import SceneIllumination from '@img/scene_illumination.png'
import SceneLeaveHome from '@img/scene_leave_home.png'
import SceneMeeting from '@img/scene_meeting.png'
import SceneMorningLight from '@img/scene_morning_light.png'
import SceneMovie from '@img/scene_movie.png'
import SceneOffWork from '@img/scene_off_work.png'
import SceneSleep from '@img/scene_sleep.png'
import SceneWork from '@img/scene_work.png'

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

interface IconOption extends Option {
  img: string
}
export const SCENE_ICON_NAME_MAP: { [key: string]: string } = {
  scene_dining: '就餐',
  scene_garden: '花园',
  scene_go_home: '回家',
  scene_illumination: '照明',
  scene_leave_home: '离家',
  scene_meeting: '会议',
  scene_morning_light: '晨曦',
  scene_movie: '影院',
  scene_off_work: '下班',
  scene_sleep: '睡眠',
  scene_work: '上班'
}

export const SCENE_ICON_MAP: { [key: string]: string } = {
  scene_dining: SceneDining,
  scene_garden: SceneGarden,
  scene_go_home: SceneGoHome,
  scene_illumination: SceneIllumination,
  scene_leave_home: SceneLeaveHome,
  scene_meeting: SceneMeeting,
  scene_morning_light: SceneMorningLight,
  scene_movie: SceneMovie,
  scene_off_work: SceneOffWork,
  scene_sleep: SceneSleep,
  scene_work: SceneWork
}

export const SCENE_ICONS: IconOption[] = [
  {text: '就餐', value: 'scene_dining', img: SceneDining},
  {text: '花园', value: 'scene_garden', img: SceneGarden},
  {text: '回家', value: 'scene_go_home', img: SceneGoHome},
  {text: '照明', value: 'scene_illumination', img: SceneIllumination},
  {text: '离家', value: 'scene_leave_home', img: SceneLeaveHome},
  {text: '会议', value: 'scene_meeting', img: SceneMeeting},
  {text: '晨曦', value: 'scene_morning_light', img: SceneMorningLight},
  {text: '影院', value: 'scene_movie', img: SceneMovie},
  {text: '下班', value: 'scene_off_work', img: SceneOffWork},
  {text: '睡眠', value: 'scene_sleep', img: SceneSleep},
  {text: '上班', value: 'scene_work', img: SceneWork},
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