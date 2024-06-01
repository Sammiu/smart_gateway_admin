import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, message, Popconfirm, Space, Table} from 'antd'
import {getProductData, deleteProduct} from '@api/product'
import {PlusOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate} from 'react-router-dom'
import ProductForm from './form'

export default function ProductManagement(props: any): React.ReactElement {

  const [messageApi] = message.useMessage();
  const navigate: NavigateFunction = useNavigate()
  const [add, setAdd] = useState<boolean>(false)
  const [open, setOpen] = useState<boolean>(false)
  const [productId, setProductId] = useState<number>(0)
  const [dataSource, setDataSource] = useState<ProductModel[]>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadProducts(): void {
    getProductData().then(res => {
      setDataSource(res.data)
    }, () => {
    }).finally(() =>
      setLoading(false))
  }

  function handleAdd(): void {
    setAdd(true)
    setOpen(true)
  }

  function handleCancel(): void {
    setOpen(false)
  }

  function handleOk(): void {
    setOpen(false)
    loadProducts()
  }

  function handleEdit(item: any): void {
    setAdd(false)
    setOpen(true)
    setProductId(item.id)
  }

  function handleView(item: any): void {
    navigate(`/product/view/${item.name}/` + item.id)
  }

  function handleDelete(item: any): void {
    setLoading(true)
    deleteProduct(item.id).then(res => {
      loadProducts()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
    })
  }

  useEffect(loadProducts, []);

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '产品管理',},
        {title: '产品'}
      ]}/>
      <div className="card_body">
        <div style={{textAlign: 'right', margin: 10}}>
          <Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加</Button>
        </div>
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="序号" align="center"/>
          <Table.Column dataIndex="name" key="name" title="产品名称" align="center"/>
          <Table.Column dataIndex="nodeName" key="nodeName" title="节点类型" align="center"/>
          <Table.Column dataIndex="categoryName" key="categoryName" title="设备类型" align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record) => (
            <Space size={'small'}>
              <Button type="link" onClick={() => handleView(record)}>查看</Button>
              <Button type="link" onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
                <Button type="link" danger>删除</Button>
              </Popconfirm>
            </Space>
          )}/>
        </Table>
      </div>
      {open && <ProductForm open={open}
                            isAdd={add}
                            onOk={handleOk}
                            id={productId}
                            onCancel={handleCancel}/>}
    </div>
  )
}