import React from 'react'
import {Form, Input} from 'antd'

interface BoolDefProps {
  dataType: string | number
  dataSpecsList: any
}

const placeholderMap: { [key: string]: string } = {0: '如：关', 1: '如：开'}
const valueStyle: Partial<React.CSSProperties> = {paddingLeft: 10, paddingRight: 20}
const nameStyle: Partial<React.CSSProperties> = {display: 'inline-block', marginBottom: 5, width: 'calc(45% - 15px)'}

const BoolDef: React.FunctionComponent<BoolDefProps> = (props) => {

  const form = Form.useFormInstance()

  function validateDescInput(_: any, value: string): Promise<any> {
    if (!value) {
      return Promise.reject('参数描述不能为空')
    }

    const dataSpecsList: any[] = form.getFieldValue('dataSpecsList')
    const nameSet: Set<String> = new Set()
    const result = dataSpecsList.some(item => {
      if (nameSet.has(item.name)) {
        return true
      }
      nameSet.add(item.name)
      return false
    })

    if (result) {
      return Promise.reject('布尔值不能相同')
    }

    const regex = /^[a-zA-Z0-9\u4e00-\u9fa5][a-zA-Z0-9_\u4e00-\u9fa5]*$/
    if (!regex.test(value)) {
      return Promise.reject('支持中文、英文大小写、数字或下划线, 必须以中文、英文或数字开头的字符');
    }
    return Promise.resolve()
  }

  function validateLabel(_: any, value: string): Promise<any> {
    if (value) {
      return Promise.resolve()
    }
    return Promise.reject('请输入标签')
  }

  return (
    <Form.Item label="布尔值" required={true}>
      <Form.List name="dataSpecsList" initialValue={props.dataSpecsList || [{}, {}]}>
        {(fields) => (
          <>
            {fields.map(({key, name, ...restField}) => (
              <div key={key} style={{display: 'flex'}}>
                <Form.Item
                  {...restField}
                  name={[name, 'value']}
                  style={valueStyle}
                  initialValue={`${key}`}>
                  <span>{key} - </span>
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'name']}
                  style={nameStyle}
                  initialValue={props.dataSpecsList?.[key].name}
                  rules={[{validator: validateDescInput}]}>
                  <Input autoComplete="off" placeholder={placeholderMap[name]} maxLength={20}/>
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'label']}
                  style={{marginLeft: 15}}
                  initialValue={props.dataSpecsList?.[key].label}
                  rules={[{validator: validateLabel}]}>
                  <Input autoComplete="off" placeholder="标签"/>
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'dataType']}
                  hidden={true}
                  initialValue={props.dataType}>
                  <Input/>
                </Form.Item>
              </div>
            ))}
          </>
        )}
      </Form.List>
    </Form.Item>
  )
}

export default BoolDef