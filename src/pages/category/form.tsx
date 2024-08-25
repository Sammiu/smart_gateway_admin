import React, {useEffect, useState} from 'react'
import styles from './form.module.less'
import {Breadcrumb, Button, Form, Input, Row, Spin} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import {createCategory, getCategoryById, updateCategory} from '@api/category'

const labelCol = {xs: 24, md: 4, lg: 4, xl: 3, xxl: 2}
const wrapperCol = {xs: 24, md: 4, lg: 4, xl: 6, xxl: 4}

const CategoryFrom: React.FC<any> = () => {
  const {categoryId, disabled}: any = useParams()
  const [form] = Form.useForm()
  const navigate: NavigateFunction = useNavigate()
  const [loading, setLoading] = useState<boolean>(!!categoryId)

  function onClickBack(): void {
    navigate(-1)
  }

  function submitCreateCategory(params: CategoryModel): void {
    createCategory(params).then(res => {
      navigate(-1)
    }).finally(() => {
      setLoading(false)
    })
  }

  function submitUpdateCategory(params: CategoryModel): void {
    params.id = parseInt(categoryId)
    updateCategory(params).then(res => {
      navigate(-1)
    }).finally(() => {
      setLoading(false)
    })
  }

  function onClickSave(): void {
    form.validateFields().then((values) => {
      categoryId ? submitUpdateCategory(values) : submitCreateCategory(values)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function validateName(_: any, value: string): Promise<any> {
    const regex: RegExp = /^[\u4e00-\u9fa5\w]{2,25}$/
    if (regex.test(value)) {
      return Promise.resolve()
    }
    return Promise.reject('名称长度为2~32个字符，可包含中文汉字、英文字母、数字和下划线')
  }

  useEffect(() => {
    if (categoryId) {
      getCategoryById(categoryId).then(res => {
        const {name, key, description} = res.data
        form.setFieldValue('name', name)
        form.setFieldValue('key', key)
        form.setFieldValue('description', description)
      }).finally(() => {
        setLoading(false)
      })
    }
  }, [categoryId, form]);

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品管理',},
          {title: '分类'},
          {title: '新增分类'},
        ]}/>
      </div>
      <Row justify={'space-between'} className="form_group__box">
        <Button style={{marginLeft: 30}} icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回列表
        </Button>
      </Row>
      <Form form={form} disabled={disabled} labelCol={labelCol} wrapperCol={wrapperCol}
            initialValues={{description: null}}>
        <div className="form_group__box" style={{paddingBottom: 0}}>
          <div className="form_group__title" style={{marginBottom: 50}}>分类信息：</div>
          <Form.Item className="margin_top__30" label="分类名称" name="name"
                     rules={[{validator: validateName}]} required={true}>
            <Input autoComplete="off"/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="分类标识" name="key"
                     rules={[{required: true, message: '请输入分类标识'}]}>
            <Input autoComplete="off"/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="描述" name="description">
            <Input.TextArea autoComplete="off" rows={2}/>
          </Form.Item>
          <Form.Item wrapperCol={{offset: 3, span: 16}}>
            <Button style={{display: disabled ? 'none' : '', marginRight: 50}} type="primary"
                    onClick={onClickSave}>保存</Button>
          </Form.Item>
        </div>
      </Form>
    </Spin>
  )
}

export default CategoryFrom