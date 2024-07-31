import React, {useEffect, useState} from 'react'
import {Button} from 'antd'
import styles from '@pages/scene/form.module.less'
import {CheckCircleOutlined} from '@ant-design/icons'

interface TriPanelPickerProps {
  devId: number | undefined
  feats: SmartDevFeatModel[] | undefined

  onNext?(trigger: Partial<TriggerModel>): void
}

const TriPanelPicker: React.FunctionComponent<TriPanelPickerProps> = props => {

  const [selectedAttr, setSelectedAttr] = useState<string>('')
  const [selectedFeat, setSelectedFeat] = useState<SmartDevFeatModel>()

  function handleClick(feat: SmartDevFeatModel, attr: string): void {
    setSelectedAttr(attr)
    setSelectedFeat(feat)
  }

  function handleClickNext(): void {
    const trigger: Partial<TriggerModel> = {}
    trigger.type = window.TRIGGER_SMART_DEVICE_TYPE
    // @ts-ignore
    trigger.params = {attrName: selectedAttr, attrValue: selectedFeat?.specs[selectedAttr]}
    trigger.description = `按下 ${selectedFeat?.names[selectedAttr]}`
    trigger.execMode = window.EXECUTE_EDGE_MODE
    console.log(trigger)
    props.onNext && props.onNext(trigger)
  }

  useEffect(() => {
    setSelectedAttr('')
    setSelectedFeat(undefined)
  }, [props.devId])

  return (
    <div>
      {props.feats?.map(item => (
        Object.keys(item.specs).map(key => (
          <div onClick={() => handleClick(item, key)} key={key}
               className={[styles.picker_panel_cell, key === selectedAttr ? styles.selected : ''].join(' ')}>
            <span>{item.names[key]}</span>
            <CheckCircleOutlined
              className={[styles.picker_cell_right_checkbox, key === selectedAttr ? styles.selected : ''].join(' ')}/>
          </div>
        ))
      ))}
      <div className={"text-center margin_top__30"} style={{display: selectedAttr ? 'block' : 'none'}}>
        <Button onClick={handleClickNext}>下一步</Button>
      </div>
    </div>
  )
}

export default TriPanelPicker