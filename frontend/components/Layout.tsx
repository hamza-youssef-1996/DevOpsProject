import React from 'react';
import { Layout as AntLayout, Menu, Button, Avatar, Dropdown, Space, Drawer } from 'antd';
import { 
  UserOutlined, 
  LoginOutlined, 
  LogoutOutlined, 
  HomeOutlined, 
  InfoCircleOutlined,
  MenuOutlined 
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/utils/AuthContext';
import { useState } from 'react';

const { Header, Content, Footer } = AntLayout;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [drawerVisible, setDrawerVisible] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
    setDrawerVisible(false);
  };

  const userMenu = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: <Link href="/profile">Profile</Link>,
      },
      {
        key: 'divider',
        type: 'divider' as const,
      },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: 'Logout',
        onClick: handleLogout,
      },
    ],
  };

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: '/about',
      icon: <InfoCircleOutlined />,
      label: <Link href="/about">About</Link>,
    },
  ];

  const mobileMenu = (
    <div>
      <Menu
        mode="vertical"
        selectedKeys={[router.pathname]}
        style={{ border: 'none' }}
      >
        <Menu.Item key="/" icon={<HomeOutlined />}>
          <Link href="/" onClick={() => setDrawerVisible(false)}>Home</Link>
        </Menu.Item>
        <Menu.Item key="/about" icon={<InfoCircleOutlined />}>
          <Link href="/about" onClick={() => setDrawerVisible(false)}>About</Link>
        </Menu.Item>
        {isAuthenticated ? (
          <>
            <Menu.Item key="/profile" icon={<UserOutlined />}>
              <Link href="/profile" onClick={() => setDrawerVisible(false)}>Profile</Link>
            </Menu.Item>
            <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
              Logout
            </Menu.Item>
          </>
        ) : (
          <>
            <Menu.Item key="/login" icon={<LoginOutlined />}>
              <Link href="/login" onClick={() => setDrawerVisible(false)}>Login</Link>
            </Menu.Item>
            <Menu.Item key="/register" icon={<UserOutlined />}>
              <Link href="/register" onClick={() => setDrawerVisible(false)}>Register</Link>
            </Menu.Item>
          </>
        )}
      </Menu>
    </div>
  );

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ color: 'white', fontWeight: 'bold', marginRight: '20px' }}>
            DevOps Project
          </div>
          
          {/* Desktop Menu */}
          <div className="desktop-menu">
            <Menu
              theme="dark"
              mode="horizontal"
              selectedKeys={[router.pathname]}
              items={menuItems}
              style={{ flex: 1, minWidth: 0, border: 'none' }}
            />
          </div>
          
          {/* Mobile Menu Button */}
          <div className="mobile-menu">
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setDrawerVisible(true)}
              style={{ color: 'white', border: 'none' }}
            />
          </div>
        </div>
        
        {/* Desktop Auth Section */}
        <div className="desktop-auth">
          {isAuthenticated ? (
            <Dropdown menu={userMenu} placement="bottomRight">
              <Space style={{ color: 'white', cursor: 'pointer' }}>
                <Avatar size="small" icon={<UserOutlined />} />
                {user?.username}
              </Space>
            </Dropdown>
          ) : (
            <Space>
              <Link href="/login">
                <Button type="text" icon={<LoginOutlined />}>
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button type="primary" icon={<UserOutlined />}>
                  Register
                </Button>
              </Link>
            </Space>
          )}
        </div>
      </Header>
      
      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="left"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        bodyStyle={{ padding: 0 }}
      >
        {mobileMenu}
      </Drawer>
      
      <Content style={{ padding: '0 20px 0 20px' }}>
        <div style={{ 
          background: '#fff', 
          padding: '24px', 
          minHeight: 380, 
          marginTop: 16,
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          {children}
        </div>
      </Content>
      
      <Footer style={{ textAlign: 'center' }}>
        DevOps Project ©2024 - Full Stack Application with CI/CD
      </Footer>
    </AntLayout>
  );
};

export default Layout;