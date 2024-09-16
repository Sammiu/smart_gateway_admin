import React, {lazy} from 'react'
import {createBrowserRouter} from 'react-router-dom'
import {Router as RemixRouter} from '@remix-run/router/dist/router'
import App from "../App";
import Home from '@pages/home'
import Error from '@pages/error'

const Log: React.LazyExoticComponent<any> = lazy(() => import( '@pages/log'))
const Category: React.LazyExoticComponent<any> = lazy(() => import( '@pages/category'))
const SystemManagement: React.LazyExoticComponent<any> = lazy(() => import( 'pages/system'))
const NetworkSetting: React.LazyExoticComponent<any> = lazy(() => import( '@pages/network'))
const Product: React.LazyExoticComponent<any> = lazy(() => import( '@pages/product'))
const ProductView: React.LazyExoticComponent<any> = lazy(() => import( '@pages/product/view'))
const ServiceManagement: React.LazyExoticComponent<any> = lazy(() => import( '@pages/service'))
const CategoryForm: React.LazyExoticComponent<any> = lazy(() => import('@pages/category/form'))
const SpaceManagement: React.LazyExoticComponent<any> = lazy(() => import('@pages/space'))
const DeviceManagement: React.LazyExoticComponent<any> = lazy(() => import('@pages/device'))
const DeviceForm: React.LazyExoticComponent<any> = lazy(() => import('pages/device/form'))
const Infrared: React.LazyExoticComponent<any> = lazy(() => import('pages/infrared'))
const ViewInfrared: React.LazyExoticComponent<any> = lazy(() => import('pages/infrared/view'))
const AirCmdForm: React.LazyExoticComponent<any> = lazy(() => import('@pages/infrared/airCmdForm'))
const TVCmdForm: React.LazyExoticComponent<any> = lazy(() => import('@pages/infrared/tvCmdForm'))
const ViewRadioFrequency: React.LazyExoticComponent<any> = lazy(() => import('@pages/radio-frequency'))
const RadioFrequencyForm: React.LazyExoticComponent<any> = lazy(() => import('@pages/radio-frequency/form'))
const SceneManagement: React.LazyExoticComponent<any> = lazy(() => import('@pages/scene'))
const SceneForm: React.LazyExoticComponent<any> = lazy(() => import('@pages/scene/form'))

const router: RemixRouter = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    errorElement: <Error/>,
    children: [
      {path: '/home', element: <Home/>},
      {path: '/network-setting', element: <NetworkSetting/>},
      {path: '/log', element: <Log/>},
      {path: '/category', element: <Category/>},
      {path: '/category/add', element: <CategoryForm/>},
      {path: '/category/edit/:categoryId', element: <CategoryForm/>},
      {path: '/category/view/:categoryId/:disabled', element: <CategoryForm/>},
      {path: '/service-management', element: <ServiceManagement/>},
      {path: '/system', element: <SystemManagement/>},
      {path: '/device', element: <DeviceManagement/>},
      {path: '/device/add', element: <DeviceForm/>},
      {path: '/device/edit/:id', element: <DeviceForm/>},
      {path: '/product', element: <Product/>},
      {path: '/product/view/:name/:productId', element: <ProductView/>},
      {path: '/space', element: <SpaceManagement/>},
      {path: '/infrared', element: <Infrared/>},
      {path: '/infrared/view/:id/:name', element: <ViewInfrared/>},
      {path: '/infrared/air_conditioner/learning/command/:id', element: <AirCmdForm/>},
      {path: '/infrared/television/learning/command/:id', element: <TVCmdForm/>},
      {path: '/infrared/set-top-box/learning/command/:id', element: <TVCmdForm/>},
      {path: '/infrared/television/learning/command/:id', element: <TVCmdForm/>},
      {path: '/infrared/fan/learning/command/:id', element: <TVCmdForm/>},
      {path: '/radio-frequency', element: <ViewRadioFrequency/>},
      {path: '/radio-frequency/edit/:id/:name', element: <RadioFrequencyForm/>},
      {path: '/scene', element: <SceneManagement/>},
      {path: '/scene/add', element: <SceneForm/>},
      {path: '/scene/edit/:id', element: <SceneForm/>},
    ]
  }
])

export default router