import React, {useState} from 'react'
import {Button, GetProp, message, Modal, Upload, UploadFile, UploadProps} from 'antd'
import {UploadOutlined} from '@ant-design/icons'
import {recoveryData} from '@api/system'

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

interface RecoveryModalProps {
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
const RecoveryModal: React.FunctionComponent<RecoveryModalProps> = props => {

  const [uploading, setUploading] = useState<boolean>(false)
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
    if (uploading) return
    props.close()
  }

  function handleUpload(): void {
    setUploading(true);
    recoveryData(fileList[0] as FileType).then(() => {
      setUploading(false)
      message.open({type: 'success', content: '恢复出厂设置成功.'})
      props.close()
    }, reason => {
      setUploading(false)
      message.open({type: 'error', content: reason.message})
    })
  }

  return (
    <Modal styles={modalStyles}
           open={props.open}
           title={'恢复备份'}
           width={400}
           footer={null}
           keyboard={false}
           maskClosable={false}
           onCancel={handleCancel}>
      <>
        <div style={{paddingBottom: 10, paddingTop: 30}}><span>请选择备份文件</span></div>
        <Upload {...uploadProps}>
          <Button style={{width: 150}} icon={<UploadOutlined/>}>选择文件</Button>
        </Upload>
        <Button
          type="primary"
          disabled={fileList.length === 0}
          loading={uploading}
          style={{marginTop: 50, marginBottom: 10, width: '100%'}}
          onClick={handleUpload}>
          {uploading ? '恢复中...' : '开始恢复'}
        </Button>
      </>
    </Modal>
  )
}

export default RecoveryModal