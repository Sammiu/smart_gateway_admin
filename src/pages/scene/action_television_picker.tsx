import React, {useState} from 'react'
import styles from '@pages/scene/form.module.less'
import {CheckCircleOutlined} from '@ant-design/icons'
import {Button} from 'antd'

interface ActionTelevisionPickerProps {
  feats: SmartDevFeatModel[] | undefined

  onOk?(action: Partial<ActionModel>): void
}

const ActionTelevisionPicker: React.FunctionComponent<ActionTelevisionPickerProps> = props => {

  const [ctlAttr, setCtlAttr] = useState<string>('')
  const [key, setKey] = useState<string>('')
  const [selectedFeat, setSelectedFeat] = useState<SmartDevFeatModel>()

  function handleClick(feat: SmartDevFeatModel, key: string, ctlAttr: string) {
    setCtlAttr(ctlAttr)
    setKey(key)
    setSelectedFeat(feat)
  }

  function handleConfirm(): void {
    const action: Partial<ActionModel> = {type: window.ACTION_SMART_DEVICE}
    action.params = {ctlAttr, attr: selectedFeat?.identifier, key: key}
    action.description = selectedFeat?.names[key]
    props.onOk?.(action)
  }

  return (
    <div>
      {
        props.feats?.map(feat =>
          Object.keys(feat.specs).map(k => {
            const ct: string = `${feat.identifier}_${feat.specs[k]}`
            return (
              <div key={ct}
                   className={[styles.picker_panel_cell, ctlAttr === ct ? styles.attr_selected : ''].join(' ')}
                   onClick={() => handleClick(feat, k, ct)}>
                <span>{feat.names[k]}</span>
                <CheckCircleOutlined className={styles.picker_cell_right_checkbox}/>
              </div>
            )
          })
        )
      }
      {
        ctlAttr &&
          <div className={"text-center"} style={{marginBottom: 10, marginTop: 20}}>
              <Button onClick={handleConfirm}>确定</Button>
          </div>
      }
    </div>
  )
}

export default ActionTelevisionPicker