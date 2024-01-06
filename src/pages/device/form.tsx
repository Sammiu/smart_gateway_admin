import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, Form, Input, Row, Select, Spin, message} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {useNavigate, useParams} from 'react-router-dom'
import {getCategoryData} from '@api/category'
import {getSpaceData} from '@api/space'
import {createDevice, getDeviceById, updateDevice} from '@api/device'
import {isValidMacAddress} from '@base/utils'
import {PROTOCOLS} from '@utils/constants'

type BasicData = { categories: ArrayOrNull<CategoryModel>, spaces: ArrayOrNull<SpaceModel> } | null

const labelCol = {xs: 24, md: 4, lg: 4, xl: 3, xxl: 2}
const wrapperCol = {xs: 24, md: 4, lg: 4, xl: 6, xxl: 4}

const DeviceForm: React.FC<any> = props => {
  const {id}: any = useParams()
  const [form] = Form.useForm()
  const [messageApi] = message.useMessage()
  const navigate = useNavigate()
  const [initialValues, setInitialValues] = useState<Record<string, any>>()
  const [basicData, setBasicData] = useState<BasicData>(null)
  const [saving, setSaving] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)

  function onClickBack(): void {
    navigate('/device-management')
  }

  function loadBasicData(): void {
    const isEdit: boolean = !!id
    const requestTasks = [getCategoryData(), getSpaceData()]
    if (isEdit) {
      requestTasks.push(getDeviceById(id))
    }
    Promise.all(requestTasks).then((resArr) => {
      setBasicData({categories: resArr[0].data, spaces: resArr[1].data})
      if (isEdit) {
        setInitialValues(resArr[2].data)
      }
    }, reason => {
      messageApi.open({type: 'error', content: '网络异常', style: {marginTop: '20vh'}});
    }).finally(() => setLoading(false))
  }

  function onClickSave(): void {
    form.validateFields().then((values: DeviceModel) => {
      setSaving(true)
      const isAdd = !!id
      const promise: Promise<ApiResponse> = id ? submitUpdateDevice(values) : createDevice(values)
      onSaveCallback(promise, isAdd ? '添加成功' : '编辑成功')
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function submitUpdateDevice(values: DeviceModel): Promise<ApiResponse> {
    values.id = id
    return updateDevice(values)
  }

  function onSaveCallback(promise: Promise<ApiResponse>, content: string) {
    promise.then(res => {
      onClickBack()
      messageApi.open({type: 'success', content, style: {marginTop: '20vh'}});
    }).finally(() => {
      setSaving(false)
    })
  }

  function validateMacAddress(value: string): any {
    if (value) {
      const valid: boolean = isValidMacAddress(value)
      return valid ? Promise.resolve() : Promise.reject(new Error('请输入正确的mac地址'))
    }
    return Promise.resolve()
  }

  useEffect(loadBasicData, [])

  useEffect(() => {
    form.resetFields()
  }, [initialValues]);

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品管理',},
          {title: '设备管理'},
          {title: '新增设备'},
        ]}/>
      </div>
      <Row justify={'space-between'} className="form_group__box">
        <Button style={{marginLeft: 30}} icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回列表
        </Button>
      </Row>
      <div className="form_group__box" style={{paddingBottom: 0}}>
        <Form form={form} labelCol={labelCol} wrapperCol={wrapperCol} initialValues={initialValues}>
          <Form.Item label="设备名称"
                     name="name"
                     rules={[{required: true, message: '请输入设备名称'}]}>
            <Input maxLength={20}/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="所属空间" name="spaceId">
            <Select>
              {basicData?.spaces?.map(item => (
                <Select.Option value={item.id} key={item.id}>{item.name}</Select.Option>))}
            </Select>
          </Form.Item>
          <Form.Item className="margin_top__30" label="品类" name="categoryId"
                     rules={[{required: true, message: '请选择品类'}]}>
            <Select>
              {basicData?.categories?.map(item => (
                <Select.Option value={item.id} key={item.id}>{item.name}</Select.Option>))}
            </Select>
          </Form.Item>
          <Form.Item className="margin_top__30" label="协议" name="protocol"
                     rules={[{required: true, message: '请选择协议'}]}>
            <Select>
              {PROTOCOLS.map(item => (<Select.Option value={item.value} key={item.value}>{item.text}</Select.Option>))}
            </Select>
          </Form.Item>
          <Form.Item className="margin_top__30" label="mac地址" name="mac"
                     rules={[
                       ({getFieldValue}) => ({
                         validator(_, value) {
                           return validateMacAddress(value)
                         }
                       })
                     ]}>
            <Input maxLength={25}/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="系列号" name="serialNumber">
            <Input/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="描述" name="description">
            <Input.TextArea maxLength={50} rows={2}/>
          </Form.Item>
          <Form.Item className={'text-right'}>
            <Button loading={saving} style={{marginRight: 50}} type="primary" onClick={onClickSave}>保存</Button>
          </Form.Item>
        </Form>
      </div>
    </Spin>
  )
}

export default DeviceForm