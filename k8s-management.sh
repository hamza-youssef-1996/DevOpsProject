#!/bin/bash

# Kubernetes Management Script for DevOps Project on Minikube

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE} DevOps Project - Kubernetes Management${NC}"
    echo -e "${BLUE}========================================${NC}"
}

# Function to check if tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v kubectl &> /dev/null; then
        print_error "kubectl is not installed. Please install kubectl first."
        exit 1
    fi
    
    if ! command -v minikube &> /dev/null; then
        print_error "minikube is not installed. Please install minikube first."
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        print_error "docker is not installed. Please install docker first."
        exit 1
    fi
    
    print_status "Dependencies check passed ✓"
}

# Function to start minikube
start_minikube() {
    print_status "Checking Minikube status..."
    
    if minikube status &> /dev/null; then
        print_status "Minikube is already running ✓"
    else
        print_status "Starting Minikube..."
        minikube start --driver=docker --cpus=2 --memory=4096
        print_status "Minikube started successfully ✓"
    fi
    
    # Enable necessary addons
    print_status "Enabling Minikube addons..."
    minikube addons enable ingress
    minikube addons enable dashboard
    minikube addons enable metrics-server
}

# Function to build Docker images in Minikube
build_images() {
    print_status "Building Docker images in Minikube environment..."
    
    # Set docker environment to minikube
    eval $(minikube docker-env)
    
    print_status "Building backend image..."
    docker build -t devops-backend:latest ./backend
    
    print_status "Building frontend image..."
    docker build -t devops-frontend:latest ./frontend
    
    print_status "Docker images built successfully ✓"
}

# Function to deploy the application
deploy_app() {
    print_status "Deploying application to Kubernetes..."
    
    # Apply all Kubernetes manifests
    kubectl apply -f k8s/namespace.yaml
    kubectl apply -f k8s/secrets.yaml
    kubectl apply -f k8s/configmaps.yaml
    kubectl apply -f k8s/mysql-statefulset.yaml
    
    # Wait for MySQL to be ready
    print_status "Waiting for MySQL to be ready..."
    kubectl wait --for=condition=ready pod -l app=mysql -n devops-project --timeout=300s
    
    # Deploy backend and frontend
    kubectl apply -f k8s/backend-deployment.yaml
    kubectl apply -f k8s/frontend-deployment.yaml
    
    # Wait for deployments to be ready
    print_status "Waiting for deployments to be ready..."
    kubectl wait --for=condition=available --timeout=300s deployment/backend -n devops-project
    kubectl wait --for=condition=available --timeout=300s deployment/frontend -n devops-project
    
    # Apply ingress
    kubectl apply -f k8s/ingress.yaml
    
    print_status "Application deployed successfully ✓"
}

# Function to get application URLs
get_urls() {
    print_status "Getting application URLs..."
    
    MINIKUBE_IP=$(minikube ip)
    
    echo ""
    echo "Application Access URLs:"
    echo "========================"
    echo "Frontend: http://${MINIKUBE_IP}:30300"
    echo "Backend:  http://${MINIKUBE_IP}:30500"
    echo "Backend Health: http://${MINIKUBE_IP}:30500/health"
    echo ""
    echo "With Ingress (add to /etc/hosts):"
    echo "echo '${MINIKUBE_IP} devops.local' | sudo tee -a /etc/hosts"
    echo "Frontend: http://devops.local"
    echo "Backend:  http://devops.local/api"
    echo ""
}

# Function to show application status
show_status() {
    print_status "Application Status:"
    echo ""
    kubectl get all -n devops-project
    echo ""
    kubectl get pv,pvc -n devops-project
}

# Function to show logs
show_logs() {
    local component=$1
    if [ -z "$component" ]; then
        print_status "Available components: backend, frontend, mysql"
        return
    fi
    
    case $component in
        backend)
            kubectl logs -f deployment/backend -n devops-project
            ;;
        frontend)
            kubectl logs -f deployment/frontend -n devops-project
            ;;
        mysql)
            kubectl logs -f statefulset/mysql -n devops-project
            ;;
        *)
            print_error "Unknown component: $component"
            ;;
    esac
}

# Function to delete the application
delete_app() {
    print_warning "This will delete the entire application. Continue? (y/N)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Deleting application..."
        kubectl delete namespace devops-project
        kubectl delete pv mysql-pv
        print_status "Application deleted successfully!"
    else
        print_status "Deletion cancelled."
    fi
}

# Function to open Kubernetes dashboard
open_dashboard() {
    print_status "Opening Kubernetes dashboard..."
    minikube dashboard
}

# Function to port forward services for local development
port_forward() {
    print_status "Setting up port forwarding..."
    print_status "Frontend will be available at: http://localhost:3000"
    print_status "Backend will be available at: http://localhost:5000"
    print_status "Press Ctrl+C to stop port forwarding"
    
    kubectl port-forward service/frontend-service 3000:3000 -n devops-project &
    kubectl port-forward service/backend-service 5000:5000 -n devops-project &
    
    wait
}

# Function to show help
show_help() {
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  start               Start Minikube and deploy application"
    echo "  deploy              Deploy application to existing Minikube"
    echo "  build               Build Docker images in Minikube"
    echo "  status, ps          Show application status"
    echo "  urls                Show application access URLs"
    echo "  logs [component]    Show logs (backend, frontend, mysql)"
    echo "  dashboard           Open Kubernetes dashboard"
    echo "  port-forward        Setup port forwarding for local access"
    echo "  delete              Delete the application"
    echo "  help                Show this help message"
    echo ""
}

# Main script logic
print_header

case "${1:-}" in
    start)
        check_dependencies
        start_minikube
        build_images
        deploy_app
        get_urls
        ;;
    deploy)
        check_dependencies
        deploy_app
        get_urls
        ;;
    build)
        check_dependencies
        build_images
        ;;
    status|ps)
        show_status
        ;;
    urls)
        get_urls
        ;;
    logs)
        show_logs "$2"
        ;;
    dashboard)
        open_dashboard
        ;;
    port-forward)
        port_forward
        ;;
    delete)
        delete_app
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        print_error "Unknown command: ${1:-}"
        echo ""
        show_help
        exit 1
        ;;
esac