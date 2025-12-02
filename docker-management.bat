@echo off
REM Docker Compose Management Script for DevOps Project (Windows)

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
echo %BLUE% DevOps Project - Docker Management%NC%
echo %BLUE%========================================%NC%
goto :eof

:check_dependencies
call :print_status "Checking dependencies..."

docker --version >nul 2>&1
if %errorlevel% neq 0 (
    call :print_error "Docker is not installed. Please install Docker Desktop first."
    exit /b 1
)

docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    call :print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit /b 1
)

call :print_status "Dependencies check passed ✓"
goto :eof

:start_production
call :print_status "Starting application in production mode..."
docker-compose down --remove-orphans
docker-compose up --build -d
call :print_status "Application started successfully!"
call :print_status "Frontend: http://localhost:3000"
call :print_status "Backend:  http://localhost:5000"
call :print_status "Database: localhost:3306"
goto :eof

:start_development
call :print_status "Starting application in development mode..."
docker-compose -f docker-compose.dev.yml down --remove-orphans
docker-compose -f docker-compose.dev.yml up --build -d
call :print_status "Development environment started successfully!"
call :print_status "Frontend: http://localhost:3001"
call :print_status "Backend:  http://localhost:5001"
call :print_status "Database: localhost:3307"
goto :eof

:stop_application
call :print_status "Stopping application..."
docker-compose down
docker-compose -f docker-compose.dev.yml down
call :print_status "Application stopped successfully!"
goto :eof

:view_logs
if "%~1"=="" (
    call :print_status "Showing logs for all services..."
    docker-compose logs -f
) else (
    call :print_status "Showing logs for service: %~1"
    docker-compose logs -f %~1
)
goto :eof

:cleanup
call :print_warning "This will remove all containers, images, and volumes. Continue? (y/N)"
set /p response=
if /i "!response!"=="y" (
    call :print_status "Cleaning up Docker resources..."
    docker-compose down --volumes --remove-orphans
    docker-compose -f docker-compose.dev.yml down --volumes --remove-orphans
    docker system prune -f
    docker volume prune -f
    call :print_status "Cleanup completed!"
) else (
    call :print_status "Cleanup cancelled."
)
goto :eof

:show_status
call :print_status "Application Status:"
docker-compose ps
goto :eof

:show_help
echo Usage: %0 [COMMAND]
echo.
echo Commands:
echo   start, up           Start application in production mode
echo   dev                 Start application in development mode
echo   stop, down          Stop the application
echo   restart             Restart the application
echo   status, ps          Show application status
echo   logs [service]      Show logs (optionally for specific service)
echo   cleanup             Clean up all Docker resources
echo   help                Show this help message
echo.
echo Services: frontend, backend, database
goto :eof

REM Main script logic
call :print_header

if "%~1"=="start" goto :handle_start
if "%~1"=="up" goto :handle_start
if "%~1"=="dev" goto :handle_dev
if "%~1"=="development" goto :handle_dev
if "%~1"=="stop" goto :handle_stop
if "%~1"=="down" goto :handle_stop
if "%~1"=="restart" goto :handle_restart
if "%~1"=="status" goto :handle_status
if "%~1"=="ps" goto :handle_status
if "%~1"=="logs" goto :handle_logs
if "%~1"=="cleanup" goto :handle_cleanup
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
call :start_production
goto :eof

:handle_dev
call :check_dependencies
call :start_development
goto :eof

:handle_stop
call :stop_application
goto :eof

:handle_restart
call :stop_application
timeout /t 2 /nobreak >nul
call :start_production
goto :eof

:handle_status
call :show_status
goto :eof

:handle_logs
call :view_logs %~2
goto :eof

:handle_cleanup
call :cleanup
goto :eof

:handle_help
call :show_help
goto :eof