import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, message, Popconfirm, Space, Table} from 'antd'
import {PlusOutlined} from '@ant-design/icons'
import {deleteSpace, getSpaceData} from '@api/space'
import SpaceForm from './form'
import {isNonEmptyArray, isNullOrEmptyArray} from '@base/utils'

const SpaceManagement: React.FC<any> = () => {

  const [messageApi] = message.useMessage()
  const [add, setAdd] = useState<boolean>(false)
  const [open, setOpen] = useState<boolean>(false)
  const [dataSource, setDataSource] = useState<SpaceModel[]>()
  const [loading, setLoading] = useState<boolean>(true)
  const [editItem, setEditItem] = useState<SpaceModel>()

  function handleAdd(): void {
    setAdd(true)
    setOpen(true)
    setEditItem(undefined)
  }

  function loadSpaces(): void {
    setLoading(true)
    getSpaceData().then(res => {
      setDataSource(arrayToTree(res.data))
    }).finally(() =>
      setLoading(false))
  }

  function arrayToTree(nodes: SpaceModel[]): SpaceModel[] {
    if (isNullOrEmptyArray(nodes)) return []

    const nodeMap: { [id: number]: SpaceModel } = {}

    nodes.forEach(node => {
      node.children = null
      node.level = 1
      nodeMap[node.id] = node
    })

    nodes.forEach(node => {
      if (node.parentId in nodeMap) {
        const parent = nodeMap[node.parentId];
        if (parent) {
          if (parent.children === null) {
            node.level++
            parent.children = [node]
          } else {
            parent.children.push(node)
          }
        }
      }
    })

    const tree: SpaceModel[] = []
    nodes.forEach(node => {
      if (!(node.parentId in nodeMap)) {
        tree.push(node)
      }
    })

    return tree
  }

  function handleCancel(): void {
    setOpen(false)
  }

  function handleOk(): void {
    setOpen(false)
    loadSpaces()
  }

  function handleEdit(item: any): void {
    setAdd(false)
    setOpen(true)
    setEditItem(item)
  }

  function handleDelete(item: any): void {
    console.log(item)
    setLoading(true)
    deleteSpace(item.id).then(res => {
      loadSpaces()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
    })
  }

  useEffect(loadSpaces, []);

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '产品管理'},
        {title: '空间管理'}
      ]}/>
      <div className="card_body">
        <div style={{textAlign: 'right', margin: 10}}>
          <Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加</Button>
        </div>
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="ID" align="center" width="18%"/>
          <Table.Column dataIndex="name" key="name" title="空间名称" align="center"/>
          <Table.Column dataIndex="level" key="level" title="层级" align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record: SpaceModel) => (
            <Space size={'middle'}>
              <Button type={"primary"} onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
                <Button danger
                        style={{visibility: isNonEmptyArray(record.children) ? 'hidden' : 'visible'}}>删除</Button>
              </Popconfirm>
            </Space>
          )}/>
        </Table>
      </div>
      {open && <SpaceForm open={open}
                          isAdd={add}
                          extra={editItem}
                          onOk={handleOk}
                          spaces={dataSource || null}
                          onCancel={handleCancel}/>}
    </div>
  )
}

export default SpaceManagement