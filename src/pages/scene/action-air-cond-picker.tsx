import React, {useState} from 'react'
import {Button, Drawer, Dropdown, type MenuProps, message, Row, Slider, SliderSingleProps} from 'antd'
import styles from '@pages/scene/form.module.less'
import {CheckCircleOutlined, RightOutlined} from '@ant-design/icons'

declare type FeatModelOrUndefined = SmartDevFeatModel | undefined

interface ActionAirCondPickerProps {
  feats: SmartDevFeatModel[] | undefined

  onOk?(action: Partial<ActionModel>): void
}

const ActionAirCondPicker: React.FunctionComponent<ActionAirCondPickerProps> = props => {
  const [powerFeat] = useState<FeatModelOrUndefined>(getFeat(window.POWER_SWITCH))
  const [temperatureFeat] = useState<FeatModelOrUndefined>(getFeat(window.TARGET_TEMPERATURE))
  const [modeFeat] = useState<FeatModelOrUndefined>(getFeat(window.MODE))
  const [fanSpeedFeat] = useState<FeatModelOrUndefined>(getFeat(window.FAN_SPEED))

  const [power, setPower] = useState<string>()
  const [temperature, setTemperature] = useState<string>()
  const [mode, setMode] = useState<string>()
  const [fanSpeed, setFanSpeed] = useState<string>()

  const [open, set0pen] = useState<boolean>(false)
  const [sliderVal, setSliderVal] = useState<number>(0)

  const [modeItems] = useState<MenuProps['items']>(getItems(modeFeat, setMode))
  const [fanSpeedItems] = useState<MenuProps['items']>(getItems(fanSpeedFeat, setFanSpeed))

  function getFeat(identify: string): FeatModelOrUndefined {
    return props.feats?.find(item => item.identifier === identify)
  }

  function getItems(feat: FeatModelOrUndefined, dispatch: React.Dispatch<React.SetStateAction<string | undefined>>): MenuProps['items'] {
    return Object.keys(feat?.specs || {}).map(key => {
      return {
        key: key,
        label: (<div className="text-center">{feat?.names[key]}</div>),
        onClick: () => dispatch(key)
      }
    })
  }

  function handleConfirm(): void {
    const action: Partial<ActionModel> = {type: window.ACTION_SMART_DEVICE}
    if (power === window.POWER_ON) {
      if (!temperature) {
        message.open({type: 'error', content: '温度不能缺省'})
        return
      }

      if (!mode) {
        message.open({type: 'error', content: '模式不能缺省'})
        return
      }

      if (!fanSpeed) {
        message.open({type: 'error', content: '风速不能缺省'})
        return
      }

      const ctlAttr: string = `${powerFeat?.specs[power]}-${temperature}-${modeFeat?.specs[mode]}-${fanSpeedFeat?.specs[fanSpeed]}`
      action.params = {ctlAttr, power: power, targetTemperature: temperature, mode: mode, fanSpeed: fanSpeed}
      action.description = `${powerFeat?.names[power]}, ${temperature}°C, ${modeFeat?.names[mode]}, ${fanSpeedFeat?.names[fanSpeed]}`
    } else {
      const key: string = `${power}`
      action.params = {power: power, ctlAttr: powerFeat?.specs[key]}
      action.description = powerFeat?.names[key]
    }
    props.onOk?.(action)
  }

  function handleConfirmTemperature(): void {
    setTemperature(sliderVal.toString())
    set0pen(false)
  }

  function handleOpenDrawer(): void {
    const value: string = temperature || temperatureFeat?.specs['min']
    setSliderVal(parseInt(value))
    set0pen(true)
  }

  function renderTemperatureDrawer(): React.JSX.Element {
    const min: string = temperatureFeat?.specs['min'] || 20
    const max: string = temperatureFeat?.specs['max'] || 30

    return (
      <Drawer placement={'bottom'}
              onClose={() => set0pen(false)}
              open={open}>
        <Row justify={'center'} className="margin_top__30">
          <Slider style={{width: '70%'}}
                  value={sliderVal}
                  step={parseInt(temperatureFeat?.specs['step']) || 1}
                  min={parseInt(min) || 20}
                  max={parseInt(max) || 30}
                  marks={{[min]: `${min}°C`, [max]: `${max}°C`}}
                  onChange={val => setSliderVal(val)}/>
        </Row>
        <div className={"text-center margin_top__30"}>
          <Button onClick={handleConfirmTemperature}>确定</Button>
        </div>
      </Drawer>
    )
  }

  return (
    <div>
      <div className={[styles.picker_panel_cell, power === window.POWER_ON ? styles.attr_selected : ''].join(' ')}
           onClick={() => setPower(window.POWER_ON)}>
        <span>开</span>
        <CheckCircleOutlined className={styles.picker_cell_right_checkbox}/>
      </div>
      <div style={{display: power === window.POWER_ON ? 'block' : 'none'}}>
        <div className={styles.picker_panel_cell} onClick={handleOpenDrawer}>
          <span>温度</span>
          <div className={styles.panel_cell_right_content}>
            <span>{temperature}</span>
            <RightOutlined className={styles.picker_cell_right_arrow}/>
          </div>
        </div>
        <Dropdown menu={{items: modeItems}} trigger={['click']}>
          <div className={styles.picker_panel_cell}>
            <span>模式</span>
            <div className={styles.panel_cell_right_content}>
              <span>{modeFeat?.names[mode || '']}</span>
              <RightOutlined className={styles.picker_cell_right_arrow}/>
            </div>
          </div>
        </Dropdown>
        <Dropdown menu={{items: fanSpeedItems}} trigger={['click']}>
          <div className={styles.picker_panel_cell}>
            <span>风速</span>
            <div className={styles.panel_cell_right_content}>
              <span>{fanSpeedFeat?.names[fanSpeed || '']}</span>
              <RightOutlined className={styles.picker_cell_right_arrow}/>
            </div>
          </div>
        </Dropdown>
      </div>
      <div className={[styles.picker_panel_cell, power === window.POWER_OFF ? styles.attr_selected : ''].join(' ')}
           onClick={() => setPower(window.POWER_OFF)}>
        <span>关</span>
        <CheckCircleOutlined className={styles.picker_cell_right_checkbox}/>
      </div>
      <div className={"text-center margin_top__30"} style={{display: power ? 'block' : 'none'}}>
        <Button onClick={handleConfirm}>确定</Button>
      </div>
      {renderTemperatureDrawer()}
    </div>
  )
}

export default ActionAirCondPicker