import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.module.css'
import './common.css'
import reportWebVitals from './reportWebVitals'
import {RouterProvider} from 'react-router-dom'
import router from './router'
import {ConfigProvider} from 'antd'
import zh_CN from 'antd/locale/zh_CN'

import '@utils/constants'

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <ConfigProvider locale={zh_CN}>
    <RouterProvider router={router}/>
  </ConfigProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
