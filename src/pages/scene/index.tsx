import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, message, Popconfirm, Space, Switch, Table} from 'antd'
import {
  deleteScene,
  disableScene,
  enableScene, execScene,
  getSceneData
} from '@api/scene'
import {useNavigate} from 'react-router-dom'
import {PlusOutlined} from '@ant-design/icons'
import {SCENE_ICON_MAP} from '@utils/constants'

const SceneManagement: React.FC<any> = () => {
  const navigate = useNavigate()
  const [dataSource, setDataSource] = useState<SceneModel[]>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadScenes(): void {
    setLoading(true)
    getSceneData().then(res => {
      setDataSource(res.data)
    }).finally(() =>
      setLoading(false))
  }

  function handleAdd(): void {
    navigate('/scene/add')
  }

  function handleDelete(item: any): void {
    setLoading(true)
    deleteScene(item.id).then(res => {
      loadScenes()
      message.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      message.open({type: 'error', content: '删除失败', style: {marginTop: '20vh'}});
      setLoading(false)
    })
  }

  function handleExecute(item: any): void {
    setLoading(true)
    execScene(item.id).then(res => {
      setLoading(false)
      message.open({type: 'success', content: '执行成功', style: {marginTop: '20vh'}});
    }, reason => {
      message.open({type: 'error', content: '执行失败', style: {marginTop: '20vh'}});
      setLoading(false)
    })
  }

  function handleEdit(item: any): void {
    navigate(`/scene/edit/${item.id}`)
  }

  function handleEnable(enable: boolean, position: number): void {
    setLoading(true)
    const sceneId: number = dataSource?.[position].id || 0
    const request: Promise<ApiResponse> = enable ? enableScene(sceneId) : disableScene(sceneId)
    request.then(() => {
      setLoading(false)
      setDataSource(prevState => {
        if (Array.isArray(prevState)) {
          prevState[position].enable = enable
          return [...prevState]
        }
      })
    }, reason => {
      console.error(reason)
      setLoading(false)
    })
  }

  useEffect(loadScenes, [])

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '产品管理'},
        {title: '场景'}
      ]}/>
      <div className="card_body">
        <div style={{textAlign: 'right', margin: 10}}>
          <Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加</Button>
        </div>
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="ID" align="center"/>
          <Table.Column dataIndex="name" key="name" title="场景名称" align="center"/>
          <Table.Column dataIndex="icon" key="icon" title="图标" align="center" render={(value, record, index) => (
            <img width={28} height={28} src={SCENE_ICON_MAP[value]}/>
          )}/>
          <Table.Column dataIndex="enable" key="enable" title="启用" align="center" render={(value, record, index) => (
            <Switch value={value} onChange={e => handleEnable(e, index)}/>
          )}/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record: SpaceModel) => (
            <Space size={'middle'}>
              <Button onClick={() => handleExecute(record)}>执行</Button>
              <Button type="link" onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(record)}>
                <Button type="link" danger>删除</Button>
              </Popconfirm>
            </Space>
          )}/>
        </Table>
      </div>
    </div>
  )
}

export default SceneManagement