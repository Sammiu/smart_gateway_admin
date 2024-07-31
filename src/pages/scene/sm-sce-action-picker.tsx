import React, {useEffect, useState} from 'react'
import {Button, Col, Modal, Row} from 'antd'
import styles from '@pages/scene/form.module.less'
import {getSceneWithNotInclude} from '@api/scene'
import {CheckCircleOutlined} from '@ant-design/icons'
import {useParams} from 'react-router-dom'

interface SmSceActionPickerProps {
  onCancel(): void

  onOk(action: Partial<ActionModel>): void
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  }
}

const SmSceActionPicker: React.FunctionComponent<SmSceActionPickerProps> = props => {
  const {id} = useParams()
  const [loading, setLoading] = useState<boolean>(true)
  const [selectedScene, setSelectedScene] = useState<SceneModel>()
  const [execType, setExecType] = useState<string>()
  const [sceneData, setSceneData] = useState<SceneModel[]>()

  function handleConfirm(): void {
    const action: Partial<ActionModel> = {
      type: window.ACTION_SMART_SCENE,
      thingId: selectedScene?.id,
      thingName: selectedScene?.name,
      params: {type: execType},
      delay: 0,
    }
    switch (execType) {
      case window.SMART_SCENE_EXECUTE:
        action.description = '执行'
        break
      case window.SMART_SCENE_DISABLE:
        action.description = '禁用'
        action.enable = false
        break
      case window.SMART_SCENE_ENABLE:
        action.description = '启用'
        action.enable = true
        break
    }
    props.onOk?.(action)
  }

  useEffect(() => {
    setLoading(true)
    getSceneWithNotInclude(id || 0).then(res => {
      setSceneData(res.data)
      setLoading(false)
    }, reason => {
      setLoading(false)
    })
  }, [])

  return (
    <Modal styles={modalStyles}
           centered={true}
           open={true}
           title={'选择智能场景'}
           onCancel={props.onCancel}
           destroyOnClose={true}
           footer={null}
           width={580}
           loading={loading}>
      <Row style={{height: 500}}>
        <Col span={12} className={styles.picker_panel_column}>
          {
            sceneData?.map((item) => (
              <div
                className={[styles.picker_panel_cell, item.id === selectedScene?.id ? styles.selected : ''].join(' ')}
                key={item.id}
                onClick={() => setSelectedScene(item)}>
                <span>{item.name}</span>
                <CheckCircleOutlined
                  className={[styles.picker_cell_right_checkbox, item.id === selectedScene?.id ? styles.selected : ''].join(' ')}/>
              </div>
            ))
          }
        </Col>
        <Col span={12} className={styles.picker_panel_column}>
          {selectedScene && <div>
              <div
                  className={[styles.picker_panel_cell, execType === window.SMART_SCENE_EXECUTE ? styles.selected : ''].join(' ')}
                  onClick={() => setExecType(window.SMART_SCENE_EXECUTE)}>
                  <span>执行</span>
                  <CheckCircleOutlined
                      className={[styles.picker_cell_right_checkbox, execType === window.SMART_SCENE_EXECUTE ? styles.selected : ''].join(' ')}/>
              </div>
              <div
                  className={[styles.picker_panel_cell, execType === window.SMART_SCENE_ENABLE ? styles.selected : ''].join(' ')}
                  onClick={() => setExecType(window.SMART_SCENE_ENABLE)}>
                  <span>启用</span>
                  <CheckCircleOutlined
                      className={[styles.picker_cell_right_checkbox, execType === window.SMART_SCENE_ENABLE ? styles.selected : ''].join(' ')}/>
              </div>
              <div
                  className={[styles.picker_panel_cell, execType === window.SMART_SCENE_DISABLE ? styles.selected : ''].join(' ')}
                  onClick={() => setExecType(window.SMART_SCENE_DISABLE)}>
                  <span>禁用</span>
                  <CheckCircleOutlined
                      className={[styles.picker_cell_right_checkbox, execType === window.SMART_SCENE_DISABLE ? styles.selected : ''].join(' ')}/>
              </div>
          </div>
          }
          <div className={"text-center margin_top__30"} style={{display: execType ? 'block' : 'none'}}>
            <Button onClick={handleConfirm}>确定</Button>
          </div>
        </Col>
      </Row>
    </Modal>
  )
}

export default SmSceActionPicker