import React, {useEffect, useState} from 'react'
import {getDeviceCount} from '@api/device'
import {Breadcrumb, Button, Row, Tabs} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import FeatureDefinition from './feat_def'

export default function ProductView(): React.ReactElement {
  const {productId, name}: any = useParams()
  const navigate: NavigateFunction = useNavigate()
  const [deviceCount, setDeviceCount] = useState<number>(0)

  function onClickBack(): void {
    navigate(-1)
  }

  useEffect(() => {
    getDeviceCount(productId).then(res => {
      setDeviceCount(res.data)
    })
  }, [productId]);

  return (
    <div>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品',},
          {title: name}
        ]}/>
      </div>
      <Row justify={'space-between'} className="card_body">
        <Button icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回列表
        </Button>
      </Row>

      <div className="card_body">
        <div style={{padding: '8px 0'}}>
          <div className="view-item__row">
            <label className="label">产品名称</label>
            <span>{name}</span>
          </div>
          <div className="view-item__row">
            <label className="label">设备数</label>
            <span>{deviceCount}</span>
          </div>
        </div>
        <Tabs
          type="card"
          size="middle"
          items={[
            {
              label: '功能定义',
              key: 'featureDefinition',
              children: <FeatureDefinition/>
            }
          ]}
        />
      </div>
    </div>
  )
}