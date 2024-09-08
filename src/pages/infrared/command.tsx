import React, {useEffect, useState} from 'react'
import {Button, message, Popconfirm, Space, Table} from 'antd'
import {PlusOutlined} from '@ant-design/icons'
import {useParams, useNavigate} from 'react-router-dom'
import {getDeviceById} from '@api/device'
import {getInfraredData, deleteInfrared, debugCommand} from '@api/infrared'
import {
  CATEGORY_FAN,
  DEVICE_AIR_CONDITIONER,
  DEVICE_SET_TOP_BOX,
  DEVICE_TELEVISION
} from '@utils/constants'

interface Props {
  updateCount: (count: number) => void
}

const ViewInfraredCommand: React.FC<Props> = props => {

  const navigate = useNavigate()
  const {id} = useParams()
  const [messageApi] = message.useMessage()
  const [dataSource, setDataSource] = useState<ProductModel[]>()
  const [device,setDevice] = useState<DeviceModel>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadInfraredData(): void {
    getInfraredData(id).then(res => {
      setDataSource(res.data)
      props.updateCount(res.data?.length || 0)
      setLoading(false)
    }, reason => {
      setLoading(false)
      messageApi.open({type: 'error', content: reason.message, style: {marginTop: '20vh'}});
    })
  }

  function handleDebug({command}: any): void {
    const params = {mac: device?.mac, command}
    debugCommand(params).then(res => {
      messageApi.open({type: 'success', content: '调试成功', style: {marginTop: '20vh'}})
    }, reason => {
      messageApi.open({type: 'error', content: '调试失败', style: {marginTop: '20vh'}})
    })
  }

  function handleDelete(item: any) {
    setLoading(true)
    deleteInfrared(item.id).then(res => {
      loadInfraredData()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
      messageApi.open({type: 'error', content: '删除失败', style: {marginTop: '20vh'}});
    })
  }

  function handleAddOrEdit(): void {
    switch (device?.categoryKey){
      case DEVICE_AIR_CONDITIONER:
        navigate(`/infrared/air_conditioner/learning/command/${id}`)
        break
      case DEVICE_TELEVISION:
        navigate(`/infrared/television/learning/command/${id}`)
        break
      case DEVICE_SET_TOP_BOX:
        navigate(`/infrared/set-top-box/learning/command/${id}`)
        break
      case CATEGORY_FAN:
        navigate(`/infrared/fan/learning/command/${id}`)
        break
    }
  }


  useEffect(() => {
    Promise.all([getInfraredData(id), getDeviceById(id)]).then(resArr => {
      setDataSource(resArr[0].data)
      setDevice(resArr[1].data)
      props.updateCount(resArr[0].data?.length || 0)
      setLoading(false)
    }, reason => {
      setLoading(false)
      messageApi.open({type: 'error', content: reason.message, style: {marginTop: '20vh'}});
    })
  }, [id, messageApi])

  return (
    <div className='padding-10'>
      <div style={{marginLeft: 10, marginBottom: 12}}>
        <Button type="primary" icon={<PlusOutlined/>} onClick={handleAddOrEdit}>指令</Button>
      </div>
      <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
        <Table.Column key="id" title="序号" align="center" width={110}
                      render={(text, record, index) => index + 1}/>
        <Table.Column dataIndex="ctlAttrDesc" key="ctlAttrDesc" title="控制目标" align="center"/>
        <Table.Column dataIndex="ctlAttr" key="ctlAttr" title="控制属性" align="center"/>
        <Table.Column key="operate" title="操作" width="18%" align="center" render={(_, record) => (
          <Space size={'small'}>
            <Button type="link" onClick={() => handleDebug(record)}>调试</Button>
            <Button type="link" onClick={() => handleAddOrEdit}>编辑</Button>
            <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
              <Button type="link" danger>删除</Button>
            </Popconfirm>
          </Space>
        )}/>
      </Table>
    </div>
  )
}

export default ViewInfraredCommand