#!/bin/bash

# Docker Compose Management Script for DevOps Project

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
    echo -e "${BLUE} DevOps Project - Docker Management${NC}"
    echo -e "${BLUE}========================================${NC}"
}

# Function to check if docker and docker-compose are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_status "Dependencies check passed ✓"
}

# Function to start the application in production mode
start_production() {
    print_status "Starting application in production mode..."
    docker-compose down --remove-orphans
    docker-compose up --build -d
    print_status "Application started successfully!"
    print_status "Frontend: http://localhost:3000"
    print_status "Backend:  http://localhost:5000"
    print_status "Database: localhost:3306"
}

# Function to start the application in development mode
start_development() {
    print_status "Starting application in development mode..."
    docker-compose -f docker-compose.dev.yml down --remove-orphans
    docker-compose -f docker-compose.dev.yml up --build -d
    print_status "Development environment started successfully!"
    print_status "Frontend: http://localhost:3001"
    print_status "Backend:  http://localhost:5001"
    print_status "Database: localhost:3307"
}

# Function to stop the application
stop_application() {
    print_status "Stopping application..."
    docker-compose down
    docker-compose -f docker-compose.dev.yml down
    print_status "Application stopped successfully!"
}

# Function to view logs
view_logs() {
    local service=$1
    if [ -z "$service" ]; then
        print_status "Showing logs for all services..."
        docker-compose logs -f
    else
        print_status "Showing logs for service: $service"
        docker-compose logs -f "$service"
    fi
}

# Function to clean up Docker resources
cleanup() {
    print_warning "This will remove all containers, images, and volumes. Continue? (y/N)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Cleaning up Docker resources..."
        docker-compose down --volumes --remove-orphans
        docker-compose -f docker-compose.dev.yml down --volumes --remove-orphans
        docker system prune -f
        docker volume prune -f
        print_status "Cleanup completed!"
    else
        print_status "Cleanup cancelled."
    fi
}

# Function to show application status
show_status() {
    print_status "Application Status:"
    docker-compose ps
}

# Function to show help
show_help() {
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  start, up           Start application in production mode"
    echo "  dev                 Start application in development mode"
    echo "  stop, down          Stop the application"
    echo "  restart             Restart the application"
    echo "  status, ps          Show application status"
    echo "  logs [service]      Show logs (optionally for specific service)"
    echo "  cleanup             Clean up all Docker resources"
    echo "  help                Show this help message"
    echo ""
    echo "Services: frontend, backend, database"
}

# Main script logic
print_header

case "${1:-}" in
    start|up)
        check_dependencies
        start_production
        ;;
    dev|development)
        check_dependencies
        start_development
        ;;
    stop|down)
        stop_application
        ;;
    restart)
        stop_application
        sleep 2
        start_production
        ;;
    status|ps)
        show_status
        ;;
    logs)
        view_logs "$2"
        ;;
    cleanup)
        cleanup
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