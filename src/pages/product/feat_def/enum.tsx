import React from 'react'
import {Button, Form, Input} from 'antd'
import {PlusOutlined, MinusCircleOutlined} from '@ant-design/icons'

interface EnumDefProps {
  dataType: string | number
  dataSpecsList: any
}

const style: Partial<React.CSSProperties> = {display: 'inline-block', marginBottom: 5, width: 'calc(45% - 15px)'}
const betweenStyle: Partial<React.CSSProperties> = {
  display: 'inline-block',
  width: '30px',
  marginTop: 35,
  textAlign: 'center'
}
const removeStyle: Partial<React.CSSProperties> = {
  display: 'inline-block',
  marginTop: 30,
  marginLeft: 5,
  paddingTop: 10,
  paddingBottom: 10
}

const EnumDef: React.FunctionComponent<EnumDefProps> = (props) => {

  const form = Form.useFormInstance()

  function validateIntRange(_: any, value: string): Promise<any> {
    const position = parseInt(_.fullField.match(/\.(\d+)\./)[1]);
    const regex = /^-?[0-9]{1,10}$/;
    const dataSpecsList: any[] = form.getFieldValue('dataSpecsList')
    const valueSet: Set<string> = dataSpecsList.reduce((vSet, item, index) => {
      if (index !== position && item.value) {
        vSet.add(item.value)
      }
      return vSet
    }, new Set<string>())

    if (valueSet.has(value)) {
      return Promise.reject('参数值不能相同')
    }

    if (regex.test(value)) {
      const intValue = parseInt(value, 10);
      if (intValue >= -2147483648 && intValue <= 2147483647) {
        return Promise.resolve()
      }
    }
    return Promise.reject('支持整型, 取值范围：-2147483648 ~ 2147483647')
  }

  function validateInput(_: any, value: string): Promise<any> {
    const position = parseInt(_.fullField.match(/\.(\d+)\./)[1]);
    const dataSpecsList: any[] = form.getFieldValue('dataSpecsList')
    const valueSet: Set<string> = dataSpecsList.reduce((vSet, item, index) => {
      if (index !== position && item.value) {
        vSet.add(item.value)
      }
      return vSet
    }, new Set<string>())

    if (valueSet.has(value)) {
      return Promise.reject('参数描述不能相同')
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
    <Form.Item label="枚举型" required={true}>
      <Form.List name="dataSpecsList" initialValue={props.dataSpecsList?.length || [{}]}>
        {(fields, {add, remove}) => (
          <>
            {fields.map(({key, name, ...restField}) => (
              <div key={key}>
                <div  style={{display: 'flex'}}>
                  <Form.Item
                    {...restField}
                    name={[name, 'value']}
                    label="参考值"
                    style={style}
                    initialValue={props.dataSpecsList?.[key].value}
                    rules={[{validator: validateIntRange}]}>
                    <Input placeholder="编号如'0'" autoComplete="off"/>
                  </Form.Item>
                  <span style={betweenStyle}>~</span>
                  <Form.Item
                    {...restField}
                    name={[name, 'name']}
                    label="参数描述"
                    style={style}
                    initialValue={props.dataSpecsList?.[key].name}
                    rules={[{validator: validateInput}]}>
                    <Input placeholder="对该枚举项的描述"/>
                  </Form.Item>
                  <span style={betweenStyle}>~</span>
                  <Form.Item
                    {...restField}
                    name={[name, 'label']}
                    label="标签"
                    style={style}
                    initialValue={props.dataSpecsList?.[key].label}
                    rules={[{validator: validateLabel}]}>
                    <Input placeholder="枚举项的标签"/>
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'dataType']}
                    hidden={true}
                    initialValue={props.dataType}>
                    <Input autoComplete="off"/>
                  </Form.Item>
                  <MinusCircleOutlined style={removeStyle} onClick={() => remove(name)}/>
                </div>
              </div>
            ))}
            <div>
              <Button type="link" size="small" onClick={() => add()}
                      icon={<PlusOutlined style={{fontSize: 12}}/>}>添加枚举项</Button>
            </div>
          </>
        )}
      </Form.List>
    </Form.Item>
  )
}

export default EnumDef