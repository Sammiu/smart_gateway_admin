import React, {useEffect, useState} from 'react'
import {getLogs} from '@api/log'
import {Breadcrumb, Button, Flex, Pagination, Select, Space, Table} from 'antd'
import {SearchOutlined} from '@ant-design/icons'

const PAGE_SIZE: number = 10
const queryParams: any = {
  type: '',
  category: 10000
}
const Log: React.FunctionComponent = props => {

  const [offset, setOffset] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)
  const [loading, setLoading] = React.useState<boolean>(false)
  const [dataSource, setDataSource] = React.useState<LogModel[]>()

  function loadLogData(page: number): void {
    getLogs(page, PAGE_SIZE, queryParams).then(res => {
      setDataSource(res.data.logs)
      setTotal(res.data.total)
      setLoading(false)
    }, reason => {
      console.error(reason)
      setLoading(false)
    })
  }

  function handlePageChanged(page: any): void {
    setOffset(page)
    setLoading(true)
    loadLogData(page)
  }

  function handleCategoryChange(value: any): void {
    queryParams.category = value === undefined ? 10000 : value
  }

  function handleLevelChange(value: any): void {
    queryParams.type = value === undefined ? '' : value
  }

  function handleQueryClick(): void {
    setOffset(1)
    setLoading(true)
    loadLogData(1)
  }

  useEffect(() => loadLogData(1), [])

  return (
    <div>
      <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
        {title: '系统管理'},
        {title: '日志监控'}
      ]}/>
      <div className="card_body">
        <Flex vertical={false} style={{marginTop: 20, marginBottom: 20}}>
          <Flex gap="middle" align={"center"} vertical={false}>
            <span style={{paddingLeft: 30}}>日志类型：</span>
            <Select
              allowClear={true}
              style={{width: 180}}
              onChange={handleCategoryChange}
              options={[
                {value: 0, label: '系统日志'},
                {value: 1, label: '操作日志'}
              ]}
            />
          </Flex>
          <Flex gap="middle" align={"center"} vertical={false}>
            <span style={{paddingLeft: 20}}>日志级别：</span>
            <Select
              allowClear={true}
              style={{width: 180}}
              onChange={handleLevelChange}
              options={[
                {value: 'DEBUG', label: '调试'},
                {value: 'INFO', label: '信息'},
                {value: 'WARN', label: '警告'},
                {value: 'ERROR', label: '错误'}
              ]}
            />
          </Flex>
          <Flex gap="middle" align={"center"} vertical={false}>
            <Button style={{marginLeft: 20}} type="primary" icon={<SearchOutlined/>} iconPosition={'end'}
                    onClick={handleQueryClick}>
              搜索
            </Button>
          </Flex>
        </Flex>
        <Table bordered dataSource={dataSource} loading={loading} rowKey={'id'}
               pagination={false}>
          <Table.Column dataIndex="id" key="id" title="ID" align="center"/>
          <Table.Column dataIndex="category" key="category" title="类型" align="center"
                        render={(_, record: LogModel) => (
                          <span>{record.category === 0 ? '操作日志' : '系统日志'}</span>
                        )}/>
          <Table.Column dataIndex="type" key="type" title="级别" align="center"/>
          <Table.Column dataIndex="action" key="action" title="动作" align="center"/>
          <Table.Column dataIndex="target" key="target" title="目标" align="center"/>
          <Table.Column dataIndex="result" key="result" title="结果" align="center"/>
          <Table.Column dataIndex="reason" key="reason" title="原因" width="20%" ellipsis={true} align="center"/>
          <Table.Column dataIndex="createDateTime" key="createDateTime" title="创建时间" align="center"/>
        </Table>
        <Pagination style={{marginTop: 20}} align="center" defaultCurrent={1} current={offset} pageSize={PAGE_SIZE}
                    onChange={handlePageChanged}
                    total={total}/>
      </div>
    </div>
  )
}

export default Log