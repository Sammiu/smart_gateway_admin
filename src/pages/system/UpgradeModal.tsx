import React, {useState} from 'react'
import {Button, GetProp, message, Modal, Upload, UploadFile, UploadProps} from 'antd'
import {UploadOutlined} from '@ant-design/icons'
import {manualUpgrade} from '@api/system'

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

interface UpgradeModalProps {
  open: boolean
  close: () => void
}

const modalStyles: any = {
  header: {
    textAlign: 'center'
  },
  footer: {
    textAlign: 'center'
  }
}
const UpgradeModal: React.FunctionComponent<UpgradeModalProps> = props => {

  const [upgrading, setUpgrading] = useState<boolean>(false)
  const [fileList, setFileList] = useState<UploadFile[]>([])

  const uploadProps: UploadProps = {
    onRemove: (file) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: (file) => {
      setFileList([file]);

      return false
    },
    fileList
  }

  function handleCancel(): void {
    if (upgrading) return
    props.close()
  }

  function handleUpload(): void {
    setUpgrading(true);
    manualUpgrade(fileList[0] as FileType).then(res => {
      setUpgrading(false)
      message.open({type: 'success', content: '升级成功，请稍后刷新页面.'})
      props.close()
    }, reason => {
      setUpgrading(false)
      message.open({type: 'error', content: reason.message})
    })
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={'手动升级'}
           width={400}
           footer={null}
           keyboard={false}
           maskClosable={false}
           onCancel={handleCancel}>
      <>
        <div style={{paddingBottom: 10, paddingTop: 30}}><span>请选择升级文件</span></div>
        <Upload {...uploadProps}>
          <Button style={{width: 150}} icon={<UploadOutlined/>}>选择文件</Button>
        </Upload>
        <Button
          type="primary"
          disabled={fileList.length === 0}
          loading={upgrading}
          style={{marginTop: 50, marginBottom: 10, width: '100%'}}
          onClick={handleUpload}>
          {upgrading ? '升级中...' : '开始升级'}
        </Button>
      </>
    </Modal>
  )
}

export default UpgradeModal