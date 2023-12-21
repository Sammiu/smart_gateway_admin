import React from 'react'
import {useRouteError} from 'react-router-dom'

export default function ErrorPage(): React.ReactElement<any, any> {

  const error: unknown = useRouteError();
  console.error(error)

  return (
    <div>这是错误页面</div>
  )
}
