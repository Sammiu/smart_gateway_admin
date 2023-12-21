import React from 'react'
import {Form, Input, InputNumber, Modal} from 'antd'


export interface AttrIntent {
  attrIndex: number | undefined
  data: AttrModel | null
}

interface AttrFormProps {
  add: boolean
  open: boolean;
  extra?: AttrIntent
  position: number
  validator: (value: string, position?: number) => any
  onOk: (add: boolean, position: number, intent: AttrIntent) => void;
  onCancel: () => void;
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  },
  footer: {
    textAlign: 'center'
  }
}

const widthMatchParent: React.CSSProperties = {width: '100%'}
const AttrForm: React.FunctionComponent<AttrFormProps> = (props) => {
  const [form] = Form.useForm()

  function handleOk(): void {
    form.validateFields().then((values) => {
      form.resetFields()
      props.onOk(props.add, props.position, {attrIndex: props.extra?.attrIndex, data: values})
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function handleCancel(): void {
    form.resetFields()
    props.onCancel()
  }

  function requiredRules(message: string): any[] {
    return [{required: true, message}]
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={"创建属性"}
           destroyOnClose={true}
           onCancel={handleCancel}
           onOk={handleOk}>
      <Form form={form} layout="vertical" name="form_in_modal" initialValues={props.extra?.data || {}}>
        <Form.Item name="label" label="标签" rules={requiredRules('请输入标签！')}>
          <Input type="text" maxLength={20}/>
        </Form.Item>
        <Form.Item name="name" label="名称" rules={requiredRules('请输入名称！')}>
          <Input type="text" maxLength={15}/>
        </Form.Item>
        <Form.Item name="value" label="值" rules={requiredRules('请输入值！')}>
          <InputNumber style={widthMatchParent} precision={0} min={0} maxLength={8}/>
        </Form.Item>
        <Form.Item name="minimum" label="最小值" rules={requiredRules('请输入最小值！')}>
          <InputNumber style={widthMatchParent} precision={0} min={0} maxLength={8}/>
        </Form.Item>
        <Form.Item name="maximum" label="最大值" rules={requiredRules('请输入最大值！')}>
          <InputNumber style={widthMatchParent} precision={0} min={0} maxLength={8}/>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AttrForm