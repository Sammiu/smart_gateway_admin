import React, {useState, useEffect} from 'react'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import {Breadcrumb, Button, Col, Form, Input, Row, message, Spin} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {getRadFrequencyConf, saveRadFrequencyConf} from '@api/radfrequency'


const labelCol = {xs: 24, md: 4, lg: 4, xl: 3, xxl: 2}
const wrapperCol = {xs: 24, md: 4, lg: 4, xl: 6, xxl: 4}

const labelCol2 = {xs: 24, md: 24, lg: 24, xl: 24, xxl: 24}
const wrapperCol2 = {xs: 24, md: 24, lg: 24, xl: 24, xxl: 24}

const labelCol3 = {xs: 24, md: 8, lg: 7, xl: 6, xxl: 5}
const wrapperCol3 = {xs: 24, md: 16, lg: 18, xl: 16, xxl: 15}

const RadioFrequencyForm: React.FunctionComponent<any> = props => {
  const {id, name}: any = useParams()
  const [form] = Form.useForm()
  const navigate: NavigateFunction = useNavigate()
  const [messageApi] = message.useMessage()
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [buttons, setButtons] = useState<any[]>()

  function loadConf(): void {
    getRadFrequencyConf(id).then(res => {
      // setButtons(res.data)
      form.setFieldValue('buttons', res.data)
      setLoading(false)
    }, reason => {
      setLoading(false)
    })
  }

  function onClickBack(): void {
    navigate(-1)
  }

  function onClickSave(): void {
    setSaving(true)
    const conf: any[] = form.getFieldValue('buttons')
    saveRadFrequencyConf(conf).then(res => {
      navigate(-1)
    }, reason => {
      setSaving(false)
      messageApi.open({type: 'error', content: '网络异常', style: {marginTop: '20vh'}});
    })
  }

  function validateName(_: any, value: string): Promise<any> {
    const regex = /^[a-zA-Z0-9\u4e00-\u9fa5][a-zA-Z0-9_\u4e00-\u9fa5]*$/
    if (!regex.test(value)) {
      return Promise.reject('支持中文、英文大小写、数字或下划线, 必须以中文、英文或数字开头的字符');
    }
    return Promise.resolve()
  }

  useEffect(loadConf, [id])

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '控制协议',},
          {title: '射频'},
          {title: '编辑'},
        ]}/>
      </div>
      <Row justify={'space-between'} className="form_group__box">

        <Button style={{marginLeft: 30}} icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回列表
        </Button>

      </Row>
      <Form form={form}
            initialValues={{description: null}}>
        <div className="form_group__box" style={{paddingBottom: 0}}>
          <div className="form_group__title">一：基本信息</div>
          <Form.Item className="margin_top__30" label="设备名称" name="name" required={true} initialValue={name}
                     labelCol={labelCol} wrapperCol={wrapperCol}>
            <Input autoComplete="off" readOnly={true}/>
          </Form.Item>
          <div className="form_group__title" style={{paddingTop: 50}}>二：配置信息</div>
          <Form.Item className="margin_top__30" required={true} labelCol={labelCol2}
                     wrapperCol={wrapperCol2}>
            <Form.List name="buttons" initialValue={buttons}>
              {(fields, {}) => (
                fields.map(({key, name, ...restField}) => (
                  <Row key={key}>
                    <Col xs={24} md={12} lg={8} xl={6} xxl={5}>
                      <Form.Item
                        {...restField}
                        name={[name, 'name']}
                        label="名称"
                        labelAlign={'right'}
                        labelCol={labelCol3}
                        wrapperCol={wrapperCol3}
                        required={true}
                        rules={[{validator: validateName}]}
                        initialValue={buttons?.[key].name}>
                        <Input autoComplete="off" maxLength={20}/>
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12} lg={8} xl={6} xxl={5}>
                      <Form.Item
                        {...restField}
                        name={[name, 'command']}
                        label="指令"
                        labelAlign={"right"}
                        labelCol={labelCol3}
                        wrapperCol={wrapperCol3}
                        initialValue={buttons?.[key].command}>
                        <Input maxLength={30}/>
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12} lg={8} xl={6} xxl={5}>
                      <Form.Item
                        {...restField}
                        name={[name, 'desc']}
                        label="描述"
                        labelCol={labelCol3}
                        wrapperCol={wrapperCol3}
                        initialValue={buttons?.[key].desc}>
                        <Input maxLength={25}/>
                      </Form.Item>
                    </Col>
                  </Row>
                ))
              )}
            </Form.List>
          </Form.Item>
          <Form.Item wrapperCol={{offset: 3, span: 16}}>
            <Button type="primary" loading={saving} onClick={onClickSave}>保存</Button>
          </Form.Item>
        </div>
      </Form>
    </Spin>
  )
}

export default RadioFrequencyForm