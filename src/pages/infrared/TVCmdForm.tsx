import React, {useEffect, useState} from 'react'
import {
  Breadcrumb,
  Button,
  Form,
  message,
  Popconfirm,
  Radio,
  Row,
  Space,
  Spin,
  Table
} from 'antd'
import {useNavigate, useParams} from 'react-router-dom'
import {useCtlAttribute} from '@base/hooks'
import {getDeviceById} from '@api/device'
import {LeftOutlined} from '@ant-design/icons'
import {TV_BUTTON_NAME_MAP} from '@utils/constants'
import {batchAddCommand, debugCommand, infraredLearning} from '@api/infrared'
import {CheckboxChangeEvent} from "antd/es/checkbox";

const labelCol = {xs: 24, md: 6, lg: 4, xl: 4, xxl: 2}
const wrapperCol = {xs: 24, md: 18, lg: 20, xl: 20, xxl: 22}
const tailFormItemLayout = {
  wrapperCol: {
    xs: {offset: 0},
    md: {offset: 6},
    lg: {offset: 4},
    xl: {offset: 4},
    xxl: {offset: 2}
  }
}

const TVCmdForm: React.FunctionComponent<{}> = props => {

  const {id} = useParams()
  const [attr, setProductId] = useCtlAttribute()
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [messageApi] = message.useMessage()
  const [learning, setLearning] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [commands, setCommands] = useState<any[]>([])
  const [device, setDevice] = useState<Partial<DeviceModel>>({})
  const [selectedValue, setSelectedValue] = useState<string>()

  function onClickBack(): void {
    navigate(-1)
  }

  function handleLearning(): void {
    if (selectedValue) {
      const strArr = selectedValue.split('_')
      learningCommand(strArr[0], `${strArr[1]}_${strArr[2]}`)
    } else {
      message.warning({content: '请选择按键', style: {marginTop: '20vh'}})
    }
  }

  function learningCommand(ctlAttrDesc: string, ctlAttr: string): void {
    setLearning(true)
    infraredLearning(device.mac).then(res => {
      putCommand(ctlAttrDesc, ctlAttr, res.data)
      setLearning(false)
    }).catch(error => {
      message.error({content: error.message || '学习失败', style: {marginTop: '20vh'}})
      setLearning(false)
    })
  }

  function putCommand(ctlAttrDesc: string, ctlAttr: string, command: unknown): void {
    const index: number = commands.findIndex(item => item.ctlAttr === ctlAttr)
    if (index > -1) {
      setCommands(prevState => {
        prevState[index].command = command
        return [...prevState]
      })
    } else {
      setCommands(prevState => [...prevState, {
        id: Date.now(),
        ctlAttrDesc,
        ctlAttr,
        command: command,
        deviceId: device.id
      }]);
    }
  }

  function onChange(e: CheckboxChangeEvent) {
    setSelectedValue(e.target.value)
    console.log('Selected Value:', e.target.value);
  }

  function handleSave(): void {
    setLoading(true)
    batchAddCommand(commands).then(res => {
      setLoading(false)
      messageApi.open({type: 'success', content: '保存成功', style: {marginTop: '20vh'}});
      onClickBack()
    }, reason => {
      setLoading(false)
      messageApi.open({type: 'error', content: reason.message || '保存失败', style: {marginTop: '20vh'}});
    })
  }

  function handleDebug({command}: any): void {
    const params = {mac: device.mac, command}
    debugCommand(params).then(res => {
      messageApi.open({type: 'success', content: '调试成功', style: {marginTop: '20vh'}})
    }, reason => {
      messageApi.open({type: 'error', content: '调试失败', style: {marginTop: '20vh'}})
    })
  }

  function handleDelete(index: number): void {
    setCommands(prevState => {
      prevState.splice(index, 1)
      return [...prevState]
    })
  }

  useEffect(() => setLoading(false), [attr]);

  useEffect(() => {
    getDeviceById(id).then(res => {
      setDevice(res.data)
      setProductId(res.data?.productId)
    }, reason => {
      setLoading(false)
    })
  }, [id, setProductId])

  function renderFormItems(): Array<React.ReactElement<any>> {
    const elements: Array<React.ReactElement<any>> = []
    for (const key in attr) {
      const item = attr[key]
      elements.push(
        <Form.Item label={item.name} labelCol={labelCol} wrapperCol={wrapperCol} key={key}>
          {item?.dataSpecsList?.map((spec: SpacesItem, i: React.Key | null | undefined) => (
            <Radio.Button key={i} value={`${spec.label}_${key}_${spec.value}`}>{spec.label}</Radio.Button>
          ))}
        </Form.Item>
      )
    }
    return elements
  }

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '协议控制',},
          {title: '红外'},
          {title: '指令学习'},
        ]}/>
      </div>
      <Row justify={'space-between'} className="card_body">
        <Button icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回
        </Button>
      </Row>
      <div className="card_body">
        <Form form={form}>
          <Form.Item>
            <Radio.Group style={{width: '100%'}} onChange={onChange}>
              {renderFormItems()}
            </Radio.Group>
          </Form.Item>
          <Form.Item {...tailFormItemLayout} >
            <Button loading={learning} type="primary" onClick={handleLearning}>开始学习</Button>
          </Form.Item>
        </Form>
        <div style={{marginTop: 50}}>
          <Table bordered dataSource={commands} pagination={false} loading={false} rowKey={'id'}>
            <Table.Column key="id" title="序号" align="center" width={110}
                          render={(text, record, index) => index + 1}/>
            <Table.Column dataIndex="ctlAttrDesc" key="ctlAttrDesc" title="控制目标" align="center"/>
            <Table.Column dataIndex="ctlAttr" key="ctlAttr" title="控制属性" align="center"/>
            <Table.Column width="25%" ellipsis={true} dataIndex="command" key="command" title="指令集"
                          align="center"/>
            <Table.Column key="operate" title="操作" align="center"
                          render={(_, record: SpaceModel, index) => (
                            <Space size={'middle'}>
                              <Button type="link" onClick={() => handleDebug(record)}>调试</Button>
                              <Popconfirm title="确定要删除?" onConfirm={() => handleDelete(index)}>
                                <Button type="link" danger>删除</Button>
                              </Popconfirm>
                            </Space>
                          )}/>
          </Table>
          {
            commands.length > 0 &&
              <div className="text-center">
                  <Button style={{marginTop: 20, marginBottom: 10}} loading={learning} type="primary"
                          onClick={handleSave}>保存</Button>
              </div>
          }
        </div>
      </div>
    </Spin>
  )
}

export default TVCmdForm