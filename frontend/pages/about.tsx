import React from 'react';
import { Typography, Card, Row, Col, Timeline, Tag, Space } from 'antd';
import { 
  RocketOutlined, 
  ApiOutlined, 
  SecurityScanOutlined, 
  CloudServerOutlined,
  CodeOutlined,
  DeploymentUnitOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

export default function About() {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Title level={1}>
          <RocketOutlined style={{ color: '#1890ff', marginRight: '10px' }} />
          About DevOps Project
        </Title>
        <Paragraph style={{ fontSize: '18px', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
          A comprehensive full-stack application demonstrating modern development practices, 
          containerization, CI/CD pipelines, and Kubernetes deployment on Minikube.
        </Paragraph>
      </div>

      {/* Technology Stack */}
      <Row gutter={[24, 24]} style={{ marginBottom: '40px' }}>
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <ApiOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
            <Title level={4}>Backend Technologies</Title>
            <Space direction="vertical">
              <Tag color="green">Node.js</Tag>
              <Tag color="green">Express.js</Tag>
              <Tag color="green">MySQL</Tag>
              <Tag color="green">JWT Authentication</Tag>
              <Tag color="green">bcrypt</Tag>
            </Space>
            <Paragraph style={{ marginTop: '16px' }}>
              RESTful API with secure authentication, database integration, and proper error handling.
            </Paragraph>
          </Card>
        </Col>
        
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <CodeOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
            <Title level={4}>Frontend Technologies</Title>
            <Space direction="vertical">
              <Tag color="blue">Next.js</Tag>
              <Tag color="blue">TypeScript</Tag>
              <Tag color="blue">Ant Design</Tag>
              <Tag color="blue">Axios</Tag>
              <Tag color="blue">React Hooks</Tag>
            </Space>
            <Paragraph style={{ marginTop: '16px' }}>
              Modern React application with TypeScript, responsive design, and seamless API integration.
            </Paragraph>
          </Card>
        </Col>
        
        <Col xs={24} md={8}>
          <Card
            hoverable
            style={{ textAlign: 'center', height: '100%' }}
          >
            <CloudServerOutlined style={{ fontSize: '48px', color: '#722ed1', marginBottom: '16px' }} />
            <Title level={4}>DevOps & Infrastructure</Title>
            <Space direction="vertical">
              <Tag color="purple">Docker</Tag>
              <Tag color="purple">Kubernetes</Tag>
              <Tag color="purple">GitHub Actions</Tag>
              <Tag color="purple">SonarQube</Tag>
              <Tag color="purple">Trivy</Tag>
            </Space>
            <Paragraph style={{ marginTop: '16px' }}>
              Complete CI/CD pipeline with containerization, security scanning, and automated deployment.
            </Paragraph>
          </Card>
        </Col>
      </Row>

      {/* Features */}
      <Card title={<><SecurityScanOutlined /> Key Features</>} style={{ marginBottom: '40px' }}>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Title level={4}>🔐 Authentication & Security</Title>
            <ul>
              <li>JWT-based authentication system</li>
              <li>Secure password hashing with bcrypt</li>
              <li>Protected routes and middleware</li>
              <li>Session management with cookies</li>
            </ul>
          </Col>
          
          <Col xs={24} md={12}>
            <Title level={4}>🚀 DevOps Integration</Title>
            <ul>
              <li>Docker containerization for both services</li>
              <li>Kubernetes deployment manifests</li>
              <li>GitHub Actions CI/CD pipeline</li>
              <li>Automated testing and security scanning</li>
            </ul>
          </Col>
          
          <Col xs={24} md={12}>
            <Title level={4}>💻 Modern Development</Title>
            <ul>
              <li>TypeScript for type safety</li>
              <li>Responsive design with Ant Design</li>
              <li>RESTful API architecture</li>
              <li>Environment-based configuration</li>
            </ul>
          </Col>
          
          <Col xs={24} md={12}>
            <Title level={4}>📊 Database & Storage</Title>
            <ul>
              <li>MySQL database integration</li>
              <li>Connection pooling and error handling</li>
              <li>Structured data models</li>
              <li>Database migration support</li>
            </ul>
          </Col>
        </Row>
      </Card>

      {/* Development Timeline */}
      <Card title={<><DeploymentUnitOutlined /> Development Pipeline</>}>
        <Timeline
          items={[
            {
              dot: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
              color: 'green',
              children: (
                <div>
                  <Title level={5}>Project Setup</Title>
                  <Text>Backend and frontend project initialization with proper folder structure</Text>
                </div>
              ),
            },
            {
              dot: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
              color: 'green',
              children: (
                <div>
                  <Title level={5}>Authentication System</Title>
                  <Text>Complete user registration, login, and JWT-based authentication</Text>
                </div>
              ),
            },
            {
              dot: <CheckCircleOutlined style={{ color: '#1890ff' }} />,
              color: 'blue',
              children: (
                <div>
                  <Title level={5}>Frontend Development</Title>
                  <Text>React components, routing, and responsive UI with Ant Design</Text>
                </div>
              ),
            },
            {
              color: 'blue',
              children: (
                <div>
                  <Title level={5}>Containerization</Title>
                  <Text>Docker containers for backend, frontend, and database services</Text>
                </div>
              ),
            },
            {
              color: 'blue',
              children: (
                <div>
                  <Title level={5}>CI/CD Pipeline</Title>
                  <Text>GitHub Actions workflow with testing, security scanning, and deployment</Text>
                </div>
              ),
            },
            {
              color: 'blue',
              children: (
                <div>
                  <Title level={5}>Kubernetes Deployment</Title>
                  <Text>Automated deployment to Minikube cluster with proper manifests</Text>
                </div>
              ),
            },
          ]}
        />
      </Card>

      {/* Tech Specs */}
      <Card style={{ marginTop: '24px', background: '#f6ffed', border: '1px solid #b7eb8f' }}>
        <div style={{ textAlign: 'center' }}>
          <Title level={4} style={{ color: '#52c41a', marginBottom: '8px' }}>
            Ready for Production 🌟
          </Title>
          <Paragraph style={{ margin: 0 }}>
            This application follows industry best practices for security, scalability, and maintainability.
            It's designed to be easily deployed in any environment and scaled as needed.
          </Paragraph>
        </div>
      </Card>
    </div>
  );
}