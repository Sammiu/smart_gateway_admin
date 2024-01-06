import React, {useEffect, useState} from 'react'
import styles from './form.module.less'
import {Breadcrumb, Button, Card, Col, Divider, Form, Input, Modal, Row, Select, Spin} from 'antd'
import {
  LeftOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  DeleteOutlined,
  PlusOutlined,
  DownCircleOutlined
} from '@ant-design/icons'
import ServiceForm, {EditIntent} from './serviceForm'
import AttrForm, {AttrIntent} from './attrForm'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import {createCategory, getCategoryById, updateCategory} from '@api/category'
import {DEVICE_TYPES} from '@utils/constants'

const mapOfPermission: { [key: string]: string } = {1: '读取', 2: '写入', 3: '读取/写入'}
const style: React.CSSProperties = {
  display: 'flex',
  padding: '8px 20px',
  background: '#3099fb',
  alignItems: 'center',
  borderRadius: 3,
  color: '#fff'
}
const cardBodyStyle: React.CSSProperties = {padding: '18px'}
const iconStyle: React.CSSProperties = {}
const labelCol = {xs: 24, md: 4, lg: 4, xl: 3, xxl: 2}
const wrapperCol = {xs: 24, md: 4, lg: 4, xl: 6, xxl: 4}
const CategoryFrom: React.FC<any> = () => {
  const {categoryId}: any = useParams()
  const [form] = Form.useForm()
  const navigate: NavigateFunction = useNavigate()
  const [loading, setLoading] = useState<boolean>(!!categoryId)
  const [attrIntent, setAttrIntent] = useState<any>({attrIndex: 0, position: 0, data: null})
  const [editSevIntent, setEditSevIntent] = useState<EditIntent>({position: 0, data: null})
  const [add, setAdd] = useState<boolean>(true)
  const [openAttrForm, setOpenAttrForm] = useState<boolean>(false)
  const [openServiceForm, setOpenServiceForm] = useState<boolean>(false)
  const [categoryServices, updateCategoryServices] = useState<Array<CategoryServiceModel>>([])

  function onClickBack(): void {
    navigate(-1)
  }

  function serviceFormCallback(add: boolean, position: number, values: CategoryServiceModel): void {
    if (add) {
      updateCategoryServices(oldArray => [...oldArray, values])
    } else {
      updateCategoryServices(oldArray => {
        const data: CategoryServiceModel = oldArray[position]
        data.name = values.name
        data.value = values.value
        data.permission = values.permission
        data.description = values.description
        return [...oldArray]
      })
    }
    setOpenServiceForm(false)
  }

  function validateServiceForAdd(value: string): Promise<unknown> {
    const exist: boolean = categoryServices.some(item => item.value === value)
    return exist ? Promise.reject(new Error('存在相同的服务')) : Promise.resolve()
  }

  function validateServiceForEdit(value: string, position?: number): Promise<unknown> {
    const exist: boolean = categoryServices.some((item, pos) => item.value === value && pos !== position)
    return exist ? Promise.reject(new Error('存在相同的服务')) : Promise.resolve()
  }

  function handleEditService(position: number, data: CategoryServiceModel): void {
    setAdd(false)
    setOpenServiceForm(true)
    setEditSevIntent(() => ({position, data}))
  }

  function onClickAdd(): void {
    setAdd(true)
    setOpenServiceForm(true)
  }

  function showDeleteServiceConfirm(name: string, position: number): void {
    Modal.confirm({
      title: '删除服务',
      icon: <ExclamationCircleFilled/>,
      content: `你确定要删除${name}吗？`,
      okType: 'danger',
      onOk() {
        updateCategoryServices(oldArray => {
          oldArray.splice(position, 1)
          return [...oldArray]
        })
      }
    })
  }

  function attrFormCallback(add: boolean, position: number, intent: AttrIntent): void {
    if (intent.data === null) {
      updateCategoryServices(oldArray => [...oldArray])
    } else {
      if (add) {
        updateCategoryServices(oldArray => {
          if (!Array.isArray(oldArray[position].attrs)) {
            oldArray[position].attrs = []
          }
          if (intent.data !== null) {
            oldArray[position].attrs?.push(intent.data)
          }
          return [...oldArray]
        })
      } else {
        updateCategoryServices(oldArray => {
          if (intent.data !== null) {
            const oldAttr: Partial<AttrModel> = oldArray[position].attrs?.at(intent.attrIndex || -1) || {};
            oldAttr.label = intent.data.label
            oldAttr.name = intent.data.name
            oldAttr.value = intent.data.value
            oldAttr.minimum = intent.data.minimum
            oldAttr.maximum = intent.data.maximum
          }
          return [...oldArray]
        })
      }
    }
    setOpenAttrForm(false)
  }

  function validateAttrForAdd(value: string): Promise<unknown> {
    const exist: boolean = categoryServices.some(item => item.value === value)
    return exist ? Promise.reject(new Error('存在相同的特性')) : Promise.resolve()
  }

  function validateAttrForEdit(value: string, position?: number): Promise<unknown> {
    const exist: boolean = categoryServices.some((item, pos) => item.value === value && pos !== position)
    return exist ? Promise.reject(new Error('存在相同的特性')) : Promise.resolve()
  }

  function submitCreateCategory(params: CategoryModel): void {
    createCategory(params).then(res => {
      navigate(-1)
    }).finally(() => {
      setLoading(false)
    })
  }

  function submitUpdateCategory(params: CategoryModel): void {
    params.id = categoryId
    updateCategory(params).then(res => {
      navigate(-1)
    }).finally(() => {
      setLoading(false)
    })
  }

  function onClickSave(): void {
    form.validateFields().then((values) => {
      const params: CategoryModel = {...values, services: categoryServices}
      categoryId ? submitUpdateCategory(params) : submitCreateCategory(params)
    }).catch((info) => {
      console.log('Validate Failed:', info);
    })
  }

  function onClickAddAttr(pos: number): void {
    setAttrIntent(() => ({attrIndex: 0, position: pos, data: null}))
    setAdd(true)
    setOpenAttrForm(true)
  }

  function handleEditAttr(attrIndex: number, position: number, data: AttrModel): void {
    setAttrIntent(() => ({attrIndex, position, data}))
    setAdd(false)
    setOpenAttrForm(true)
  }

  function showDeleteAttrConfirm(label: string, attrs: ArrayOrNull<AttrModel>, attrIndex: number): void {
    Modal.confirm({
      title: '删除特性',
      icon: <ExclamationCircleFilled/>,
      content: `你确定要删除${label}吗？`,
      okType: 'danger',
      onOk() {
        updateCategoryServices(oldArray => {
          attrs?.splice(attrIndex, 1)
          return [...oldArray]
        })
      }
    })
  }

  useEffect(() => {
    if (categoryId) {
      getCategoryById(categoryId).then(res => {
        const {name,type, description, services} = res.data
        form.setFieldValue('name', name)
        form.setFieldValue('type', type)
        form.setFieldValue('description', description)
        updateCategoryServices(services)
      }).finally(() => {
        setLoading(false)
      })
    }
  }, []);

  function renderService(): React.ReactElement[] {
    return categoryServices.map((item, pos) => (
      <div className={styles.card_body} key={item.value}>
        <Row style={style} align="middle">
          <Col span={16}>
            <Row>
              <Col>
                <span className={styles.card_body__title}>服务名称：{item.name}</span>
              </Col>
              <Col offset={1}>
                <span className={styles.card_body__title}>键：{item.value}</span>
              </Col>
              <Col offset={1}>
                <span className={styles.card_body__title}>权限：{mapOfPermission[item.permission]}</span>
              </Col>
            </Row>
          </Col>
          <Col style={{textAlign: "right"}} span={8}>
            <EditOutlined key="edit" className={styles.tool_bar__button} style={iconStyle}
                          onClick={() => handleEditService(pos, item)}/>
            <Divider style={{margin: '0 15px', background: '#ffffff90'}} type={"vertical"}/>
            <DeleteOutlined key="delete" className={styles.tool_bar__button} style={iconStyle}
                            onClick={() => showDeleteServiceConfirm(item.name, pos)}/>
          </Col>
        </Row>
        <Row style={{marginTop: 15}}>
          <Button onClick={() => onClickAddAttr(pos)} icon={<PlusOutlined/>}>添加特性</Button>
        </Row>
        <div className={styles.el_card__list}>
          {
            item.attrs?.map((attr, index) => (
              <Card className={styles.card_item} bodyStyle={cardBodyStyle} key={attr.name} actions={[
                <EditOutlined key="edit" style={iconStyle}
                              onClick={() => handleEditAttr(index, pos, attr)}/>,
                <DeleteOutlined key="delete" style={iconStyle}
                                onClick={() => showDeleteAttrConfirm(attr.label, item.attrs, index)}/>
              ]}>
                <Row align={"middle"} className={styles.card_item__row}>
                  <Col span={14} className={styles.card_item__name}>{attr.label}</Col>
                  <Col span={10}>
                    <DownCircleOutlined style={{fontSize: 18}}/>
                  </Col>
                </Row>
                <Row className={styles.card_item__row}>
                  <Col span={12} className={styles.card_left__col}>属性值：{attr.name}</Col>
                  <Col span={12} className={styles.card_right__col}>值：{attr.value}</Col>
                </Row>
                <Row className={styles.card_item__row}>
                  <Col span={12} className={styles.card_left__col}>最小值：{attr.minimum}</Col>
                  <Col span={12} className={styles.card_right__col}>最大值：{attr.maximum}</Col>
                </Row>
              </Card>
            ))
          }
        </div>
      </div>
    ))
  }

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品管理',},
          {title: '品类管理'},
          {title: '新增品类'},
        ]}/>
      </div>
      <Row justify={'space-between'} className="form_group__box">

        <Button style={{marginLeft: 30}} icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
          返回列表
        </Button>
        <Button style={{marginRight: 50}} type="primary" onClick={onClickSave}>保存</Button>
      </Row>
      <Form form={form} labelCol={labelCol} wrapperCol={wrapperCol} initialValues={{description: null}}>
        <div className="form_group__box" style={{paddingBottom: 0}}>
          <div className={styles.form_group__title}>一：基本信息</div>
          <Form.Item className="margin_top__30" label="品类名称" name="name"
                     rules={[{required: true, message: '请输入品类名称'}]}>
            <Input/>
          </Form.Item>
          <Form.Item className="margin_top__30" label="设备类型" name="type"
                     rules={[{required: true, message: '请选择设备类型'}]}>
            <Select>
              {DEVICE_TYPES.map(item => (
                <Select.Option value={item.value} key={item.value}>{item.text}</Select.Option>))}
            </Select>
          </Form.Item>
          <Form.Item className="margin_top__30" label="描述" name="description">
            <Input.TextArea rows={2}/>
          </Form.Item>
        </div>
        <div className="form_group__box">
          <div className={styles.form_group__title}>
            <Row gutter={{xxl: 12}} align="middle">
              <Col sm={3}>
                <span>二：基本信息</span>
              </Col>
              <Col sm={12}>
                <Button type="primary" onClick={onClickAdd} icon={<PlusOutlined/>}>添加服务</Button>
              </Col>
            </Row>
          </div>
          {renderService()}
        </div>
      </Form>
      <ServiceForm add={add}
                   open={openServiceForm}
                   extra={add ? undefined : editSevIntent}
                   validator={add ? validateServiceForAdd : validateServiceForEdit}
                   onCancel={() => setOpenServiceForm(false)}
                   onOk={serviceFormCallback}/>
      <AttrForm
        add={add}
        extra={add ? undefined : attrIntent}
        open={openAttrForm}
        position={attrIntent.position}
        validator={add ? validateAttrForAdd : validateAttrForEdit}
        onOk={attrFormCallback}
        onCancel={() => setOpenAttrForm(false)}/>
    </Spin>
  )
}

export default CategoryFrom