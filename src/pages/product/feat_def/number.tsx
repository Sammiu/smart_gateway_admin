import React, {FunctionComponent} from 'react'
import {Form, Input, Select} from 'antd'
import {UNIT_TYPES} from '@utils/constants'
import BigNumber from 'bignumber.js'

interface NumberRangeProps {
  dataType: string | number
  dataSpecs: any
}

const NumberRange: FunctionComponent<NumberRangeProps> = props => {

  const form = Form.useFormInstance()

  function requiredRules(message: string): any[] {
    return [{required: true, message}]
  }

  function validateMinMax(_: any, value: any): Promise<any> {
    const max = form.getFieldValue(['dataSpecs', 'max'])
    const min = form.getFieldValue(['dataSpecs', 'min'])
    if (min && max) {
      if (parseFloat(max) <= parseFloat(min)) {
        return Promise.reject('最大值必须大于最小值,整型不能有小数位, 单精确度有效数为7，双精度为16')
      }
      let regex;
      switch (props.dataType) {
        case 'int':
          regex = /^-?\d+$/
          break
        case 'float':
          regex = /^-?\d{0,7}(\.\d{1,7})?$/
          break
        default:
          regex = /^-?\d{0,15}(?:\.\d{1,15})?$/
          break
      }
      if (!regex.test(value)) {
        return Promise.reject('最大值必须大于最小值,整型不能有小数位, 单精确度有效数为7，双精度为16')
      }
    }
    return Promise.resolve();
  }

  function validateNumberRange(_: any, value: string): Promise<any> {
    switch (props.dataType) {
      case 'int':
        return validateIntRange(value)
      case 'float':
        return validateFloatRange(value)
      default:
        return validateDoubleRange(value)
    }
  }

  function validateIntRange(value: string): Promise<any> {
    const regex = /^-?[0-9]{1,10}$/
    if (regex.test(value)) {
      const intValue = parseInt(value, 10);
      if (intValue >= -2147483648 && intValue <= 2147483647) {
        return Promise.resolve()
      }
    }
    return Promise.reject('支持整型, 取值范围：-2147483648 ~ 2147483647')
  }

  function validateFloatRange(value: string): Promise<any> {
    const regex = /^-?\d{0,7}(\.\d{1,7})?$/
    if (regex.test(value)) {
      const intValue = parseFloat(value);
      if (intValue >= -1.4E-45 && intValue <= 3.4028235e38) {
        return Promise.resolve()
      }
    }
    return Promise.reject('支持浮点类型, 取值范围：-1.4E-45  ~ 3.4028235e38')
  }

  function validateDoubleRange(value: string): Promise<any> {
    const regex = /^-?\d{0,15}(?:\.\d{1,15})?$/
    if (regex.test(value)) {
      const intValue = parseFloat(value);
      if (intValue >= -4.9E-324 && intValue <= 1.79769e+308) {
        return Promise.resolve()
      }
    }
    return Promise.reject('支持双精度类型, 取值范围：-1.79769e+308 ~ 1.79769e+308')
  }

  function validateStep(_: any, value: string): Promise<any> {
    const max = form.getFieldValue(['dataSpecs', 'max'])
    const min = form.getFieldValue(['dataSpecs', 'min'])

    if (value) {
      if (min && max) {
        if (checkStep(parseFloat(value), parseFloat(min), parseFloat(max))) {
          return Promise.reject('步长不能大于取值范围的差值')
        }
      } else {
        return Promise.reject('不可缺省最小值和最大值')
      }
    }
    return Promise.resolve()
  }

  function checkStep(step: number, min: number, max: number): boolean {
    const result = new BigNumber(max).minus(min);
    return result.isLessThan(step)
  }

  return (
    <div>
      <Form.Item name={['dataSpecs', 'label']} label="标签"
                 rules={[...requiredRules('请输入标签')]}
                 initialValue={props.dataSpecs?.label}>
        <Input type="text" placeholder="请输入标签" autoComplete="off"/>
      </Form.Item>
      <Form.Item label="取值范围" style={{margin: 0}}>
        <Form.Item name={['dataSpecs', 'min']}
                   initialValue={props.dataSpecs?.min}
                   rules={[{validator: validateNumberRange}, {validator: validateMinMax}]}
                   style={{display: 'inline-block', width: 'calc(50% - 12px)'}}>
          <Input type="text" placeholder="最小值" autoComplete="off"/>
        </Form.Item>
        <span style={{display: 'inline-block', width: '24px', lineHeight: '32px', textAlign: 'center'}}>-</span>
        <Form.Item name={['dataSpecs', 'max']}
                   rules={[{validator: validateNumberRange}, {validator: validateMinMax}]}
                   initialValue={props.dataSpecs?.max}
                   style={{display: 'inline-block', width: 'calc(50% - 12px)'}}>
          <Input type="text" placeholder="最大值" autoComplete="off"/>
        </Form.Item>
      </Form.Item>
      <Form.Item name={['dataSpecs', 'step']} label="步长"
                 rules={[...requiredRules('请输入步长'), {validator: validateStep}]}
                 initialValue={props.dataSpecs?.step}>
        <Input type="text" placeholder="请输入步长" autoComplete="off"/>
      </Form.Item>
      <Form.Item hidden={true} name={['dataSpecs', 'dataType']} initialValue={props.dataType}>
        <Input/>
      </Form.Item>
      <Form.Item name={['dataSpecs', 'unit']} label="单位" rules={requiredRules('请选择单位')}
                 initialValue={props.dataSpecs?.unit}>
        <Select placeholder="请选择单位">
          {UNIT_TYPES.map(item => (<Select.Option value={item.value} key={item.value}>{item.text}</Select.Option>))}
        </Select>
      </Form.Item>
    </div>
  )
}

export default NumberRange