import React, {useEffect, useState} from 'react'
import {Col, Modal, Row} from 'antd'
import {RightOutlined} from '@ant-design/icons'
import {getSmartDecConf} from '@api/scene'
import styles from './form.module.less'
import {CATEGORY_PANEL} from '@utils/constants'
import TriPanelPicker from './tri-panel-picker'

interface SmDevTrigPickerProps {
  open: boolean

  onCancel(): void

  onOk(trigger: Partial<TriggerModel>): void
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  }
}

const SmDevTrigPicker: React.FunctionComponent<SmDevTrigPickerProps> = props => {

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

  function handleOK(trigger: Partial<TriggerModel>): void {
    trigger.thingId = selectedDev?.devId
    trigger.thingName = selectedDev?.devName
    props.onOk(trigger)
  }

  function initState(): void {
    setLoading(true)
    setSelectedDev(undefined)
    setSelectedKey(undefined)
    setSmartDevFeats(undefined)
    setSmartDevs(undefined)
    setSmartDevConf(undefined)
    setMapCategory(prevState => {
      prevState.clear()
      return prevState
    })
  }

  function loadData(): void {
    getSmartDecConf().then((res: ApiResponse) => {
      const mapCategory: Map<string, string> = new Map(
        []
      )
      const smartDevConf: Map<string, SmartDeviceModel[]> = res.data.smartDevices.reduce((group: Map<string, SmartDeviceModel[]>, item: SmartDeviceModel) => {
        if (group.has(item.categoryKey)) {
          group.get(item.categoryKey)?.push(item)
        }
        mapCategory.set(item.categoryKey, item.categoryName)
        return group
      }, new Map<string, SmartDeviceModel[]>([[CATEGORY_PANEL, []]]))
      setMapCategory(mapCategory)
      setSmartDevConf(smartDevConf)
      setSmartDevFeats(res.data.smartDevFeats)
    }).finally(() => {
      setLoading(false)
    })
  }

  useEffect(() => {
    props.open ? loadData() : initState()
  }, [props.open])

  return (
    <Modal styles={modalStyles}
           centered={true}
           open={props.open}
           title={'选择智能设备'}
           onCancel={props.onCancel}
           footer={null}
           width={750}
           loading={loading}>
      <Row style={{height: 580}}>
        <Col span={8} className={styles.picker_panel_column}>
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
                <RightOutlined
                  className={[styles.picker_cell_right_arrow, item.devId === selectedDev?.devId ? styles.selected : ''].join(' ')}/>
              </div>
            ))
          }
        </Col>
        <Col span={8} className={styles.picker_panel_column}>
          {selectedDev && <TriPanelPicker devId={selectedDev?.devId}
                                          feats={smartDevFeats?.filter(feat => feat.productId === selectedDev?.productId)}
                                          onNext={handleOK}/>}
        </Col>
      </Row>
    </Modal>
  )
}

export default SmDevTrigPicker