import React, {useEffect, useState} from 'react'
import {Button, message, Popconfirm, Space, Table} from 'antd'
import {PlusOutlined} from '@ant-design/icons'
import FeatureDefForm from './form'
import {getFeatureDataByPid, deleteFeature} from '@api/feature'
import {useParams} from 'react-router-dom'

const FeatureDefinition: React.FC<any> = props => {

  const {productId} = useParams()
  const [messageApi] = message.useMessage();
  const [dataSource, setDataSource] = useState<ProductModel[]>()
  const [loading, setLoading] = useState<boolean>(false)
  const [add, setAdd] = useState<boolean>(false)
  const [open, setOpen] = useState<boolean>(false)
  const [featureId, setFeatureIdId] = useState<number>(0)
  const [readonly, setReadonly] = useState(false)

  function loadFeats(): void {
    setLoading(true)
    getFeatureDataByPid(productId).then(res => {
      setDataSource(res.data)
    }, () => {
    }).finally(() =>
      setLoading(false))
  }

  function handleEdit(item: any): void {
    setFeatureIdId(item.id)
    setAdd(false)
    setOpen(true)
  }

  function handleView(item: any) {
    setFeatureIdId(item.id)
    setReadonly(true)
    setOpen(true)
  }

  function handleDelete(item: any) {
    setLoading(true)
    deleteFeature(item.id).then(res => {
      loadFeats()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
      messageApi.open({type: 'error', content: '删除失败', style: {marginTop: '20vh'}});
    })
  }

  function handleAdd(item: any): void {
    setAdd(true)
    setOpen(true)
  }

  function handleCancel(): void {
    setOpen(false)
    setReadonly(false)
  }

  function handleOk(): void {
    setOpen(false)
    loadFeats()
  }

  useEffect(loadFeats, [productId])

  function renderBool(dataSpecsList: any[]) {
    return (
      <div>
        <div>布尔值:</div>
        {dataSpecsList.map((item: any, index: number) => (
          <div key={index}>{`${item.value} - ${item.name}`}</div>
        ))}
      </div>
    )
  }

  function renderEnum(dataSpecsList: any[]) {
    return (
      <div>
        <div>枚举值:</div>
        {dataSpecsList.map((item: any, index: number) => (
          <div key={index}>{`${item.value} - ${item.name}`}</div>
        ))}
      </div>
    )
  }

  function renderNumber(dataSpecs: any) {
    return (
      <div>
        <span>范围: {`${dataSpecs.min} ~ ${dataSpecs.max}`}</span>
      </div>
    )
  }

  function renderDataDef(text: string, record: any) {
    switch (record.dataType) {
      case 'int':
      case 'float':
      case 'double':
        return renderNumber(record.dataSpecs)
      case 'bool':
        return renderBool(record.dataSpecsList)
      case 'enum':
        return renderEnum(record.dataSpecsList)
      default:
        return null
    }
  }

  return (
    <div className='padding-10'>
      <div style={{marginLeft: 10, marginBottom: 12}}>
        <Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加</Button>
      </div>
      <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
        {/*<Table.Column dataIndex="id" key="id" title="功能类别" align="center"/>*/}
        <Table.Column dataIndex="name" key="name" title="功能名称" align="center"/>
        <Table.Column dataIndex="identifier" key="identifier" title="标识符" align="center"/>
        <Table.Column dataIndex="dataTypeName" key="dataTypeName" title="数据定义" align="center"/>
        <Table.Column key="dataSpecs" title="数据定义" align="center" render={renderDataDef}/>
        <Table.Column key="operate" title="操作" width="18%" align="center" render={(_, record) => (
          <Space size={'small'}>
            <Button type="link" onClick={() => handleView(record)}>查看</Button>
            <Button type="link" onClick={() => handleEdit(record)}>编辑</Button>
            <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
              <Button type="link" danger>删除</Button>
            </Popconfirm>
          </Space>
        )}/>
      </Table>
      {open && <FeatureDefForm open={open}
                               isAdd={add}
                               onOk={handleOk}
                               id={featureId}
                               readonly={readonly}
                               onCancel={handleCancel}/>}
    </div>
  )
}

export default FeatureDefinition