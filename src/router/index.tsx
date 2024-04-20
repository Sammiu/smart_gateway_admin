import React, {lazy} from 'react'
import {createBrowserRouter} from 'react-router-dom'
import {Router as RemixRouter} from '@remix-run/router/dist/router'
import App from "../App";
import Home from '@pages/home'
import Category from '@pages/category'
import DataBackup from '@pages/data-backup'
import Product from '@pages/product'
import ProductView from '@pages/product/view'
import ServiceManagement from '@pages/service'
import Error from '@pages/error'

const CategoryForm: React.LazyExoticComponent<any> = lazy(() => import('pages/category/form'))
const SpaceManagement: React.LazyExoticComponent<any> = lazy(() => import('pages/space'))
const DeviceManagement: React.LazyExoticComponent<any> = lazy(() => import('@pages/device'))
const DeviceForm: React.LazyExoticComponent<any> = lazy(() => import('pages/device/form'))

const router: RemixRouter = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    errorElement: <Error/>,
    children: [
      {path: '/home', element: <Home/>},
      {path: '/category', element: <Category/>},
      {path: '/category/add', element: <CategoryForm/>},
      {path: '/category/edit/:categoryId', element: <CategoryForm/>},
      {path: '/category/view/:categoryId/:disabled', element: <CategoryForm/>},
      {path: '/service-management', element: <ServiceManagement/>},
      {path: '/data-backup', element: <DataBackup/>},
      {path: '/device', element: <DeviceManagement/>},
      {path: '/device/add', element: <DeviceForm/>},
      {path: '/device/edit/:id', element: <DeviceForm/>},
      {path: '/product', element: <Product/>},
      {path: '/product/view/:name/:productId', element: <ProductView/>},
      {path: '/space', element: <SpaceManagement/>}
    ]
  }
])

export default router