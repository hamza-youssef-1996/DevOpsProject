# DevOps Full-Stack Web Application

A comprehensive full-stack web application demonstrating modern DevOps practices with containerization, orchestration, and CI/CD pipelines.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │    Database     │
│   (Next.js)     │◄──►│  (Node.js)      │◄──►│    (MySQL)      │
│   TypeScript    │    │   Express       │    │                 │
│   Ant Design    │    │   JWT Auth      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        └───────────────────────┼───────────────────────┘
                                │
                    ┌─────────────────┐
                    │   Docker &      │
                    │  Kubernetes     │
                    │   (Minikube)    │
                    └─────────────────┘
```

## 🚀 Features

### **Frontend (Next.js + TypeScript)**
- 🎨 Modern UI with Ant Design components
- 📱 Responsive design for mobile and desktop
- 🔐 JWT-based authentication flow
- ⚡ TypeScript for type safety
- 🎯 Context-based state management

### **Backend (Node.js + Express)**
- 🛡️ Secure JWT authentication
- 🔒 Password hashing with bcrypt
- 🗄️ MySQL database integration
- ⚙️ RESTful API design
- 🛠️ Comprehensive middleware setup

### **DevOps & Infrastructure**
- 🐳 Docker containerization
- ☸️ Kubernetes orchestration with Minikube
- 🔄 GitHub Actions CI/CD pipeline
- 🔍 SonarQube code quality analysis
- 🛡️ Trivy security vulnerability scanning
- 🏗️ Multi-stage Docker builds
- 📦 DockerHub image registry

## 📋 Prerequisites

- **Node.js** 18+ 
- **Docker** & Docker Compose
- **Minikube** (for Kubernetes deployment)
- **kubectl** (Kubernetes CLI)
- **Git** (for version control)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd devOps-Project
```

### 2. Local Development with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Access URLs:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MySQL: localhost:3306

### 3. Production Deployment with Kubernetes

```bash
# Start Minikube
minikube start

# Deploy to Minikube
cd k8s
kubectl apply -f .

# Check deployment status
kubectl get all -n devops-project

# Get access URLs
minikube service frontend-service -n devops-project --url
minikube service backend-service -n devops-project --url
```

### 4. Manual Build and Run

#### Backend Setup:
```bash
cd backend
npm install
npm run dev
```

#### Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```

## 🏗️ Project Structure

```
devOps Project/
├── backend/                    # Node.js Express API
│   ├── models/                # Database models
│   ├── routes/                # API routes
│   ├── middleware/            # Express middleware
│   ├── config/                # Configuration files
│   ├── Dockerfile             # Backend container
│   └── package.json           # Backend dependencies
├── frontend/                   # Next.js React application
│   ├── components/            # Reusable components
│   ├── context/               # State management
│   ├── pages/                 # Next.js pages
│   ├── styles/                # CSS styles
│   ├── Dockerfile             # Frontend container
│   └── package.json           # Frontend dependencies
├── k8s/                       # Kubernetes manifests
│   ├── namespace.yaml         # Project namespace
│   ├── secrets.yaml           # Sensitive data
│   ├── configmaps.yaml        # Configuration data
│   ├── mysql-statefulset.yaml # Database deployment
│   ├── backend-deployment.yaml # Backend deployment
│   ├── frontend-deployment.yaml # Frontend deployment
│   └── ingress.yaml           # Traffic routing
├── .github/workflows/         # CI/CD pipelines
│   └── ci-cd.yml             # GitHub Actions workflow
├── docker-compose.yml         # Development environment
├── docker-compose.prod.yml    # Production environment
└── README.md                  # This file
```

## 🔧 Environment Configuration

### Backend Environment Variables:
```env
NODE_ENV=development
PORT=5000
DB_HOST=mysql
DB_USER=devops_user
DB_PASSWORD=devops_password
DB_NAME=devops_db
JWT_SECRET=your-super-secret-jwt-key
```

### Frontend Environment Variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🚀 CI/CD Pipeline

Our GitHub Actions workflow includes:

### **Pipeline Stages:**

1. **Code Quality Analysis**
   - ESLint and TypeScript checking
   - SonarQube code analysis
   - Unit test execution

2. **Docker Build & Push**
   - Multi-platform builds (AMD64, ARM64)
   - Automated tagging strategy
   - DockerHub registry push

3. **Security Scanning**
   - Trivy vulnerability scanning
   - SARIF report generation
   - GitHub Security integration

4. **Deployment**
   - Development: Auto-deploy on `develop` branch
   - Production: Auto-deploy on `main` branch with approval
   - Minikube deployment with health checks

### **Required GitHub Secrets:**
```
DOCKERHUB_USERNAME=your-dockerhub-username
DOCKERHUB_TOKEN=your-dockerhub-access-token
SONAR_TOKEN=your-sonarqube-token (optional)
```

## 🐳 Docker Configuration

### Development
```bash
docker-compose up -d
```

### Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Build Individual Images
```bash
# Backend
docker build -t devops-backend ./backend

# Frontend
docker build -t devops-frontend ./frontend
```

## ☸️ Kubernetes Deployment

### Quick Deployment:
```bash
# Apply all manifests
kubectl apply -f k8s/

# Check status
kubectl get all -n devops-project

# Access services
minikube tunnel  # Enable LoadBalancer access
```

### Manual Step-by-step:
```bash
# 1. Create namespace and secrets
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/configmaps.yaml

# 2. Deploy MySQL
kubectl apply -f k8s/mysql-statefulset.yaml
kubectl wait --for=condition=ready pod -l app=mysql -n devops-project

# 3. Deploy applications
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# 4. Configure ingress
kubectl apply -f k8s/ingress.yaml
```

## 🔍 Monitoring & Troubleshooting

### Health Checks:
```bash
# Backend health
curl http://localhost:5000/health

# Check container status
docker ps

# View container logs
docker-compose logs backend
docker-compose logs frontend
```

### Kubernetes Debugging:
```bash
# Check pod status
kubectl get pods -n devops-project

# View pod logs
kubectl logs -f deployment/backend -n devops-project

# Describe resources
kubectl describe pod <pod-name> -n devops-project

# Port forwarding for testing
kubectl port-forward service/backend-service 5000:5000 -n devops-project
kubectl port-forward service/frontend-service 3000:3000 -n devops-project
```

## 🧪 API Documentation

### Authentication Endpoints:

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

### Response Format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

## 🔐 Security Features

- **JWT Authentication** - Stateless authentication
- **Password Hashing** - bcrypt with salt rounds
- **CORS Protection** - Configured for frontend domain
- **Security Headers** - Helmet.js implementation
- **Environment Variables** - Sensitive data protection
- **Container Security** - Non-root user execution
- **Vulnerability Scanning** - Trivy security analysis

## 🚀 Performance Optimizations

- **Multi-stage Docker builds** - Smaller production images
- **Next.js optimization** - Standalone output for containers
- **Database connection pooling** - Efficient MySQL connections
- **Static asset optimization** - Optimized frontend builds
- **Resource limits** - Kubernetes resource constraints

## 📝 Development Guidelines

### Code Style:
- ESLint for JavaScript/TypeScript
- Prettier for code formatting
- TypeScript strict mode
- Conventional commit messages

### Branch Strategy:
- `main` - Production releases
- `develop` - Development branch
- `feature/*` - Feature branches
- `hotfix/*` - Emergency fixes

### Pull Request Process:
1. Create feature branch from `develop`
2. Make changes with proper tests
3. Submit PR with description
4. Await code review and CI checks
5. Merge after approval

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check existing documentation
- Review CI/CD pipeline logs

---

**Built with ❤️ using modern DevOps practices**