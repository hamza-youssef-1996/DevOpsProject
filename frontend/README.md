# Frontend - Next.js TypeScript Application

Modern React application built with Next.js 14, TypeScript, and Ant Design, featuring responsive design, JWT authentication, and optimized performance.

## 🚀 Features

- **Next.js 14** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Ant Design** - Professional UI component library
- **Responsive Design** - Mobile-first approach
- **JWT Authentication** - Secure user authentication flow
- **Context API** - Global state management
- **Optimized Performance** - Code splitting and lazy loading

## 📁 Project Structure

```
frontend/
├── components/
│   ├── Layout.tsx          # Main layout wrapper
│   ├── MobileNav.tsx       # Mobile navigation component
│   └── UserProfile.tsx     # User profile display
├── context/
│   └── AuthContext.tsx     # Authentication state management
├── pages/
│   ├── _app.tsx           # App configuration
│   ├── _document.tsx      # Document configuration
│   ├── index.tsx          # Home page
│   ├── login.tsx          # Login page
│   ├── register.tsx       # Registration page
│   └── profile.tsx        # User profile page
├── styles/
│   └── globals.css        # Global styles
├── utils/
│   └── api.ts            # API utilities
├── public/               # Static assets
├── next.config.js       # Next.js configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies and scripts
└── Dockerfile          # Container configuration
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- Backend API running (see backend/README.md)

### Local Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

4. **Access Application:**
   - Frontend URL: http://localhost:3000
   - Development tools: React DevTools recommended

## 🔧 Environment Variables

Create a `.env.local` file in the frontend directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# Application Configuration
NEXT_PUBLIC_APP_NAME=DevOps App
NEXT_PUBLIC_APP_VERSION=1.0.0

# Development Configuration (optional)
NEXT_PUBLIC_DEBUG=true
```

## 🎨 UI Components & Design

### Design System

#### Color Palette
```css
:root {
  --primary-color: #1890ff;
  --secondary-color: #722ed1;
  --success-color: #52c41a;
  --warning-color: #faad14;
  --error-color: #f5222d;
  --text-primary: #000000d9;
  --text-secondary: #00000073;
  --background-color: #f0f2f5;
}
```

#### Typography
- **Primary Font**: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto
- **Heading Sizes**: 32px, 24px, 20px, 16px, 14px
- **Body Text**: 14px regular, 16px for content areas

#### Spacing System
- **Base Unit**: 8px
- **Spacing Scale**: 4px, 8px, 16px, 24px, 32px, 48px, 64px

### Component Library

#### Layout Components
- **Layout** - Main application wrapper with header/content/footer
- **MobileNav** - Responsive mobile navigation drawer
- **Header** - Application header with navigation and user menu

#### Authentication Components
- **LoginForm** - User login interface
- **RegisterForm** - User registration interface
- **UserProfile** - Profile display and management

#### UI Elements
- **Buttons** - Primary, secondary, ghost variants
- **Forms** - Input fields with validation
- **Cards** - Content containers
- **Navigation** - Menu and breadcrumb components

## 🔐 Authentication Flow

### Authentication States
1. **Unauthenticated** - Guest user with login/register options
2. **Authenticating** - Loading state during auth operations
3. **Authenticated** - Logged-in user with protected routes access

### Authentication Context
```typescript
interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}
```

### Protected Routes
- Automatic redirect to login for unauthenticated users
- Token validation on page load
- Persistent authentication state

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
@media (min-width: 576px) { /* Small devices */ }
@media (min-width: 768px) { /* Medium devices */ }
@media (min-width: 992px) { /* Large devices */ }
@media (min-width: 1200px) { /* Extra large devices */ }
```

### Mobile Features
- **Touch-friendly Navigation** - Large touch targets
- **Responsive Grid** - Flexible layout system
- **Mobile Menu** - Slide-out navigation drawer
- **Optimized Forms** - Mobile keyboard support

### Performance Optimizations
- **Image Optimization** - Next.js automatic image optimization
- **Code Splitting** - Automatic route-based splitting
- **Lazy Loading** - Component and route lazy loading
- **Bundle Analysis** - webpack-bundle-analyzer integration

## 🚀 Pages Overview

### Home Page (`/`)
- Welcome message and application overview
- Navigation to main features
- Responsive hero section
- Call-to-action buttons

### Authentication Pages

#### Login Page (`/login`)
- Email/password login form
- Form validation with error messages
- "Remember me" functionality
- Link to registration page

#### Register Page (`/register`)
- User registration form (username, email, password)
- Password strength validation
- Terms and conditions acceptance
- Automatic login after registration

### Protected Pages

#### Profile Page (`/profile`)
- User information display
- Profile editing capabilities
- Account settings
- Logout functionality

## 🧪 Testing

### Component Testing
```bash
# Run component tests (when implemented)
npm run test

# Run tests in watch mode
npm run test:watch

# Generate test coverage
npm run test:coverage
```

### Manual Testing Checklist

#### Authentication Flow:
- [ ] User can register with valid data
- [ ] User can login with correct credentials
- [ ] Invalid credentials show appropriate errors
- [ ] User session persists on page refresh
- [ ] User can logout successfully

#### Responsive Design:
- [ ] Mobile navigation works correctly
- [ ] Forms are usable on mobile devices
- [ ] Content adapts to different screen sizes
- [ ] Images scale appropriately

#### Performance:
- [ ] Pages load quickly
- [ ] No layout shifts during loading
- [ ] Images are optimized
- [ ] JavaScript bundles are reasonable size

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t devops-frontend .
```

### Run Container
```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://backend:5000 \
  devops-frontend
```

### Docker Compose
```bash
# Start with Docker Compose
docker-compose up frontend

# View logs
docker-compose logs frontend
```

## 🔍 Development Tools

### Recommended VS Code Extensions
- **ES7+ React/Redux/React-Native snippets**
- **TypeScript Importer**
- **Prettier - Code formatter**
- **ESLint**
- **Auto Rename Tag**
- **Bracket Pair Colorizer**

### Browser Developer Tools
- **React Developer Tools** - Component inspection
- **Redux DevTools** - State management debugging
- **Lighthouse** - Performance auditing
- **Network Tab** - API request monitoring

## 📊 Performance Monitoring

### Core Web Vitals
- **LCP (Largest Contentful Paint)** - < 2.5s
- **FID (First Input Delay)** - < 100ms
- **CLS (Cumulative Layout Shift)** - < 0.1

### Performance Scripts
```bash
# Analyze bundle size
npm run analyze

# Lighthouse audit
npm run audit

# Performance profiling
npm run profile
```

### Optimization Techniques
- **Image Optimization** - WebP format, responsive images
- **Font Loading** - Font display swap, preload critical fonts
- **Code Splitting** - Dynamic imports, route-based splitting
- **Caching** - Browser caching, CDN integration

## 🎯 SEO & Accessibility

### SEO Features
- **Meta Tags** - Dynamic page titles and descriptions
- **Open Graph** - Social media sharing optimization
- **Structured Data** - JSON-LD schema markup
- **Sitemap** - Automatic sitemap generation

### Accessibility Features
- **ARIA Labels** - Screen reader support
- **Keyboard Navigation** - Full keyboard accessibility
- **Color Contrast** - WCAG AA compliance
- **Focus Management** - Logical tab order

## 🚀 Production Deployment

### Build Process
```bash
# Create production build
npm run build

# Start production server
npm start

# Export static files (if needed)
npm run export
```

### Environment Setup
```bash
# Production environment variables
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NODE_ENV=production
```

### Performance Checklist
- [ ] Enable gzip compression
- [ ] Configure CDN for static assets
- [ ] Set up monitoring and error tracking
- [ ] Configure security headers
- [ ] Enable HTTP/2
- [ ] Set up proper caching headers

## 🔧 Customization

### Adding New Pages
1. Create page component in `pages/` directory
2. Add TypeScript interfaces for props
3. Implement responsive design
4. Add to navigation if needed

### Adding New Components
1. Create component in `components/` directory
2. Define TypeScript props interface
3. Implement responsive design
4. Add to component export index

### Styling Guidelines
1. Use Ant Design components when possible
2. Follow BEM methodology for custom CSS
3. Use CSS modules for component-specific styles
4. Maintain consistent spacing and typography

## 🤝 Contributing

### Development Workflow
1. Create feature branch
2. Implement changes with TypeScript
3. Add responsive design considerations
4. Test across different devices
5. Submit pull request

### Code Standards
- Use TypeScript for all components
- Follow React best practices
- Implement proper error boundaries
- Add PropTypes for runtime validation

## 📄 License

This project is part of the DevOps Full-Stack Application and is licensed under the MIT License.