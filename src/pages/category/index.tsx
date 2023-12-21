import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, message, Popconfirm, Space, Table} from 'antd'
import {getCategoryData, deleteCategory} from '@api/category'
import {PlusOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate} from 'react-router-dom'
import styles from './form.module.less'

export default function CategoryManagement(props: any): React.ReactElement {

  const [messageApi] = message.useMessage();
  const navigate: NavigateFunction = useNavigate()
  const [dataSource, setDataSource] = useState<CategoryModel[]>()
  const [loading, setLoading] = useState<boolean>(true)

  function loadCategories(): void {
    getCategoryData().then(res => {
      setDataSource(res.data)
    }).finally(() =>
      setLoading(false))
  }

  function navigateToAdd(): void {
    navigate('/category/add')
  }

  function handleEdit(item: any): void {
    navigate('/category/edit/' + item.id)
  }

  function handleDelete(item: any): void {
    setLoading(true)
    deleteCategory(item.id).then(res => {
      loadCategories()
      messageApi.open({type: 'success', content: '删除成功', style: {marginTop: '20vh'}});
    }, reason => {
      setLoading(false)
    })
  }

  useEffect(loadCategories, []);

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '产品管理',},
        {title: '品类管理'}
      ]}/>
      <div className={styles.card_body}>
        <div style={{textAlign: 'right', margin: 10}}>
          <Button type="primary" icon={<PlusOutlined/>} onClick={navigateToAdd}>添加</Button>
        </div>
        <Table bordered dataSource={dataSource} pagination={false} loading={loading} rowKey={'id'}>
          <Table.Column dataIndex="id" key="id" title="序号" align="center"/>
          <Table.Column dataIndex="name" key="name" title="品类名称" align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
          <Table.Column key="operate" title="操作" align="center" render={(_, record) => (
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