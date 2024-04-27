import React, {useState} from 'react'
import {Breadcrumb, Button, Row, Tabs} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import Command from './command'

export default function ViewInfrared() {

  const {name}: any = useParams()
  const navigate: NavigateFunction = useNavigate()
  const [count, setCount] = useState<number>(0)

  function onClickBack(): void {
    navigate(-1)
  }

  return (
    <div>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '红外',},
          {title: name}
        ]}/>
      </div>
      <Row justify={'space-between'} className="card_body">
        <Button icon={<LeftOutlined/>} type="text" onClick={onClickBack}>返回列表</Button>
      </Row>
      <div className="card_body">
        <div style={{padding: '8px 0'}}>
          <div className="view-item__row">
            <label className="label">产品名称：</label>
            <span>{name}</span>
          </div>
          <div className="view-item__row">
            <label className="label">指令数量：</label>
            <span>{count}</span>
          </div>
        </div>
        <Tabs type="card" size="middle" items={[{label: '指令管理', key: 'command', children: <Command updateCount={setCount}/>}]}/>
      </div>
    </div>
  )
}