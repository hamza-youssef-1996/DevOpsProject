@echo off
REM Kubernetes Management Script for DevOps Project on Minikube (Windows)

setlocal enabledelayedexpansion

REM Color codes for Windows
set "GREEN=[32m"
set "YELLOW=[33m"
set "RED=[31m"
set "BLUE=[34m"
set "NC=[0m"

REM Function to print colored output
:print_status
echo %GREEN%[INFO]%NC% %~1
goto :eof

:print_warning
echo %YELLOW%[WARNING]%NC% %~1
goto :eof

:print_error
echo %RED%[ERROR]%NC% %~1
goto :eof

:print_header
echo %BLUE%========================================%NC%
echo %BLUE% DevOps Project - Kubernetes Management%NC%
echo %BLUE%========================================%NC%
goto :eof

:check_dependencies
call :print_status "Checking dependencies..."

kubectl version --client >nul 2>&1
if %errorlevel% neq 0 (
    call :print_error "kubectl is not installed. Please install kubectl first."
    exit /b 1
)

minikube version >nul 2>&1
if %errorlevel% neq 0 (
    call :print_error "minikube is not installed. Please install minikube first."
    exit /b 1
)

docker --version >nul 2>&1
if %errorlevel% neq 0 (
    call :print_error "docker is not installed. Please install Docker Desktop first."
    exit /b 1
)

call :print_status "Dependencies check passed ✓"
goto :eof

:start_minikube
call :print_status "Checking Minikube status..."

minikube status >nul 2>&1
if %errorlevel% equ 0 (
    call :print_status "Minikube is already running ✓"
) else (
    call :print_status "Starting Minikube..."
    minikube start --driver=docker --cpus=2 --memory=4096
    call :print_status "Minikube started successfully ✓"
)

call :print_status "Enabling Minikube addons..."
minikube addons enable ingress
minikube addons enable dashboard
minikube addons enable metrics-server
goto :eof

:build_images
call :print_status "Building Docker images in Minikube environment..."

REM Set docker environment to minikube
for /f "tokens=*" %%i in ('minikube docker-env --shell cmd') do %%i

call :print_status "Building backend image..."
docker build -t devops-backend:latest ./backend

call :print_status "Building frontend image..."
docker build -t devops-frontend:latest ./frontend

call :print_status "Docker images built successfully ✓"
goto :eof

:deploy_app
call :print_status "Deploying application to Kubernetes..."

kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/configmaps.yaml
kubectl apply -f k8s/mysql-statefulset.yaml

call :print_status "Waiting for MySQL to be ready..."
kubectl wait --for=condition=ready pod -l app=mysql -n devops-project --timeout=300s

kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

call :print_status "Waiting for deployments to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/backend -n devops-project
kubectl wait --for=condition=available --timeout=300s deployment/frontend -n devops-project

kubectl apply -f k8s/ingress.yaml

call :print_status "Application deployed successfully ✓"
goto :eof

:get_urls
call :print_status "Getting application URLs..."

for /f "tokens=*" %%i in ('minikube ip') do set MINIKUBE_IP=%%i

echo.
echo Application Access URLs:
echo ========================
echo Frontend: http://!MINIKUBE_IP!:30300
echo Backend:  http://!MINIKUBE_IP!:30500
echo Backend Health: http://!MINIKUBE_IP!:30500/health
echo.
echo With Ingress (add to C:\Windows\System32\drivers\etc\hosts):
echo !MINIKUBE_IP! devops.local
echo Frontend: http://devops.local
echo Backend:  http://devops.local/api
echo.
goto :eof

:show_status
call :print_status "Application Status:"
echo.
kubectl get all -n devops-project
echo.
kubectl get pv,pvc -n devops-project
goto :eof

:show_logs
if "%~1"=="" (
    call :print_status "Available components: backend, frontend, mysql"
    goto :eof
)

if "%~1"=="backend" (
    kubectl logs -f deployment/backend -n devops-project
) else if "%~1"=="frontend" (
    kubectl logs -f deployment/frontend -n devops-project
) else if "%~1"=="mysql" (
    kubectl logs -f statefulset/mysql -n devops-project
) else (
    call :print_error "Unknown component: %~1"
)
goto :eof

:delete_app
call :print_warning "This will delete the entire application. Continue? (y/N)"
set /p response=
if /i "!response!"=="y" (
    call :print_status "Deleting application..."
    kubectl delete namespace devops-project
    kubectl delete pv mysql-pv
    call :print_status "Application deleted successfully!"
) else (
    call :print_status "Deletion cancelled."
)
goto :eof

:open_dashboard
call :print_status "Opening Kubernetes dashboard..."
start "" minikube dashboard
goto :eof

:port_forward
call :print_status "Setting up port forwarding..."
call :print_status "Frontend will be available at: http://localhost:3000"
call :print_status "Backend will be available at: http://localhost:5000"
call :print_status "Press Ctrl+C to stop port forwarding"

start "" kubectl port-forward service/frontend-service 3000:3000 -n devops-project
start "" kubectl port-forward service/backend-service 5000:5000 -n devops-project

pause
goto :eof

:show_help
echo Usage: %0 [COMMAND]
echo.
echo Commands:
echo   start               Start Minikube and deploy application
echo   deploy              Deploy application to existing Minikube
echo   build               Build Docker images in Minikube
echo   status, ps          Show application status
echo   urls                Show application access URLs
echo   logs [component]    Show logs (backend, frontend, mysql)
echo   dashboard           Open Kubernetes dashboard
echo   port-forward        Setup port forwarding for local access
echo   delete              Delete the application
echo   help                Show this help message
echo.
goto :eof

REM Main script logic
call :print_header

if "%~1"=="start" goto :handle_start
if "%~1"=="deploy" goto :handle_deploy
if "%~1"=="build" goto :handle_build
if "%~1"=="status" goto :handle_status
if "%~1"=="ps" goto :handle_status
if "%~1"=="urls" goto :handle_urls
if "%~1"=="logs" goto :handle_logs
if "%~1"=="dashboard" goto :handle_dashboard
if "%~1"=="port-forward" goto :handle_port_forward
if "%~1"=="delete" goto :handle_delete
if "%~1"=="help" goto :handle_help
if "%~1"=="--help" goto :handle_help
if "%~1"=="-h" goto :handle_help
if "%~1"=="" goto :handle_help

call :print_error "Unknown command: %~1"
echo.
call :show_help
exit /b 1

:handle_start
call :check_dependencies
call :start_minikube
call :build_images
call :deploy_app
call :get_urls
goto :eof

:handle_deploy
call :check_dependencies
call :deploy_app
call :get_urls
goto :eof

:handle_build
call :check_dependencies
call :build_images
goto :eof

:handle_status
call :show_status
goto :eof

:handle_urls
call :get_urls
goto :eof

:handle_logs
call :show_logs %~2
goto :eof

:handle_dashboard
call :open_dashboard
goto :eof

:handle_port_forward
call :port_forward
goto :eof

:handle_delete
call :delete_app
goto :eof

:handle_help
call :show_help
goto :eof