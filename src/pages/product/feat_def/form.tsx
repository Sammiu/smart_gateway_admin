import React, {useEffect, useState} from 'react'
import {Form, Input, Modal, Radio, Select, Spin} from 'antd'
import {DATA_TYPES} from '@utils/constants'
import {createFeature, getFeatureById, updateFeature} from '@api/feature'
import BoolDef from './bool'
import EnumDef from './enum'
import NumberRange from './number'
import {useParams} from 'react-router-dom'

interface FeatureDefFormProps {
  open: boolean
  isAdd: boolean
  readonly: boolean
  id: number
  onOk: () => void
  onCancel: () => void
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  },
  footer: {
    textAlign: 'center'
  }
}

const FeatureDefForm: React.FunctionComponent<FeatureDefFormProps> = props => {
  const {productId} = useParams()
  const [form] = Form.useForm()
  const [dataType, setDataType] = useState<string | number>('bool')
  const [item] = useState<Partial<FeatureDefModel>>({
    rwFlag: 'read_write'
  })
  const [loading, setLoading] = React.useState<boolean>(false)
  const [spinning, setSpinning] = useState<boolean>(true)

  function handleOk(): void {
    if (spinning) {
      return
    }

    form.validateFields().then((values) => {
      setLoading(true)
      props.isAdd ? submitCreate(values) : submitUpdate(values)
    }, reason => {
      setLoading(false)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function handleCancel(): void {
    form.resetFields()
    props.onCancel()
  }

  function submitCreate(params: FeatureDefModel): void {
    params.productId = parseInt(productId || '0', 10)
    params.dataTypeName = DATA_TYPES.find(item => item.value === params.dataType)?.text
    createFeature(params).then(res => {
      form.resetFields()
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function submitUpdate(params: FeatureDefModel): void {
    params.id = props.id || 0
    params.productId = parseInt(productId || '0', 10)
    params.dataTypeName = DATA_TYPES.find(item => item.value === params.dataType)?.text
    updateFeature(params).then(res => {
      form.resetFields()
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function requiredRules(message: string): any[] {
    return [{required: true, message}]
  }

  function handleDataTypeChange(value: string | number): void {
    if (value === 'bool') {
      form.setFieldValue('dataSpecsList', [{}, {}])
    } else if (value === 'enum') {
      form.setFieldValue('dataSpecsList', [{}])
    }
    setDataType(value)
  }

  function validateName(_: any, value: string): Promise<any> {
    const regex: RegExp = /^[\u4e00-\u9fa5\w]{2,25}$/
    if (regex.test(value)) {
      return Promise.resolve()
    }
    return Promise.reject('名称长度为2~32个字符，可包含中文汉字、英文字母、数字和下划线')
  }

  useEffect(() => {
    if (props.id) {
      setSpinning(true)
      getFeatureById(props.id).then(res => {
        const item = res.data || {}
        form.setFieldValue('name', item.name)
        form.setFieldValue('identifier', item.identifier)
        form.setFieldValue('dataType', item.dataType)
        form.setFieldValue('dataSpecs', item.dataSpecs)
        form.setFieldValue('dataSpecsList', item.dataSpecsList)
        form.setFieldValue('rwFlag', item.rwFlag)
        form.setFieldValue('description', item.description)
        setDataType(item.dataType)
        setSpinning(false)
      }, () => {
        setSpinning(false)
      }).catch(e => console.error(e))
    }
  }, [form, props.id, props.isAdd])


  function renderDataTypeDef(): React.ReactElement<any, any> | null {
    switch (dataType) {
      case 'int':
      case 'float':
      case 'double':
        return <NumberRange dataType={dataType} dataSpecs={item.dataSpecs}/>
      case 'bool':
        return <BoolDef dataType={dataType} dataSpecsList={item.dataSpecsList}/>
      case 'enum':
        return <EnumDef dataType={dataType} dataSpecsList={item.dataSpecsList}/>
      default:
        return null
    }
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title="编辑自定义功能"
           onCancel={handleCancel}
           onOk={handleOk}
           {...(props.readonly ? {footer: null} : null)}
           confirmLoading={loading}>
      <Spin spinning={spinning}>
        <Form form={form} disabled={props.readonly} layout="vertical" name="form_in_modal">
          <Form.Item name="name" label="功能名称" rules={[{validator: validateName}]} required={true}
                     initialValue={item?.name}>
            <Input autoComplete="off" type="text" placeholder="请输入你的功能名称"/>
          </Form.Item>
          <Form.Item name="identifier" label="标识符" rules={requiredRules('请输入标识符')}
                     initialValue={item?.identifier}>
            <Input autoComplete="off" type="text" maxLength={20} placeholder="请输入你的标识符"/>
          </Form.Item>
          <Form.Item name="dataType" label="数据类型" initialValue={dataType}
                     rules={requiredRules('请选择节点类型')}>
            <Select onChange={handleDataTypeChange}>
              {DATA_TYPES.map(item => (<Select.Option value={item.value} key={item.value}>{item.text}</Select.Option>))}
            </Select>
          </Form.Item>
          {renderDataTypeDef()}
          <Form.Item name="rwFlag" label="读写类型" rules={requiredRules('请选择读写类型')}
                     initialValue={item?.rwFlag}>
            <Radio.Group>
              <Radio value="read_write">读写</Radio>
              <Radio value="read">只读</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item name="description" label="描述" initialValue={item?.description}>
            <Input.TextArea autoComplete="off" rows={2} maxLength={50} placeholder="请输入描述"/>
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  )
}

export default FeatureDefForm