import React, {useEffect, useState} from 'react'
import {
  Breadcrumb,
  Button,
  Checkbox,
  Form,
  InputNumber,
  message,
  Popconfirm,
  Radio,
  Row,
  Space,
  Spin,
  Switch,
  Table
} from 'antd'
import {useNavigate, useParams} from 'react-router-dom'
import {useCtlAttribute} from '@base/hooks'
import {getDeviceById} from '@api/device'
import {LeftOutlined} from '@ant-design/icons'
import {batchAddCommand, debugCommand, infraredLearning} from '@api/infrared'
import {MODE_NAME_MAP, FAN_SPEED_NAME_MAP} from '@utils/constants'

const labelCol = {xs: 24, md: 6, lg: 5, xl: 5, xxl: 2}
const wrapperCol = {xs: 24, md: 16, lg: 14, xl: 10, xxl: 6}
const tailFormItemLayout = {
  wrapperCol: {
    xs: {offset: 0},
    md: {offset: 6},
    lg: {offset: 5},
    xl: {offset: 5},
    xxl: {offset: 2}
  }
}

const CommandForm: React.FunctionComponent<{}> = props => {

  const {id} = useParams()
  const [attr, setProductId] = useCtlAttribute()
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [messageApi] = message.useMessage()
  const [learning, setLearning] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [commands, setCommands] = useState<any[]>([])
  const [device, setDevice] = useState<Partial<DeviceModel>>({})

  function onClickBack(): void {
    navigate(-1)
  }

  function handleLearning(): void {
    form.validateFields().then(async (values) => {

      if (values.increaseTemperature) {
        const mode: string = values[window.MODE]
        const fanSpeed: string = values[window.FAN_SPEED]
        const max = attr.targetTemperature?.dataSpecs?.max || 32
        for (let i = values[window.TARGET_TEMPERATURE]; i <= max; i++) {
          form.setFieldValue(window.TARGET_TEMPERATURE, i)
          const ctlAttr: string = `on-${i}-${mode}-${fanSpeed}`
          const ctlAttrDesc: string = `开-${i}°c-${MODE_NAME_MAP[mode]}-${FAN_SPEED_NAME_MAP[fanSpeed]}`
          await learningCommand(ctlAttrDesc, ctlAttr)
        }
      } else {
        if (values[window.POWER_SWITCH]) {
          const temperature: number = values[window.TARGET_TEMPERATURE]
          const mode: string = values[window.MODE]
          const fanSpeed: string = values[window.FAN_SPEED]
          const ctlAttr: string = `on-${temperature}-${mode}-${fanSpeed}`
          const ctlAttrDesc: string = `开-${temperature}°c-${MODE_NAME_MAP[mode]}-${FAN_SPEED_NAME_MAP[fanSpeed]}`
          await learningCommand(ctlAttrDesc, ctlAttr)
        } else {
          await learningCommand('关', 'off')
        }
      }
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  async function learningCommand(ctlAttrDesc: string, ctlAttr: string): Promise<void> {
    try {
      setLearning(true)
      const res = await infraredLearning(device.mac);
      setCommands(prevState => [...prevState, {ctlAttrDesc, ctlAttr, command: res.data, deviceId: device.id}]);
      setLearning(false)
    } catch (error: any) {
      message.error({content: error.message || '学习失败', style: {marginTop: '20vh'}})
      setLearning(false)
    }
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

  function validateMode(_: any, value: string): Promise<any> {
    if (form.getFieldValue(window.POWER_SWITCH) && !value) {
      return Promise.reject('请选择模式')
    }
    return Promise.resolve()
  }

  function validateFanSpeed(_: any, value: string): Promise<any> {
    if (form.getFieldValue(window.POWER_SWITCH) && !value) {
      return Promise.reject('请选择风速')
    }
    return Promise.resolve()
  }

  useEffect(() => {
    setLoading(false)
    form.setFieldValue(window.TARGET_TEMPERATURE, attr.targetTemperature?.dataSpecs?.min)
  }, [attr]);

  useEffect(() => {
    getDeviceById(id).then(res => {
      setDevice(res.data)
      setProductId(res.data?.productId)
    }, reason => {
      setLoading(false)
    })
  }, [id, setProductId])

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
        <Form form={form} labelCol={labelCol} wrapperCol={wrapperCol}>
          <Form.Item label="电源开关" name={window.POWER_SWITCH} initialValue={false} valuePropName="checked">
            <Switch/>
          </Form.Item>
          <Form.Item label="温度" name={window.TARGET_TEMPERATURE}
                     rules={[{validator: validateMode}]}>
            <InputNumber min={attr.targetTemperature?.dataSpecs?.min}
                         max={attr.targetTemperature?.dataSpecs?.max}
                         style={{width: '60%'}}/>
          </Form.Item>
          <Form.Item label="模式" name={window.MODE} rules={[{validator: validateMode}]}>
            <Radio.Group>
              {attr.mode?.dataSpecsList?.map((item: {
                value: any;
                name: string | number
              }, i: React.Key | null | undefined) => (
                <Radio.Button key={i} value={item.name}>{MODE_NAME_MAP[item.name]}</Radio.Button>))}
            </Radio.Group>
          </Form.Item>
          <Form.Item label="风速" name={window.FAN_SPEED} rules={[{validator: validateFanSpeed}]}>
            <Radio.Group>
              {attr.fanSpeed?.dataSpecsList?.map((item: {
                value: any;
                name: string | number
              }, i: React.Key | null | undefined) => (
                <Radio.Button key={i}
                              value={item.name}>{FAN_SPEED_NAME_MAP[item.name]}</Radio.Button>))}
            </Radio.Group>
          </Form.Item>
          <Form.Item {...tailFormItemLayout} name="increaseTemperature" valuePropName="checked"
                     initialValue={false}>
            <Checkbox>温度自增</Checkbox>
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

export default CommandForm