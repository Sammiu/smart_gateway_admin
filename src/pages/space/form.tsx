import React, {useState} from 'react'
import {Form, Input, Modal, TreeSelect} from 'antd'
import {createSpace, updateSpace} from '@api/space'

interface SpaceFormProps {
  open: boolean
  isAdd: boolean
  extra?: SpaceModel
  spaces: any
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

const SpaceForm: React.FunctionComponent<SpaceFormProps> = (props) => {

  const [form] = Form.useForm()
  const [loading, setLoading] = useState<boolean>(false)

  function handleOk(): void {
    form.validateFields().then((values) => {
      setLoading(true)
      form.resetFields()
      props.isAdd ? submitCreateSpace(values) : submitUpdateSpace(values)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function handleCancel(): void {
    form.resetFields()
    props.onCancel()
  }

  function submitCreateSpace(params: SpaceModel): void {
    createSpace(params).then(res => {
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function submitUpdateSpace(params: SpaceModel): void {
    params.id = props.extra?.id || 0
    updateSpace(params).then(res => {
      props.onOk()
    }).finally(() => {
      setLoading(false)
    })
  }

  function getInitialValueOfTreeSelect(): SpaceModel {
    return props.spaces.find((item: Partial<SpaceModel>) => item.id === props.extra?.parentId)?.id
  }

  function validateName(_: any, value: string): Promise<any> {
    const regex: RegExp = /^[\u4e00-\u9fa5\w]{2,25}$/
    if (regex.test(value)) {
      return Promise.resolve()
    }
    return Promise.reject('名称长度为2~32个字符，可包含中文汉字、英文字母、数字和下划线')
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={props.isAdd ? "添加空间" : '编辑空间'}
           onCancel={handleCancel}
           onOk={handleOk}
           confirmLoading={loading}>
      <Form form={form} layout="vertical" name="form_in_modal">
        <Form.Item name="name" label="名称" rules={[{validator: validateName}]} required={true}
                   initialValue={props.extra?.name}>
          <Input  autoComplete="off" type="text"/>
        </Form.Item>
        <Form.Item name="parentId" label="上一级" initialValue={getInitialValueOfTreeSelect()}>
          <TreeSelect
            allowClear={props.isAdd}
            disabled={!props.isAdd}
            fieldNames={{label: 'name', value: 'id', children: 'children'}}
            treeData={props.spaces}
          />
        </Form.Item>
        <Form.Item name="description" label="描述" initialValue={props.extra?.description}>
          <Input.TextArea  autoComplete="off" rows={2} maxLength={50}/>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default SpaceForm