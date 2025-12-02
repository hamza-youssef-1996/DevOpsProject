import React from 'react';
import { Typography, Card, Row, Col, Button, Space } from 'antd';
import { RocketOutlined, ApiOutlined, SecurityScanOutlined, CloudServerOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useAuth } from '@/utils/AuthContext';

const { Title, Paragraph } = Typography;

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Title level={1}>
          <RocketOutlined style={{ color: '#1890ff', marginRight: '10px' }} />
          DevOps Full Stack Application
        </Title>
        <Paragraph style={{ fontSize: '18px', color: '#666' }}>
          A complete full-stack application with CI/CD, containerization, and Kubernetes deployment
        </Paragraph>
      </div>

      {isAuthenticated ? (
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Title level={3}>Welcome back, {user?.username}! 👋</Title>
          <Space>
            <Link href="/profile">
              <Button type="primary" size="large">
                View Profile
              </Button>
            </Link>
            <Link href="/about">
              <Button size="large">
                Learn More
              </Button>
            </Link>
          </Space>
        </div>
      ) : (
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Title level={3}>Get Started</Title>
          <Space>
            <Link href="/login">
              <Button type="primary" size="large">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button size="large">
                Register
              </Button>
            </Link>
          </Space>
        </div>
      )}

      <Row gutter={[24, 24]} style={{ marginTop: '40px' }}>
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <ApiOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
            <Title level={4}>Backend API</Title>
            <Paragraph>
              Node.js + Express with JWT authentication, MySQL database, and RESTful API design.
            </Paragraph>
          </Card>
        </Col>
        
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <SecurityScanOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
            <Title level={4}>Frontend</Title>
            <Paragraph>
              Next.js with TypeScript, Ant Design, and modern React patterns for a responsive UI.
            </Paragraph>
          </Card>
        </Col>
        
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <CloudServerOutlined style={{ fontSize: '48px', color: '#722ed1', marginBottom: '16px' }} />
            <Title level={4}>DevOps</Title>
            <Paragraph>
              Docker containers, Kubernetes deployment, CI/CD with GitHub Actions, and security scanning.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
}