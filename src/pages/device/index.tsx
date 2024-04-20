import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, message, Popconfirm, Space, Table} from 'antd'
import {PlusOutlined} from '@ant-design/icons'
import {deleteDevice, getDeviceData} from '@api/device'
import {useNavigate} from 'react-router-dom'

const SpaceManagement: React.FC<any> = () => {
  const navigate = useNavigate()
  const [messageApi] = message.useMessage()
  const [dataSource, setDataSource] = useState<DeviceModel[]>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadDevices(): void {
    setLoading(true)
    getDeviceData().then(res => {
      setDataSource(res.data)
    }).finally(() =>
      setLoading(false))
  }

  function handleAdd(): void {
    navigate('/device/add')
  }

  function handleEdit(item: any): void {
    navigate('/device/edit/' + item.id)
  }

  function handleDelete(item: any): void {
    console.log(item)
    setLoading(true)
    deleteDevice(item.id).then(res => {
      loadDevices()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
    })
  }

  useEffect(loadDevices, []);

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '产品管理'},
        {title: '设备'}
      ]}/>
      <div className="card_body">
        <div style={{textAlign: 'right', margin: 10}}>
          <Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加</Button>
        </div>
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="ID" align="center"/>
          <Table.Column dataIndex="name" key="name" title="设备名称" align="center"/>
          <Table.Column dataIndex="spaceName" key="spaceName" title="空间" align="center"/>
          <Table.Column dataIndex="productName" key="productName" title="产品" align="center"/>
          <Table.Column dataIndex="protocolName" key="protocolName" title="协议" align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record: SpaceModel) => (
            <Space size={'middle'}>
              <Button type={"primary"} onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
                <Button danger>删除</Button>
              </Popconfirm>
            </Space>
          )}/>
        </Table>
      </div>
    </div>
  )
}

export default SpaceManagement