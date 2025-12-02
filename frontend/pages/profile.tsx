import React, { useEffect, useState } from 'react';
import { Card, Typography, Space, Tag, Button, Row, Col, Statistic } from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  CalendarOutlined, 
  EditOutlined,
  TrophyOutlined,
  SecurityScanOutlined 
} from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useAuth } from '@/utils/AuthContext';

const { Title, Text, Paragraph } = Typography;

export default function Profile() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [membershipDays, setMembershipDays] = useState(0);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (user?.created_at) {
      const createdDate = new Date(user.created_at);
      const today = new Date();
      const diffTime = Math.abs(today.getTime() - createdDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setMembershipDays(diffDays);
    }
  }, [user]);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Text>Loading...</Text>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>
          <UserOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
          User Profile
        </Title>
        <Text type="secondary">Manage your account information and settings</Text>
      </div>

      <Row gutter={[24, 24]}>
        {/* Profile Information Card */}
        <Col xs={24} lg={16}>
          <Card
            title={
              <Space>
                <UserOutlined />
                Profile Information
              </Space>
            }
            extra={
              <Button type="primary" icon={<EditOutlined />} disabled>
                Edit Profile
              </Button>
            }
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Space align="start" size="large">
                  <div>
                    <Text strong style={{ fontSize: '16px' }}>Username</Text>
                    <br />
                    <Space align="center">
                      <UserOutlined style={{ color: '#1890ff' }} />
                      <Text style={{ fontSize: '18px' }}>{user.username}</Text>
                      <Tag color="blue">Active</Tag>
                    </Space>
                  </div>
                </Space>
              </div>

              <div>
                <Text strong style={{ fontSize: '16px' }}>Email Address</Text>
                <br />
                <Space align="center">
                  <MailOutlined style={{ color: '#52c41a' }} />
                  <Text style={{ fontSize: '16px' }}>{user.email}</Text>
                  <Tag color="green">Verified</Tag>
                </Space>
              </div>

              <div>
                <Text strong style={{ fontSize: '16px' }}>Member Since</Text>
                <br />
                <Space align="center">
                  <CalendarOutlined style={{ color: '#722ed1' }} />
                  <Text style={{ fontSize: '16px' }}>
                    {user.created_at ? formatDate(user.created_at) : 'Unknown'}
                  </Text>
                </Space>
              </div>

              <div>
                <Text strong style={{ fontSize: '16px' }}>User ID</Text>
                <br />
                <Space align="center">
                  <SecurityScanOutlined style={{ color: '#fa8c16' }} />
                  <Text code style={{ fontSize: '16px' }}>#{user.id}</Text>
                </Space>
              </div>
            </Space>
          </Card>
        </Col>

        {/* Statistics Card */}
        <Col xs={24} lg={8}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Card>
              <Statistic
                title="Days as Member"
                value={membershipDays}
                prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
                suffix="days"
              />
            </Card>

            <Card>
              <Statistic
                title="Account Status"
                value="Active"
                valueStyle={{ color: '#52c41a' }}
                prefix={<SecurityScanOutlined />}
              />
            </Card>

            <Card title="Quick Actions">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Button block disabled>
                  Change Password
                </Button>
                <Button block disabled>
                  Update Email
                </Button>
                <Button block disabled>
                  Privacy Settings
                </Button>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>

      {/* Welcome Message */}
      <Card style={{ marginTop: '24px', background: '#f0f9ff', border: '1px solid #bae7ff' }}>
        <div style={{ textAlign: 'center' }}>
          <Title level={4} style={{ color: '#1890ff', marginBottom: '8px' }}>
            Welcome to DevOps Project! 🚀
          </Title>
          <Paragraph style={{ margin: 0 }}>
            You're successfully logged in to our full-stack application with DevOps integration. 
            This profile page demonstrates protected routes with JWT authentication.
          </Paragraph>
        </div>
      </Card>
    </div>
  );
}