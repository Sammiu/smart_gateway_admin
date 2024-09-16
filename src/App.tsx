import React, {Suspense} from 'react';
import {NavigateFunction, Outlet, useNavigate} from 'react-router-dom'
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  MailOutlined
} from '@ant-design/icons'
import styles from './App.module.css'
import {Button, Layout, Menu, MenuProps} from 'antd'
import {MenuInfo} from 'rc-menu/lib/interface'

const {Header, Content, Sider} = Layout
type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group',
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem('系统管理', 'nav_1', <MailOutlined/>, [
    getItem('系统设置', 'nav_1_1'),
    getItem('网络设置', 'nav_1_2'),
    getItem('日志监控', 'nav_1_3'),
  ]),
  getItem('产品管理', 'nav_2', <MailOutlined/>, [
    getItem('产品', 'nav_2_1'),
    getItem('分类', 'nav_2_2'),
    getItem('空间', 'nav_2_3'),
    getItem('设备', 'nav_2_4'),
    getItem('场景', 'nav_2_5'),
  ]),
  getItem('协议控制', 'nav_3', <MailOutlined/>, [
    getItem('红外', 'nav_3_1'),
    getItem('射频', 'nav_3_2')
  ])
];

const mapOfUrl: Map<string, string> = new Map([
  ['nav_1_1', '/system'],
  ['nav_1_2', '/network-setting'],
  ['nav_1_3', '/log'],
  ['nav_2_1', '/product'],
  ['nav_2_2', '/category'],
  ['nav_2_3', '/space'],
  ['nav_2_4', '/device'],
  ['nav_2_5', '/scene'],
  ['nav_3_1', '/infrared'],
  ['nav_3_2', '/radio-frequency']
])

function App(): React.ReactElement {
  const navigate: NavigateFunction = useNavigate();
  const [collapsed, setCollapsed] = React.useState<boolean>(false)

  function toggleCollapsed(): void {
    setCollapsed(!collapsed)
  }

  function onMenuItemClick(info: MenuInfo): void {
    if (mapOfUrl.has(info.key)) {
      navigate(mapOfUrl.get(info.key) || '/');
    }
  }

  return (
    <Layout className={styles.app_container}>
      <Header style={{height: 60, backgroundColor: '#001529'}}>
        <Button type="primary" onClick={toggleCollapsed} style={{marginBottom: 26}}>
          {collapsed ? <MenuUnfoldOutlined/> : <MenuFoldOutlined/>}
        </Button>
      </Header>
      <Layout>
        <Sider style={{width: 256}} collapsed={collapsed}>
          <Menu
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            mode="inline"
            theme="dark"
            items={items}
            onClick={onMenuItemClick}
          />
        </Sider>
        <Content style={{overflowX: 'auto'}}>
          <div className={styles.content_padding}>
            <Suspense fallback={<h2>Loading..</h2>}>
              <Outlet/>
            </Suspense>
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default App;
