import React, {useEffect, useState} from 'react'
import {Form, Input, Modal, Select, Spin} from 'antd'
import {NODE_TYPES} from '@utils/constants'
import {createProduct, getProductById, updateProduct} from '@api/product'

interface ProductFormProps {
  open: boolean
  isAdd: boolean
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

const ProductForm: React.FunctionComponent<ProductFormProps> = (props) => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState<boolean>(false)
  const [item] = useState<ProductModel | null>(null)
  const [spinning, setSpinning] = useState<boolean>(!props.isAdd)

  function handleOk(): void {
    form.validateFields().then((values) => {
      setLoading(true)
      props.isAdd ? submitCreate(values) : submitUpdate(values)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function handleCancel(): void {
    form.resetFields()
    props.onCancel()
  }

  function submitCreate(params: ProductModel): void {
    createProduct(params).then(res => {
      form.resetFields()
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function submitUpdate(params: ProductModel): void {
    params.id = props.id || 0
    updateProduct(params).then(res => {
      form.resetFields()
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function requiredRules(message: string): any[] {
    return [{required: true, message}]
  }

  useEffect(() => {
    if (!props.isAdd) {
      getProductById(props.id).then(res => {
        const {name, nodeType, description} = res.data
        form.setFieldValue('name', name)
        form.setFieldValue('nodeType', nodeType)
        form.setFieldValue('description', description)
        setSpinning(false)
      }, () => {
        setSpinning(false)
      })
    }
  }, [form, props.id, props.isAdd])

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={props.isAdd ? "添加产品" : '编辑产品'}
           onCancel={handleCancel}
           onOk={handleOk}
           confirmLoading={loading}>
      <Spin spinning={spinning}>
        <Form form={form} layout="vertical" name="form_in_modal">
          <Form.Item name="name" label="产评名称" rules={requiredRules('请输入产品名称')}
                     initialValue={item?.name}>
            <Input type="text" maxLength={20}/>
          </Form.Item>
          <Form.Item name="nodeType" label="节点类型" initialValue={item?.nodeType}
                     rules={requiredRules('请选择节点类型')}>
            <Select>
              {NODE_TYPES.map(item => (<Select.Option value={item.value} key={item.value}>{item.text}</Select.Option>))}
            </Select>
          </Form.Item>
          <Form.Item name="description" label="描述" initialValue={item?.description}>
            <Input.TextArea rows={2} maxLength={50}/>
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  )
}

export default ProductForm