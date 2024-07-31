import React, {useState, useImperativeHandle} from 'react'
import {MenuProps, Popconfirm} from 'antd'
import {Button, Dropdown} from 'antd'
import {CloseCircleOutlined, PlusOutlined} from '@ant-design/icons'
import SmDevTrigPicker from './sm-dev-trig-picker'
import styles from './form.module.less'

interface TriggerProps {
  ref: any
}

const SceneTrigger: React.ForwardRefExoticComponent<TriggerProps> = React.forwardRef((props, ref) => {
  const [open, setOpen] = useState<boolean>(false)
  const [items] = useState<MenuProps['items']>(() => [
    {
      key: window.TRIGGER_MANUAL_CLICK_TYPE,
      label: (<div className="text-center">手动点击</div>),
      disabled: false,
      onClick: handleMenuClick
    },
    {
      key: window.TRIGGER_SMART_DEVICE_TYPE,
      label: (<div className="text-center">智能设备</div>),
      disabled: false,
      onClick: handleMenuClick
    }
  ])
  const [moreItems] = useState<MenuProps['items']>(() => [
    {
      key: 'delete',
      label: (<div className="text-center">删除</div>)
    }
  ])
  const [triggers, setTriggers] = useState<Array<Partial<TriggerModel>>>([])

  useImperativeHandle(ref, () => {
    return {
      setTriggers: setTriggers,
      getTriggers: () => triggers
    }
  }, [triggers])

  function handleMenuClick(evt: any): void {
    if (evt.key === window.TRIGGER_MANUAL_CLICK_TYPE) {
      setTriggers(prevTriggers => {
        const hasManualClickTrigger = prevTriggers.some(trigger => trigger.type === window.TRIGGER_MANUAL_CLICK_TYPE);
        if (!hasManualClickTrigger) {
          const trigger: Partial<TriggerModel> = {
            type: window.TRIGGER_MANUAL_CLICK_TYPE,
            execMode: window.EXECUTE_CLOUD_MODE,
            description: '点击场景卡片时'
          }
          return [...prevTriggers, trigger]
        }
        return prevTriggers;
      })
    } else {
      setOpen(true)
    }
  }

  function handleRemove(index: number): void {
    setTriggers(prevTriggers => {
      prevTriggers.splice(index, 1)
      return [...prevTriggers]
    })
  }

  function handleCancelPick(): void {
    setOpen(false)
  }

  function handleOKPick(trigger: Partial<TriggerModel>): void {
    setOpen(false)
    setTriggers(prevArray => [...prevArray, trigger])
  }

  return (
    <div>
      <div className={styles.trigger_panel_column}>
        <Dropdown menu={{items}} trigger={['click']}>
          <Button
            type="dashed"
            style={{width: '60%'}}
            icon={<PlusOutlined/>}>
            触发条件
          </Button>
        </Dropdown>
        {triggers.map((item, index) => (
          <div className={styles.trigger_item_cell} key={index}>
            <div className={styles.left_cell}>
              <span>当</span>
              {
                item.type === window.TRIGGER_SMART_DEVICE_TYPE &&
                  <span className={styles.trigger_item_desc}>{item.thingName}</span>
              }
              <span className={styles.trigger_item_desc}>{item.description}</span>
            </div>
            <Popconfirm title="确定要删除?" onConfirm={() => handleRemove(index)}>
              <CloseCircleOutlined style={{fontSize: 18}}/>
            </Popconfirm>
          </div>
        ))}
      </div>
      <SmDevTrigPicker open={open}
                       onCancel={handleCancelPick}
                       onOk={handleOKPick}/>
    </div>
  )
})

export default SceneTrigger