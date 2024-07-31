import React, {useImperativeHandle, useState} from 'react'
import type {MenuProps} from 'antd'
import {Button, Dropdown} from 'antd'
import {MoreOutlined, PlusOutlined} from '@ant-design/icons'
import styles from './form.module.less'
import SmDevActionPicker from './sm-dev-action-picker'
import SmSceActionPicker from './sm-sce-action-picker'

interface ActionProps {
  ref: any
}

const SceneAction: React.ForwardRefExoticComponent<ActionProps> = React.forwardRef((props, ref) => {
  const [open, setOpen] = useState<boolean>(false)
  const [openSmDevPicker, setOpenSmDevPicker] = useState<boolean>(false)
  const [position, setPosition] = useState<number>(-1)
  const [actions, setActions] = useState<Partial<ActionModel>[]>([])
  const [items] = useState<MenuProps['items']>(
    [
      {
        key: window.ACTION_SMART_DEVICE,
        label: (<div className="text-center">智能设备</div>),
        onClick: handleMenuClick
      },
      {
        key: window.ACTION_SMART_SCENE,
        label: (<div className="text-center">智能场景</div>),
        onClick: handleMenuClick
      }
    ]
  )
  const [moreItems] = useState<MenuProps['items']>(() => [
    {
      key: 'delete',
      label: (<div className="text-center">删除</div>),
      onClick: handleDelete
    },
    // {
    //   key: 'delay',
    //   label: (<div className="text-center">延时</div>),
    //   onClick: handleDelay
    // }
  ])

  useImperativeHandle(ref, () => {
    return {
      getActions: () => actions,
      setActions: setActions
    }
  }, [actions])

  function handleDelete(): void {
    setActions(prevArray => {
      prevArray.splice(position, 1)
      return [...prevArray]
    })
  }

  function handleMenuClick(evt: any): void {
    if (evt.key === window.ACTION_SMART_SCENE) {
      setOpen(true)
    } else {
      setOpenSmDevPicker(true)
    }
  }

  function handleAdd(): void {
  }

  function handleCancelPick(): void {
    setOpen(false)
  }

  function handleOKPick(action: Partial<ActionModel>): void {
    setOpen(false)
    setOpenSmDevPicker(false)
    setActions(prevArray => [...prevArray, action])
    console.log(action)
  }

  return (
    <div>
      <div className={styles.action_panel_column}>
        <Dropdown menu={{items}} trigger={['click']}>
          <Button type="dashed"
                  style={{width: '60%'}}
                  icon={<PlusOutlined/>}>
            执行动作
          </Button>
        </Dropdown>
        {actions.map((item, index) => (
          <div className={styles.trigger_item_cell} key={index}>
            <div className={styles.left_cell}>
              <span>控制</span>
              <span className={styles.trigger_item_desc}>{item.thingName}</span>
              <span className={styles.trigger_item_desc}>{item.description}</span>
            </div>
            <Dropdown menu={{items: moreItems}} trigger={['click']}>
              <MoreOutlined style={{fontSize: 26}}/>
            </Dropdown>
          </div>
        ))}
      </div>
      {open && <SmSceActionPicker onCancel={handleCancelPick}
                                  onOk={handleOKPick}/>}
      {openSmDevPicker && <SmDevActionPicker onCancel={() => setOpenSmDevPicker(false)}
                                             onOk={handleOKPick}/>}
    </div>
  )
})

export default SceneAction