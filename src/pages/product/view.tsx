import React, {useEffect, useState} from 'react'
import {getDeviceCount} from '@api/device'
import {Breadcrumb, Button, Row, Spin, Tabs} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import style from './view.module.less'
import FeatureDefinition from './feat_def'

export default function ProductView(): React.ReactElement {
  const {productId, name}: any = useParams()
  const navigate: NavigateFunction = useNavigate()
  const [deviceCount, setDeviceCount] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(false)

  function onClickBack(): void {
    navigate(-1)
  }

  useEffect(() => {
    getDeviceCount(productId).then(res => {
      console.log(res)
    })
  }, []);

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品',},
          {title: '查看'}
        ]}/>
      </div>
      <Row justify={'space-between'} className="card_body">
        <Button icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          {name}
        </Button>
      </Row>

      <div className="card_body">
        <div style={{padding: '8px 0'}}>
          <div className={style.view_item__row}>
            <label className={style.label}>产品名称</label>
            <span>{name}</span>
          </div>
          <div className={style.view_item__row}>
            <label className={style.label}>设备数</label>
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
    </Spin>
  )
}