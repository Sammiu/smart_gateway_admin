import React, {useEffect, useState} from 'react'
import {Breadcrumb, Button, Col, message, Row, Spin, Popconfirm} from 'antd'
import styles from './index.module.less'
import {createDataBackup, getVersion, recoveryFactorySetting} from '@api/system'
import RecoveryModal from './RecoveryModal'
import UpgradeModal from './UpgradeModal'

const colSettings = {
  xs: {span: 22, offset: 2},  // 屏幕 < 576px 占用 24 列
  sm: {span: 16, offset: 5},  // 屏幕 ≥ 576px 占用 12 列
  md: {span: 16, offset: 7},   // 屏幕 ≥ 768px 占用 8 列
  lg: {span: 14, offset: 6},   // 屏幕 ≥ 992px 占用 6 列
  xl: {span: 12, offset: 4},   // 屏幕 ≥ 1200px 占用 4 列
  xxl: {span: 10, offset: 3}   // 屏幕 ≥ 1600px 占用 2 列
}
const colStyle: React.CSSProperties = {
  marginTop: 30
}
const SystemManagement: React.FunctionComponent<any> = props => {
  const [open, setOpen] = useState<boolean>(false)
  const [openUpgrade, setOpenUpgrade] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [version, setVersion] = useState<string>()


  function handleDataBackup(): void {
    setLoading(true)
    createDataBackup().then(res => {
      window.location.href = '/api/system/download/' + res.data
      setLoading(false)
    }, reason => {
      message.open({type: 'error', content: reason.message})
      setLoading(false)
    })
  }

  function handleRecoveryFactorySetting(): void {
    setLoading(true)
    recoveryFactorySetting().then(res => {
      setLoading(false)
      message.open({type: 'success', content: '恢复出厂设置成功.'})
    }, reason => {
      setLoading(false)
      message.open({type: 'error', content: reason.message})
    })
  }

  function handleRecovery(): void {
    setOpen(true)
  }

  function handleUpgrade(): void {
    setOpenUpgrade(true)
  }

  useEffect(() => {
    getVersion().then(res => {
      setVersion(res.data)
      setLoading(false)
    }, reason => {
      setLoading(false)
      message.open({type: 'error', content: '获取系统版本失败'})
    })
  }, [])

  return (
    <Spin spinning={loading}>
      <div>
        <Breadcrumb style={{marginBottom: 30, marginLeft: 20}} separator=">" items={[
          {title: '系统管理'},
          {title: '系统设置'},
        ]}/>
      </div>
      <div className="card_body">
        <div className={styles.setting_group__title}>升级管理</div>
        <Row>
          <Col style={colStyle} {...colSettings}>
            <span style={{fontSize: 18}}>系统版本</span>
          </Col>
          <Col style={colStyle} {...colSettings}>
            <span>当前版本</span>
            <span>{version}</span>
            <span> ，你可以手动升级到其他版本的固件</span>
          </Col>
          <Col style={{marginTop: 15}} {...colSettings}>
            <Button type="primary" style={{width: 280}} onClick={handleUpgrade}>手动升级</Button>
          </Col>
        </Row>
        <div className={styles.setting_group__title}>恢复出厂设置</div>
        <Row>
          <Col style={colStyle} {...colSettings}>
            <Popconfirm
              title="出厂设置"
              description="你确定要恢复出厂设置吗?"
              onConfirm={handleRecoveryFactorySetting}
              okText="确定"
              cancelText="取消"
            >
              <Button type="primary" style={{width: 280}}>立即恢复</Button>
            </Popconfirm>
          </Col>
        </Row>
        <div className={styles.setting_group__title}>备份与恢复</div>
        <Row>
          <Col style={colStyle} {...colSettings}>
            <span>网关的数据，重新刷机或重置网关后可以用来恢复</span>
          </Col>
          <Col style={{...colStyle, marginBottom: 20}} {...colSettings}>
            <Button style={{width: 130, marginRight: 20}} onClick={handleDataBackup}>新建备份</Button>
            <Button style={{width: 130}} onClick={handleRecovery}>立即恢复</Button>
          </Col>
        </Row>
      </div>
      {open && <RecoveryModal open={open} close={() => setOpen(false)}/>}
      {openUpgrade && <UpgradeModal open={openUpgrade} close={() => setOpenUpgrade(false)}/>}
    </Spin>
  )
}

export default SystemManagement