import React from 'react'
import {Modal, Form, Input, Select} from 'antd'

export interface EditIntent {
  position: number
  data: CategoryServiceModel | null
}

interface ServiceFormProps {
  add: boolean
  open: boolean
  extra?: EditIntent
  validator: (value: string, position?: number) => any
  onOk: (add: boolean, position: number, values: CategoryServiceModel) => void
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
const ServiceForm: React.FunctionComponent<ServiceFormProps> = (props) => {

  const [form] = Form.useForm()

  function onOk(): void {
    form.validateFields().then((values) => {
      form.resetFields()
      props.onOk(props.add, props.extra?.position || 0, values)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function onCancel(): void {
    form.resetFields()
    props.onCancel()
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={"创建服务"}
           destroyOnClose={true}
           onCancel={onCancel}
           onOk={onOk}>
      <Form form={form} layout="vertical" name="form_in_modal" initialValues={props.extra?.data || {permission: 3}}>
        <Form.Item name="name" label="服务名称" rules={[{required: true, message: '请输入服务名称！'}]}>
          <Input type="text" maxLength={20}/>
        </Form.Item>
        <Form.Item name="value" label="服务键" rules={[
          {required: true, message: '请输入服务键！'},
          ({getFieldValue}) => props.validator(getFieldValue('value'), props.extra?.position)
        ]}>
          <Input type="text" maxLength={15}/>
        </Form.Item>
        <Form.Item name="permission" label="读写权限" rules={[{required: true, message: '请选择权限！'}]}>
          <Select>
            <Select.Option value={1}>读取</Select.Option>
            <Select.Option value={2}>写入</Select.Option>
            <Select.Option value={3}>读取/写入</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="description" label="描述">
          <Input.TextArea rows={2} maxLength={50}/>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default ServiceForm