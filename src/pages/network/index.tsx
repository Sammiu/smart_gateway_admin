import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, Form, Input, message, Radio, Spin} from 'antd'
import {getNetworkInfo, updateNetworkConfig} from '@api/network'
import {MinusCircleOutlined, PlusOutlined} from '@ant-design/icons'
import {CheckboxChangeEvent} from 'antd/es/checkbox'
import {isNotEmptyArray} from '@base/utils'

const labelCol = {xs: 24, md: 6, lg: 5, xl: 4, xxl: 3}
const wrapperCol = {xs: 24, md: 16, lg: 11, xl: 8, xxl: 6}
const formItemLayoutWithOutLabel = {
  wrapperCol: {
    xs: {xs: 24, offset: 0},
    md: {span: 16, offset: 6},
    lg: {span: 11, offset: 5},
    xl: {span: 8, offset: 4},
    xxl: {span: 6, offset: 3}
  }
};
const cardRadioBtnStyle: Partial<React.CSSProperties> = {
  minWidth: 80,
  maxWidth: 80,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textAlign: 'center',
  textOverflow: 'ellipsis'
}

const removeBtnStyle: Partial<React.CSSProperties> = {
  position: 'absolute',
  left: '75%',
  marginTop: 8,
  fontSize: 16,
  marginLeft: 15,
  zIndex: 1000
}
const ipv4Regex: RegExp = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
const NetworkSetting: React.FunctionComponent<any> = props => {

  const [form] = Form.useForm()
  const [disable, setDisable] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [networkCard, setNetworkCard] = useState<string>()
  const [networkConf, setNetworkConf] = useState<NetworkConf[]>()

  function onClickSave(): void {
    form.validateFields().then((values) => {
      setLoading(true)
      updateNetworkConfig(values).then(() => {
        setLoading(false)
        message.open({type: 'success', content: '更新网络配置成功.'})
      }, () => {
        setLoading(false)
        message.open({type: 'error', content: '更新网络配置失败.'})
      })
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function handleChange(event: CheckboxChangeEvent) {
    setNetworkCard(event.target.value)
    const item = networkConf?.find(item => item.networkCard === event.target.value)
    if (item) {
      let {addresses, defGateways, dhcp} = item
      const addrs: any = isNotEmptyArray(addresses) ? addresses : [{ipaddress: '', subnetMask: ''}]
      const defgats = isNotEmptyArray(defGateways) ? defGateways : ['']
      form.setFieldsValue({addresses: addrs, defGateways: defgats, dhcp})
      setDisable(dhcp)
    } else {
      form.setFieldsValue({ipAddresses: [{}], defGateways: ['']})
    }
  }

  function validateIpAddress(_: any, value: string): Promise<any> {
    if (ipv4Regex.test(value)) {
      const position: number = parseInt(_.fullField.match(/\.(\d+)/)[1]);
      const addresses: NetworkAddress[] = form.getFieldValue('addresses')
      const addrSet: Set<string> = addresses.reduce((set, addr, currentIndex) => {
        if (currentIndex !== position) {
          set.add(addr.ipAddress)
        }
        return set
      }, new Set<string>())
      if (addrSet.has(value)) {
        return Promise.reject('有相同的IP地址')
      } else {
        return Promise.resolve()
      }
    }
    return Promise.reject('请输入正确的IP地址')
  }

  function validateSubnetMask(_: any, value: string): Promise<any> {
    if (ipv4Regex.test(value)) {
      return Promise.resolve()
    }
    return Promise.reject('请输入正确的IP地址')
  }

  function validateDefGatewayAddress(_: any, value: string): Promise<any> {
    if (ipv4Regex.test(value)) {
      const position: number = parseInt(_.fullField.match(/\.(\d+)/)[1]);
      const defGatewayData: string[] = form.getFieldValue('defGateways')
      const addrSet: Set<string> = defGatewayData.reduce((set, addr, currentIndex) => {
        if (currentIndex !== position) {
          set.add(addr)
        }
        return set
      }, new Set<string>())
      if (addrSet.has(value)) {
        return Promise.reject('有相同的默认网关')
      } else {
        return Promise.resolve()
      }
    }
    return Promise.reject('请输入正确的IP地址')
  }

  useEffect(() => {
    getNetworkInfo().then(res => {
      setNetworkConf(res.data)
      setLoading(false)
    }, reason => {
      setLoading(false)
      message.open({type: 'error', content: '获取网络配置失败.'})
    })
  }, []);

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '系统管理',},
          {title: '网络设置'},
        ]}/>
      </div>
      <Form form={form} labelCol={labelCol} wrapperCol={wrapperCol}>
        <div className="form_group__box" style={{paddingBottom: 0}}>
          <Form.Item className="margin_top__30" label="网卡" name="networkCard" required={true}
                     rules={[{required: true, message: '请选择网卡'}]}>
            <Radio.Group value={networkCard} onChange={handleChange}>
              {
                networkConf?.map(item => (
                  <Radio.Button key={item.networkCard} style={cardRadioBtnStyle}
                                value={item.networkCard}>{item.description}</Radio.Button>
                ))
              }
            </Radio.Group>
          </Form.Item>
          <Form.Item className="margin_top__30" label="DHCP" name="dhcp" required={true}>
            <Radio.Group onChange={e => setDisable(e.target.value)}>
              <Radio value={true} style={{marginLeft: 20}}>启用</Radio>
              <Radio value={false} style={{marginLeft: 30}}>禁用</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.List name="addresses">
            {(fields, {add, remove}) => (
              <>
                {fields.map(({key, name, ...restField}) => (
                  <div key={key} style={{position: 'relative'}}>
                    <Form.Item className="margin_top__45" label={key === 0 ? 'IP地址' : `IP地址${key + 1}`}>
                      <Form.Item
                        noStyle
                        required={true}
                        {...restField}
                        name={[name, 'ipAddress']}
                        rules={[{validator: validateIpAddress}]}>
                        <Input disabled={disable} style={{width: '75%'}} placeholder="例如：192.168.1.2"
                               autoComplete="off"/>
                      </Form.Item>
                      {fields.length > 1 && !disable && (
                        <MinusCircleOutlined style={{marginLeft: 15, fontSize: 16}} onClick={() => remove(name)}/>)
                      }
                    </Form.Item>

                    <Form.Item
                      label="子网掩码"
                      required={true}
                      {...restField}
                      name={[name, 'subnetMask']}
                      rules={[{validator: validateSubnetMask}]}>
                      <Input disabled={disable} style={{width: '75%'}} placeholder="例如：255.255.255.0"
                             autoComplete="off"/>
                    </Form.Item>
                  </div>
                ))}
                <Form.Item {...formItemLayoutWithOutLabel}>
                  <Button
                    disabled={disable}
                    type="dashed"
                    onClick={() => add()}
                    style={{width: '75%'}}
                    icon={<PlusOutlined/>}/>
                </Form.Item>
              </>
            )}
          </Form.List>
          <Form.Item className="margin_top__60" label="默认网关" required={true}>
            <Form.List name="defGateways">
              {(fields, {add, remove}) => (
                <>
                  {fields.map(({key, name, ...restField}) => (
                    <div key={key} style={{position: 'relative'}}>
                      {fields.length > 1 && !disable && (
                        <MinusCircleOutlined style={removeBtnStyle} onClick={() => remove(name)}/>)
                      }
                      <Form.Item
                        {...restField}
                        name={[name]}
                        rules={[{validator: validateDefGatewayAddress}]}>
                        <Input disabled={disable} style={{width: '75%'}} placeholder="例如：192.168.1.1"
                               autoComplete="off"/>
                      </Form.Item>
                    </div>
                  ))}
                  <Form.Item>
                    <Button
                      disabled={disable}
                      type="dashed"
                      onClick={() => add()}
                      style={{width: '75%'}}
                      icon={<PlusOutlined/>}/>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </Form.Item>
          <Form.Item wrapperCol={{offset: 4, span: 16}}>
            <Button type="primary" onClick={onClickSave}>保存</Button>
          </Form.Item>
        </div>
      </Form>
    </Spin>
  )
}

export default NetworkSetting