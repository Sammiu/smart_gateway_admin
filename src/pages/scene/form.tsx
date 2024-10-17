import React, {useState, useRef, useEffect} from 'react'
import SceneAction from '@pages/scene/action'
import SceneTrigger from '@pages/scene/trigger'
import {Breadcrumb, Button, Col, Flex, Form, Input, message, Row, Select, Space, Spin} from 'antd'
import {LeftOutlined} from '@ant-design/icons'
import {createScene, getSceneById, updateScene} from '@api/scene'
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom'
import {isNotEmptyArray} from '@base/utils'
import {SCENE_ICONS, SCENE_ICON_NAME_MAP} from '@utils/constants'

const labelCol = {xs: 24, md: 4, lg: 4, xl: 3, xxl: 2}
const wrapperCol = {xs: 24, md: 9, lg: 7, xl: 6, xxl: 4}
const SceneForm: React.FunctionComponent<any> = props => {

  const {id} = useParams()
  const actionRef = useRef(null)
  const triggerRef = useRef(null)
  const [form] = Form.useForm()
  const navigate: NavigateFunction = useNavigate()
  const [saving, setSaving] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(!!id)

  function loadFormData(): void {
    getSceneById(id).then(res => {
      const data: SceneModel = res.data
      form.setFieldValue('name', data.name)
      form.setFieldValue('icon', data.icon)
      form.setFieldValue('description', data.description)
      // @ts-ignore
      triggerRef.current.setTriggers(data.triggers)
      // @ts-ignore
      actionRef.current.setActions(data.actions || [])
      setLoading(false)
    }, reason => {
      setLoading(false)
    })
  }

  function onClickBack(): void {
    navigate(-1)
  }

  function validateName(_: any, value: string): Promise<any> {
    const regex: RegExp = /^[\u4e00-\u9fa5\w]{2,25}$/
    if (regex.test(value)) {
      return Promise.resolve()
    }
    return Promise.reject('名称长度为2~32个字符，可包含中文汉字、英文字母、数字和下划线')
  }

  function onClickSave(): void {
    // @ts-ignore
    const triggers: Array<Partial<TriggerModel>> = triggerRef.current.getTriggers()
    if (!isNotEmptyArray(triggers)) {
      message.open({type: 'error', content: '请添加触发条件'})
      return
    }

    form.validateFields().then((values: Partial<SceneModel>) => {
      setSaving(true)
      // @ts-ignore
      const actions: Array<Partial<TriggerModel>> = actionRef.current.getActions()
      const params: Partial<SceneModel> = {
        name: values.name,
        description: values.description,
        actions,
        triggers,
      }
      id ? handleUpdate(params) : handleCreate(params)
    })
  }

  function handleCreate(params: Partial<SceneModel>): void {
    createScene(params).then(() => {
      navigate(-1)
      setSaving(false)
    }).catch(err => {
      setSaving(false)
    })
  }

  function handleUpdate(params: Partial<SceneModel>): void {
    if (id) {
      params.id = parseInt(id)
    }
    updateScene(params).then(() => {
      navigate(-1)
      setSaving(false)
    }).catch(err => {
      setSaving(false)
    })
  }

  useEffect(() => {
    if (id) {
      loadFormData()
    }
  }, [id]);

  function renderLabel(props: any) {
    return <span>{SCENE_ICON_NAME_MAP[props.value]}</span>
  }

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '产品管理',},
          {title: '场景'},
          {title: id ? '编辑场景' : '新增场景'},
        ]}/>
        <Row className="form_group__box">
          <Col style={{display: 'flex', justifyContent: 'space-between'}}
               xs={24} md={16} lg={15} xl={18} xxl={14}>
            <Button style={{marginLeft: 30}} icon={<LeftOutlined/>} type="text" onClick={onClickBack}>
              返回列表
            </Button>
            <Button type="primary" onClick={onClickSave} loading={saving}>
              保存
            </Button>
          </Col>
        </Row>
        <Form form={form} labelCol={labelCol} wrapperCol={wrapperCol}
              initialValues={{description: null}}>
          <div className="form_group__box" style={{paddingBottom: 0}}>
            <div className="form_group__title">一：基本信息</div>
            <Form.Item className="margin_top__30" label="场景名称" name="name"
                       rules={[{validator: validateName}]} required={true}>
              <Input autoComplete="off"/>
            </Form.Item>
            <Form.Item className="margin_top__30" label="图标" name="icon">
              <Select
                style={{width: '100%'}}
                placeholder="请选择图标"
                options={SCENE_ICONS}
                labelRender={renderLabel}
                optionRender={(option) => (
                  <Flex align="center">
                    <img width={28} height={28} src={option.data.img} alt=""/>
                    <span style={{flex: 1, paddingLeft: 20}}>{option.data.text}</span>
                  </Flex>
                )}
              />
            </Form.Item>
            <Form.Item className="margin_top__30" label="描述" name="description">
              <Input.TextArea autoComplete="off" rows={2}/>
            </Form.Item>
            <Row style={{paddingBottom: 20}}>
              <Col xs={24} md={16} lg={13} xl={11} xxl={8}>
                <div className="form_group__title" style={{marginTop: 30, marginBottom: 20}}>二：触发条件</div>
                <SceneTrigger ref={triggerRef}/>
              </Col>
              <Col xs={24} md={16} lg={13} xl={11} xxl={8}>
                <div className="form_group__title" style={{marginTop: 30, marginBottom: 20}}>三：执行动作</div>
                <SceneAction ref={actionRef}/>
              </Col>
            </Row>
          </div>
        </Form>
      </div>
    </Spin>
  )
}

export default SceneForm