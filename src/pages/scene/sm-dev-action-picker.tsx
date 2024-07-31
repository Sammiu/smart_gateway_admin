import React, {useEffect, useState} from 'react'
import {Col, Modal, Row} from 'antd'
import {CheckCircleOutlined, RightOutlined} from '@ant-design/icons'
import {getSmartDecConf} from '@api/scene'
import styles from './form.module.less'
import ActionAirCondPicker from './action-air-cond-picker'
import ActionFanPicker from './action_fan_picker'
import ActionTelevisionPicker from './action_television_picker'
import ActionSetTopBoxPicker from './action_set_top_box_picker'
import {CATEGORY_AIR_CONDITIONER, CATEGORY_FAN, CATEGORY_SET_TOP_BOX, CATEGORY_TELEVISION} from '@utils/constants'

interface SmDevActionPickerProps {
  onCancel(): void

  onOk(action: Partial<ActionModel>): void
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  }
}

const SmDevActionPicker: React.FunctionComponent<SmDevActionPickerProps> = props => {

  const [loading, setLoading] = useState<boolean>(true)
  const [selectedDev, setSelectedDev] = useState<SmartDeviceModel>()
  const [selectedKey, setSelectedKey] = useState<string>()
  const [smartDevFeats, setSmartDevFeats] = useState<SmartDevFeatModel[]>()
  const [smartDevs, setSmartDevs] = useState<SmartDeviceModel[]>()
  const [smartDevConf, setSmartDevConf] = useState<Map<string, SmartDeviceModel[]>>()
  const [mapCategory, setMapCategory] = useState<Map<string, string>>(new Map())

  function handleCategoryClick(key: string, devs: SmartDeviceModel[] | undefined): void {
    setSelectedKey(key)
    setSmartDevs(devs)
    setSelectedDev(undefined)
  }

  function handleDevClick(smDev: SmartDeviceModel): void {
    setSelectedDev(smDev)
  }

  function handleOK(action: Partial<ActionModel>): void {
    action.thingId = selectedDev?.devId
    action.thingName = selectedDev?.devName
    action.delay = 0
    action.execMode = window.EXECUTE_EDGE_MODE
    action.enable = false
    props.onOk(action)
  }

  function loadData(): void {
    getSmartDecConf().then((res: ApiResponse) => {
      const mapCategory: Map<string, string> = new Map([])
      const smartDevConf: Map<string, SmartDeviceModel[]> = res.data.smartDevices.reduce((group: Map<string, SmartDeviceModel[]>, item: SmartDeviceModel) => {
        if (group.has(item.categoryKey)) {
          group.get(item.categoryKey)?.push(item)
        } else {
          group.set(item.categoryKey, [item])
        }
        mapCategory.set(item.categoryKey, item.categoryName)
        return group
      }, new Map<string, SmartDeviceModel[]>())
      setMapCategory(mapCategory)
      setSmartDevConf(smartDevConf)
      setSmartDevFeats(res.data.smartDevFeats)
    }).finally(() => {
      setLoading(false)
    })
  }

  useEffect(loadData, [])

  function renderParamsConf(): any {
    const feats: SmartDevFeatModel[] | undefined = smartDevFeats?.filter(item => item.productId === selectedDev?.productId)
    switch (selectedDev?.categoryKey) {
      case CATEGORY_AIR_CONDITIONER:
        return <ActionAirCondPicker feats={feats} onOk={handleOK}/>
      case CATEGORY_FAN:
        return <ActionFanPicker feats={feats} onOk={handleOK}/>
      case CATEGORY_TELEVISION:
        return <ActionTelevisionPicker feats={feats} onOk={handleOK}/>
      case CATEGORY_SET_TOP_BOX:
        return <ActionSetTopBoxPicker feats={feats} onOk={handleOK}/>
      default:
        return null
    }
  }

  return (
    <Modal styles={modalStyles}
           centered={true}
           open={true}
           title={'选择智能设备'}
           onCancel={props.onCancel}
           footer={null}
           width={880}
           loading={loading}>
      <Row style={{height: 580}}>
        <Col span={7} className={styles.picker_panel_column}>
          {
            Array.from(smartDevConf?.entries() || []).map(([key]) => (
              <div className={[styles.picker_panel_cell, key === selectedKey ? styles.selected : ''].join(' ')}
                   key={key}
                   onClick={() => handleCategoryClick(key, smartDevConf?.get(key))}>
                <span>{mapCategory.get(key)}</span>
                <RightOutlined
                  className={[styles.picker_cell_right_arrow, key === selectedKey ? styles.selected : ''].join(' ')}/>
              </div>
            ))
          }
        </Col>
        <Col span={8} className={styles.picker_panel_column}>
          {
            smartDevs?.map((item) => (
              <div
                className={[styles.picker_panel_cell, item.devId === selectedDev?.devId ? styles.selected : ''].join(' ')}
                key={item.devId}
                onClick={() => handleDevClick(item)}>
                <span>{item.devName}</span>
                <CheckCircleOutlined
                  className={[styles.picker_cell_right_arrow, item.devId === selectedDev?.devId ? styles.selected : ''].join(' ')}/>
              </div>
            ))
          }
        </Col>
        <Col span={9} className={styles.picker_panel_column}>
          {renderParamsConf()}
        </Col>
      </Row>
    </Modal>
  )
}

export default SmDevActionPicker