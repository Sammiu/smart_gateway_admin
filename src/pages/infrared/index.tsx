import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, Space, Table} from 'antd'
import {getInfraredDevices} from '@api/infrared'
import {useNavigate} from 'react-router-dom'

const SpaceManagement: React.FC<any> = () => {
  const navigate = useNavigate()
  const [dataSource, setDataSource] = useState<DeviceModel[]>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadDevices(): void {
    setLoading(true)
    getInfraredDevices().then(res => {
      setDataSource(res.data)
    }).finally(() =>
      setLoading(false))
  }

  function handleView(item: any): void {
    navigate(`/infrared/view/${item.id}/${item.mac}/${item.name}`)
  }

  useEffect(loadDevices, []);

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '控制协议'},
        {title: '红外'}
      ]}/>
      <div className="card_body">
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="ID" align="center"/>
          <Table.Column dataIndex="name" key="name" title="设备名称" align="center"/>
          <Table.Column dataIndex="spaceName" key="spaceName" title="空间" align="center"/>
          <Table.Column dataIndex="productName" key="productName" title="产品" align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record: SpaceModel) => (
            <Space size={'middle'}>
              <Button type="link" onClick={() => handleView(record)}>查看</Button>
            </Space>
          )}/>
        </Table>
      </div>
    </div>
  )
}

export default SpaceManagement